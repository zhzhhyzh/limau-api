const e = require("express");
const Validator = require("validator");
const isEmpty = require("./is-empty");

module.exports = function validatePswebmasInput(data, action, isContent) {
  if (!action) action = "";

  let errors = {};
  data.pswebuid = !isEmpty(data.pswebuid) ? data.pswebuid : "";
  data.pscontyp = !isEmpty(data.pscontyp) ? data.pscontyp : "";
  data.psconttl = !isEmpty(data.psconttl) ? data.psconttl : "";
  data.psconltl = !isEmpty(data.psconltl) ? data.psconltl : "";
  data.psconcnt = !isEmpty(data.psconcnt) ? data.psconcnt : "";
  data.psconlcn = !isEmpty(data.psconlcn) ? data.psconlcn : "";
  data.psconsts = !isEmpty(data.psconsts) ? data.psconsts : "Y";
  data.psconstd = !isEmpty(data.psconstd) ? data.psconstd : "";
  data.psconetd = !isEmpty(data.psconetd) ? data.psconetd : "";
  data.psconaut = !isEmpty(data.psconaut) ? data.psconaut : "";
  // data.psconuid = !isEmpty(data.psconuid) ? data.psconuid : "";

  data.id = !isEmpty("" + data.id) ? data.id : "";

  if (action == "C") {
    if (Validator.isEmpty("" + data.id)) {
      errors.id = "FIELDISREQUIRED";
    }
  } else {
  }

  if (action == "A") {
    if (!Array.isArray(data.pscondpf)) errors.pscondpf = "INVALIDDATAVALUE";
    else {
      let documents = data.pscondpf;
      for (var i = 0; i < documents.length; i++) {
        let document = documents[i];
        document.psdoctyp = !isEmpty(document.psdoctyp)
          ? document.psdoctyp
          : "";
        document.psdocfnm = !isEmpty(document.psdocfnm)
          ? document.psdocfnm
          : "";
        document.psdocstd = !isEmpty(document.psdocstd)
          ? document.psdocstd
          : "";
        document.psdocetd = !isEmpty(document.psdocetd)
          ? document.psdocetd
          : "";
        document.psdocsts = !isEmpty(document.psdocsts)
          ? document.psdocsts
          : "Y";
        if (Validator.isEmpty(document.psdocsts)) {
          errors.psdocsts = "FIELDISREQUIRED";
        } else if (document.psdocsts.length > 1)
          errors.psdocsts = "INVALIDVALUELENGTH&1";
        if (Validator.isEmpty(document.psdoctyp)) {
          errors.psdoctyp = "FIELDISREQUIRED";
        } else if (document.psdoctyp.length > 10)
          errors.psdoctyp = "INVALIDVALUELENGTH&10";
        if (Validator.isEmpty(document.psdocfnm)) {
          errors.psdocfnm = "FIELDISREQUIRED";
        } else if (document.psdocfnm.length > 255)
          errors.psdocfnm = "INVALIDVALUELENGTH&255";

        if (Validator.isEmpty("" + document.psdocstd)) {
          errors.psdocstd = "FIELDISREQUIRED";
        } else if (!Validator.isEmpty("" + document.psdocstd)) {
          let newDate = new Date(document.psdocstd);
          if (isNaN(newDate)) {
            errors.psdocstd = "INVALIDDATAVALUE";
          }
        }
        if (Validator.isEmpty("" + document.psdocetd)) {
          // errors.psdocetd = "FIELDISREQUIRED";
        } else if (!Validator.isEmpty("" + document.psdocetd)) {
          let newDate = new Date(document.psdocetd);
          if (isNaN(newDate)) {
            errors.psdocetd = "INVALIDDATAVALUE";
          }
        }
      }
    }
  }

  if (!isContent && action == "C") {
    let document = data;
    document.psdoctyp = !isEmpty(document.psdoctyp) ? document.psdoctyp : "";
    document.psdocfnm = !isEmpty(document.psdocfnm) ? document.psdocfnm : "";
    document.psdocstd = !isEmpty(document.psdocstd) ? document.psdocstd : "";
    document.psdocetd = !isEmpty(document.psdocetd) ? document.psdocetd : "";
    document.psdocsts = !isEmpty(document.psdocsts) ? document.psdocsts : "Y";
    document.psconsqn = !isEmpty(document.psconsqn) ? document.psconsqn : "";
    if (Validator.isEmpty(document.psdocsts)) {
      errors.psdocsts = "FIELDISREQUIRED";
    } else if (document.psdocsts.length > 1)
      errors.psdocsts = "INVALIDVALUELENGTH&1";
    if (Validator.isEmpty(''+document.psconsqn)) {
      errors.psconsqn = "FIELDISREQUIRED";
    } else if (document.psconsqn.length > 1)
      errors.psconsqn = "INVALIDVALUELENGTH&1";
      else if(isNaN(parseInt(document.psconsqn))) errors.psconsqn = "INVALIDDATAVALUE"
    if (Validator.isEmpty(document.psdoctyp)) {
      errors.psdoctyp = "FIELDISREQUIRED";
    } else if (document.psdoctyp.length > 10)
      errors.psdoctyp = "INVALIDVALUELENGTH&10";
    if (Validator.isEmpty(document.psdocfnm)) {
      errors.psdocfnm = "FIELDISREQUIRED";
    } else if (document.psdocfnm.length > 255)
      errors.psdocfnm = "INVALIDVALUELENGTH&255";

    if (Validator.isEmpty("" + document.psdocstd)) {
      errors.psdocstd = "FIELDISREQUIRED";
    } else if (!Validator.isEmpty("" + document.psdocstd)) {
      let newDate = new Date(document.psdocstd);
      if (isNaN(newDate)) {
        errors.psdocstd = "INVALIDDATAVALUE";
      }
    }
    if (Validator.isEmpty("" + document.psdocetd)) {
      // errors.psdocetd = "FIELDISREQUIRED";
    } else if (!Validator.isEmpty("" + document.psdocetd)) {
      let newDate = new Date(document.psdocetd);
      if (isNaN(newDate)) {
        errors.psdocetd = "INVALIDDATAVALUE";
      }
    }
  }

  if ((isContent && action == "C") || action == "A") {
    if (Validator.isEmpty(data.pswebuid)) {
      errors.pswebuid = "FIELDISREQUIRED";
    } else if (data.pswebuid.length > 25)
      errors.pswebuid = "INVALIDVALUELENGTH&25";
    // if (Validator.isEmpty(data.psconuid)) {
    //   errors.psconuid = "FIELDISREQUIRED";
    // } else if (data.psconuid.length > 25)
    //   errors.psconuid = "INVALIDVALUELENGTH&25";
    if (Validator.isEmpty(data.pscontyp)) {
      errors.pscontyp = "FIELDISREQUIRED";
    } else if (data.pscontyp.length > 10)
      errors.pscontyp = "INVALIDVALUELENGTH&10";

    if (!Validator.isEmpty(data.psconttl) && data.psconttl.length > 255)
      errors.psconttl = "INVALIDVALUELENGTH&255";
    if (!Validator.isEmpty(data.psconltl) && data.psconltl.length > 255)
      errors.psconltl = "INVALIDVALUELENGTH&255";

    if (Validator.isEmpty(data.psconstd)) {
      errors.psconstd = "FIELDISREQUIRED";
    } else if (!Validator.isEmpty("" + data.psconstd)) {
      let newDate = new Date(data.psconstd);
      if (isNaN(newDate)) {
        errors.psconstd = "INVALIDDATAVALUE";
      }
    }
    if (Validator.isEmpty(data.psconetd)) {
      // errors.psconetd = "FIELDISREQUIRED";
    } else if (!Validator.isEmpty("" + data.psconetd)) {
      let newDate = new Date(data.psconetd);
      if (isNaN(newDate)) {
        errors.psconetd = "INVALIDDATAVALUE";
      }
    }

    if (!Validator.isEmpty(data.psconaut) && data.psconaut.length > 255)
      errors.psconaut = "INVALIDVALUELENGTH&255";
  }

  return {
    errors,
    isValid: isEmpty(errors),
  };
};
