// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require('uuid');

// Table File
const psmbrprf = db.psmbrprf;
const psrwdcsh = db.psrwdcsh;
const psrwdmbr = db.psrwdmbr;
const psrwdpol = db.psrwdpol;
const psrwdtrx = db.psrwdtrx;

// Common Function
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const vehicle_common = require("../common/vehicle-common");
const rewards_common = require("../common/rewards-common");

// Input Validation

// Constant
const i2goConfig = require("../constant/i2goConfig");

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
            if (banks.length > 0) create_bank_account = false;

            policy_cashable_amount.push({
                policy_id: policy.policy.self.id,
                version_id: policies[i],
                policy_number: policy.policy.number,
                cashable_balance: balance,
                holder_name: holder_name,
                create_bank_account: create_bank_account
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