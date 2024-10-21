// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require('uuid');
const fs = require("fs");
const FormData = require('form-data');

// Table File
const psmbrprf = db.psmbrprf;

// Common Function
const Op = db.Sequelize.Op;
const sequelize = db.Sequelize;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const general = require("../common/general");
const connection = require("../common/db");
const vehicle_common = require("../common/vehicle-common");
const file_common = require("../common/file-common");

// Input Validation

// Constant
const i2goConfig = require("../constant/i2goConfig");

exports.list_accounts = async (req, res) => {
    let version_id = req.query.version_id ? req.query.version_id : "";
    if (!version_id || _.isEmpty(version_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, false, false, req.user.psmbruid);
    if (!policy_information && _.isEmpty(policy_information)) return returnSuccess(200, { data: [] }, res);

    let get_banks_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_bank_list.url;
    get_banks_url = get_banks_url.replace("{{partnerID}}", policy_information.policy.holder.id);

    let banks = await common.getAPI(get_banks_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
        console.log("Get Bank Accounts Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return [];
    });

    let newRows = [];
    for (var i = 0; i < banks.length; i++) {
        let bank = banks[i];
        newRows.push({
            account_id: bank.self.id,
            bank_id: bank.self.id,
            bank_name: bank.bankName,
            bank_account: bank.accountNumber,
            holder_name: bank.holder_name,
            isDefault: bank.isDefault,
            bank_statement: 'N',
            upload_statement: "N"
        });
    }
    return returnSuccess(200, { data: newRows }, res);
}

exports.create_account = async (req, res) => {
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    let headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    let version_id = req.body.version_id ? req.body.version_id : "";
    let bank_name = req.body.bank_name ? req.body.bank_name : "";
    let bank_code = req.body.bank_code ? req.body.bank_code : "";
    let holder_name = req.body.holder_name ? req.body.holder_name : "";
    let account_number = req.body.account_number ? req.body.account_number : "";
    let is_default = req.body.is_default ? req.body.is_default : "N";
    let bank_statement = req.body.bank_statement ? req.body.bank_statement : "";
    let file_obj = "";
    let file_path = "";

    let errors = {};
    let err_ind = false;

    if (!version_id || _.isEmpty(version_id)) {
        err_ind = true;
        errors.version_id = "FIELDISREQUIRED"
    }
    if (!bank_name || _.isEmpty(bank_name)) {
        err_ind = true;
        errors.bank_name = "FIELDISREQUIRED"
    }
    if (!bank_code || _.isEmpty('' + bank_code)) {
        err_ind = true;
        errors.bank_code = "FIELDISREQUIRED"
    }
    if (!holder_name || _.isEmpty(holder_name)) {
        err_ind = true;
        errors.holder_name = "FIELDISREQUIRED"
    }
    if (!account_number || _.isEmpty(account_number)) {
        err_ind = true;
        errors.account_number = "FIELDISREQUIRED"
    }
    if (is_default && !_.isEmpty(is_default)) {
        if (is_default != 'Y' && is_default != 'N') {
            err_ind = true;
            errors.is_default = "INVALIDDATAVALUE"
        }
    }

    if (!bank_statement || _.isEmpty(bank_statement)) {
        err_ind = true;
        errors.bank_statement = "FIELDISREQUIRED"
    } else {
        // Check Existence
        file_obj = await file_common.getFileObject(bank_statement);
        if (!file_obj) {
            err_ind = true;
            errors.bank_statement = "DOCUMENTNOTFOUND"
        } else {
            let file_exists = await file_common.checkFileExistLocal(file_obj);
            if (!file_exists) {
                err_ind = true;
                errors.bank_statement = "DOCUMENTNOTFOUND"
                console.log("File not in Local Storage");
            } else file_path = file_exists;

        }
    }

    if (err_ind) return returnError(req, 400, errors, res);

    // Get Policy Holder
    let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, false, false, req.user.psmbruid);
    if (!policy_information ||
        !policy_information.policy ||
        !policy_information.policy.holder ||
        !policy_information.policy.holder.id) return returnError(req, 400, { version_id: "INVALIDDATAVALUE" }, res);


    let create_bank_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_bank_add.url;

    let body_create = {
        "businessPartner": policy_information.policy.holder.id,
        "bankName": bank_name,
        "bankCode": bank_code,
        "holderName": holder_name,
        "accountNumber": account_number,
        "is_default": true
    }

    let created = await common.postAPI(create_bank_url, body_create, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Create Bank Account Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (!created || _.isEmpty(created)) return returnError(req, 500, "UNEXPECTEDERROR", res);
    else {
        const formData = new FormData();
        headers_i2go['Content-Type'] = 'multipart/form-data';

        // Upload Bank Statement to Policy
        let filename = "Bank Statement-" + account_number + file_obj.psdocext;
        let filetitle = "Bank Statement-" + account_number;
        formData.append('attachedTo', policy_information.policy.holder.href);
        formData.append('name', filename);
        formData.append('title', filetitle);
        formData.append('privateAttachment', fs.createReadStream(file_path), { filename: bank_statement });

        let create_attachment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_attachment_add.url;
        let created_bank_account = "";
        await common
            .postAPI(create_attachment_url, formData, headers_i2go, req.user.psmbruid, "C")
            .then(async (resp) => {
                created_bank_account = resp.self.id;
                fs.unlinkSync(file_path);
            })
            .catch((err) => {
                console.log(
                    "Add Attachment Error",
                    //err
                    err && err.response
                        ? err.response.data
                            ? err.response.data
                            : err.response
                        : err
                );
                error = true;
            });
        return returnSuccess(200, { bank_id: created_bank_account, bank_statement: 'N', upload_statement: "N" }, res);
    }
}

exports.update_account = async (req, res) => {
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    let account_id = req.body.account_id ? req.body.account_id : "";
    if (!account_id || _.isEmpty(account_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let bank_name = req.body.bank_name ? req.body.bank_name : "";
    let bank_code = req.body.bank_code ? req.body.bank_code : "";
    let holder_name = req.body.holder_name ? req.body.holder_name : "";
    let account_number = req.body.account_number ? req.body.account_number : "";

    let errors = {};
    let err_ind = false;

    if (!bank_name || _.isEmpty(bank_name)) {
        err_ind = true;
        errors.bank_name = "FIELDISREQUIRED"
    }
    if (!bank_code || _.isEmpty(bank_code)) {
        err_ind = true;
        errors.bank_code = "FIELDISREQUIRED"
    }
    if (!holder_name || _.isEmpty(holder_name)) {
        err_ind = true;
        errors.holder_name = "FIELDISREQUIRED"
    }
    if (!account_number || _.isEmpty(account_number)) {
        err_ind = true;
        errors.account_number = "FIELDISREQUIRED"
    }
    if (err_ind) return returnError(req, 400, errors, res);

    let update_bank_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_bank_upd.url;
    update_bank_url = update_bank_url.replace("{{bankAccountID}}", req.body.account_id)

    let body_patch = {
        "bankName": bank_name,
        "bankCode": bank_code,
        "holderName": holder_name,
        "accountNumber": account_number
    }

    let created = await common.postAPI(update_bank_url, body_patch, headers_i2go, req.user.psmbruid, "C", 'A').catch(err => {
        console.log("Patch Bank Account Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (!created || _.isEmpty(created)) return returnError(req, 500, "UNEXPECTEDERROR", res);
    else return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
}

exports.delete_account = async (req, res) => {
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    let account_id = req.body.account_id ? req.body.account_id : "";
    if (!account_id || _.isEmpty(account_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let delete_bank_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_bank_del.url;
    delete_bank_url = delete_bank_url.replace("{{bankAccountID}}", account_id)

    let created = await common.postAPI(delete_bank_url, {}, headers_i2go, req.user.psmbruid, "C", 'D').catch(err => {
        console.log("Delete Bank Account Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });

    if (!created || _.isEmpty('' + created)) return returnError(req, 500, "UNEXPECTEDERROR", res);
    else return returnSuccessMessage(req, 200, "RECORDDELETED", res);
}

exports.bank_list = async (req, res) => {
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    let get_bank_list_url = process.env.I2GO_BASE_URL + i2goConfig.i2go_bank_name.url;

    let banks = await common.getAPI(get_bank_list_url, {}, headers_i2go, req.user.psmbruid, 'C', true).catch(err => {
        console.log("Delete Bank Account Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return [];
    });

    return returnSuccess(200, banks, res);
}