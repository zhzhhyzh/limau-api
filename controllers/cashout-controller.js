// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require('uuid');
const fs = require("fs");
const path = require("path");

// Table File
const psmbrprf = db.psmbrprf;
const psrwdcsh = db.psrwdcsh;
const psrwdmbr = db.psrwdmbr;
const psrwdpol = db.psrwdpol;
const psrwdtrx = db.psrwdtrx;
const psrwdcsr = db.psrwdcsr;
const psdocmas = db.psdocmas;
const Op = db.Sequelize.Op;

// Common Function
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const vehicle_common = require("../common/vehicle-common");
const rewards_common = require("../common/rewards-common");
const file_common = require("../common/file-common");

// Input Validation

// Constant
const i2goConfig = require("../constant/i2goConfig");
const genConfig = require("../constant/generalConfig");

exports.list_cashable = async (req, res) => {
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

    let get_orders_url =
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_vehicles.url;
    get_orders_url = get_orders_url.replace("{{user}}", req.user.psmbrpid);

    let orders = await common
        .getAPI(get_orders_url, {}, headers_i2go, req.user.psmbruid, "C", false)
        .catch((err) => {
            console.log(
                "Get Partner Records Error",
                err && err.response
                    ? err.response.data
                        ? err.response.data
                        : err.response
                    : err
            );
            return "";
        });

    let policies = [];
    for (var i = 0; i < orders.length; i++) {
        let order = orders[i];
        if (order.type == "Policy") {
            // Get Policy Version
            let version_id = "";
            version_id = order.href.split("policy-service/versions/")[1];
            version_id = version_id.replace("/", "");
            policies.push(version_id);
        }
    }

    let policy_cashable_amount = [];
    for (var i = 0; i < policies.length; i++) {
        let policy = await vehicle_common.get_policy_information(headers_i2go, policies[i], true, false, false, req.user.psmbruid).catch(err => {
            console.log(
                "Get Policy Error [" + policies[i] + "]",
                err && err.response
                    ? err.response.data
                        ? err.response.data
                        : err.response
                    : err
            );
            return "";
        });

        if (policy && !_.isEmpty(policy)) {
            let balance = await rewards_common.get_balance_by_policy(policy.policy.self.id, true);
            if (!balance && !_.isNaN(balance)) balance = "0.00";
            else balance = await common.formatDecimal(balance);

            // Policy Holder Information
            let holder_id = policy.policy.holder.id;
            let holder_name = await vehicle_common.get_bp_information(headers_i2go, holder_id, req.user.psmbruid);

            // Get Bank Information
            let create_bank_account = true;
            let get_banks_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_bank_list.url;
            get_banks_url = get_banks_url.replace("{{partnerID}}", holder_id);

            let banks = await common.getAPI(get_banks_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
                console.log("Get Bank Accounts Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return [];
            });
            let bank = "";
            if (banks.length > 0) {
                create_bank_account = false;

                let found = false;
                for (var j = 0; j < banks.length; j++) {
                    let obj = banks[j];
                    if (obj.isDefault) {
                        bank = obj;
                        found = true;
                    }
                }
                if (!found) bank = banks[0];
            }

            policy_cashable_amount.push({
                policy_id: policy.policy.self.id,
                version_id: policies[i],
                policy_number: policy.policy.number,
                cashable_balance: balance,
                holder_name: holder_name,
                create_bank_account: create_bank_account,
                bank_name: bank && bank.bankName ? bank.bankName : "",
                account_number: bank && bank.accountNumber ? bank.accountNumber : "",
                account_id: bank && bank.self && bank.self.id ? bank.self.id : "",
                bank_id: bank && bank.self && bank.self.id ? bank.self.id : ""
            });
        }
    }
    return returnSuccess(200, { data: policy_cashable_amount }, res);
}

