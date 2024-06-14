const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");


module.exports = function validateRwprcpInput(data, type) {
  let errors = {};
  data.psprccde = !isEmpty(data.psprccde) ? data.psprccde : '';
  data.psprcdsc = !isEmpty(data.psprcdsc) ? data.psprcdsc : '';
  data.psprclds = !isEmpty(data.psprclds) ? data.psprclds : '';
  data.psprcefd = !isEmpty(data.psprcefd) ? data.psprcefd : new Date();
  data.psprcexp = !isEmpty(data.psprcexp) ? data.psprcexp : null;
  data.psprcaud = !isEmpty(data.psprcaud) ? data.psprcaud : 'N';
  data.psprcmpa = !isEmpty('' + data.psprcmpa) ? data.psprcmpa : 0;
  data.psprcrld = !isEmpty('' + data.psprcrld) ? data.psprcrld : 0;
  data.psprcrla = !isEmpty('' + data.psprcrla) ? data.psprcrla : 0;
  data.psprcrlm = !isEmpty('' + data.psprcrld) ? data.psprcrlm : 0;
  data.psprcrlb = !isEmpty('' + data.psprcrla) ? data.psprcrlb : 0;
  data.psprcrlt = !isEmpty('' + data.psprcrld) ? data.psprcrlt : 0;
  data.psprcrlc = !isEmpty('' + data.psprcrlc) ? data.psprcrlc : 0;
  data.psprcbin = !isEmpty(data.psprcbin) ? data.psprcbin : '';
  data.psprcrmk = !isEmpty(data.psprcrmk) ? data.psprcrmk : '';
  data.psprclrm = !isEmpty(data.psprclrm) ? data.psprclrm : '';



  if (Validator.isEmpty(data.psprccde)) {
    errors.psprccde = "FIELDISREQUIRED";
  } else {
    if (data.psprccde.length > 50) errors.psprccde = 'INVALIDVALUELENGTH&50';
  }

  if (Validator.isEmpty(data.psprcdsc)) {
    errors.psprcdsc = "FIELDISREQUIRED";
  } else {
    if (data.psprcdsc.length > 255) errors.psprcdsc = 'INVALIDVALUELENGTH&255';
  }

  if (data.psprclds.length > 255) errors.psprclds = 'INVALIDVALUELENGTH&255';

  if (!Validator.isEmpty('' + data.psprcefd)) {
    let newDate = new Date(data.psprcefd);
    if (!(newDate instanceof Date) || isNaN(newDate)) {
      errors.psprcefd = 'INVALIDDATAVALUE';
    }
  } else {
    errors.psprcefd = "FIELDISREQUIRED";
  }

  if (!Validator.isEmpty('' + data.psprcexp) && data.psprcexp != null) {
    let newDate = new Date(data.psprcexp);
    if (!(newDate instanceof Date) || isNaN(newDate)) {
      errors.psprcexp = 'INVALIDDATAVALUE';
    } else {
      let startDate = new Date(data.psprcefd);
      let endDate = new Date(data.psprcexp);

      if (startDate > endDate) {
        errors.psprcefd = 'Effective Date cannot be after Expiry Date';
        errors.psprcexp = 'Expiry Date cannot be before Effective Date';
      }
    }
  } else {
    data.psprcexp = null;
  }


  if (Validator.isEmpty(data.psprcaud)) {
    errors.psprcaud = "FIELDISREQUIRED";
  } else {
    if (data.psprcaud.length > 10) errors.psprcaud = 'INVALIDVALUELENGTH&10';
  }

  if (isNaN(Number(data.psprcmpa)) || Number(data.psprcmpa) < 0) {
    errors.psprcmpa = "INVALIDDATAVALUE";
  } else if (Number(data.psprcmpa) > 9999999999999.99) {
    errors.psprcmpa = "Value cannot be greater than 9999999999999.99";
  }

  if (isNaN(Number(data.psprcrla)) || Number(data.psprcrla) < 0) {
    errors.psprcrla = "INVALIDDATAVALUE";
  } else if (Number(data.psprcrla) > 9999999999999.99) {
    errors.psprcrla = "Value cannot be greater than 9999999999999.99";
  }

  if (isNaN(Number(data.psprcrlb)) || Number(data.psprcrlb) < 0) {
    errors.psprcrlb = "INVALIDDATAVALUE";
  } else if (Number(data.psprcrlb) > 9999999999999.99) {
    errors.psprcrlb = "Value cannot be greater than 9999999999999.99";
  }

  if (isNaN(Number(data.psprcrlc)) || Number(data.psprcrlc) < 0) {
    errors.psprcrlc = "INVALIDDATAVALUE";
  } else if (Number(data.psprcrlc) > 9999999999999.99) {
    errors.psprcrlc = "Value cannot be greater than 9999999999999.99";
  }

  if (!Validator.isEmpty(data.psprcrld.toString())) {
    if (!isNaN(data.psprcrld) && Number.isInteger(parseFloat(data.psprcrld))) {
      data.psprcrld = parseInt(data.psprcrld, 10);
    } else {
      errors.psprcrld = 'INVALIDDATAVALUE';
    }
  }

  if (!Validator.isEmpty(data.psprcrlm.toString())) {
    if (!isNaN(data.psprcrlm) && Number.isInteger(parseFloat(data.psprcrlm))) {
      data.psprcrlm = parseInt(data.psprcrlm, 10);
    } else {
      errors.psprcrlm = 'INVALIDDATAVALUE';
    }
  }

  if (!Validator.isEmpty(data.psprcrlt.toString())) {
    if (!isNaN(data.psprcrlt) && Number.isInteger(parseFloat(data.psprcrlt))) {
      data.psprcrlt = parseInt(data.psprcrlt, 10);
    } else {
      errors.psprcrlt = 'INVALIDDATAVALUE';
    }
  }

const psprcrld = parseInt(data.psprcrld);
const psprcrlm = parseInt(data.psprcrlm);
const psprcrlt = parseInt(data.psprcrlt);
const psprcrla = parseFloat(data.psprcrla);
const psprcrlb = parseFloat(data.psprcrlb);
const psprcrlc = parseFloat(data.psprcrlc);

if (psprcrlt !== 0) {
  if (psprcrld > psprcrlt) {
    errors.psprcrla = "Value cannot be greater than total count";
  }
  if (psprcrlm > psprcrlt) {
    errors.psprcrlm = "Value cannot be greater than total count";
  }
}

if (psprcrlm !== 0) {
  if (psprcrld > psprcrlm) {
    errors.psprcrld = "Value cannot be greater than monthly count";
  }
}

if (psprcrlc !== 0) {
  if (psprcrla > psprcrlc) {
    errors.psprcrla = "Value cannot be greater than total amount";
  }
  if (psprcrlb > psprcrlc) {
    errors.psprcrlb = "Value cannot be greater than total amount";
  }
}

if (psprcrlb !== 0) {
  if (psprcrla > psprcrlb) {
    errors.psprcrla = "Value cannot be greater than monthly amount";
  }
}


  if (Validator.isEmpty(data.psprcbin)) {
    errors.psprcbin = "FIELDISREQUIRED";
  } else {
    if (data.psprcbin.length > 10) errors.psprcbin = 'INVALIDVALUELENGTH&10';
  }

  return {
    errors,
    isValid: isEmpty(errors)
  }
};
