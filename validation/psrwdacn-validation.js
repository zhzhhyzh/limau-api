const e = require("express");
const Validator = require("validator");
const isEmpty = require("./is-empty");
const _ = require("lodash");

module.exports = function validatePsmbrprfInput(data, action) {
  if (!action) action = "";

  let errors = {};
  data.psrwmuid = !isEmpty(data.psrwmuid) ? data.psrwmuid : "";
  data.psrwpoid = !isEmpty(data.psrwpoid) ? data.psrwpoid : "";
  data.psrwaccn = !isEmpty(data.psrwaccn) ? data.psrwaccn : "";
  data.psrwactp = !isEmpty(data.psrwactp) ? data.psrwactp : "";
  data.psrwaprd = !isEmpty(data.psrwaprd) ? data.psrwaprd : "";
  data.psrwacbl = !isEmpty(""+data.psrwacbl) ? data.psrwacbl : 0;
  data.psrwacbc = !isEmpty(""+data.psrwacbc) ? data.psrwacbc : 0;
  data.psrwacbn = !isEmpty(""+data.psrwacbn) ? data.psrwacbn : 0;
 
  data.id = !isEmpty("" + data.id) ? data.id : "";

  if (Validator.isEmpty("" + data.id) && action != "A") {
    errors.id = "FIELDISREQUIRED";
  } 
  
  if (Validator.isEmpty(data.psrwmuid)) {
    errors.psrwmuid = "FIELDISREQUIRED";
  } else if (data.psrwmuid.length > 50)
    errors.psrwmuid = "INVALIDVALUELENGTH&50";

  if (Validator.isEmpty(data.psrwpoid)) {
    errors.psrwpoid = "FIELDISREQUIRED";
  } else if (data.psrwpoid.length > 100)
    errors.psrwpoid = "INVALIDVALUELENGTH&100";
  
if (data.psrwaccn.length > 100) errors.psrwaccn = "INVALIDVALUELENGTH&100";
    if (Validator.isEmpty(data.psrwactp)) {
      errors.psrwactp = "FIELDISREQUIRED";
    } else if (data.psrwactp.length > 10)
      errors.psrwactp = "INVALIDVALUELENGTH&10";
    if (Validator.isEmpty(data.psrwaprd)) {
      errors.psrwaprd = "FIELDISREQUIRED";
    } else if (data.psrwaprd.length > 10)
      errors.psrwaprd = "INVALIDVALUELENGTH&10";
    
    if (isNaN(parseFloat(data.psrwacbl))) errors.psrwacbl = "INVALIDDATAVALUE";
    if (isNaN(parseFloat(data.psrwacbc))) errors.psrwacbc = "INVALIDDATAVALUE";
    if (isNaN(parseFloat(data.psrwacbn))) errors.psrwacbn = "INVALIDDATAVALUE";

  return {
    errors,
    isValid: isEmpty(errors),
  };
};
