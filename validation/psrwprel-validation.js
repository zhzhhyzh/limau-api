const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");



module.exports = function validateRwprelInput(data, type) {
  let errors = {};
  data.psrwtrmt = !isEmpty('' + data.psrwtrmt) ? data.psrwtrmt : 0;
  data.psrwtrpt = !isEmpty(data.psrwtrpt) ? data.psrwtrpt : '';
  data.psrwtrpv = !isEmpty(data.psrwtrpv) ? data.psrwtrpv : '';
  data.psrwtrcv = !isEmpty('' + data.psrwtrcv) ? data.psrwtrcv : 0;
 
  if (_.isNaN(data.psrwtrmt)) errors.psrwtrmt = "INVALIDDATAVALUE";
  else if (data.psrwtrmt <= 0) {
    errors.psrwtrmt = "FIELDISREQUIRED";
  } else if (data.psrwtrmt > 9999999999999.99) errors.psprcxpa = "Value cannot over than 9999999999999.99";

  if (Validator.isEmpty(data.psrwtrpt)) {
    errors.psrwtrpt = "FIELDISREQUIRED";
  } else {
    if (data.psrwtrpt.length > 10) errors.psrwtrpt = 'INVALIDVALUELENGTH&10';
  }

  if (Validator.isEmpty(data.psrwtrpv)) {
    errors.psrwtrpv = "FIELDISREQUIRED";
  } else {
    if (data.psrwtrpv.length > 10) errors.psrwtrpv = 'INVALIDVALUELENGTH&10';
  }


  if (_.isNaN(data.psrwtrcv)) errors.psrwtrcv = "INVALIDDATAVALUE";
  else if (data.psrwtrcv > 9999999999999.99) errors.psrwtrcv = "Value cannot over than 9999999999999.99";

  return {
    errors,
    isValid: isEmpty(errors)
  }
};
