const Validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validatePrnottrcInput(data, action) {
  if (!action) action = '';

  let errors = {};
  data.psusrunm = !isEmpty(data.psusrunm) ? data.psusrunm : '';
  data.pstrctyp = !isEmpty(data.pstrctyp) ? data.pstrctyp : '';
  data.pstrcphm = !isEmpty(data.pstrcphm) ? data.pstrcphm : '';
  data.psrsvsts = !isEmpty(data.psrsvsts) ? data.psrsvsts : 'Y';
  data.psapptkn = !isEmpty(data.psapptkn) ? data.psapptkn : "";

  if (action == 'A') {
    if (Validator.isEmpty(data.psusrunm)) {
      errors.psusrunm = "FIELDISREQUIRED";
    } else {
      if (data.psusrunm.length > 255) errors.psusrunm = 'INVALIDVALUELENGTH&255';
    }

  }

  if (Validator.isEmpty(data.pstrctyp)) {
    errors.pstrctyp = "FIELDISREQUIRED";
  } else {
    if (data.pstrctyp.length > 10) errors.pstrctyp = 'INVALIDVALUELENGTH&10';
  }

  if (!Validator.isEmpty(data.pstrcphm) &&
    (data.pstrcphm.length > 255)) errors.pstrcphm = 'INVALIDVALUELENGTH&255';


  // if (!Validator.isEmpty(data.psrsvsts) &&
  //   (data.psrsvsts.length > 1)) errors.psrsvsts = 'INVALIDVALUELENGTH&1';

  if (!Validator.isEmpty(data.psapptkn) &&
    (data.psapptkn.length > 50)) errors.psapptkn = 'INVALIDVALUELENGTH&50';


  return {
    errors,
    isValid: isEmpty(errors)
  }
};
