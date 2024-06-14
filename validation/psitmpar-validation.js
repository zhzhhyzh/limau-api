const e = require('express');
const Validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validatePsitmparInput(data, type) {
  let errors = {};
  data.pspricde = !isEmpty(data.pspricde) ? data.pspricde : '';
  data.psitmcde = !isEmpty(data.psitmcde) ? data.psitmcde : '';
  data.psitmdsc = !isEmpty(data.psitmdsc) ? data.psitmdsc : '';
  data.psitmlds = !isEmpty(data.psitmlds) ? data.psitmlds : '';
  data.psitmrmk = !isEmpty(data.psitmrmk) ? data.psitmrmk : '';
  data.psitmlrm = !isEmpty(data.psitmlrm) ? data.psitmlrm : '';
  data.psitmsts = !isEmpty(data.psitmsts) ? data.psitmsts : 'Y';

  if (type == "C") {
    if (Validator.isEmpty(data.psitmsts)) errors.psitmsts = "FIELDISREQUIRED";
  }

  if (Validator.isEmpty(data.pspricde)) errors.pspricde = "FIELDISREQUIRED";
  if (data.pspricde.length > 10) errors.pspricde = "INVALIDVALUELENGTH&10";

  if (Validator.isEmpty(data.psitmcde)) {
    errors.psitmcde = "FIELDISREQUIRED";
  } else if (data.psitmcde.length > 10) errors.psitmcde = "INVALIDVALUELENGTH&10";

  if (Validator.isEmpty(data.psitmdsc)) {
    errors.psitmdsc = "FIELDISREQUIRED";
  } else if (data.psitmdsc.length > 255) errors.psitmdsc = "INVALIDVALUELENGTH&255";


  if (data.psitmlds.length > 255) errors.psitmlds = "INVALIDVALUELENGTH&255";
  // if (!Validator.isEmpty(data.psitmsts) && data.psitmsts > 1) errors.psitmlds = "INVALIDVALUELENGTH&1"; 

  return {
    errors,
    isValid: isEmpty(errors)
  }
};
