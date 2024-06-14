const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");

module.exports = function validatePRIPARInput(data, type) {
  let errors = {};
  data.pspricde = !isEmpty(data.pspricde) ? data.pspricde : '';
  data.pspridsc = !isEmpty(data.pspridsc) ? data.pspridsc : '';
  data.psprilds = !isEmpty(data.psprilds) ? data.psprilds : '';
  data.pspriamt = !isEmpty('' + data.pspriamt) ? data.pspriamt : 0;
  data.pspripmt = !isEmpty('' + data.pspripmt) ? data.pspripmt : 0;


  if (Validator.isEmpty(data.pspricde) && type === 'A') {
    errors.pspricde = "FIELDISREQUIRED";
  } else {
    if (data.pspricde.length > 10) errors.pspricde = 'INVALIDVALUELENGTH&10';
  }

  if (Validator.isEmpty(data.pspridsc)) {
    errors.pspridsc = "GENTYDESISREQUIRED";
  } else {
    if (data.pspridsc.length > 255) errors.pspridsc = 'INVALIDVALUELENGTH&255';
  }

  if (data.psprilds.length > 255) errors.psprilds = 'INVALIDVALUELENGTH&255';

  // if (data.pspriamt >= 0) {
  //   errors.pspriamt = "FIELDISREQUIRED";
  // } else 
  if (_.isNaN(data.pspriamt)) errors.pspriamt = "INVALIDDATAVALUE";

  // if (data.pspripmt >= 0) {
  //   errors.pspripmt = "FIELDISREQUIRED";
  // } else 
  if (_.isNaN(data.pspripmt)) errors.pspripmt = "INVALIDDATAVALUE";

  return {
    errors,
    isValid: isEmpty(errors) 
  }
};
