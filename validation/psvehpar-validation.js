const Validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validatePsvehparInput(data, type) {
  if (!type) type = '';
  let errors = {};

  data.id = !isEmpty(data.id) ? data.id : '';
  data.psbdytyp = !isEmpty(data.psbdytyp) ? data.psbdytyp : '';
  data.psbdyclr = !isEmpty(data.psbdyclr) ? data.psbdyclr : '';
  data.psdocfnm = !isEmpty(data.psdocfnm) ? data.psdocfnm : '';
  data.psdoconm = !isEmpty(data.psdoconm) ? data.psdoconm : '';

  if(type==="C"){
    if (Validator.isEmpty(""+data.id)) {
      errors.id = "FIELDISREQUIRED";
    }
  }else{
    if (Validator.isEmpty(data.psbdytyp)) {
      errors.psbdytyp = "FIELDISREQUIRED";
    }else{
      if (data.psbdytyp.length > 10) errors.psbdytyp = 'INVALIDVALUELENGTH&10';
  
    }
    
  
    if (Validator.isEmpty(data.psbdyclr)) {
      errors.psbdyclr = "FIELDISREQUIRED";
    }else{
      if (data.psbdyclr.length > 10) errors.psbdyclr = 'INVALIDVALUELENGTH&10';
  
    }
  }

  
  if (Validator.isEmpty(data.psdocfnm)) {
    errors.psdocfnm = "FIELDISREQUIRED";
  }else{
    if (data.psdocfnm.length > 100) errors.psdocfnm = 'INVALIDVALUELENGTH&100';

  }
  if (Validator.isEmpty(data.psclrcde)) {
    errors.psclrcde = "FIELDISREQUIRED";
  }else{
    if (data.psclrcde.length > 255) errors.psclrcde = 'INVALIDVALUELENGTH&255';

  }

  // if (Validator.isEmpty(data.psdoconm)) {
  //   errors.psdoconm = "FIELDISREQUIRED";
  // }else{
    // if (data.psdocfnm.length > 100) errors.psdocfnm = 'INVALIDVALUELENGTH&100';

  // }

  return {
    errors,
    isValid: isEmpty(errors)
  }
};