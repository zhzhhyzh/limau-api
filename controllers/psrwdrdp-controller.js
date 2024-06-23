// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require('uuid');

// Table File
const psmbrprf = db.psmbrprf;
const psrwdmbr = db.psrwdmbr;
const psrwdrdp = db.psrwdrdp;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const rewards_common = require("../common/rewards-common");

// Input Validation

// Constant
const i2goConfig = require('../constant/i2goConfig');

exports.balance_inquiry = async (req, res) => {
    let bp_id = req.body.bp_id ? req.body.bp_id : "";
    if (!bp_id || _.isEmpty(bp_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let member = await psmbrprf.findOne({
        where: {
            psmbrpid: bp_id
        }, raw: true
    });
    if (!member) return returnError(req, 500, "MEMBERNOTFOUND", res);

    let reward_member = await psrwdmbr.findOne({
        where: {
            psrwluid: member.psmbruid
        }, raw: true
    });
    if (!reward_member) return returnError(req, 500, "MEMBERNOTFOUND", res);

    // Check Member Balances
    let balance = await rewards_common.balance_inquiry(reward_member.psrwmuid);
    return returnSuccess(200, { balance }, res);
}

exports.earmark_balance = async (req, res) => {
    let bp_id = req.body.bp_id ? req.body.bp_id : "";
    let order_id = req.body.order_id ? req.body.order_id : "";
    let amount = req.body.amount ? req.body.amount : "";

    if (!bp_id || _.isEmpty(bp_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    if (!order_id || _.isEmpty(order_id)) return returnError(req, 500, "ORDERISREQUIRED", res);
    if (!amount || _.isEmpty(amount)) return returnError(req, 500, "AMOUNTISREQUIRED", res);
    else if (parseFloat(amount) < 0) return returnError(req, 500, "INVALIDAMOUNT", res);

    let member = await psmbrprf.findOne({
        where: {
            psmbrpid: bp_id
        }, raw: true
    });
    if (!member) return returnError(req, 500, "MEMBERNOTFOUND", res);

    let reward_member = await psrwdmbr.findOne({
        where: {
            psrwluid: member.psmbruid
        }, raw: true
    });
    if (!reward_member) return returnError(req, 500, "MEMBERNOTFOUND", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    // Get Order 
    let get_pricing_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_quotation_price.url;
    get_pricing_url = get_pricing_url.replace("{{incompleteOrderID}}", order_id);
    let order = await common.getAPI(get_pricing_url, {}, headers_i2go, member.psmbruid, "C", true).catch(err => {
        return "";
    });
    if (!order || _.isEmpty(order)) return returnError(req, 500, "ORDERNOTFOUND", res);

    // Check Credit Balance
    let balance = await rewards_common.balance_inquiry(reward_member.psrwmuid);
    if (parseFloat(balance) > amount) balance = amount;

    let reference = uuidv4();
    await psrwdrdp.create({
        psrwmuid: reward_member.psrwmuid,
        psrdpoid: order_id,
        psrdpref: reference,
        psrdpamt: amount,
    });

    // Check Payment Priority
    let accounts = await rewards_common.get_payment_debit_by_acc(reward_member);
    let amount_to_debit = parseFloat(balance);
    let account_to_debit = [];
    for (var i = 0; i < accounts.length; i++) {
        let accn = accounts[i];
        accn.account_balance = parseFloat(accn.account_balance);
        if (accn.account_balance > 0) {
            if (amount_to_debit - accn.account_balance >= 0) {
                account_to_debit.push({ account_number: accn.account_number, debit_amount: accn.account_balance });
            } else {
                account_to_debit.push({ account_number: accn.account_number, debit_amount: amount_to_debit });
            }

            amount_to_debit = amount_to_debit - accn.account_balance;
        }

        if (amount_to_debit <= 0) break;
    }

    for (var i = 0; i < account_to_debit.length; i++) {
        let accn = account_to_debit[i];
        // Get Account Current Running Balance
        let balances = await rewards_common.get_current_running(accn.account_number);
        // Write Redemption Pending Transaction
        await rewards_common.write_transaction(reward_member.psrwmuid, accn.account_number, "50", accn.debit_amount, "", "", balances.earned, balances.unearned, "", reward_member.psrwmuid, reference);
    }

    return returnSuccess(200, {
        amount: amount,
        credits_reference: reference
    });
}
