const Validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validateTaggingInput(data, type) {
  if (!type) type = '';
  let errors = {};

  data.pspolnum = !isEmpty(data.pspolnum) ? data.pspolnum : '';
  data.pstagtyp = !isEmpty(data.pstagtyp) ? data.pstagtyp : '';
  data.pstagrmk = !isEmpty(data.pstagrmk) ? data.pstagrmk : '';

  if (Validator.isEmpty(data.pspolnum)) {
    errors.pspolnum = "FIELDISREQUIRED";
  }

  if (Validator.isEmpty(data.pstagtyp)) {
    errors.pstagtyp = "FIELDISREQUIRED";
  }

  if (!Validator.isEmpty(data.pstagrmk)) {
    if (data.pstagrmk.length > 255) errors.pstagrmk = 'INVALIDVALUELENGTH&255';
  }

  return {
    errors,
    isValid: isEmpty(errors)
  }
};