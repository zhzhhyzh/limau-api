const Validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validateRwdstpInput(data, type) {
  let errors = {};
  data.psstpscr = !isEmpty(data.psstpscr) ? data.psstpscr : '';
  data.psstpcrr = !isEmpty('' + data.psstpcrr) ? data.psstpcrr : '';
  data.psstpdsc = !isEmpty(data.psstpdsc) ? data.psstpdsc : '';
  // data.psstplds = !isEmpty(data.psstplds) ? data.psstplds : '';

  if (Validator.isEmpty(data.psstpscr)) {
    errors.psstpscr = "FIELDISREQUIRED";
  } else {
    if (data.psstpscr.length > 10) errors.psstpscr = 'INVALIDVALUELENGTH&10';
  }


  if (Validator.isEmpty(data.psstpdsc)) {
    errors.psstpdsc = "FIELDISREQUIRED";
  } else {
    if (data.psstpdsc.length > 255) errors.psstpdsc = 'INVALIDVALUELENGTH&255';
  }
  


  // if (data.psstpcrr > 1) errors.psstpcrr = "Value cannot over than 0.99999";
  // if (data.psstpcrr < 0) errors.psstpcrr = "Value cannot below than 0";
  if (data.psstpcrr > 100) errors.psstpcrr = "Value cannot over than 100";

  return {
    errors,
    isValid: isEmpty(errors)
  }
};
