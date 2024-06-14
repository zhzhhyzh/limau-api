const Validator = require("validator");
const isEmpty = require("./is-empty");

module.exports = function validatePsemldtlInput(data, type) {
  let errors = {};
  data.psemladr = !isEmpty(data.psemladr) ? data.psemladr : "";
  data.psemlsts = !isEmpty(data.psemlsts) ? data.psemlsts : "";
  //   data.psemlstd = !isEmpty(data.psemlstd) ? data.psemlstd : '';
  data.psemlamb = !isEmpty(data.psemlamb) ? data.psemlamb : "";
  data.psemlmbn = !isEmpty(data.psemlmbn) ? data.psemlmbn : "";

  if (Validator.isEmpty(data.psemladr)) {
    errors.psemladr = "FIELDISREQUIRED";
  } else {
    if (data.psemladr.length > 100) errors.psemladr = "INVALIDVALUELENGTH&100";
  }

  if (type === "C") {
    if (Validator.isEmpty(data.psemlsts)) {
      errors.psemlsts = "FIELDISREQUIRED";
    } else {
      if (data.psemlsts.length > 1) errors.psemlsts = "INVALIDVALUELENGTH&1";
    }
  }

  // if (Validator.isEmpty(data.psemlamb)) {
  //   errors.psemlamb = "FIELDISREQUIRED";
  // } else {
  //   if (data.psemlamb.length > 1) errors.psemlamb = "INVALIDVALUELENGTH&1";
  // }

  // if (Validator.isEmpty(data.psemlmbn)) {
  //   // errors.pschnapk = "FIELDISREQUIRED";
  // } else {
  //   if (data.psemlmbn.length > 255) errors.psemlmbn = "INVALIDVALUELENGTH&255";
  // }
  return {
    errors,
    isValid: isEmpty(errors),
  };
};
