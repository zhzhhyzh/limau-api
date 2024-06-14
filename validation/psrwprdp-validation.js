const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");


module.exports = function validateRwprdpInput(data, type) {
  let errors = {};
  data.psprdcde = !isEmpty(data.psprdcde) ? data.psprdcde : '';
  data.psprddsc = !isEmpty(data.psprddsc) ? data.psprddsc : '';
  data.psprdlds = !isEmpty(data.psprdlds) ? data.psprdlds : '';
  data.psprdefd = !isEmpty(data.psprdefd) ? data.psprdefd : new Date();
  data.psprdccr = !isEmpty(data.psprdccr) ? data.psprdccr : '';
  data.psprdexp = !isEmpty(data.psprdexp) ? data.psprdexp : null;
  data.psprdpmt = !isEmpty(data.psprdpmt) ? data.psprdpmt : '';
  data.psprddrv = !isEmpty(data.psprddrv) ? data.psprddrv : 0;
  data.psprddrc = !isEmpty(data.psprddrc) ? data.psprddrc : '';
  data.psprdaws = !isEmpty(data.psprdaws) ? data.psprdaws : '';
  data.psprdfut = !isEmpty(data.psprdfut) ? data.psprdfut : '';
  data.psprdcid = !isEmpty(data.psprdcid) ? data.psprdcid : 'Y';
  data.psprdexc = !isEmpty(data.psprdexc) ? data.psprdexc : '';
  data.psprdscp = !isEmpty('' + data.psprdscp) ? data.psprdscp : 0;
  data.psprdrfa = !isEmpty('' + data.psprdrfa) ? data.psprdrfa : 0;
  data.psprdraa = !isEmpty('' + data.psprdraa) ? data.psprdraa : 0;
  data.psprddsp = !isEmpty('' + data.psprddsp) ? data.psprddsp : 0;
  data.psprdexv = !isEmpty(data.psprdexv) ? data.psprdexv : 0;
  data.psprdet1 = !isEmpty(data.psprdet1) ? data.psprdet1 : '';
  data.psprdet2 = !isEmpty(data.psprdet2) ? data.psprdet2 : '';

  data.psprdet3 = !isEmpty(data.psprdet3) ? data.psprdet3 : '';
  data.psprdet4 = !isEmpty(data.psprdet4) ? data.psprdet4 : '';
  data.psprdrt1 = !isEmpty(data.psprdrt1) ? data.psprdrt1 : '';
  data.psprdrt2 = !isEmpty(data.psprdrt2) ? data.psprdrt2 : '';
  // data.psprdoai = !isEmpty(data.psprdoai) ? data.psprdoai : 'Y';


  if (Validator.isEmpty(data.psprdcde)) {
    errors.psprdcde = "FIELDISREQUIRED";
  } else {
    if (data.psprdcde.length > 10) errors.psprdcde = 'INVALIDVALUELENGTH&10';
  }

  if (Validator.isEmpty(data.psprddsc)) {
    errors.psprddsc = "FIELDISREQUIRED";
  } else {
    if (data.psprddsc.length > 255) errors.psprddsc = 'INVALIDVALUELENGTH&255';
  }

  if (data.psprdlds.length > 255) errors.psprdlds = 'INVALIDVALUELENGTH&255';

  if (!Validator.isEmpty('' + data.psprdefd)) {
    let newDate = new Date(data.psprdefd);
    if (!(newDate instanceof Date) || isNaN(newDate)) {
      errors.psprdefd = 'INVALIDDATAVALUE';
    }
  } else {
    errors.psprdefd = "FIELDISREQUIRED";
  }

  if (!Validator.isEmpty('' + data.psprdexp) && data.psprdexp != null) {
    let newDate = new Date(data.psprdexp);
    if (!(newDate instanceof Date) || isNaN(newDate)) {
      errors.psprdexp = 'INVALIDDATAVALUE';
    } else {
      let startDate = new Date(data.psprdefd);
      let endDate = new Date(data.psprdexp);

      if (startDate > endDate) {
        errors.psprdefd = 'Effective Date cannot be after Expiry Date';
        errors.psprdexp = 'Expiry Date cannot be before Effective Date';
      }
    }
  } else {
    data.psprdexp = null;
  }


  if (Validator.isEmpty(data.psprdpmt)) {
    errors.psprdpmt = "FIELDISREQUIRED";
  } else {
    if (data.psprdpmt.length > 10) errors.psprdpmt = 'INVALIDVALUELENGTH&10';
  }

  if (Validator.isEmpty(data.psprdexc) && data.psprdexv > 0) {
    errors.psprdexc = "FIELDISREQUIRED";
  } else {
    if (data.psprdexc.length > 10) errors.psprdexc = 'INVALIDVALUELENGTH&10';
  }

  if (Validator.isEmpty(data.psprddrc) && data.psprdpmt != "INSTANT") {
    errors.psprddrc = "FIELDISREQUIRED";
  } else {
    if (data.psprddrc.length > 10) errors.psprddrc = 'INVALIDVALUELENGTH&10';
  }

  if (Validator.isEmpty(data.psprdccr)) {
    errors.psprdccr = "FIELDISREQUIRED";
  } else {
    if (data.psprdccr.length > 10) errors.psprdccr = 'INVALIDVALUELENGTH&10';
  }

  if (!Validator.isEmpty(data.psprddrv.toString())) {
    if (!isNaN(data.psprddrv) && Number.isInteger(parseFloat(data.psprddrv))) {
      if (data.psprddrv < 1 && data.psprdpmt != "INSTANT") {
        errors.psprddrv = "FIELDISREQUIRED";
      }
    } else {
      errors.psprddrv = 'INVALIDDATAVALUE';
    }
  }

  if (!Validator.isEmpty(data.psprdfut.toString())) {
    if (!isNaN(data.psprdfut) && Number.isInteger(parseFloat(data.psprdfut))) {
    } else {
      errors.psprdfut = 'INVALIDDATAVALUE';
    }
  }

  if (!Validator.isEmpty(data.psprdaws.toString())) {
    if (!isNaN(data.psprdaws) && Number.isInteger(parseFloat(data.psprdaws))) {
    } else {
      errors.psprdaws = 'INVALIDDATAVALUE';
    }
  }

  if (data.psprdcid.length > 1) errors.psprdcid = 'INVALIDVALUELENGTH&1';

  if (isNaN(data.psprdexv)) {
    errors.psprdexv = 'INVALIDDATAVALUE';
  } else if (data.psprdexv < 0) {
    errors.psprdexv = 'INVALIDDATAVALUE';
  }
  else if (!Validator.isEmpty(data.psprdexc) && data.psprdexv == 0) {
    errors.psprdexv = 'FIELDISREQUIRED';
  }

  if (_.isNaN(data.psprdraa)) {
    errors.psprdraa = "INVALIDDATAVALUE";
  } else if (data.psprdraa > 9999999999999.99) {
    errors.psprdraa = "Value cannot over than 9999999999999.99";
  }


  if (_.isNaN(data.psprdrfa)) {
    errors.psprdrfa = "INVALIDDATAVALUE";
  } else if (data.psprdrfa > 9999999999999.99) {
    errors.psprdrfa = "Value cannot over than 9999999999999.99";
  }


  if (_.isNaN(data.psprdscp)) {
    errors.psprdscp = "INVALIDDATAVALUE";
  }
  else if (data.psprdscp > 99999.99999) {
    errors.psprdscp = "Value cannot over than 99999.99999";
  }


  if (_.isNaN(data.psprddsp)) {
    errors.psprddsp = "INVALIDDATAVALUE";
  } else if (data.psprddsp > 99999.99999) {
    errors.psprddsp = "Value cannot over than 99999.99999";
  }

  if (Validator.isEmpty(data.psprdet1)) {
    errors.psprdet1 = "FIELDISREQUIRED";
  } else {
    if (data.psprdet1.length > 10) errors.psprdet1 = 'INVALIDVALUELENGTH&10';
  }

  if (Validator.isEmpty(data.psprdrt1)) {
    errors.psprdrt1 = "FIELDISREQUIRED";
  } else {
    if (data.psprdrt1.length > 10) errors.psprdrt1 = 'INVALIDVALUELENGTH&10';
  }

  if (!Validator.isEmpty(data.psprdet2)) {
    if (data.psprdet2.length > 10) errors.psprdet2 = 'INVALIDVALUELENGTH&10';
  }


  if (!Validator.isEmpty(data.psprdet3)) {
    if (data.psprdet3.length > 10) errors.psprdet3 = 'INVALIDVALUELENGTH&10';
  }

  if (!Validator.isEmpty(data.psprdet4)) {
    if (data.psprdet4.length > 10) errors.psprdet4 = 'INVALIDVALUELENGTH&10';
  }




  // if (Validator.isEmpty(data.psprdet4)) {
  //   errors.psprdet4 = "FIELDISREQUIRED";
  // } else {
    // if (data.psprdet4.length > 10) errors.psprdet4 = 'INVALIDVALUELENGTH&10';
  // }

  if (!Validator.isEmpty(data.psprdrt2)) {
    if (data.psprdrt2.length > 10) errors.psprdrt2 = 'INVALIDVALUELENGTH&10';
  }


  // if (data.psprdoai.length > 1) errors.psprdoai = 'INVALIDVALUELENGTH&1';


  return {
    errors,
    isValid: isEmpty(errors)
  }
};
