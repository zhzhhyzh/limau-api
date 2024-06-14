const e = require('express');
const Validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validatePsmbrpmsInput(data, type) {
    let errors = {};

    data.pspmsnot = !isEmpty(data.pspmsnot) ? data.pspmsnot : '';
    data.pspmsmkt = !isEmpty(data.pspmsmkt) ? data.pspmsmkt : '';
    data.pspmscoc = !isEmpty(data.pspmscoc) ? data.pspmscoc : '';
    data.pspmswth = !isEmpty(data.pspmswth) ? data.pspmswth : '';
    data.pspmsmot = !isEmpty(data.pspmsmot) ? data.pspmsmot : '';
    data.pspmsloc = !isEmpty(data.pspmsloc) ? data.pspmsloc : '';
    data.pspmsact = !isEmpty(data.pspmsact) ? data.pspmsact : '';
    data.pspmsbto = !isEmpty(data.pspmsbto) ? data.pspmsbto : '';
    data.pspmsblt = !isEmpty(data.pspmsblt) ? data.pspmsblt : '';
    data.pspmsacg = !isEmpty(data.pspmsacg) ? data.pspmsacg : '';

    if (!Validator.isEmpty(data.pspmsnot)) {
        if (data.pspmsnot != 'Y' && data.pspmsnot != 'N') errors.pspmsnot = "INVALIDDATAVALUE";
    }
    if (!Validator.isEmpty(data.pspmsmkt)) {
        if (data.pspmsmkt != 'Y' && data.pspmsmkt != 'N') errors.pspmsmkt = "INVALIDDATAVALUE";
    }
    if (!Validator.isEmpty(data.pspmscoc)) {
        if (data.pspmscoc != 'Y' && data.pspmscoc != 'N') errors.pspmscoc = "INVALIDDATAVALUE";
    }
    if (!Validator.isEmpty(data.pspmswth)) {
        if (data.pspmswth != 'Y' && data.pspmswth != 'N') errors.pspmswth = "INVALIDDATAVALUE";
    }
    if (!Validator.isEmpty(data.pspmsmot)) {
        if (data.pspmsmot != 'Y' && data.pspmsmot != 'N') errors.pspmsmot = "INVALIDDATAVALUE";
    }
    if (!Validator.isEmpty(data.pspmsloc)) {
        if (data.pspmsloc != 'Y' && data.pspmsloc != 'N') errors.pspmsloc = "INVALIDDATAVALUE";
    }
    if (!Validator.isEmpty(data.pspmsact)) {
        if (data.pspmsact != 'Y' && data.pspmsact != 'N') errors.pspmsact = "INVALIDDATAVALUE";
    }
    if (!Validator.isEmpty(data.pspmsbto)) {
        if (data.pspmsbto != 'Y' && data.pspmsbto != 'N') errors.pspmsbto = "INVALIDDATAVALUE";
    }
    if (!Validator.isEmpty(data.pspmsblt)) {
        if (data.pspmsblt != 'Y' && data.pspmsblt != 'N') errors.pspmsblt = "INVALIDDATAVALUE";
    }
    if (!Validator.isEmpty(data.pspmsacg)) {
        if (data.pspmsacg != 'Y' && data.pspmsacg != 'N') errors.pspmsacg = "INVALIDDATAVALUE";
    }

    // if (Validator.isEmpty(data.pspmsnot)) {
    //     errors.pspmsnot = "FIELDISREQUIRED";
    // } else if (data.pspmsnot.length > 1) errors.pspmsnot = "INVALIDVALUELENGTH&1";

    // if (data.pspmsnot === "Y") {
    //     if (Validator.isEmpty(data.pspmsmkt)) {
    //         errors.pspmsmkt = "FIELDISREQUIRED";
    //     } else if (data.pspmsmkt.length > 1) errors.pspmsmkt = "INVALIDVALUELENGTH&1";
    //     if (Validator.isEmpty(data.pspmscoc)) {
    //         errors.pspmscoc = "FIELDISREQUIRED";
    //     } else if (data.pspmscoc.length > 1) errors.pspmscoc = "INVALIDVALUELENGTH&1";
    //     if (Validator.isEmpty(data.pspmswth)) {
    //         errors.pspmswth = "FIELDISREQUIRED";
    //     } else if (data.pspmswth.length > 1) errors.pspmswth = "INVALIDVALUELENGTH&1";

    // }
    // if (Validator.isEmpty(data.pspmsmot)) {
    //     errors.pspmsmot = "FIELDISREQUIRED";
    // } else if (data.pspmsmot.length > 1) errors.pspmsmot = "INVALIDVALUELENGTH&1";

    // if (Validator.isEmpty(data.pspmsloc)) {
    //     errors.pspmsloc = "FIELDISREQUIRED";
    // } else if (data.pspmsloc.length > 1) errors.pspmsloc = "INVALIDVALUELENGTH&1";

    // if (Validator.isEmpty(data.pspmsact)) {
    //     errors.pspmsact = "FIELDISREQUIRED";
    // } else if (data.pspmsact.length > 1) errors.pspmsact = "INVALIDVALUELENGTH&1";
    // if (Validator.isEmpty(data.pspmsbto)) {
    //     errors.pspmsbto = "FIELDISREQUIRED";
    // } else if (data.pspmsbto.length > 1) errors.pspmsbto = "INVALIDVALUELENGTH&1";
    // if (Validator.isEmpty(data.pspmsblt)) {
    //     errors.pspmsblt = "FIELDISREQUIRED";
    // } else if (data.pspmsblt.length > 1) errors.pspmsblt = "INVALIDVALUELENGTH&1";
    // if (Validator.isEmpty(data.pspmsacg)) {
    //     errors.pspmsacg = "FIELDISREQUIRED";
    // } else if (data.pspmsacg.length > 1) errors.pspmsacg = "INVALIDVALUELENGTH&1";

    return {
        errors,
        isValid: isEmpty(errors)
    }
};
