// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const psmbrprf = db.psmbrprf;

// Common Function
const Op = db.Sequelize.Op;
const sequelize = db.Sequelize;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");

// Input Validation

// Constant
const i2goConfig = require("../constant/i2goConfig");

exports.payment_history = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid
    }, raw: true
  });

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let payment_history_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_payment_history_byUser.url;
  payment_history_url = payment_history_url.replace("{{user}}", member.psmbruid);

  let payment_history = await common.getAPI(payment_history_url, {}, headers_i2go, req.user.psmbruid, 'C', true).catch(err => {
    console.log(
      "Get Payment History Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });

  let newRows = [];
  if (payment_history.payments.length > 0) {
    for (var i = 0; i < payment_history.length; i++) {
      let obj = payment_history[i];

      let payment_date = await common.formatDateTime(obj.paidAt, "24");
      let payment_amount = await common.formatDecimal(obj.amount);
      let policy_number = obj.policyNumber;
      let payment_type = obj.paymentType;
      let payment_status = obj.status;

      newRows.push({
        policy_number, payment_type, payment_date, payment_amount, payment_status, payment_method: obj.paymentMethod
      });
    }
  }

  return returnSuccess(200, { data: newRows }, res);
}

exports.upcoming_payment = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid
    }, raw: true
  });

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let upcoming_payment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_upcoming_payment.url;
  upcoming_payment_url = upcoming_payment_url.replace("{{user}}", member.psmbruid);

  let upcoming_payment = await common.getAPI(upcoming_payment_url, {}, headers_i2go, req.user.psmbruid, 'C', true).catch(err => {
    console.log(
      "Get Upcoming Payment Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });

  let newRows = [];
  upcoming_payment = upcoming_payment.payments;
  if (upcoming_payment.payments.length > 0) {
    for (var i = 0; i < upcoming_payment.length; i++) {
      let obj = upcoming_payment[i];

      // obj.payment_date = await common.formatDateTime(obj.paidAt, "24");
      let payment_amount = await common.formatDecimal(obj.amount);
      let remaining_term = parseInt(obj.remaining_term);
      let policy_number = obj.policyNumber;
      let remaining_balance = parseFloat(obj.amount) * parseInt(obj.remaining_term);

      newRows.push({ payment_amount, remaining_term, policy_number, remaining_balance });
    }
  }

  return returnSuccess(200, { data: newRows }, res);
}