exports.request_cashout = async (req, res) => {
    let version_id = req.body.version_id ? req.body.version_id : "";
    // let withdraw_amount = req.body.withdraw_amount ? req.body.withdraw_amount : "";

    let rewards_member = await psrwdmbr.findOne({
        where: {
            psrwluid: req.user.psmbruid
        }, raw: true
    });
    if (!rewards_member) {
        console.log("No Policy Member [Exception]");
        return returnError(req, 500, "NORECORDFOUND", res);
    }

    let policy = await psrwdpol.findOne({
        where: {
            psrwmuid: rewards_member.psrwmuid,
            psrwpvid: version_id
        }, raw: true
    });
    if (!policy) {
        console.log("Policy Not Found");
        return returnError(req, 500, "NORECORDFOUND", res);
    }

    let balance = await rewards_common.get_balance_by_policy(policy.psrwpoid, true);
    if (!balance && !_.isNaN(balance)) balance = 0;
    // if (!withdraw_amount || _.isEmpty('' + withdraw_amount)) withdraw_amount = balance;
    balance = parseFloat(balance);
    if (_.isNaN(balance)) balance = 0;

    if (!balance || balance <= 0) return returnError(req, 400, { withdraw_amount: "INSUFFICIENTBALANCE" }, res);
    else {
        let reference = uuidv4();

        await psrwdcsh.create({
            pscshref: reference,
            psrwmuid: rewards_member.psrwmuid,
            psrwpoid: policy.psrwpoid,
            pscshamt: balance,
            crtuser: req.user.psmbruid,
            mntuser: req.user.psmbruid
        }).then(async (resp) => {
            // let created = resp.get({ plain: true });
            let accounts_to_debit = await rewards_common.get_cashable_account_with_balance(policy.psrwpoid);
            for (var i = 0; i < accounts_to_debit.length; i++) {
                let obj = accounts_to_debit[i];

                // Earmark Amount
                await rewards_common.credit_transaction(req.user.psmbruid, obj.account_number, "50", obj.account_balance, req.user.psmbruid, reference)
            }

            await common.writeMntLog('psrwdcsh', null, null, reference, "A", req.user.psmbruid, "Cashout Application", reference);
            return returnSuccessMessage(req, 200, "REQUESTSUBMITTED", res);
        }).catch(err => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        })
    }
}

