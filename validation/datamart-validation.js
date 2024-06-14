const Validator = require('validator');
const isEmpty = require('./is-empty');
const _ = require("lodash");

module.exports = function validateDataMartInput(data, action) {
  let errors = {};
  data.id = !isEmpty(data.id) ? data.id : '';

  // if (Validator.isEmpty(data.id)) {
  //   errors.id = "FIELDISREQUIRED";
  // }

  if (data.purchaser && !isEmpty(data.purchaser)) {
    data.purchaser.email = !isEmpty(data.purchaser.email) ? data.purchaser.email : '';
    data.purchaser.id = !isEmpty(data.purchaser.id) ? data.purchaser.id : '';
    data.purchaser.id_number = !isEmpty(data.purchaser.id_number) ? data.purchaser.id_number : '';
    data.purchaser.name = !isEmpty(data.purchaser.name) ? data.purchaser.name : '';
    data.purchaser.phone = !isEmpty(data.purchaser.phone) ? data.purchaser.phone : '';

    // if (Validator.isEmpty(data.purchaser.id)) {
    //   errors.purchaserId = "FIELDISREQUIRED";
    // }

    // if (Validator.isEmpty(data.purchaser.email)) {
    //   errors.purchaserEmail = "FIELDISREQUIRED";
    // } else {
    //   if (data.purchaser.email.length > 255) errors.purchaserEmail = 'INVALIDVALUELENGTH&255';
    // }

    // if (Validator.isEmpty(data.purchaser.id_number)) {
    //   errors.purchaserIdNumber = "FIELDISREQUIRED";
    // } else {
    //   if (data.purchaser.id_number.length > 100) errors.purchaserIdNumber = 'INVALIDVALUELENGTH&100';
    // }

    // if (Validator.isEmpty(data.purchaser.name)) {
    //   errors.purchaserName = "FIELDISREQUIRED";
    // } else {
    //   if (data.purchaser.name.length > 255) errors.purchaserName = 'INVALIDVALUELENGTH&255';
    // }

    // if (Validator.isEmpty(data.purchaser.phone)) {
    //   errors.purchaserPhone = "FIELDISREQUIRED";
    // } else {
    //   if (data.purchaser.phone.length > 30) errors.purchaserPhone = 'INVALIDVALUELENGTH&30';
    // }
  }

  if (data.holder && !isEmpty(data.holder)) {
    data.holder.email = !isEmpty(data.holder.email) ? data.holder.email : '';
    data.holder.id = !isEmpty(data.holder.id) ? data.holder.id : '';
    data.holder.id_number = !isEmpty(data.holder.id_number) ? data.holder.id_number : '';
    data.holder.name = !isEmpty(data.holder.name) ? data.holder.name : '';
    data.holder.phone = !isEmpty(data.holder.phone) ? data.holder.phone : '';

    if (Validator.isEmpty(data.holder.id)) {
      errors.holderId = "FIELDISREQUIRED";
    }

    if (Validator.isEmpty(data.holder.email)) {
      errors.holderEmail = "FIELDISREQUIRED";
    } else {
      if (data.holder.email.length > 255) errors.holderEmail = 'INVALIDVALUELENGTH&255';
    }

    if (Validator.isEmpty(data.holder.id_number)) {
      errors.holderIdNumber = "FIELDISREQUIRED";
    } else {
      if (data.holder.id_number.length > 100) errors.holderIdNumber = 'INVALIDVALUELENGTH&100';
    }

    if (Validator.isEmpty(data.holder.name)) {
      errors.holderName = "FIELDISREQUIRED";
    } else {
      if (data.holder.name.length > 255) errors.holderName = 'INVALIDVALUELENGTH&255';
    }

    if (Validator.isEmpty(data.holder.phone)) {
      errors.holderPhone = "FIELDISREQUIRED";
    } else {
      if (data.holder.phone.length > 30) errors.holderPhone = 'INVALIDVALUELENGTH&30';
    }
  }

  if (data.main_driver && !isEmpty(data.main_driver)) {
    data.main_driver.email = !isEmpty(data.main_driver.email) ? data.main_driver.email : '';
    data.main_driver.id = !isEmpty(data.main_driver.id) ? data.main_driver.id : '';
    data.main_driver.id_number = !isEmpty(data.main_driver.id_number) ? data.main_driver.id_number : '';
    data.main_driver.name = !isEmpty(data.main_driver.name) ? data.main_driver.name : '';
    data.main_driver.phone = !isEmpty(data.main_driver.phone) ? data.main_driver.phone : '';

    // if (Validator.isEmpty(data.main_driver.id)) {
    //   errors.mainDriverId = "FIELDISREQUIRED";
    // }

    // if (Validator.isEmpty(data.main_driver.email)) {
    //   errors.mainDriverEmail = "FIELDISREQUIRED";
    // } else {
    //   if (data.main_driver.email.length > 255) errors.mainDriverEmail = 'INVALIDVALUELENGTH&255';
    // }

    // if (Validator.isEmpty(data.main_driver.id_number)) {
    //   errors.mainDriverIdNumber = "FIELDISREQUIRED";
    // } else {
    //   if (data.main_driver.id_number.length > 100) errors.mainDriverIdNumber = 'INVALIDVALUELENGTH&100';
    // }

    // if (Validator.isEmpty(data.main_driver.name)) {
    //   errors.mainDriverName = "FIELDISREQUIRED";
    // } else {
    //   if (data.main_driver.name.length > 255) errors.mainDriverName = 'INVALIDVALUELENGTH&255';
    // }

    // if (Validator.isEmpty(data.main_driver.phone)) {
    //   errors.mainDriverPhone = "FIELDISREQUIRED";
    // } else {
    //   if (data.main_driver.phone.length > 30) errors.mainDriverPhone = 'INVALIDVALUELENGTH&30';
    // }
  }

  if (data.policy && !isEmpty(data.policy)) {
    data.policy.number = !isEmpty(data.policy.number) ? data.policy.number : '';
    data.policy.start_date = !isEmpty(data.policy.start_date) ? data.policy.start_date : '';
    data.policy.end_date = !isEmpty(data.policy.end_date) ? data.policy.end_date : '';
    data.policy.status = !isEmpty(data.policy.status) ? data.policy.status : '';
    data.policy.reason = !isEmpty(data.policy.reason) ? data.policy.reason : '';

    // if (Validator.isEmpty(data.policy.number)) {
    //   errors.policyNumber = "FIELDISREQUIRED";
    // } else {
    //   if (data.policy.number.length > 20) errors.policyNumber = 'INVALIDVALUELENGTH&20';
    // }

    if (Validator.isEmpty('' + data.policy.start_date)) {
      errors.policyStartDate = "FIELDISREQUIRED";
    } else {
      let temp_date = new Date(data.policy.start_date);
      if (_.isNaN(temp_date.getTime())) errors.policyStartDate = "INVALIDDATAVALUE";
    }

    if (Validator.isEmpty('' + data.policy.end_date)) {
      errors.policyEndDate = "FIELDISREQUIRED";
    } else {
      let temp_date = new Date(data.policy.end_date);
      if (_.isNaN(temp_date.getTime())) errors.policyEndDate = "INVALIDDATAVALUE";
    }

    if (Validator.isEmpty(data.policy.status)) {
      errors.policyStatus = "FIELDISREQUIRED";
    } else {
      if (data.policy.status.length > 10) errors.policyStatus = 'INVALIDVALUELENGTH&10';
    }

    if (Validator.isEmpty(data.policy.reason)) {
      errors.policyReason = "FIELDISREQUIRED";
    } else {
      if (data.policy.reason.length > 255) errors.policyReason = 'INVALIDVALUELENGTH&255';
    }
  }

  if (data.policy_version && !isEmpty(data.policy_version)) {
    data.policy_version.id = !isEmpty(data.policy_version.id) ? data.policy_version.id : '';
    //data.policy_version.title = !isEmpty(data.policy_version.title) ? data.policy_version.title : '';
    //data.policy_version.mtaType = !isEmpty(data.policy_version.mtaType) ? data.policy_version.mtaType : '';
    data.policy_version.start_date = !isEmpty(data.policy_version.start_date) ? data.policy_version.start_date : '';
    data.policy_version.end_date = !isEmpty(data.policy_version.end_date) ? data.policy_version.end_date : '';
    data.policy_version.is_current = !isEmpty('' + data.policy_version.is_current) ? data.policy_version.is_current : '';

    if (Validator.isEmpty(data.policy_version.id)) {
      errors.policyVersionId = "FIELDISREQUIRED";
    }

    if (Validator.isEmpty('' + data.policy_version.start_date)) {
      errors.policyVersionStartDate = "FIELDISREQUIRED";
    } else {
      let temp_date = new Date(data.policy_version.start_date);
      if (_.isNaN(temp_date.getTime())) errors.policyVersionStartDate = "INVALIDDATAVALUE";
    }

    if (Validator.isEmpty('' + data.policy_version.end_date)) {
      errors.policyVersionEndDate = "FIELDISREQUIRED";
    } else {
      let temp_date = new Date(data.policy_version.end_date);
      if (_.isNaN(temp_date.getTime())) errors.policyVersionEndDate = "INVALIDDATAVALUE";
    }

    if (Validator.isEmpty('' + data.policy_version.is_current)) {
      errors.policyVersionIsCurrent = "FIELDISREQUIRED";
    }
  }

  if (data.business_partner && !isEmpty(data.business_partner)) {
    data.business_partner.email = !isEmpty(data.business_partner.email) ? data.business_partner.email : '';
    data.business_partner.id = !isEmpty(data.business_partner.id) ? data.business_partner.id : '';
    data.business_partner.id_number = !isEmpty(data.business_partner.id_number) ? data.business_partner.id_number : '';
    data.business_partner.name = !isEmpty(data.business_partner.name) ? data.business_partner.name : '';
    data.business_partner.phone = !isEmpty(data.business_partner.phone) ? data.business_partner.phone : '';

    if (Validator.isEmpty(data.business_partner.id)) {
      errors.busineessPartnerId = "FIELDISREQUIRED";
    }

    if (Validator.isEmpty(data.business_partner.email)) {
      errors.busineessPartnerEmail = "FIELDISREQUIRED";
    } else {
      if (data.business_partner.email.length > 255) errors.busineessPartnerEmail = 'INVALIDVALUELENGTH&255';
    }

    if (Validator.isEmpty(data.business_partner.id_number)) {
      errors.busineessPartnerIdNumber = "FIELDISREQUIRED";
    } else {
      if (data.business_partner.id_number.length > 100) errors.busineessPartnerIdNumber = 'INVALIDVALUELENGTH&100';
    }

    if (Validator.isEmpty(data.business_partner.name)) {
      errors.busineessPartnerName = "FIELDISREQUIRED";
    } else {
      if (data.business_partner.name.length > 255) errors.busineessPartnerName = 'INVALIDVALUELENGTH&255';
    }

    if (Validator.isEmpty(data.business_partner.phone)) {
      errors.busineessPartnerPhone = "FIELDISREQUIRED";
    } else {
      if (data.business_partner.phone.length > 30) errors.busineessPartnerPhone = 'INVALIDVALUELENGTH&30';
    }
  }

  if (data.quotation) {
    data.quotation.id = !isEmpty(data.quotation.id) ? data.quotation.id : '';
    data.quotation.number = !isEmpty(data.quotation.number) ? data.quotation.number : '';
    data.quotation.start_date = !isEmpty(data.quotation.start_date) ? data.quotation.start_date : '';
    data.quotation.end_date = !isEmpty(data.quotation.end_date) ? data.quotation.end_date : '';
    data.quotation.premium = !isEmpty('' + data.quotation.premium) ? data.quotation.premium : 0;
    data.quotation.payment_scheme = !isEmpty(data.quotation.payment_scheme) ? data.quotation.payment_scheme : '';

    if (Validator.isEmpty(data.quotation.id)) {
      errors.quotationId = "FIELDISREQUIRED";
    }

    if (Validator.isEmpty(data.quotation.number)) {
      errors.quotationNumber = "FIELDISREQUIRED";
    } else {
      if (data.quotation.number.length > 50) errors.quotationNumber = 'INVALIDVALUELENGTH&50';
    }

    if (Validator.isEmpty('' + data.quotation.start_date)) {
      errors.quotationStartDate = "FIELDISREQUIRED";
    } else {
      let temp_date = new Date(data.quotation.start_date);
      if (_.isNaN(temp_date.getTime())) errors.quotationStartDate = "INVALIDDATAVALUE";
    }

    if (Validator.isEmpty('' + data.quotation.end_date)) {
      errors.quotationEndDate = "FIELDISREQUIRED";
    } else {
      let temp_date = new Date(data.quotation.end_date);
      if (_.isNaN(temp_date.getTime())) errors.quotationEndDate = "INVALIDDATAVALUE";
    }

    if (Validator.isEmpty(data.quotation.payment_scheme)) {
      errors.quotationPaymentScheme = "FIELDISREQUIRED";
    }

    if (data.quotation.premium < 0) errors.quotationPremium = "INVALIDDATAVALUE";
  }

  if (data.transactions) {
    if (data.transactions.length > 1) {
      for (var i = 0; i < data.transactions.length; i++) {
        let transactionObj = data.transactions[i];
        transactionObj.id = !isEmpty(transactionObj.id) ? transactionObj.id : '';
        transactionObj.paid_date = !isEmpty(transactionObj.paid_date) ? transactionObj.paid_date : '';
        transactionObj.amount = !isEmpty('' + transactionObj.amount) ? transactionObj.amount : 0;

        if (Validator.isEmpty(transactionObj.id)) {
          errors["transactionsId"+i] = "FIELDISREQUIRED";
        }

        if (Validator.isEmpty('' + transactionObj.paid_date)) {
          errors["transactionPaidDate"+i] = "FIELDISREQUIRED";
        } else {
          let temp_date = new Date(transactionObj.paid_date);
          if (_.isNaN(temp_date.getTime())) errors["transactionPaidDate"+i] = "INVALIDDATAVALUE";
        }

        if (transactionObj.amount < 0) errors["transactionAmount"+i] = "INVALIDDATAVALUE";
      }
    }
  }

  return {
    errors,
    isValid: isEmpty(errors)
  }
};
