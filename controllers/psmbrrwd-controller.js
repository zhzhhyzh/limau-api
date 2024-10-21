// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const psrwdmbr = db.psrwdmbr;
const psrwdacn = db.psrwdacn;
const psmbrprf = db.psmbrprf;
const psrwdpol = db.psrwdpol;
const psrwdtrx = db.psrwdtrx;
const pstrnscd = db.pstrnscd;
const pstrnsrm = db.pstrnsrm;
const psnotipf = db.psnotipf;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const sequelize = require('../common/db').sequelize;
const rewards_common = require("../common/rewards-common");

exports.summary = async (req, res) => {
    let rewards_member = await psrwdmbr.findOne({
        where: {
            psrwluid: req.user.psmbruid
        }, raw: true
    });

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true, attributes: ['psmbrpln']
    });

    if (rewards_member) {
        let credits = [];
        let balance = await rewards_common.balance_inquiry_by_acc(rewards_member.psrwmuid);
        let account_types = await rewards_common.get_account_types();

        let grouped_balance = [];
        for (var i = 0; i < account_types.length; i++) {
            let type_balance = await rewards_common.balance_grouping_by_type(balance, account_types[i]);
            grouped_balance.push(type_balance);
        }

        let earned = 0;
        let unearned = 0;
        let cashable = 0;
        let non_cashable = 0;
        for (var i = 0; i < grouped_balance.length; i++) {
            let bal = grouped_balance[i];

            earned = parseFloat(earned) + parseFloat(bal.earned);
            unearned = parseFloat(unearned) + parseFloat(bal.unearned);
            credits.push({
                balance: await common.formatDecimal(bal.earned),
                type: bal.account_type,
                description: bal.description
            });

            if (bal.cashable == 'Y') {
                cashable = parseFloat(cashable) + parseFloat(bal.earned);
            } else {
                non_cashable = parseFloat(non_cashable) + parseFloat(bal.earned);
            }
        }
        let total = earned + unearned;

        // Get Recent Transaction
        let transactions = await recent_transaction(rewards_member.psrwmuid, req.user.psmbrpid, "A", 5, 0);

        let formatted = [];
        for (var i = 0; i < transactions.length; i++) {
            let obj = transactions[i];

            // Get Transaction Belongs to Which Account
            let account = await psrwdacn.findOne({
                where: {
                    psrwaccn: obj.psrwaccn
                }, raw: true
            });

            if (account && !_.isEmpty(account.psrwpoid)) {
                // Get Transaction Belongs to Which Policy
                let policy = await psrwdpol.findOne({
                    where: {
                        psrwpoid: account.psrwpoid
                    }, raw: true
                });
                // obj.vehicle = policy && !_.isEmpty(policy.psrwaveh) ? policy.psrwaveh : policy.psrwpnum;
                obj.policy = policy.psrwpnum;
                obj.vehicle = policy.psrwaveh && !_.isEmpty(policy.psrwaveh) ? policy.psrwaveh : "";
            } else {
                obj.vehicle = "";
                obj.policy = "";
            }

            // Check Account Product
            // let product = await psrwprdp.findOne({
            //     where: {
            //         psprdcde: account.psrwaprd
            //     }, raw: true, attributes: ['psprddsc']
            // });

            // Check Transaction Type
            let tx_code = await pstrnscd.findOne({
                where: {
                    pstrnscd: obj.pstrxtcd
                }, raw: true, attributes: ['pstrndcr']
            });

            let trx_description = await format_transaction(obj, account.psrwaprd, member);

            formatted.push({
                type: account.psrwaprd,
                title: member.psmbrpln == "1" ? tx_code.pstrndsc : tx_code.pstrnlds,
                description: trx_description,
                // description: await description_mapping(account.psrwaprd, obj.pstrxtcd, req.user.psmbrpln),
                date: obj.pstrxdat,//await common.formatDateTime(obj.pstrxdat, "12"),
                amount: obj.pstrxamt,
                dcInd: tx_code.pstrndcr == 'CR' ? "C" : "D",
                policy_no: obj.policy ? obj.policy : "",
                veh_no: obj.vehicle ? obj.vehicle : ""
            });
        }

        total = total > 0 && !_.isNaN(total) ? await common.formatDecimal(total) : "0.00";
        earned = earned > 0 && !_.isNaN(earned) ? await common.formatDecimal(earned) : "0.00";
        unearned = unearned > 0 && !_.isNaN(unearned) ? await common.formatDecimal(unearned) : "0.00";
        cashable = cashable > 0 && !_.isNaN(cashable) ? await common.formatDecimal(cashable) : "0.00";
        non_cashable = non_cashable > 0 && !_.isNaN(non_cashable) ? await common.formatDecimal(non_cashable) : "0.00";
        
        return returnSuccess(200, {
            total,
            earned,
            unearned,
            credits,
            cashable,
            non_cashable,
            recent: formatted
        }, res);
    } else {
        let balance = await rewards_common.balance_inquiry_by_acc("");

        return returnSuccess(200, {
            total: "0.00",
            earned: "0.00",
            unearned: "0.00",
            credits: balance
            // recent: [
            //     {
            //         type: "UC", // UC - Usage, DC - Drive, FC - Friend, SC - Steps
            //         description: "Drive Less, Earn More !",
            //         date: "14/06/2023",
            //         amount: "20.00",
            //         dcInd: "C" // D - Debit (-Red), C - Credit (+Green)
            //     }
            // ]
        }, res);
    }
}

