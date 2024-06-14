const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");

module.exports = function validatePshparInput(data, type) {
    let errors = {};
    data.id = !isEmpty("" + data.id) ? data.id : '';
    data.psactaps = !isEmpty(data.psactaps) ? data.psactaps : '';
    data.psactape = !isEmpty(data.psactape) ? data.psactape : '';
    data.psatyaps = !isEmpty(data.psatyaps) ? data.psatyaps : '';
    data.psatyape = !isEmpty(data.psatyape) ? data.psatyape : '';

    if(type == "C"){
        if (Validator.isEmpty("" + data.id)) {
            errors.id = "FIELDISREQUIRED";
        }
    }

    if (Validator.isEmpty(data.psactaps)) {
        errors.psactaps = "FIELDISREQUIRED";
    } else {
        if (data.psactaps.length > 5) errors.psactaps = 'INVALIDVALUELENGTH&5';
    }

    if (Validator.isEmpty(data.psactape)) {
        errors.psactape = "FIELDISREQUIRED";
    } else {
        if (data.psactape.length > 5) errors.psactape = 'INVALIDVALUELENGTH&5';
    }

    if (Validator.isEmpty(data.psatyaps)) {
        errors.psatyaps = "FIELDISREQUIRED";
    } else {
        if (data.psatyaps.length > 5) errors.psatyaps = 'INVALIDVALUELENGTH&5';
    }

    if (Validator.isEmpty(data.psatyape)) {
        errors.psatyape = "FIELDISREQUIRED";
    } else {
        if (data.psatyape.length > 5) errors.psatyape = 'INVALIDVALUELENGTH&5';
    }

    return {
        errors,
        isValid: isEmpty(errors)
    }
};