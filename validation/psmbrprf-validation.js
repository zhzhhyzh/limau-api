const e = require('express');
const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");

module.exports = function validatePsmbrprfInput(data, action) {
  if (!action) action = '';

  let errors = {};
  data.psmbrnme = !isEmpty(data.psmbrnme) ? data.psmbrnme : '';
  data.psmbrphn = !isEmpty(data.psmbrphn) ? data.psmbrphn : '';
  data.psmbreml = !isEmpty(data.psmbreml) ? data.psmbreml : '';
  data.psmbrdob = !isEmpty(data.psmbrdob) ? data.psmbrdob : '';
  data.psmbrpln = !isEmpty(data.psmbrpln) ? data.psmbrpln : '';
  data.id = !isEmpty('' + data.id) ? data.id : '';

  if (Validator.isEmpty('' + data.id) && action != 'A') {
    errors.id = "FIELDISREQUIRED";
  }

  if (Validator.isEmpty(data.psmbrnme)) {
    errors.psmbrnme = "FIELDISREQUIRED";
  } else if (data.psmbrnme.length > 255) errors.psmbrnme = "INVALIDVALUELENGTH&255";

  if (Validator.isEmpty(data.psmbreml)) {
    errors.psmbreml = "FIELDISREQUIRED";
  } else if (data.psmbreml.length > 255) errors.psmbreml = 'INVALIDVALUELENGTH&255';

  if (Validator.isEmpty(data.psmbrdob)) {
    errors.psmbrdob = "FIELDISREQUIRED";
  } else if (_.isNaN(new Date(data.psmbrdob).getTime())) errors.psmbrdob = "INVALIDDATAVALUE";

  if (Validator.isEmpty(data.psmbrpln)) {
    errors.psmbrpln = "FIELDISREQUIRED";
  }

  return {
    errors,
    isValid: isEmpty(errors)
  }
};