exports.list_request = async (req, res) => {
    if (!req.user) return returnError(req, 500, "UNAUTHORIZED", res);
    let bp_id = req.query.bpId ? req.query.bpId : "";
    if (!bp_id || _.isEmpty(bp_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let member = await psmbrprf.findOne({
        where: {
            psmbrpid: bp_id
        }, raw: true, attributes: ['psmbruid']
    });
    if (!member) {
        console.log("Limau Member Not Found");
        return returnError(req, 500, "NORECORDFOUND", res);
    }

    let rewards_member = await psrwdmbr.findOne({
        where: {
            psrwluid: member.psmbruid
        }, raw: true, attributes: ['psrwmuid']
    });
    if (!rewards_member) {
        console.log("Reward Member Not Found");
        return returnError(req, 500, "NORECORDFOUND", res);
    }

    const { count, rows } = await psrwdcsh.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        where: {
            psrwmuid: rewards_member.psrwmuid,
            pscshrqs: "PEN"
        },
        order: [['pscshrqd', 'DESC']],
        raw: true,
        attributes: ['pscshref', 'psrwmuid', 'psrwpoid', 'pscshrqd', 'pscshrqs', 'pscshapv', 'pscshrmk', 'pscshamt']
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];

        let status_desc = await common.retrieveSpecificGenCodes(req, 'APRV', obj.pscshrqs);
        if (!status_desc || _.isEmpty(status_desc.prgedesc)) status_desc = obj.pscshrqs;
        else status_desc = status_desc.prgedesc;

        let rewards_member = await psrwdmbr.findOne({
            where: {
                psrwmuid: obj.psrwmuid
            }, raw: true
        });

        if (rewards_member) {
            newRows.push({
                "reference": obj.pscshref,
                "requestor": rewards_member.psrwpuid,
                "policy_uid": obj.psrwpoid,
                "request_date": obj.pscshrqd,
                "request_status": obj.pscshrqs,
                "request_status_description": status_desc,
                "approver": obj.pscshapv,
                "approver_remarks": obj.pscshrmk,
                "withdraw_amount": obj.pscshamt
            })
        }
    }

    if (count > 0) return returnSuccess(200, { total: count, data: newRows }, res);
    else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.update_request = async (req, res) => {
    if (!req.user) return returnError(req, 500, "UNAUTHORIZED", res);

    let reference = req.body.reference ? req.body.reference : "";
    let request_status = req.body.request_status ? req.body.request_status : "";
    let approver = req.body.approver ? req.body.approver : "";
    let approver_remarks = req.body.approver_remarks ? req.body.approver_remarks : "";

    let err_ind = false;
    let error = {};
    if (!reference || _.isEmpty(reference)) {
        err_ind = true;
        error.reference = "FIELDISREQUIRED"
    }

    if (!request_status || _.isEmpty(request_status)) {
        err_ind = true;
        error.request_status = "FIELDISREQUIRED"
    } else {
        if (request_status != 'APV' && request_status != 'REJ') {
            err_ind = true;
            error.request_status = "INVALIDDATAVALUE"
        }
    }

    if (!approver || _.isEmpty(approver)) {
        err_ind = true;
        error.approver = "FIELDISREQUIRED"
    } else if (approver.length > 255) {
        err_ind = true;
        error.approver = "INVALIDVALUELENGTH&255"
    }

    if (err_ind) return returnError(req, 400, error, res);

    let request = await psrwdcsh.findOne({
        where: {
            pscshref: reference
        }, raw: true
    });
    if (!request) return returnError(req, 500, "NORECORDFOUND", res);

    await psrwdcsh.update({
        pscshrqs: request_status,
        pscshapv: approver,
        pscshrmk: approver_remarks,
        mntuser: req.user.psmbruid
    }, {
        where: {
            id: request.id
        }
    });

    if (request_status == 'REJ') {
        // Find Related Transactions
        let transactions = await psrwdtrx.findAll({
            where: {
                pstrxrmk: reference
            }, raw: true, attributes: ['pstrxref']
        });

        for (var i = 0; i < transactions.length; i++) {
            let obj = transactions[i];

            let reverse_ind = await rewards_common.transaction_reversal(obj.pstrxref).catch(err => {
                console.log("Reversal Failed for [" + obj.pstrxref + "]");
                console.log("Error reverse Transaction", err);
            });

            // Need Logging????
        }
    }
    await common.writeMntLog('psrwdcsh',
        request,
        await psrwdcsh.findByPk(request.id, { raw: true }),
        request.pscshref, "C", req.user.psmbruid, "Cashout Application", request.pscshref);

    return returnSuccess(200, "RECORDUPDATED", res);
}

exports.list_cashout_request = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let option = {};

    let status = req.query.status ? req.query.status : "";
    if (status && !_.isEmpty(status)) option.pscsrsts = status;

    let from_date = req.query.from_date ? req.query.from_date : "";
    let to_date = req.query.to_date ? req.query.to_date : "";

    if (from_date && !_.isEmpty('' + from_date)) {
        let from = new Date(from_date);
        from.setHours(0, 0, 0, 0);

        if (to_date && !_.isEmpty(to_date)) {
            let to = new Date(to_date);
            to.setHours(23, 59, 59, 999);

            option.createdAt = {
                [Op.and]: [
                    { [Op.gte]: from },
                    { [Op.lte]: to },
                ]
            }
        } else {
            option.createdAt = { [Op.gte]: from }
        }
    } else if (to_date && !_.isEmpty('' + to_date)) {
        let to = new Date(to_date);
        to.setHours(23, 59, 59, 999);

        option.createdAt = { [Op.lte]: to }
    }

    let search = req.query.search ? req.query.search : ""
    if (search) {
        let members = await psrwdmbr.findAll({
            where: {
                [Op.or]: [
                    { psrwmuid: { [Op.like]: '%' + search + '%' } },
                    { psrwmuid: { [Op.eq]: search } },
                    { psrwmbnm: { [Op.like]: '%' + search + '%' } },
                    { psrwmbnm: { [Op.eq]: search } },
                    { psrwmphn: { [Op.like]: '%' + search + '%' } },
                    { psrwmphn: { [Op.eq]: search } },
                    { psrwmeml: { [Op.like]: '%' + search + '%' } },
                    { psrwmeml: { [Op.eq]: search } },
                    { psrwluid: { [Op.like]: '%' + search + '%' } },
                    { psrwluid: { [Op.eq]: search } }
                ]
            }, raw: true, attributes: ['psrwmuid']
        })

        let member_ids = [];
        for (var i = 0; i < members.length; i++) {
            member_ids.push(members[i].psrwmuid)
        }

        if (member_ids.length > 0) option.psrwmuid = member_ids
    }

    const { count, rows } = await psrwdcsh.findAndCountAll({
        where: option,
        raw: true,
        limit: parseInt(limit),
        offset: from,
        order: [["createdAt", "desc"]], attributes: ['pscshref', 'psrwmuid', 'psrwpoid', 'pscshrqd', 'pscshrqs', 'pscshamt']
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];

        // Get Member Info
        let member = await get_policy_holder(obj.psrwmuid);
        if (member) {
            obj.member_name = member.psrwmbnm;
            obj.member_email = member.psrwmphn;
            obj.member_phone = member.psrwmeml;
        } else {
            obj.member_name = "";
            obj.member_email = "";
            obj.member_phone = "";
        }

        let policy = await get_policy_information(obj.psrwpoid);
        if (policy) {
            obj.policy_number = policy.policy_number;
            obj.car_plate = policy.vehicle_number;
            obj.bank_account = policy.bank_account ? policy.bank_account : "";
            obj.bank_name = policy.bank_name ? policy.bank_name : "";
            obj.account_holder = policy.account_holder ? policy.account_holder : "";

            if (policy.policy_holder && !_.isEmpty(policy.policy_holder)) obj.customer_name = policy.policy_holder;
        } else {
            obj.policy_number = "";
            obj.car_plate = "";
            obj.bank_account = "";
            obj.bank_name = "";
            obj.account_holder = "";
        }

        obj.pscshrqd = await common.formatDateTime(obj.pscshrqd, "12");

        let description = await common.retrieveSpecificGenCodes(req, "APRV", obj.pscshrqs);
        if (description && !_.isEmpty(description.prgedesc)) obj.pscshrqsdsc = description.prgedesc;
        else obj.pscshrqsdsc = obj.pscshrqs;

        newRows.push(obj);
    }

    if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: {} }, res);
    else return returnSuccess(200, { total: 0, data: [], extra: {} }, res);
}

