const e = require('express');
const Validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validatePsmbrbacInput(data, type) {
    let errors = {};

    data.psbaccde = !isEmpty(data.psbaccde) ? data.psbaccde : '';
    data.psbacacn = !isEmpty(data.psbacacn) ? data.psbacacn : '';
    data.psbacnme = !isEmpty(data.psbacnme) ? data.psbacnme : '';
    data.psbacidn = !isEmpty(data.psbacidn) ? data.psbacidn : '';

    if (Validator.isEmpty(data.psbaccde)) errors.pspricde = "FIELDISREQUIRED";
    if (data.psbaccde.length > 10) errors.psbaccde = "INVALIDVALUELENGTH&10";

    if (Validator.isEmpty(data.psbacacn)) {
        errors.psbacacn = "FIELDISREQUIRED";
    } else if (data.psbacacn.length > 50) errors.psbacacn = "INVALIDVALUELENGTH&50";

    if (Validator.isEmpty(data.psbacnme)) {
        errors.psbacnme = "FIELDISREQUIRED";
    } else if (data.psbacnme.length > 255) errors.psbacnme = "INVALIDVALUELENGTH&255";

    if (Validator.isEmpty(data.psbacidn)) {
        errors.psbacidn = "FIELDISREQUIRED";
    } else if (data.psbacidn.length > 255) errors.psbacidn = "INVALIDVALUELENGTH&255";

    return {
        errors,
        isValid: isEmpty(errors)
    }
};
