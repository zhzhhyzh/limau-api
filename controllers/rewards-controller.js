// Import
const db = require("../models");
const _ = require('lodash');
const jwt = require("jwt-decode");
const { v4: uuidv4 } = require("uuid");

// Table File
const psmbrprf = db.psmbrprf;
const psmbrcrd = db.psmbrcrd;
const psmbrcrb = db.psmbrcrb;
const psrwdtre = db.psrwdtre;
const psrwdmbr = db.psrwdmbr;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const rewards_common = require('../common/rewards-common');

// Constant

exports.earmark = async (req, res) => {
    let errors = {};
    let err_ind = false;
    let bp_id = req.body.bp_id ? req.body.bp_id : "";
    if (!bp_id || _.isEmpty(bp_id)) {
        err_ind = true;
        errors.bp_id = "FIELDISREQUIRED"
    }

    let order_id = req.body.order_id ? req.body.order_id : "";
    if (!bp_id || _.isEmpty(bp_id)) {
        err_ind = true;
        errors.order_id = "FIELDISREQUIRED"
    }

    let amount = req.body.amount ? parseFloat(req.body.amount) : 0;
    if (amount == 0) {
        err_ind = true;
        errors.amount = "FIELDISREQUIRED"
    }
    else if (amount < 1) {
        err_ind = true;
        errors.amount = "INVALIDDATAVALUE"
    }

    if (err_ind) return returnError(req, 400, errors, res);

    // Find Member
    let member = await psmbrprf.findOne({
        where: {
            psmbrpid: bp_id
        }, raw: true
    });
    if (!member) {
        console.log("Member Not Found");
        return returnError(req, 500, "NORECORDFOUND", res);
    }

    let rewards_member = await psrwdmbr.findOne({
        where: {
            psrwluid: member.psmbruid
        }, raw: true
    })
    if (!rewards_member) {
        console.log("Rewards Member Not Found");
        return returnError(req, 500, "NORECORDFOUND", res);
    }

    // Get Balances by Accounts
    let redeemed_amount = 0;
    let reserve_amount = 1;
    amount = amount - reserve_amount;

    let accounts = await rewards_common.get_payment_debit_by_acc(rewards_member);
    if (accounts.length > 0) {
        let account_to_debit = [];
        for (var i = 0; i < accounts.length; i++) {
            let acc = accounts[i];
            let deducted_amount = 0;
            if (amount <= 0) break;

            if (amount >= acc.account_balance) {
                deducted_amount = acc.account_balance;
                amount = amount - acc.account_balance;
                redeemed_amount = redeemed_amount + deducted_amount;
            } else {
                deducted_amount = acc.account_balance - amount;
                amount = 0;
                redeemed_amount = redeemed_amount + deducted_amount;
            }

            account_to_debit.push({ account_number: acc.account_number, deducted_amount: deducted_amount });
        }


        // Earmark Reference
        let main_ref = uuidv4();

        // Write Transactions
        let trx_refs = [];
        let deducted_amount = 0;
        for (var i = 0; i < account_to_debit.length; i++) {
            let acc = account_to_debit[i];

            // Check Account Current Running Balance
            // let running = await rewards_common.account_balance_inquiry(acc.account_number);
            // running.earned = parseFloat(running.earned) - acc.deducted_amount;

            // Check If Account have Pending Expired Credits
            let pending_expired = await psrwdtre.findAll({
                where: {
                    psrwaccn: acc.account_number
                }, raw: true, order: [['pstrxexp', 'asc']]
            });
            let expiry_trx = [];
            let to_deduct = parseFloat(acc.deducted_amount);
            if (pending_expired.length > 0) {
                for (var j = 0; j < pending_expired.length; j++) {
                    let obj = pending_expired[j];
                    obj.pstrxcbl = parseFloat(obj.pstrxcbl);

                    if (obj.pstrxcbl >= to_deduct) {
                        expiry_trx.push({ ref: obj.pstrxref, to_deduct: to_deduct });
                    } else {
                        to_deduct = to_deduct - obj.pstrxcbl;
                        expiry_trx.push({ ref: obj.pstrxref, to_deduct: obj.pstrxcbl });
                    }

                    if (to_deduct <= 0) break;
                }
            }

            await rewards_common.credit_transaction(member.psmbruid, acc.account_number, "50", acc.deducted_amount, member.psmbruid, order_id, expiry_trx).then((resp) => {
                deducted_amount = parseFloat(deducted_amount) + parseFloat(acc.deducted_amount);
                trx_refs.push({ reference: resp, amount: acc.deducted_amount });
            });
        }

        // Write Earmark
        await psmbrcrd.create({
            psmbruid: member.psmbruid,
            psmbriid: order_id,
            pscrdref: main_ref,
            pscrdamt: deducted_amount,
        });
        for (var i = 0; i < trx_refs.length; i++) {
            await psmbrcrb.create({
                pscrdref: main_ref,
                pstrxref: trx_refs[i].reference,
                pstrxamt: trx_refs[i].amount
            });
        }

        return returnSuccess(200, { credits_amount: deducted_amount, credits_reference: main_ref }, res);
    } else return returnSuccess(200, { credits_amount: 0, credits_reference: "" }, res);
}