exports.cashout_report = async (req, res) => {
    let from_date = req.body.from_date ? req.body.from_date : "";
    let to_date = req.body.to_date ? req.body.to_date : "";
    let status = req.body.status ? req.body.status : "PEN";

    // Format Filter
    let option = {};
    let today = new Date();
    if (from_date && !_.isEmpty('' + from_date)) {
        let from = new Date(from_date);
        if (_.isNaN(from.getTime())) return returnError(req, 400, { from_date: "INVALIDDATAVALUE" }, res);
        if (from.getTime() > today.getTime()) return returnError(req, 400, { from_date: "INVALIDDATAVALUE" }, res);
        from.setHours(0, 0, 0, 0);
        if (to_date && !_.isEmpty(to_date)) {
            let to = new Date(to_date);
            if (_.isNaN(to.getTime())) return returnError(req, 400, { to: "INVALIDDATAVALUE" }, res);
            to.setHours(23, 59, 59, 999);

            option.pscshrsd = {
                [Op.and]: [
                    { [Op.gte]: from },
                    { [Op.lte]: to },
                ]
            }
        } else {
            option.pscshrsd = { [Op.gte]: from }
        }
    } else if (to_date && !_.isEmpty('' + to_date)) {
        let to = new Date(to_date);
        if (_.isNaN(to.getTime())) return returnError(req, 400, { to: "INVALIDDATAVALUE" }, res);
        to.setHours(23, 59, 59, 999);

        option.pscshrsd = { [Op.lte]: to }
    }

    if (status && !_.isEmpty('' + status)) option.pscshrqs = status;

    // Get Records
    let data = await psrwdcsh.findAll({
        where: option,
        raw: true,
        order: [['pscshrqd', 'DESC']],
        attributes: ['pscshref', 'psrwmuid', 'psrwpoid', 'pscshrqd', 'pscshrqs', 'pscshamt']
    });

    // Prepare Write CSV
    let formatted = [];
    for (var i = 0; i < data.length; i++) {
        let obj = data[i];
        obj.id = (i + 1);

        // Get Description -- Policy Holder Name
        let member = await get_policy_holder(obj.psrwmuid);
        if (member) obj.customer_name = member.psrwmbnm;

        let policy = await get_policy_information(obj.psrwpoid);
        if (policy) {
            obj.policy_number = policy.policy_number;
            obj.car_plate = policy.vehicle_number;
            obj.bank_account = `="${policy.bank_account ? policy.bank_account : ""}"`;
            obj.bank_name = policy.bank_name;
            obj.account_holder = policy.account_holder;

            if (policy.policy_holder && !_.isEmpty(policy.policy_holder)) obj.customer_name = policy.policy_holder;
        } else {
            obj.policy_number = "";
            obj.car_plate = "";
            obj.bank_account = "";
            obj.bank_name = "";
            obj.account_holder = "";
        }

        delete obj.psrwpoid;

        // Formatting
        obj.pscshrqd = await common.formatDateTime(obj.pscshrqd, "24");
        // obj.pscshamt = "'" + await common.formatDecimal(obj.pscshamt);
        obj.pscshamt = `="${new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(obj.pscshamt)}"`;

        let request_status = "";
        let status = await common.retrieveSpecificGenCodes(req, "APRV", obj.pscshrqs);

        if (status && !_.isEmpty(status.prgedesc)) request_status = status.prgedesc;
        else request_status = obj.pscshrqs;
        obj.request_status = request_status;

        delete obj.pscshrqs;
        formatted.push(obj);
    }

    // Format Header
    const header = [
        { id: 'id', title: 'No.' },
        { id: 'pscshref', title: 'Cashout Reference Number' },
        { id: 'psrwmuid', title: 'Rewards Member ID' },
        { id: 'customer_name', title: 'Member Name' },
        { id: 'policy_number', title: 'Policy Number' },
        { id: 'car_plate', title: 'Vehicle Registration Number' },
        { id: 'pscshrqd', title: 'Request Date' },
        { id: 'pscshamt', title: 'Request Amount' },
        { id: 'request_status', title: 'Request Status' },
        { id: 'bank_account', title: 'Bank Account Number' },
        { id: 'bank_name', title: 'Bank Name' },
        { id: 'account_holder', title: 'Account Holder Name' },
    ];

    // Format Report Name
    today = new Date();
    let todayDD = today.getDate();
    let todayMM = today.getMonth() + 1;
    let todayYYYY = today.getFullYear();
    let report_name = "CashoutReport-" + _.padStart(todayDD, 2, '0') + _.padStart(todayMM, 2, '0') + todayYYYY + ".csv";

    // Write CSV & upload to S3 Bucket
    let reference = uuidv4() + ".csv";
    await file_common.write_to_csv_standard(header, formatted, genConfig.reportPath + reference, report_name, "10", reference)
        .then(async () => {
            // Write Report Records
            await psrwdcsr.create({
                pscsrnme: reference,
                crtuser: req.user.psusrunm,
                mntuser: req.user.psusrunm
            });
        }).catch(async err => {
            err = JSON.stringify(err);
            await psrwdcsr.create({
                pscsrnme: reference,
                pscsrsts: "FAL",
                pscsrerr: err,
                crtuser: req.user.psusrunm,
                mntuser: req.user.psusrunm,
            });
        });

    return returnSuccessMessage(req, 200, "REQUESTSUBMITTED", res);
}

