// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");

// Table File
const psrwprcp = db.psrwprcp;
const psafbpar = db.psafbpar;
const psmbrveh = db.psmbrveh;
const psmbrprc = db.psmbrprc;
const psrwprel = db.psrwprel;
const psmbrprf = db.psmbrprf;

// const psrwvchr = db.psrwvchr;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const vehicle_common = require("../common/vehicle-common");

// Input Validation

// Constant
const i2goConfig = require('../constant/i2goConfig');

exports.apply_code = async (req, res) => {
    let promo_code = req.body.promo_code ? req.body.promo_code : "";
    let order_id = req.body.order_id ? req.body.order_id : "";
    if (!promo_code || _.isEmpty(promo_code)) return returnError(req, 400, { promo_code: "FIELDISREQUIRED" }, res);
    if (!order_id || _.isEmpty(order_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    promo_code = await psrwprcp.findOne({
        where: {
            psprccde: promo_code
        }, raw: true
    });

    if (!promo_code) return returnError(req, 500, "PROMOCODENOTFOUND", res);
    else {
        // Check Order
        let order = await psmbrveh.findOne({
            where: {
                psmbriid: order_id,
                psmbruid: req.user.psmbruid
            }, raw: true, attributes: ['psmbriid']
        });
        if (!order) return returnError(req, 500, "INVALIDQUOT", res);
        else {
            if (promo_code.psprcexp && !_.isEmpty('' + promo_code.psprcexp)) {
                if (new Date(promo_code.psprcexp).getTime() < new Date().getTime()) return returnError(req, 400, { promo_code: "PROMOCODEEXPIRED" }, res);
            }
            if (new Date(promo_code.psprcefd).getTime() > new Date().getTime()) return returnError(req, 400, { promo_code: "INVALIDPROMOCODE" }, res);

            // Get Policy ID
            let get_quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
            get_quotation_url = get_quotation_url.replace("{{incompleteOrderID}}", order.psmbriid);
            let quotation = await common.getAPI(get_quotation_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
                console.log("Get Activity ID Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });
            if (!quotation || _.isEmpty(quotation)) return returnError(req, 500, "INVALIDQUOT", res);

            // Get Price
            let get_pricing_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_quotation_price.url;
            get_pricing_url = get_pricing_url.replace("{{incompleteOrderID}}", order.psmbriid);
            let pricing = await common.getAPI(get_pricing_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
                console.log("Get Pricing Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });
            if (!pricing || _.isEmpty(pricing)) return returnError(req, 500, "INVALIDQUOT", res);

            // let vehicle = quotation.items[0].attributes;

            // Check if it is additional perils & quotation added the item
            let affect_balance = await psafbpar.findOne({
                where: {
                    psafbcde: promo_code.psprcbin
                }, raw: true
            });
            if (!affect_balance) {
                console.log("Affect Balance Not Found");
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            }

            let premium_balance = await psafbpar.findOne({
                where: {
                    psafbcde: "P"
                }, raw: true
            });
            if (!premium_balance) {
                console.log("Premium Balance Not Found");
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            }

            // } else if (affect_balance.psafbtyp != "P") {
            //     let valid = false;
            //     let check_attr = false;
            //     switch (affect_balance.psafbcde) {
            //         case "I":
            //             // Check if Ice have
            //             check_attr = await vehicle_common.getVehicle_field(vehicle, "ice_bundled_benefits", false);
            //             if (check_attr) valid = true;
            //             break;
            //         case "S":
            //             // Check if Special Perils have
            //             check_attr = await vehicle_common.getVehicle_field(vehicle, "special_perils", false);
            //             if (check_attr) valid = true;
            //             break;
            //         case "T":
            //             // Check if Unlimited Towing have
            //             check_attr = await vehicle_common.getVehicle_field(vehicle, "roadside_assistance_unlimited", false);
            //             if (check_attr) valid = true;
            //             break;
            //         case "W":
            //             // Check if Windscreen have
            //             check_attr = await vehicle_common.getVehicle_field(vehicle, "windscreen", false);
            //             if (check_attr) valid = true;
            //             break;
            //         case "G":
            //             // Check if GAP have
            //             check_attr = await vehicle_common.getVehicle_field(vehicle, "gap_coverage", false);
            //             if (check_attr) valid = true;
            //             break;
            //         default:
            //             break;
            //     }
            //     if (!valid) return returnError(req, 400, { promo_code: "PROMOCODETERMS" }, res);
            // }

            // Find if customer have any active policy before
            let existing = await psmbrveh.findOne({
                where: {
                    psmbruid: req.user.psmbruid,
                    psvehpol: {
                        [Op.ne]: ""
                    }
                }, raw: true
            });

            // Check Audience Eligibility
            if (promo_code.psprcaud == "N") {
                if (existing) return returnError(req, 400, { promo_code: "PROMOCODETERMS" }, res);
            } else if (promo_code.psprcaud == "E") {
                if (!existing) return returnError(req, 400, { promo_code: "PROMOCODETERMS" }, res);
            }

            // Check Claimable
            let premium_amount = 0;
            let premium_pricing = "";
            if (quotation.recurrenceScheme == 'Yearly') {
                premium_pricing = pricing.yearly;
            } else {
                premium_pricing = pricing.monthly;
            }
            let check_exist = premium_pricing.hasOwnProperty(premium_balance.psafbtyp);
            if (check_exist)
                premium_amount = premium_pricing[premium_balance.psafbtyp];

            let claimable = await common.checkPromoCodeEligibility(promo_code, premium_amount);
            if (claimable) {
                // Check Claimable Amount
                let eligibility = await psrwprel.findAll({
                    where: {
                        psprccde: promo_code.psprccde,
                        psrwtrmt: {
                            [Op.gte]: premium_amount
                        }
                    }, raw: true, order: [['psrwtrmt', 'ASC']], limit: 1
                });

                let eligible_amount = 0;
                if (eligibility.length > 0) {
                    eligibility = eligibility[0];
                    eligible_amount = await calculate_eligible_amount(eligibility, pricing, quotation.recurrenceScheme, affect_balance);
                    if (eligible_amount == 0) return returnError(req, 400, { promo_code: "PROMOCODETERMS" }, res);
                    // if (eligibility.psrwtrpt == 'P') {
                    //     let perc_amount = premium_amount * eligibility.psrwtrpv;
                    //     if (perc_amount > eligibility.psrwtrcv) eligible_amount = eligibility.psrwtrcv;
                    //     else eligible_amount = perc_amount;
                    // } else eligible_amount = eligibility.psrwtrpv

                    // Earmark Promo Code
                    let reference = uuidv4();

                    // Check Previously redeemed on same order
                    let dup_check = await psmbrprc.findOne({
                        where: {
                            psmbruid: req.user.psmbruid,
                            psprcqid: order_id,
                        }, raw: true
                    });
                    if (dup_check) {
                        await psmbrprc.update({
                            psprcref: reference,
                            psprcram: eligible_amount,
                            psprccde: promo_code.psprccde,
                        }, {
                            where: {
                                id: dup_check.id
                            }
                        });
                    } else {
                        await psmbrprc.create({
                            psmbruid: req.user.psmbruid,
                            psprccde: promo_code.psprccde,
                            psprcref: reference,
                            psprcqid: order_id,
                            psprcram: eligible_amount,
                        })
                    }

                    // Check Balance
                    let pop_message = "";
                    let forfeited_amount = "0.00";
                    let to_compare_amount = 0;
                    if (quotation.recurrenceScheme == ' Yearly') to_compare_amount = premium_pricing.total_payable
                    else to_compare_amount = premium_pricing.firstMonth;

                    if (eligible_amount > to_compare_amount) {
                        forfeited_amount = eligible_amount - to_compare_amount;

                        let template = await common.getTemplateInformation("POL068", "EML");
                        pop_message = await common.formatTemplate(template, member.psmbrpln, { Amount: forfeited_amount });

                        if (!pop_message || _.isEmpty(pop_message)) {
                            pop_message = await common.formatTemplateMultiLingual(req, template, false);
                            pop_message = pop_message.messages && pop_message.messages.length > 0 ? pop_message.messages[0] : "";
                            pop_message = pop_message.replace("{{Amount}}", forfeited_amount);
                        } else pop_message = pop_message.msg
                    }

                    let resp = {
                        balance: promo_code.psprcbin,
                        balanceTitle: affect_balance.psafbdsc,
                        amount: eligible_amount && eligible_amount > 0 ? await common.formatDecimal(eligible_amount) : "0.00",
                        pCode_reference: reference,
                        popup_message: pop_message,
                        forfeited_amount: forfeited_amount
                    }
                    return returnSuccess(200, resp, res);
                } else return returnError(req, 500, "INVALIDPROMOCODE", res);
            } else return returnError(req, 500, "INVALIDPROMOCODE", res);
        }
    }
}

function calculate_eligible_amount(eligibility, pricing, payment_scheme, affect_balance) {
    return new Promise(async (resolve, reject) => {
        if (payment_scheme == 'Yearly') pricing = pricing.yearly;
        else pricing = pricing.monthly;

        let check_exist = false;
        if (!affect_balance) {
            return resolve(0);
        } else {
            // Check if Quotation opted for the perils
            if (affect_balance.psafbcde != 'P') {
                pricing = pricing.benefits;
            }
            check_exist = pricing.hasOwnProperty(affect_balance.psafbtyp);

            if (check_exist) {
                let affect_amount = pricing[affect_balance.psafbtyp];
                if (affect_amount <= 0) return resolve(0);
                else {
                    // Check Eligible Amount
                    if (eligibility.psrwtrpt == 'P') {
                        let perc_amount = affect_amount * (eligibility.psrwtrpv / 100);
                        if (perc_amount > eligibility.psrwtrcv) affect_amount = eligibility.psrwtrcv;
                        else affect_amount = perc_amount;
                    } else
                        affect_amount = affect_amount > eligibility.psrwtrpv ? affect_amount : eligibility.psrwtrpv;

                    return resolve(affect_amount);
                }
            } else return resolve(0)
        }
    })
}