exports.list_transaction = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let account_type = req.query.type ? req.query.type : "A";
    // if (!account_type || _.isEmpty(account_type)) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true, attributes: ['psmbrpln']
    });

    let reward_member = await psrwdmbr.findOne({
        where: {
            psrwluid: req.user.psmbruid
        }, raw: true
    });
    if (!reward_member) return returnSuccess(200, { total: 0, data: [] }, res);

    let transactions = "";
    let cashable_total = 0;
    let non_cashable_total = 0;
    if (account_type != 'C' && account_type != 'N') transactions = await recent_transaction(reward_member.psrwmuid, req.user.psmbrpid, account_type, limit, from);
    else {
        let resp = await recent_transaction(reward_member.psrwmuid, req.user.psmbrpid, account_type, limit, from);
        transactions = resp.transaction;
        cashable_total = resp.cashable_total;
        non_cashable_total = resp.non_cashable_total;
    }

    let newRows = [];
    for (var i = 0; i < transactions.length; i++) {
        let obj = transactions[i];

        // Get Transaction Belongs to Which Account
        let account = await psrwdacn.findOne({
            where: {
                psrwaccn: obj.psrwaccn
            }, raw: true
        });

        if (account && !_.isEmpty(account.psrwpoid)) {
            // Get Transaction Belongs to Which Policy
            let policy = await psrwdpol.findOne({
                where: {
                    psrwpoid: account.psrwpoid
                }, raw: true
            });
            // obj.vehicle = policy && !_.isEmpty(policy.psrwaveh) ? policy.psrwaveh : policy.psrwpnum;
            obj.vehicle = policy.psrwaveh && !_.isEmpty(policy.psrwaveh) ? policy.psrwaveh : "";
            obj.policy = policy.psrwpnum;
        } else {
            obj.vehicle = "";
            obj.policy = "";
        }

        // Check Account Product
        // let product = await psrwprdp.findOne({
        //     where: {
        //         psprdcde: account.psrwaprd
        //     }, raw: true, attributes: ['psprddsc']
        // });

        // Check Transaction Type
        let tx_code = await pstrnscd.findOne({
            where: {
                pstrnscd: obj.pstrxtcd
            }, raw: true, attributes: ['pstrndcr', 'pstrndsc', 'pstrnlds']
        });

        let trx_description = await format_transaction(obj, account.psrwaprd, member);
        //  else {
        //     trx_description = member.psmbrpln == "1" ? tx_code.pstrndsc : tx_code.pstrnlds;
        // }

        newRows.push({
            type: account.psrwaprd,
            title: member.psmbrpln == "1" ? tx_code.pstrndsc : tx_code.pstrnlds,
            description: trx_description,
            date: obj.pstrxdat,//await common.formatDate(obj.pstrxdat, "/"),
            amount: obj.pstrxamt,
            dcInd: tx_code.pstrndcr == 'CR' ? "C" : "D",
            policy_no: obj.policy ? obj.policy : "",
            veh_no: obj.vehicle ? obj.vehicle : "",
        });
    }

    return returnSuccess(200, { total: newRows.length, data: newRows, extra: { cashable_total, non_cashable_total } }, res);

    // let count = 3;
    // if (count > 0) return returnSuccess(200, {
    //     total: count,
    //     data: [
    //         {
    //             type: "UC", // UC - Usage, DC - Drive, FC - Friend, SC - Steps, RD - Redemption
    //             description: "Drive Less, Pay Less !",
    //             date: "14/06/2023",
    //             amount: "20.00",
    //             dcInd: "C" // D - Debit (-Red), C - Credit (+Green)
    //         },
    //         {
    //             type: "DC", // UC - Usage, DC - Drive, FC - Friend, SC - Steps, RD - Redemption
    //             description: "Drive Safe, Earn More !",
    //             date: "14/06/2023",
    //             amount: "15.00",
    //             dcInd: "C" // D - Debit (-Red), C - Credit (+Green)
    //         },
    //         {
    //             type: "RD", // UC - Usage, DC - Drive, FC - Friend, SC - Steps, RD - Redemption
    //             description: "Premium Discount Redeemed",
    //             date: "13/06/2023",
    //             amount: "15.00",
    //             dcInd: "D" // D - Debit (-Red), C - Credit (+Green)
    //         }
    //     ],
    //     extra: { file: '', key: [''] }
    // }, res);
    // else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.earned_credits = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let type = req.query.type ? req.query.type : "C";

    let reward_member = await psrwdmbr.findOne({
        where: {
            psrwluid: req.user.psmbruid
        }, raw: true
    });
    if (!reward_member) return returnSuccess(200, { total: 0, data: [] }, res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true, attributes: ['psmbrpln']
    });

    let transactions = await recent_transaction(reward_member.psrwmuid, req.user.psmbrpid, "A", limit, from, type == 'C' ? true : false);

    let newRows = [];
    for (var i = 0; i < transactions.length; i++) {
        let obj = transactions[i];

        // Get Transaction Belongs to Which Account
        let account = await psrwdacn.findOne({
            where: {
                psrwaccn: obj.psrwaccn
            }, raw: true
        });

        if (account && !_.isEmpty(account.psrwpoid)) {
            // Get Transaction Belongs to Which Policy
            let policy = await psrwdpol.findOne({
                where: {
                    psrwpoid: account.psrwpoid
                }, raw: true
            });
            obj.vehicle = policy.psrwaveh && !_.isEmpty(policy.psrwaveh) ? policy.psrwaveh : "";
            obj.policy = policy.psrwpnum;
        } else {
            obj.vehicle = "";
            obj.policy = "";
        }

        // Check Account Product
        // let product = await psrwprdp.findOne({
        //     where: {
        //         psprdcde: account.psrwaprd
        //     }, raw: true, attributes: ['psprddsc']
        // });

        // Check Transaction Type
        let tx_code = await pstrnscd.findOne({
            where: {
                pstrnscd: obj.pstrxtcd
            }, raw: true, attributes: ['pstrndcr', 'pstrndsc', 'pstrnlds']
        });

        let trx_description = await format_transaction(obj, account.psrwaprd, member);

        newRows.push({
            type: account.psrwaprd,
            title: member.psmbrpln == "1" ? tx_code.pstrndsc : tx_code.pstrnlds,
            description: trx_description,
            // description: await description_mapping(account.psrwaprd, obj.pstrxtcd, req.user.psmbrpln),
            date: obj.pstrxdat,//await common.formatDate(obj.pstrxdat, "/"),
            amount: obj.pstrxamt,
            dcInd: tx_code.pstrndcr == 'CR' ? "C" : "D",
            policy_no: obj.policy ? obj.policy : "",
            veh_no: obj.vehicle ? obj.vehicle : ""
        });
    }

    return returnSuccess(200, { total: newRows.length, data: newRows }, res);

    // let count = 3;
    // if (count > 0) return returnSuccess(200, {
    //     total: count,
    //     data: [
    //         {
    //             type: "UC", // UC - Usage, DC - Drive, FC - Friend, SC - Steps, RD - Redemption
    //             description: "Drive Less, Pay Less !",
    //             date: "14/06/2023",
    //             amount: "20.00",
    //             dcInd: "C" // D - Debit (-Red), C - Credit (+Green)
    //         },
    //         {
    //             type: "DC", // UC - Usage, DC - Drive, FC - Friend, SC - Steps, RD - Redemption
    //             description: "Drive Safe, Earn More !",
    //             date: "14/06/2023",
    //             amount: "15.00",
    //             dcInd: "C" // D - Debit (-Red), C - Credit (+Green)
    //         },
    //         {
    //             type: "RD", // UC - Usage, DC - Drive, FC - Friend, SC - Steps, RD - Redemption
    //             description: "Premium Discount Redeemed",
    //             date: "13/06/2023",
    //             amount: "15.00",
    //             dcInd: "D" // D - Debit (-Red), C - Credit (+Green)
    //         }
    //     ],
    //     extra: { file: '', key: [''] }
    // }, res);
    // else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.pending_credits = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let SQL_count = "SELECT COUNT(*) as counter from psmbrprf where psmbruid in ( select psrwluid from psrwdmbr where psrwmuid not in ( select psrwmuid from psrwdpol )) and psmbrref = '" + req.user.psmbruid + "';"
    let SQL_search = "SELECT psmbruid, psmbreml, psmbrnme, createdAt, psmbrrfc, psmbrlnt, psmbrpic from psmbrprf where psmbruid in ( select psrwluid from psrwdmbr where psrwmuid not in ( select psrwmuid from psrwdpol )) and psmbrref = '" + req.user.psmbruid + "'";

    // Pagination
    let limit_offset = from != 0 ? "LIMIT " + from + ", " + limit : "LIMIT " + limit;
    SQL_search += " order by id asc";
    SQL_search += " " + limit_offset + ";";

    let count = await sequelize.query(SQL_count, { type: sequelize.QueryTypes.SELECT });
    count = count[0].counter;
    const rows = await sequelize.query(SQL_search, { type: sequelize.QueryTypes.SELECT });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];

        // Check if can send notification
        if (obj.psmbrlnt) {
            let last_notify = new Date(obj.psmbrlnt);
            last_notify.setHours(0, 0, 0, 0);
            let today = new Date();
            today.setHours(0, 0, 0, 0);
            if (Math.abs(last_notify.diff(today, 'month')) >= 1) {
                obj.notify = false
            } else obj.notify = true;
        } else obj.notify = false;

        // obj.createdAt = await common.formatDate(obj.createdAt, '/');
        newRows.push(obj);
    }

    if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: '', key: [''] } }, res);
    else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.notify_pending = async (req, res) => {
    const psmbruid = req.body.psmbruid;
    if (!psmbruid) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, 'NORECORDFOUND', res);
    if (member.psmbrref != req.user.psmbruid) return returnError(req, 500, "INVALIDAUTHORITY", res);
    else {
        let template = await psnotipf.findOne({
            where: {
                psnotcde: "GEN011",
                psnotchn: "PSH"
            }, raw: true
        });
        if (!template) return returnError(req, 400, { psnotcde: "NORECORDFOUND" }, res);

        let receivers = await common.formatReceiver(member.psmbrphn, "PSH");

        // Validate Push Notification Receiver  
        let strangers = receivers.not_found;
        let members_with_lang = receivers.members_lang;
        let toSend = await common.formatPushRecvContent(members_with_lang, template);
        await common.osSendPush(toSend, strangers, template.psnotcde, template.psmsptyp == 'ACTION' ? true : false, "SYS", "", "", template.psmsptyp, template.psmspstp, template.pskeybdy, template.psnotcat).catch(err => {
            console.log("Send Push Notification Error: ", err.response && err.response.data ? err.response.data : err.response);
        });

        return returnSuccessMessage(req, 200, "NOTIFICATIONSENT", res);
    }
}