exports.list_report = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let option = {};

    let status = req.query.status ? req.query.status : "";
    if (status && !_.isEmpty(status)) option.pscsrsts = status;

    let from_date = req.query.from_date ? req.query.from_date : "";
    let to_date = req.query.to_date ? req.query.to_date : "";

    if (from_date && !_.isEmpty('' + from_date)) {
        let from = new Date(from_date);
        from.setHours(0, 0, 0, 0);

        if (to_date && !_.isEmpty(to_date)) {
            let to = new Date(to_date);
            to.setHours(23, 59, 59, 999);

            option.createdAt = {
                [Op.and]: [
                    { [Op.gte]: from },
                    { [Op.lte]: to },
                ]
            }
        } else {
            option.createdAt = { [Op.gte]: from }
        }
    } else if (to_date && !_.isEmpty('' + to_date)) {
        let to = new Date(to_date);
        to.setHours(23, 59, 59, 999);

        option.createdAt = { [Op.lte]: to }
    }

    const { count, rows } = await psrwdcsr.findAndCountAll({
        where: option,
        raw: true,
        limit: parseInt(limit),
        offset: from,
        order: [["createdAt", "desc"]],
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];

        // Get S3 Object
        obj.download_url = await file_common.generateS3URL(obj.pscsrnme, true).catch(err => { return "" });

        // Find Document Original File Name
        let file_object = await psdocmas.findOne({
            where: {
                psdocfnm: obj.pscsrnme
            }, raw: true
        });
        if (file_object) obj.pscsrnme = file_object.psdoconm;

        let status_description = await common.retrieveSpecificGenCodes(req, "RPTSTS", obj.pscsrsts);
        if (status_description && !_.isEmpty('' + status_description.prgedesc)) obj.pscsrstsdsc = status_description.prgedesc;
        else obj.pscsrstsdsc = obj.pscsrsts;


        obj.createdAt = await common.formatDateTime(obj.createdAt, "12");
        obj.pscsrstd = await common.formatDateTime(obj.pscsrstd, "12");

        newRows.push(obj);
    }

    if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: '', key: [''] } }, res);
    else return returnSuccess(200, { total: 0, data: [], extra: { file: '', key: [''] } }, res);
}

