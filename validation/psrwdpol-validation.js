const e = require("express");
const Validator = require("validator");
const isEmpty = require("./is-empty");
const _ = require("lodash");

module.exports = function validatePsmbrprfInput(data, action) {
  if (!action) action = "";

  let errors = {};
  data.psrwmuid = !isEmpty(data.psrwmuid) ? data.psrwmuid : "";
  data.psrwpoid = !isEmpty(data.psrwpoid) ? data.psrwpoid : "";
  data.psrwpnum = !isEmpty(data.psrwpnum) ? data.psrwpnum : "";
  data.psrwduid = !isEmpty(data.psrwduid) ? data.psrwduid : "";
  data.psrwhoid = !isEmpty(data.psrwhoid) ? data.psrwhoid : "";
  data.psrwaveh = !isEmpty(data.psrwaveh) ? data.psrwaveh : "";
  data.psrwachn = !isEmpty(data.psrwachn) ? data.psrwachn : "";
  data.psrwptyp = !isEmpty(data.psrwptyp) ? data.psrwptyp : "";
  data.psrwpsts = !isEmpty(data.psrwpsts) ? data.psrwpsts : "";
 
  data.id = !isEmpty("" + data.id) ? data.id : "";

  if (Validator.isEmpty("" + data.id) && action != "A") {
    errors.id = "FIELDISREQUIRED";
  }
  if (Validator.isEmpty(data.psrwmuid)) {
    errors.psrwmuid = "FIELDISREQUIRED";
  } else if (data.psrwmuid.length > 50)
    errors.psrwmbnm = "INVALIDVALUELENGTH&50";
  if (Validator.isEmpty(data.psrwpoid)) {
    errors.psrwpoid = "FIELDISREQUIRED";
  } else if (data.psrwpoid.length > 100)
    errors.psrwpoid = "INVALIDVALUELENGTH&100";
  if (Validator.isEmpty(data.psrwduid)) {
    errors.psrwduid = "FIELDISREQUIRED";
  } else if (data.psrwduid.length > 50)
    errors.psrwduid  = "INVALIDVALUELENGTH&50";
  if (Validator.isEmpty(data.psrwhoid)) {
    errors.psrwhoid = "FIELDISREQUIRED";
  } else if (data.psrwhoid.length > 50)
    errors.psrwhoid = "INVALIDVALUELENGTH&50";
  
  if (Validator.isEmpty(data.psrwaveh)) {
    errors.psrwaveh = "FIELDISREQUIRED";
  } else if (data.psrwaveh.length > 50)
    errors.psrwaveh = "INVALIDVALUELENGTH&50";
  
  if (Validator.isEmpty(data.psrwachn)) {
    errors.psrwachn = "FIELDISREQUIRED";
  } else if (data.psrwachn.length > 100)
    errors.psrwachn = "INVALIDVALUELENGTH&100";
  
  if (Validator.isEmpty(data.psrwptyp)) {
    errors.psrwptyp = "FIELDISREQUIRED";
  } else if (data.psrwptyp.length > 10)
    errors.psrwptyp = "INVALIDVALUELENGTH&10";
  
    if (Validator.isEmpty(data.psrwpsts)) {
      errors.psrwpsts = "FIELDISREQUIRED";
    } else if (data.psrwpsts.length > 10)
      errors.psrwpsts = "INVALIDVALUELENGTH&10";
    

  return {
    errors,
    isValid: isEmpty(errors),
  };
};
