// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");
const fs = require('fs');
const FormData = require('form-data');

// Table File
const psmbrprf = db.psmbrprf;
const psdocmas = db.psdocmas;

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

exports.updateRisk = async (req, res) => {
  let errorObj = {};
  if (!req.body.partner) errorObj.partner = "FIELDISREQUIRED";
  if (!req.body.riskCategory) errorObj.riskCategory = "FIELDISREQUIRED";

  if (!_.isEmpty(errorObj)) {
    return returnError(req, 400, errorObj, res);
  }

  // let member = await psmbrprf.findOne({
  //   where: {
  //     psmbruid: req.user.psmbruid,
  //   },
  //   raw: true,
  // });
  // if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    //Authorization: "i2go-id " + member.psmbrptk,
  };

  let update_risk_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_update_risk.url;

  let body = {
    partner: req.body.partner,
    riskCategory: req.body.riskCategory
  }

  await common
    .postAPI(update_risk_url, body, headers_i2go, req.user.psmbruid, "C")
    .then((result) => {
      if (result) {
        return returnSuccess(200, result, res);
      } else {
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      }
    })
    .catch((err) => {
      console.log(
        "Update Risk Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return returnError(req, 500, "I2GORISKERROR", res);
    });
}