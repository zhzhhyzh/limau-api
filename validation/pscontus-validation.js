const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");
const { error } = require('pdf-lib');

module.exports = function validateContusInput(data, type) {
  let errors = {};
  data.psinqtyp = !isEmpty(data.psinqtyp) ? data.psinqtyp : '';
  data.psconuid = !isEmpty(data.psconuid) ? data.psconuid : '';
  data.psconnam = !isEmpty(data.psconnam) ? data.psconnam : '';
  data.psconeml = !isEmpty(data.psconeml) ? data.psconeml : '';
  data.psconphn = !isEmpty(data.psconphn) ? data.psconphn : '';
  data.psinqdat = !isEmpty(data.psinqdat) ? data.psinqdat : new Date();
  data.psconloc = !isEmpty(data.psconloc) ? data.psconloc : '';
  data.psconveh = !isEmpty(data.psconveh) ? data.psconveh : '';
  data.psresdat = !isEmpty(data.psresdat) ? data.psresdat : null;
  data.psconmsg = !isEmpty(data.psconmsg) ? data.psconmsg : '';
  data.psconrmk = !isEmpty(data.psconrmk) ? data.psconrmk : '';



  if (Validator.isEmpty(data.psinqtyp)) {
    errors.psinqtyp = "FIELDISREQUIRED";
  } else {
    if (data.psinqtyp.length > 50) errors.psinqtyp = 'INVALIDVALUELENGTH&50';
  }

  if (Validator.isEmpty(data.psconnam)) {
    errors.psconnam = "FIELDISREQUIRED";
  } else {
    if (data.psconnam.length > 255) errors.psconnam = 'INVALIDVALUELENGTH&255';
  }

  if (!Validator.isEmpty('' + data.psinqdat) && type == "C") {
    let newDate = new Date(data.psinqdat);
    if (!(newDate instanceof Date) || isNaN(newDate)) {
      errors.psinqdat = 'INVALIDDATAVALUE';
    }
  }
  if (Validator.isEmpty('' + data.psinqdat) && type == "C") {
    errors.psinqdat = "FIELDISREQUIRED";
  }

  if (Validator.isEmpty(data.psconeml)) {
    errors.psconeml = "FIELDISREQUIRED";
  } else {
    if (data.psconeml.length > 255) errors.psconeml = "INVALIDVALUELENGTH&255"
  }

  if (Validator.isEmpty(data.psconphn)) {
    errors.psconphn = "FIELDISREQUIRED";
  } else {
    if (data.psconphn.length > 30) errors.psconphn = "INVALIDVALUELENGTH&30"
  }

  if (!Validator.isEmpty('' + data.psresdat) && data.psresdat != null) {
    let newDate = new Date(data.psresdat);
    if (!(newDate instanceof Date) || isNaN(newDate)) {
      errors.psresdat = 'INVALIDDATAVALUE';
    }
  }


  if (data.psconveh.length > 100) errors.psconveh = 'INVALIDVALUELENGTH&100';
  if (data.psconloc.length > 100) errors.psconloc = 'INVALIDVALUELENGTH&100';



  return {
    errors,
    isValid: isEmpty(errors)
  }
};
