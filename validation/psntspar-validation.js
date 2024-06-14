const Validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validatePsntsparInput(data, type) {
  let errors = {};
  data.psnotgrp = !isEmpty(data.psnotgrp) ? data.psnotgrp : '';
  data.psntsman = !isEmpty(data.psntsman) ? data.psntsman : '';
  data.psntssts = !isEmpty(data.psntssts) ? data.psntssts : '';
  data.psntsstd = !isEmpty(data.psntsstd) ? data.psntsstd : '';
  data.psntsaud = !isEmpty(data.psntsaud) ? data.psntsaud : '';

  if(type==="C"){

    if (Validator.isEmpty(data.id)) {
        errors.id = "FIELDISREQUIRED";
      }
    if (Validator.isEmpty(data.psntssts)) {
        errors.psntssts = "FIELDISREQUIRED";
      } else {
        if (data.psntssts.length > 1) errors.psntssts = 'INVALIDVALUELENGTH&1';
      }

      // if (Validator.isEmpty("" + data.psntsstd)) {
      //   errors.psntsstd = "FIELDISREQUIRED";
      // } else {
      //   //Validate isDate or Future Date
      //   let newDate = new Date(data.psntsstd);
      //   if (!(newDate instanceof Date) && isNaN(newDate)) {
      //     errors.psntsstd = "INVALIDDATAVALUE";
      //   }
    
      // }
  }else{
 
  }

  if (Validator.isEmpty(data.psnotgrp)) {
    errors.psnotgrp = "FIELDISREQUIRED";
  } else {
    if (data.psnotgrp.length > 10) errors.psnotgrp = 'INVALIDVALUELENGTH&10';
  }
  if (Validator.isEmpty(data.psntsman)) {
    errors.psntsman = "FIELDISREQUIRED";
  } else {
    if (data.psntsman.length > 1) errors.psntsman = 'INVALIDVALUELENGTH&1';
  }
  if (Validator.isEmpty(data.psntsaud)) {
    errors.psntsaud = "FIELDISREQUIRED";
  } else {
    if (data.psntsaud.length > 5) errors.psntsaud = 'INVALIDVALUELENGTH&5';
  }

  return {
    errors,
    isValid: isEmpty(errors)
  }
};
