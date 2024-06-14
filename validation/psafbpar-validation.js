const Validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validateAfbparInput(data, type) {
  let errors = {};
  data.psafbcde  = !isEmpty(data.psafbcde) ? data.psafbcde : '';
  data.psafbdsc  = !isEmpty(data.psafbdsc) ? data.psafbdsc : '';
  data.psafblds  = !isEmpty(data.psafblds) ? data.psafblds : '';
  data.psafbtyp  = !isEmpty(data.psafbtyp) ? data.psafbtyp : '';


  if (Validator.isEmpty(data.psafbcde)) {
    errors.psafbcde = "FIELDISREQUIRED";
  } else {
    if (data.psafbcde.length > 10) errors.psafbcde = 'INVALIDVALUELENGTH&10';
  }

  if (Validator.isEmpty(data.psafbdsc)) {
    errors.psafbdsc = "FIELDISREQUIRED";
  } else {
    if (data.psafbdsc.length > 255) errors.psafbdsc = 'INVALIDVALUELENGTH&255';
  }

  if (data.psafblds.length > 255) errors.psafblds = 'INVALIDVALUELENGTH&255';
  
  if (data.psafbtyp.length > 255) errors.psafblds = 'INVALIDVALUELENGTH&255';
  
  return {
    errors,
    isValid: isEmpty(errors)
  }
};
