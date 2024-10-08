const Validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validateApproveInput(data, type) {
  let errors = {};
  data.psrqtsts = !isEmpty(data.psrqtsts) ? data.psrqtsts : '';

  if (Validator.isEmpty(data.psrqtsts)) {
    errors.psrqtsts = "FIELDISREQUIRED";
  } else {
    if (data.psrqtsts != "APV" || data.psrqtsts != "REJ") errors.psrqtsts = 'INVALIDDATAVALUE';
    if (data.psrqtsts.length > 10) errors.psrqtsts = 'INVALIDVALUELENGTH&10';
  }

  return {
    errors,
    isValid: isEmpty(errors)
  }
};
