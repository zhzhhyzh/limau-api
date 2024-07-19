const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");

module.exports = function validatePssysparInput(data, type) {
    let errors = {};
    data.pscomnme = !isEmpty(data.pscomnme) ? data.pscomnme : '';

    data.pslotime = !isEmpty(data.pslotime) ? data.pslotime : 300;




    // if (Validator.isEmpty(data.pscomnme)) {
    //     errors.pscomnme = "FIELDISREQUIRED";
    // } else {
    if (data.pscomnme.length > 255) errors.pscomnme = 'INVALIDVALUELENGTH&255';
    // }


    return {
        errors,
        isValid: isEmpty(errors)
    }
};
