const e = require("express");
const Validator = require("validator");
const isEmpty = require("./is-empty");
const _ = require("lodash");

module.exports = function validatePsmbrprfInput(data, action) {
  if (!action) action = "";

  let errors = {};
  data.psrwmrid = !isEmpty(data.psrwmrid) ? data.psrwmrid : "";
  data.psrwmbnm = !isEmpty(data.psrwmbnm) ? data.psrwmbnm : "";
  data.psrwmphn = !isEmpty(data.psrwmphn) ? data.psrwmphn : "";
  data.psrwmeml = !isEmpty(data.psrwmeml) ? data.psrwmeml : "";
  data.psrwluid = !isEmpty(data.psrwluid) ? data.psrwluid : "";
  data.psrwpuid = !isEmpty(data.psrwpuid) ? data.psrwpuid : "";
 
  data.id = !isEmpty("" + data.id) ? data.id : "";

  if (Validator.isEmpty("" + data.id) && action != "A") {
    errors.id = "FIELDISREQUIRED";
  }
  if (data.psrwmrid.length > 50) errors.psrwmrid = "INVALIDVALUELENGTH&50";
  if (Validator.isEmpty(data.psrwmbnm)) {
    errors.psrwmbnm = "FIELDISREQUIRED";
  } else if (data.psrwmbnm.length > 150)
    errors.psrwmbnm = "INVALIDVALUELENGTH&150";
  if (Validator.isEmpty(data.psrwmphn)) {
    errors.psrwmphn = "FIELDISREQUIRED";
  } else if (data.psrwmphn.length > 255)
    errors.psrwmphn = "INVALIDVALUELENGTH&255";
  if (Validator.isEmpty(data.psrwmeml)&&action=="A") {
    errors.psrwmeml = "FIELDISREQUIRED";
  } else if (data.psrwmeml.length > 255)
    errors.psrwmeml  = "INVALIDVALUELENGTH&255";
  if (Validator.isEmpty(data.psrwluid)&&action=="A") {
    errors.psrwluid = "FIELDISREQUIRED";
  } else if (data.psrwluid.length > 255)
    errors.psrwluid = "INVALIDVALUELENGTH&255";
  
    if (data.psrwpuid.length > 255) errors.psrwpuid = "INVALIDVALUELENGTH&255";

  return {
    errors,
    isValid: isEmpty(errors),
  };
};
