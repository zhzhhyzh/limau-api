const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");

module.exports = function validateWtcmapInput(data, type) {
  let errors = {};
  data.pswthcde = !isEmpty(data.pswthcde) ? data.pswthcde : '';
  data.psdescen = !isEmpty(data.psdescen) ? data.psdescen : '';
  data.psdesccn = !isEmpty(data.psdesccn) ? data.psdesccn : '';
  data.psdescmy = !isEmpty(data.psdescmy) ? data.psdescmy : '';
  data.pswthocd = !isEmpty(data.pswthocd) ? data.pswthocd : '';



  if (Validator.isEmpty(data.pswthcde)) {
    errors.pswthcde = "FIELDISREQUIRED";
  } else {
    if (data.pswthcde.length > 10) errors.pswthcde = 'INVALIDVALUELENGTH&10';
  }

  if (Validator.isEmpty(data.pswthocd)) {
    errors.pswthocd = "FIELDISREQUIRED";
  } else {
    if (data.pswthocd.length > 255) errors.pswthocd = 'INVALIDVALUELENGTH&255';
  }

  if (Validator.isEmpty(data.psdescen)) {
    errors.psdescen = "FIELDISREQUIRED";
  } else {
    if (data.psdescen.length > 255) errors.psdescen = 'INVALIDVALUELENGTH&255';
  }



  if (data.psdesccn.length > 255) errors.psdesccn = 'INVALIDVALUELENGTH&255';
  if (data.psdescmy.length > 255) errors.psdescmy = 'INVALIDVALUELENGTH&255';



  return {
    errors,
    isValid: isEmpty(errors)
  }
};