exports.process_report = async (req, res) => {
    let document_name = req.body.document_name ? req.body.document_name : "";
    if (!document_name || _.isEmpty('' + document_name)) return returnError(req, 500, "DOCUMENTISREQUIRED", res);

    let document_obj = await psdocmas.findOne({
        where: {
            psdocfnm: document_name
        }, raw: true
    });
    if (!document_obj) return returnError(req, 500, "DOCUMENTNOTFOUND", res);

    // Locate the Object
    const basePath = await file_common.path_mapping(document_obj.psdoctyp);
    const filePath = path.join(basePath, document_obj.psdocfnm);

    let report_data = await common.csvParse(filePath).catch(err => {
        console.log("Parse CSV Error", err);
        return "";
    });

    if (!report_data) {
        console.log("Local Object not found");
        return returnError(req, 500, "DOCUMENTNOTFOUND", res);
    } else if (report_data == "" || _.isEmpty('' + report_data)) {
        return returnError(req, 500, "INVALIDATTACHMENT", res);
    } else {
        returnSuccessMessage(req, 200, "REQUESTSUBMITTED", res);

        for (var i = 0; i < report_data.length; i++) {
            let data = report_data[i];

            if (!data['Cashout Reference Number']) continue;
            else {
                data.reference = data['Cashout Reference Number'];
                data.status = data['Request Status']

                if (data.status == 'Completed') data.status = "APV"
                else if (data.status == 'Failed') data.status = "REJ"
                else data.status = 'PEN'
            }

            let cashout_request = await psrwdcsh.findOne({
                where: {
                    pscshref: data.reference
                }, raw: true
            });

            if (cashout_request) await psrwdcsh.update({
                pscshrqs: data.status,
                pscshrsd: new Date()
            }, {
                where: {
                    id: cashout_request.id
                }
            })
        }

        // Delete the report
        fs.unlinkSync(filePath);
        await psdocmas.destroy({
            where: {
                id: document_obj.id
            }
        })
        return;
    }

}

