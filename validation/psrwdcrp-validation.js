const e = require("express");
const Validator = require("validator");
const isEmpty = require("./is-empty");

module.exports = function validatePsrwdcrpInput(data, action) {
  if (!action) action = "";

  let errors = {};
  data.psprdcde = !isEmpty(data.psprdcde) ? data.psprdcde : "";
  data.pspprsqn = !isEmpty(data.pspprsqn) ? data.pspprsqn : "";



  if (Validator.isEmpty("" + data.psprdcde)) {
    errors.psprdcde = "FIELDISREQUIRED";
  } else {
    if (data.psprdcde.length > 10) errors.psprdcde = "INVALIDVALUELENGTH&10";
  }

  if (!Validator.isEmpty(data.pspprsqn.toString())) {
    if (!isNaN(data.pspprsqn) && Number.isInteger(parseFloat(data.pspprsqn))) {
      data.pspprsqn = parseInt(data.pspprsqn, 10);
    } else {
      errors.pspprsqn = 'INVALIDDATAVALUE';
    }
  } else {
    errors.pspprsqn = "FIELDISREQUIRED";
  }
  return {
    errors,
    isValid: isEmpty(errors)
  }

}
