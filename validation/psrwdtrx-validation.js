const Validator = require("validator");
const isEmpty = require("./is-empty");

module.exports = function validateRwdstpInput(data, type) {
  let errors = {};
  data.psrwaccn = !isEmpty(data.psrwaccn) ? data.psrwaccn : "";
  data.pstrxdat = !isEmpty("" + data.pstrxdat) ? data.pstrxdat : "";
  data.pstrxtcd = !isEmpty(data.pstrxtcd) ? data.pstrxtcd : "";
  data.pstrxamt = !isEmpty("" + data.pstrxamt) ? data.pstrxamt : "";
  // data.psrwpoid = !isEmpty(data.psrwpoid) ? data.psrwpoid : "";
  data.pstrxrmk = !isEmpty(data.pstrxrmk) ? data.pstrxrmk : "";
  data.pstrxref = !isEmpty(data.pstrxref) ? data.pstrxref : "";
  data.pstrxexp = !isEmpty("" + data.pstrxexp) ? data.pstrxexp : "";

  if (Validator.isEmpty(data.psrwaccn)) {
    errors.psrwaccn = "FIELDISREQUIRED";
  } else {
    if (data.psrwaccn.length > 100) errors.psrwaccn = "INVALIDVALUELENGTH&100";
  }

  if (Validator.isEmpty(data.pstrxtcd)) {
    errors.pstrxtcd = "FIELDISREQUIRED";
  } else {
    if (data.pstrxtcd.length > 10) errors.pstrxtcd = "INVALIDVALUELENGTH&10";
  }

  if (!Validator.isEmpty("" + data.pstrxdat) && data.pstrxdat != null) {
    // Validate it is a valid date
    let newDate = new Date(data.pstrxdat);
    if (!(newDate instanceof Date) || isNaN(newDate)) {
      errors.pstrxdat = "INVALIDDATAVALUE";
    }
    // else {

    //   let startDate = new Date(data.psprdefd);
    //   let endDate = new Date(data.psprdexp);

    //   if (startDate > endDate) {
    //     errors.psprdefd = 'Effective Date cannot be after Expiry Date';
    //     errors.psprdexp = 'Expiry Date cannot be before Effective Date';
    //   }
    // }
  }
  //   else {
  //     data.psprdexp = null;
  //   }

  if (!Validator.isEmpty("" + data.pstrxexp) && data.pstrxexp != null) {
    // Validate it is a valid date
    let newDate = new Date(data.pstrxexp);
    if (!(newDate instanceof Date) || isNaN(newDate)) {
      errors.pstrxexp = "INVALIDDATAVALUE";
    }
    else {

      let startDate = new Date(data.pstrxdat);
      let endDate = new Date(data.pstrxexp);

      if (startDate > endDate) {
        errors.pstrxdat = 'Transaction Date cannot be after Expiry Date';
        errors.pstrxexp = 'Expiry Date cannot be before Transaction Date';
      }
    }
  }
    else {
      data.pstrxexp = null;
    }
  if (Validator.isEmpty(""+data.pstrxamt)) {
    errors.pstrxamt = "FIELDISREQUIRED";
  } else {
    if (isNaN(data.pstrxamt)) errors.pstrxamt = "INVALIDDATAVALUE";
  }
  // if (Validator.isEmpty(data.pstrxref)) {
  //   errors.pstrxref = "FIELDISREQUIRED";
  // } else {
  //   if (data.pstrxref.length > 100) errors.pstrxref = "INVALIDVALUELENGTH&100";
  // }
  // if (Validator.isEmpty(data.psrwpoid)) {
  //   errors.psrwpoid = "FIELDISREQUIRED";
  // } else {
  //   if (data.psrwpoid.length > 100) errors.psrwpoid = "INVALIDVALUELENGTH&100";
  // }

  return {
    errors,
    isValid: isEmpty(errors),
  };
};