function get_policy_holder(member_id) {
    return new Promise(async (resolve, reject) => {
        let member = await psrwdmbr.findOne({
            where: {
                psrwmuid: member_id
            }, raw: true, attributes: ['psrwmbnm', 'psrwmphn', 'psrwmeml']
        });

        return resolve(member ? member : "")
    })
}

function get_policy_information(policy_id) {
    return new Promise(async (resolve, reject) => {
        let policy = await psrwdpol.findOne({
            where: {
                psrwpoid: policy_id
            }, raw: true, attributes: ['psrwpvid']
        });

        // Get the policy information from i2go
        const headers_i2go = {
            "Content-Type": 'application/json',
            "Authorization": 'i2go ' + process.env.I2GO_SYSTEM_TOKEN
        }

        let policy_object = {};
        let i2go_policy = await vehicle_common.get_policy_information(headers_i2go, policy.psrwpvid, true, true, false, "CASHOUT", false).catch(err => {
            console.log(
                "Get Policy Information Error",
                err && err.response
                    ? err.response.data
                        ? err.response.data
                        : err.response
                    : err
            );
            return "";
        });
        if (!i2go_policy || _.isEmpty(i2go_policy)) return resolve("")
        else {
            // Get Bank Information
            let policy_holder = i2go_policy.policy.holder.id;
            let get_banks_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_bank_list.url;
            get_banks_url = get_banks_url.replace("{{partnerID}}", policy_holder);
            let banks = await common.getAPI(get_banks_url, {}, headers_i2go, "CASHOUT", "C", true).catch(err => {
                console.log("Get Bank Accounts Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return [];
            });
            // console.log(banks);
            let default_bank = "";
            for (var i = 0; i < banks.length; i++) {
                let bank = banks[i];
                if (bank.isDefault) {
                    default_bank = bank;
                    break;
                }
            }

            if (default_bank == "") {
                if (banks.length > 0)
                    default_bank = banks[0];
                else default_bank = {
                    bank_account: "",
                    bank_name: "",
                    account_holder: "",
                }
            }

            // Get Vehicle Registration Number
            let veh_no = await vehicle_common.getVehicle_field(
                i2go_policy.vehicle.attributes,
                "vehicle_registration_number"
            );

            // Get Policy Holder Name
            let policy_holder_information = await vehicle_common.get_bp_information(headers_i2go, policy_holder, "CASHOUT").catch(err => {
                console.log(
                    "Get Policy Holder Information Error",
                    err && err.response
                        ? err.response.data
                            ? err.response.data
                            : err.response
                        : err
                );
            });
            if (policy_holder_information && !_.isEmpty(policy_holder_information)) policy_holder = policy_holder_information.fullName;

            policy_object = {
                policy_number: i2go_policy.policy.number,
                vehicle_number: veh_no,
                bank_account: default_bank.accountNumber,
                bank_name: default_bank.bankName,
                account_holder: default_bank.holderName,
                policy_holder
            }

            return resolve(policy_object)
        }
    })
}