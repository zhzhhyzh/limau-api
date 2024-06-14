const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");

module.exports = function validateWthprmInput(data, type) {
    let errors = {};
    data.pswthamt = !isEmpty(data.pswthamt) ? data.pswthamt : '';
    data.pswthaft = !isEmpty(data.pswthaft) ? data.pswthaft : '';
    data.pswthngt = !isEmpty(data.pswthngt) ? data.pswthngt : '';




    if (Validator.isEmpty(data.pswthamt)) {
        errors.pswthamt = "FIELDISREQUIRED";
    } else {
        if (data.pswthamt.length > 2) errors.pswthamt = 'INVALIDVALUELENGTH&2';
    }

    if (Validator.isEmpty(data.pswthaft)) {
        errors.pswthaft = "FIELDISREQUIRED";
    } else {
        if (data.pswthaft.length > 2) errors.pswthaft = 'INVALIDVALUELENGTH&2';
    }

    if (Validator.isEmpty(data.pswthngt)) {
        errors.pswthngt = "FIELDISREQUIRED";
    } else {
        if (data.pswthngt.length > 2) errors.pswthngt = 'INVALIDVALUELENGTH&2';
    }

    return {
        errors,
        isValid: isEmpty(errors)
    }
};
