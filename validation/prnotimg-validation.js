const Validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validateNotificationMsgInput(data, action) {
  if (!action) action = '';

  let errors = {};
  data.id = !isEmpty('' + data.id) ? data.id : '';
  data.prnotcde = !isEmpty(data.prnotcde) ? data.prnotcde : '';
  data.prnotlng = !isEmpty(data.prnotlng) ? data.prnotlng : '';
  data.prnotchn = !isEmpty(data.prnotchn) ? data.prnotchn : '';
  data.prnotttl = !isEmpty(data.prnotttl) ? data.prnotttl : '';
  data.prnotmsg = !isEmpty(data.prnotmsg) ? data.prnotmsg : '';
  data.prnotist = !isEmpty(data.prnotist) ? data.prnotist : '';
  data.prnotimg = !isEmpty(data.prnotimg) ? data.prnotimg : '';
  data.prnoturl = !isEmpty(data.prnoturl) ? data.prnoturl : '';
  data.prnotiat = !isEmpty(data.prnotiat) ? data.prnotiat : '';

  if (action == 'A') {
    if (Validator.isEmpty(data.prnotcde)) {
      errors.prnotcde = "FIELDISREQUIRED";
    } else {
      if (data.prnotcde.length > 10) errors.prnotcde = 'INVALIDVALUELENGTH&10';
    }

    if (Validator.isEmpty(data.prnotchn)) {
      errors.prnotchn = "FIELDISREQUIRED";
    }
    
    if (Validator.isEmpty(data.prnotlng)) {
      errors.prnotlng = "FIELDISREQUIRED";
    }
  } else {
    if (Validator.isEmpty('' + data.id)) errors.id = "FIELDISREQUIRED";

    if (Validator.isEmpty(data.prnotist)) {
      errors.prnotist = "FIELDISREQUIRED";
    } else {
      if (data.prnotist.length > 1) errors.prnotist = 'INVALIDVALUELENGTH&1';
    }
  }

  if (Validator.isEmpty(data.prnotttl)) {
    errors.prnotttl = "FIELDISREQUIRED";
  } else if (data.prnotttl.length > 250) errors.prnotttl = "INVALIDVALUELENGTH&250";
 
  
  if (data.prnoturl.length > 255) errors.prnoturl = "INVALIDVALUELENGTH&255";
  if (data.prnotimg.length > 255) errors.prnotimg = "INVALIDVALUELENGTH&255";

  if (Validator.isEmpty(data.prnotmsg)) {
    errors.prnotmsg = "FIELDISREQUIRED";
  }
  if (!Validator.isEmpty(''+data.prnotiat)) {
    if(!Array.isArray(data.prnotiat)) errors.prnotiat = "INVALIDDATAVALUE"
    else {
      for (var i = 0; i < data.prnotiat.length; i++){
        if(Validator.isEmpty(data.prnotiat[i].prnotsnm))
        errors.prnotsnm = "FIELDISREQUIRED"
      else if (data.prnotiat[i].prnotsnm.length > 255) errors.prnotsnm = "INVALIDVALUELENGTH&255";
        if(Validator.isEmpty(data.prnotiat[i].prnotonm))
        errors.prnotonm = "FIELDISREQUIRED"
      else if (data.prnotiat[i].prnotonm.length > 255) errors.prnotonm = "INVALIDVALUELENGTH&255";
      }
    }
  }

  return {
    errors,
    isValid: isEmpty(errors)
  }
};
