const e = require("express");
const Validator = require("validator");
const isEmpty = require("./is-empty");

module.exports = function validatePswebmasInput(data, action) {
  if (!action) action = "";

  let errors = {};
  data.pscomuid = !isEmpty(data.pscomuid) ? data.pscomuid : "";
  data.pswebnme = !isEmpty(data.pswebnme) ? data.pswebnme : "";
  data.psweblnm = !isEmpty(data.psweblnm) ? data.psweblnm : "";
  data.pswebdsc = !isEmpty(data.pswebdsc) ? data.pswebdsc : "";
  data.psweblds = !isEmpty(data.psweblds) ? data.psweblds : "";
  data.pswebsts = !isEmpty(data.pswebsts) ? data.pswebsts : "";
  data.pswebstd = !isEmpty(data.pswebstd) ? data.pswebstd : "";
  data.psweburl = !isEmpty(data.psweburl) ? data.psweburl : "";
  data.pswebrqd = !isEmpty(data.pswebrqd) ? data.pswebrqd : "";
  data.psweblvd = !isEmpty(data.psweblvd) ? data.psweblvd : "";
  data.id = !isEmpty("" + data.id) ? data.id : "";

  if (action == "C") {
    if (Validator.isEmpty("" + data.id)) {
      errors.id = "FIELDISREQUIRED";
    }

    if (Validator.isEmpty(data.pswebsts)) {
      errors.pswebsts = "FIELDISREQUIRED";
    } else if (data.pswebsts.length > 1)
      errors.pswebsts = "INVALIDVALUELENGTH&1";

    if (Validator.isEmpty(data.pswebstd)) {
      errors.pswebstd = "FIELDISREQUIRED";
    } else {
      let newDate = new Date(data.pswebstd);
      if (isNaN(newDate.getTime())) {
        errors.pswebstd = "INVALIDDATAVALUE";
      }
    }
  }

  if (Validator.isEmpty(data.pswebnme)) {
    errors.pswebnme = "FIELDISREQUIRED";
  } else if (data.pswebnme.length > 255)
    errors.pswebnme = "INVALIDVALUELENGTH&255";

  if (!Validator.isEmpty(data.psweblnm) && data.psweblnm.length > 255)
    errors.psweblnm = "INVALIDVALUELENGTH&255";
  if (!Validator.isEmpty(data.pswebdsc) && data.pswebdsc.length > 255)
    errors.pswebdsc = "INVALIDVALUELENGTH&255";
  if (!Validator.isEmpty(data.psweblds) && data.psweblds.length > 255)
    errors.psweblds = "INVALIDVALUELENGTH&255";

  if (Validator.isEmpty(data.pscomuid)) {
    errors.pscomuid = "FIELDISREQUIRED";
  } else if (data.pscomuid.length > 25)
    errors.pscomuid = "INVALIDVALUELENGTH&25";

  if (Validator.isEmpty(data.psweburl)) {
    errors.psweburl = "FIELDISREQUIRED";
  } else if (data.psweburl.length > 150)
    errors.psweburl = "INVALIDVALUELENGTH&150";

  if (Validator.isEmpty(data.pswebrqd)) {
    errors.pswebrqd = "FIELDISREQUIRED";
  } else {
    let newDate = new Date(data.pswebrqd);
    if (isNaN(newDate.getTime())) {
      errors.pswebrqd = "INVALIDDATAVALUE";
    }
  }

  if (Validator.isEmpty(data.psweblvd)) {
    errors.psweblvd = "FIELDISREQUIRED";
  } else {
    let newDate = new Date(data.psweblvd);
    if (isNaN(newDate.getTime())) {
      errors.psweblvd = "INVALIDDATAVALUE";
    }
  }

  return {
    errors,
    isValid: isEmpty(errors),
  };
};
