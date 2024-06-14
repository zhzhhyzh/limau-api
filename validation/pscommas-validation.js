const e = require("express");
const Validator = require("validator");
const isEmpty = require("./is-empty");

module.exports = function validatePscommasInput(data, action) {
  if (!action) action = "";

  let errors = {};
  data.pscomnme = !isEmpty(data.pscomnme) ? data.pscomnme : "";
  data.pscomlnm = !isEmpty(data.pscomlnm) ? data.pscomlnm : "";
  data.pscomrmk = !isEmpty(data.pscomrmk) ? data.pscomrmk : "";
  data.pscomlrm = !isEmpty(data.pscomlrm) ? data.pscomlrm : "";
  data.pscomidt = !isEmpty(data.pscomidt) ? data.pscomidt : "";
  data.pscomidn = !isEmpty(data.pscomidn) ? data.pscomidn : "";
  data.pscompic = !isEmpty(data.pscompic) ? data.pscompic : "";
  data.pscomphn = !isEmpty(data.pscomphn) ? data.pscomphn : "";
  data.pscomeml = !isEmpty(data.pscomeml) ? data.pscomeml : "";
  data.pscompln = !isEmpty(data.pscompln) ? data.pscompln : "";
  data.pscomnpl = !isEmpty(data.pscomnpl) ? data.pscomnpl : "";
  data.pscomptp = !isEmpty(data.pscomptp) ? data.pscomptp : "";
  data.pscompsd = !isEmpty(data.pscompsd) ? data.pscompsd : "";
  data.pscomped = !isEmpty(data.pscomped) ? data.pscomped : "";
  data.pscomsts = !isEmpty(data.pscomsts) ? data.pscomsts : "";
  data.pscomstd = !isEmpty(data.pscomstd) ? data.pscomstd : "";
  data.pscomad1 = !isEmpty(data.pscomad1) ? data.pscomad1 : "";
  data.pscomad2 = !isEmpty(data.pscomad2) ? data.pscomad2 : "";
  data.pscomcty = !isEmpty(data.pscomcty) ? data.pscomcty : "";
  data.pscomsta = !isEmpty(data.pscomsta) ? data.pscomsta : "";
  data.pscomzip = !isEmpty(data.pscomzip) ? data.pscomzip : "";
  data.id = !isEmpty("" + data.id) ? data.id : "";

  if (action == "C") {
    if (Validator.isEmpty("" + data.id)) {
      errors.id = "FIELDISREQUIRED";
    }
  } else {
    if (Validator.isEmpty("" + data.pscompsd)) {
      data.pscompsd = new Date();
    }
    if (Validator.isEmpty("" + data.pscomstd)) {
      data.pscomstd = new Date();
    }
    if (Validator.isEmpty("" + data.pscomidt)) {
      data.pscomidt = "BR";
    }
    if (Validator.isEmpty("" + data.pscompln)) {
      data.pscompln = "FREE";
    }
    if (Validator.isEmpty("" + data.pscomnpl)) {
      data.pscomnpl = "FREE";
    }
    if (Validator.isEmpty("" + data.pscomsts)) {
      data.pscomsts = "Y";
    }
  }

  if (Validator.isEmpty(data.pscomnme)) {
    errors.pscomnme = "FIELDISREQUIRED";
  } else if (data.pscomnme.length > 255)
    errors.pscomnme = "INVALIDVALUELENGTH&255";

  // if (!Validator.isEmpty(data.pscomlnm) && data.pscomlnm.length > 255)
  //   errors.pscomlnm = "INVALIDVALUELENGTH&255";
  if (!Validator.isEmpty(data.pscomrmk) && data.pscomrmk.length > 255)
    errors.pscomrmk = "INVALIDVALUELENGTH&255";
  // if (!Validator.isEmpty(data.pscomlrm) && data.pscomlrm.length > 255)
  //   errors.pscomlrm = "INVALIDVALUELENGTH&255";

  if (Validator.isEmpty(data.pscomidt)) {
    errors.pscomidt = "FIELDISREQUIRED";
  } else if (data.pscomidt.length > 10)
    errors.pscomidt = "INVALIDVALUELENGTH&10";
  if (Validator.isEmpty(data.pscomidn)) {
    errors.pscomidn = "FIELDISREQUIRED";
  } else if (data.pscomidn.length > 50)
    errors.pscomidn = "INVALIDVALUELENGTH&50";
  if (Validator.isEmpty(data.pscompic)) {
    errors.pscompic = "FIELDISREQUIRED";
  } else if (data.pscompic.length > 255)
    errors.pscompic = "INVALIDVALUELENGTH&255";

  if (Validator.isEmpty(data.pscomphn)) {
    errors.pscomphn = "FIELDISREQUIRED";
  } else if (data.pscomphn.length > 35)
    errors.pscomphn = "INVALIDVALUELENGTH&35";

  if (Validator.isEmpty(data.pscomeml)) {
    errors.pscomeml = "FIELDISREQUIRED";
  } else if (data.pscomeml.length > 100)
    errors.pscomeml = "INVALIDVALUELENGTH&100";

  if (Validator.isEmpty(data.pscompln)) {
    errors.pscompln = "FIELDISREQUIRED";
  } else if (data.pscompln.length > 10)
    errors.pscompln = "INVALIDVALUELENGTH&10";

  if (Validator.isEmpty(data.pscomnpl)) {
    // errors.pscomnpl = "FIELDISREQUIRED";
  } else if (data.pscomnpl.length > 10)
    errors.pscomnpl = "INVALIDVALUELENGTH&10";

  if (Validator.isEmpty(data.pscomsts)) {
    errors.pscomsts = "FIELDISREQUIRED";
  } else if (data.pscomsts.length > 1) errors.pscomsts = "INVALIDVALUELENGTH&1";

  if (Validator.isEmpty("" + data.pscomstd)) {
    errors.pscomstd = "FIELDISREQUIRED";
  } else if (!Validator.isEmpty("" + data.pscomstd)) {
    let newDate = new Date(data.pscomstd);
    if (isNaN(newDate)) {
      errors.pscomstd = "INVALIDDATAVALUE";
    }
  }
  if (Validator.isEmpty("" + data.pscompsd)) {
    errors.pscompsd = "FIELDISREQUIRED";
  } else if (!Validator.isEmpty("" + data.pscompsd)) {
    let newDate = new Date(data.pscompsd);
    if (isNaN(newDate)) {
      errors.pscompsd = "INVALIDDATAVALUE";
    }
  }
  if (Validator.isEmpty(data.pscomped)) {
    // errors.pscomped = "FIELDISREQUIRED";
  } else if (!Validator.isEmpty("" + data.pscomped)) {
    let newDate = new Date(data.pscomped);
    if (isNaN(newDate)) {
      errors.pscomped = "INVALIDDATAVALUE";
    }
  }

  if (Validator.isEmpty(data.pscomad1)) {
    errors.pscomad1 = "FIELDISREQUIRED";
  } else if (data.pscomad1.length > 255)
    errors.pscomad1 = "INVALIDVALUELENGTH&255";

  if (!Validator.isEmpty(data.pscomad2) && data.pscomad2.length > 255)
    errors.pscomad2 = "INVALIDVALUELENGTH&255";
  if (Validator.isEmpty(data.pscomcty)) {
    errors.pscomcty = "FIELDISREQUIRED";
  } else if (data.pscomcty.length > 255)
    errors.pscomcty = "INVALIDVALUELENGTH&255";
  if (Validator.isEmpty(data.pscomsta)) {
    errors.pscomsta = "FIELDISREQUIRED";
  } else if (data.pscomsta.length > 10)
    errors.pscomsta = "INVALIDVALUELENGTH&10";
  if (Validator.isEmpty(data.pscomzip)) {
    errors.pscomzip = "FIELDISREQUIRED";
  } else if (data.pscomzip.length > 10)
    errors.pscomzip = "INVALIDVALUELENGTH&10";

  return {
    errors,
    isValid: isEmpty(errors),
  };
};