exports.available_credits = async (req, res) => {
    let rewards_member = await psrwdmbr.findOne({
        where: {
            psrwluid: req.user.psmbruid
        }, raw: true
    });

    if (rewards_member) {
        let credits = [];
        let balance = await rewards_common.balance_inquiry_by_acc(rewards_member.psrwmuid);
        let account_types = await rewards_common.get_account_types();

        let grouped_balance = [];
        for (var i = 0; i < account_types.length; i++) {
            let type_balance = await rewards_common.balance_grouping_by_type(balance, account_types[i]);
            grouped_balance.push(type_balance);
        }

        let earned = 0;
        let raw_credits = 0;
        for (var i = 0; i < grouped_balance.length; i++) {
            let bal = grouped_balance[i];

            earned = parseFloat(earned) + parseFloat(bal.earned);
        }
        raw_credits = earned;
        earned = earned > 0 && !_.isNaN(earned) ? await common.formatDecimal(earned) : "0.00";

        return returnSuccess(200, {
            available_credits: earned,
            raw_credits
        }, res);
    } else {
        return returnSuccess(200, {
            available_credits: "0.00",
            raw_credits: 0
        }, res);
    }
}

function recent_transaction(reward_member, i2go_member, type, limit, from, earning_ind) { // Both Member should be Same Person's Reward Member & I2Go Member
    return new Promise(async (resolve, reject) => {
        let account_number = [];
        let cashable_total = 0;
        let non_cashable_total = 0;
        let policies = [];

        if (type == 'FC') {
            // Get FC Accounts
            let fc_account = await psrwdacn.findOne({
                where: {
                    psrwmuid: reward_member,
                    psrwaprd: "FC"
                }, raw: true
            });
            if (fc_account) account_number.push(fc_account.psrwaccn);
        } else {
            // Get This Member Associated Policy & Accounts
            let policy = await psrwdpol.findAll({
                where: {
                    [Op.or]: [
                        { psrwmuid: reward_member },
                        { psrwhoid: i2go_member }
                    ]
                }, raw: true
            });

            for (var i = 0; i < policy.length; i++) {
                let pol = policy[i];
                policies.push(pol.psrwpoid);

                let acc_option = {
                    psrwpoid: pol.psrwpoid,
                }

                if (type == 'A') {
                    acc_option.psrwaprd = {
                        [Op.ne]: "FC"
                    }
                } else if (type == 'C') {
                    // Cashable
                    let product_type = await rewards_common.get_product_by_type(true);
                    acc_option.psrwaprd = product_type;
                } else if (type == 'N') {
                    // Non-Cashable
                    let product_type = await rewards_common.get_product_by_type(false);
                    acc_option.psrwaprd = product_type;
                } else {
                    acc_option.psrwaprd = type;
                }

                let account = await psrwdacn.findAll({
                    where: acc_option, raw: true
                });

                for (var j = 0; j < account.length; j++) {
                    let acc = account[j];
                    account_number.push(acc.psrwaccn);

                    // if (type == 'C') cashable_total = cashable_total + parseFloat(acc.psrwacbl);
                    // else if (type == 'N') non_cashable_total = non_cashable_total + parseFloat(acc.psrwacbl);
                }
            }

            if (type == "A" || type == 'N') {
                // Get FC Accounts
                let fc_account = await psrwdacn.findOne({
                    where: {
                        psrwmuid: reward_member,
                        psrwaprd: "FC"
                    }, raw: true
                });
                if (fc_account) {
                    account_number.push(fc_account.psrwaccn);
                    // non_cashable_total = non_cashable_total + parseFloat(acc.psrwacbl);
                }
            }
        }

        let trx_option = {
            psrwaccn: account_number
        }

        if (earning_ind) {
            let unearned_trx = await pstrnscd.findAll({
                where: {
                    pstrnaf1: { [Op.ne]: 'UBL' }
                }, raw: true
            });

            let trx_code = [];
            for (var i = 0; i < unearned_trx.length; i++) {
                trx_code.push(unearned_trx[i].pstrnscd);
            }
            if (trx_code.length > 0)
                trx_option.pstrxtcd = trx_code;
        }

        // Get Transactions
        let transaction = await psrwdtrx.findAll({
            where: trx_option, raw: true, order: [['pstrxdat', 'DESC'], ['id', 'desc']],
            limit: parseInt(limit),
            offset: from,
        });

        if (type != 'C' && type != 'N')
            return resolve(transaction);
        else {
            // Get Cashable Balance
            let product_type = await rewards_common.get_product_by_type(true);
            let accounts = await psrwdacn.findAll({
                where: {
                    psrwpoid: policies,
                    psrwaprd: product_type
                }, raw: true, attributes: ['psrwacbl']
            })
            for (var i = 0; i < accounts.length; i++) {
                let acc = accounts[i];
                cashable_total = parseFloat(cashable_total) + parseFloat(acc.psrwacbl);
            }
            cashable_total = await common.formatDecimal(parseFloat(cashable_total));

            // Get NonCashable Balance
            product_type = await rewards_common.get_product_by_type(false);
            accounts = await psrwdacn.findAll({
                where: {
                    psrwpoid: policies,
                    psrwaprd: product_type
                }, raw: true, attributes: ['psrwacbl']
            })
            for (var i = 0; i < accounts.length; i++) {
                let acc = accounts[i];
                non_cashable_total = parseFloat(non_cashable_total) + parseFloat(acc.psrwacbl);
            }

            // Get Friend Balance (Non Cashable)
            let fc_account = await psrwdacn.findOne({
                where: {
                    psrwmuid: reward_member,
                    psrwaprd: "FC"
                }, raw: true
            });
            non_cashable_total = parseFloat(non_cashable_total) + parseFloat(fc_account.psrwacbl);
            non_cashable_total = await common.formatDecimal(parseFloat(non_cashable_total));

            // acc_option.psrwaprd = product_type;
            return resolve({ transaction, cashable_total, non_cashable_total });
        }
    })
}

