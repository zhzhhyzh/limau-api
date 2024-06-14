const Validator = require("validator");
const isEmpty = require("./is-empty");

module.exports = function validatePsmbrvehInput(data, type) {
  let errors = {};
  data.psrwmuid = !isEmpty(data.psrwmuid) ? data.psrwmuid : "";
  data.newRequestNo = !isEmpty("" + data.newRequestNo) ? data.newRequestNo : "";

  if (Validator.isEmpty(""+data.newRequestNo)) {
    errors.newRequestNo = "FIELDISREQUIRED";
  } else {
    if (isNaN(data.newRequestNo)) errors.newRequestNo = "INVALIDDATAVALUE";
  }
  if (Validator.isEmpty(data.psrwmuid)) {
    errors.psrwmuid = "FIELDISREQUIRED";
  } else {
    // if (data.pstrxref.length > 100) errors.pstrxref = "INVALIDVALUELENGTH&100";
  }

  return {
    errors,
    isValid: isEmpty(errors),
  };
};
