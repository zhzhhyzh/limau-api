// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const psmbrprf = db.psmbrprf;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');

// Constant
const chatbotConfig = require("../constant/chatbotConfig");

// Input Validation

exports.generate = async (req, res) => {
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });

    const headers_cb = {
        ClientId: chatbotConfig.cb_clientId,
        ClientAccessToken: chatbotConfig.cb_accessToken
    }

    const postData_cb = {
        "user_identifier": member.psmbruid,
        "validity_period_in_seconds": 1800000, // 30 minutes
        "profile": {
            "full_name": member.psmbrnme,
            "email": member.psmbreml,
            "phone_number": member.psmbrphn,
            "mobile_app_platform ": req.body.os && !_.isEmpty(req.body.os) ? req.body.os : "android"
        }
    }

    await common.postAPI(chatbotConfig.cb_base_URL + chatbotConfig.cb_gen_session, postData_cb, headers_cb, member.psmbruid, "C").then((resp) => {
        return returnSuccess(200, resp.data, res);
    }).catch(err => {
        console.log("Initiate Chatbot Error", err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    })
}

exports.retrieve = async (req, res) => {

}