function description_mapping(product, tc, pref_lang) {
    return new Promise(async (resolve, reject) => {
        let description = "";
        let remarks = await pstrnsrm.findOne({
            where: {
                pstrnscd: tc,
                psprdcde: product,
            }, raw: true
        });
        if (!remarks) return resolve("");

        if (!pref_lang) pref_lang = "1";
        if (pref_lang != "1") description = remarks.pssrmlds;
        else description = remarks.pssrmdsc;

        return resolve(description);
    })
}

function format_transaction(transaction, account_type, member) {
    return new Promise(async (resolve, reject) => {
        let product_configuration = await rewards_common.get_product_configuration(account_type, transaction.pstrxtcd);
        let trx_description = "";
        if (product_configuration) {
            trx_description = member.psmbrpln == "1" ? product_configuration.pssrmdsc : product_configuration.pssrmlds;

            // Check if Type is FC or Others
            if (account_type == 'FC' && transaction.pstrxean && !_.isEmpty(transaction.pstrxean)) {
                // Get Referee Name
                let referee_member = await psrwdmbr.findOne({
                    where: {
                        psrwmuid: transaction.pstrxean
                    }, raw: true
                });
                if (referee_member) trx_description = trx_description + " (" + referee_member.psrwmbnm.toUpperCase() + ")";
            } else {
                // Append Policy Number
                if (transaction.pstrxean && !_.isEmpty(transaction.pstrxean)) trx_description = trx_description + " (" + transaction.pstrxean + ")";
            }
        }
        return resolve(trx_description);
    });
}