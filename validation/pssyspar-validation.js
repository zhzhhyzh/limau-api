const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");

module.exports = function validatePssysparInput(data, type) {
    let errors = {};
    data.pscomnme = !isEmpty(data.pscomnme) ? data.pscomnme : '';
    data.psclmcnt = !isEmpty(data.psclmcnt) ? data.psclmcnt : '';
    data.pslimcnt = !isEmpty(data.pslimcnt) ? data.pslimcnt : '';
    data.pslotime = !isEmpty(data.pslotime) ? data.pslotime : 300;




    // if (Validator.isEmpty(data.pscomnme)) {
    //     errors.pscomnme = "FIELDISREQUIRED";
    // } else {
    if (data.pscomnme.length > 255) errors.pscomnme = 'INVALIDVALUELENGTH&255';
    // }

    if (Validator.isEmpty(data.psclmcnt)) {
        errors.psclmcnt = "FIELDISREQUIRED";
    } else if (data.psclmcnt.length > 35)
        errors.psclmcnt = "INVALIDVALUELENGTH&35";


    if (data.pslimcnt.length > 35)
        errors.pslimcnt = "INVALIDVALUELENGTH&35";

    return {
        errors,
        isValid: isEmpty(errors)
    }
};
