// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");
const fs = require('fs');
const FormData = require('form-data');

// Table File
const psmbrprf = db.psmbrprf;
const psdocmas = db.psdocmas;
const pssyspar = db.pssyspar;

// Common Function
const Op = db.Sequelize.Op;
const sequelize = db.Sequelize;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const general = require("../common/general");
const connection = require("../common/db");
const vehicleCommon = require("../common/vehicle-common");
// Input Validation

// Constant
const i2goConfig = require("../constant/i2goConfig");
const goAssistConfig = require("../constant/goassistConfig");
const constant = require("../constant/generalConfig");

exports.get_claim_list_status = async (req, res) => {
  let claimNumber = req.query.claim_number ? req.query.claim_number : "";

  // if (!claimNumber || _.isEmpty(claimNumber)) {
  //   return returnError(req, 500, "RECORDIDISREQUIRED", res);
  // }

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let get_claim_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_claim.url;
  get_claim_url = get_claim_url.replace("{{claimnumber}}", claimNumber);

  let claimInfo = await common
    .getAPI(get_claim_url, {}, headers_i2go, req.user.psmbruid, "C")
    .catch((err) => {
      console.log(
        "Get Claim Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });
  if (!claimInfo || _.isEmpty(claimInfo))
    return returnError(req, 500, "NORECORDFOUND", res);
  else {
    let claimArr = [];
    let ddl_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_claim_type.url;

    for (var i = 0; i < claimInfo.length; i++) {
      let claimInfoObj = claimInfo[i];
      let claim_type_desc = "";

      ddl_url = ddl_url.replace("{{key}}", claimInfoObj.extraData.claimType);
      let ddl = await common.getAPI(ddl_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Get Claim Type DDL Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return { ddl: [] };
      });

      if (ddl && ddl.length == 1) {
        claim_type_desc = ddl[0].value;
      }

      claimArr.push({
        claimNumber: claimInfoObj.number,
        claimStatus: claimInfoObj.status,
        incidentDate: claimInfoObj.incidentDate,
        incidentType: claimInfoObj.extraData.claimType,
        incidentTypeDesc: claim_type_desc || ""
      });
    }

    //Retrieve Hotline number
    let hotline_number = "";
    await pssyspar.findOne({
      raw: true,
      attributes: ['psclmcnt']
    }).then(async syspar => {
      if (syspar) {
        hotline_number = syspar.psclmcnt;
      }
    }).catch(err => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });

    return returnSuccess(200, { data: claimArr, hotline: hotline_number }, res);
  }
}

exports.list_rsa = async (req, res) => {
  let url = goAssistConfig.base_URL + goAssistConfig.list_rsa_url;
  await common.getAPI(url, {
    psmbruid: req.user.psmbruid,
  }, { "api-key": goAssistConfig.api_key }, req.user.psmbruid, "C").then(async (resp) => {
    if (resp.message.data && resp.message.data.length > 0) {
      let messageData = resp.message.data;
      let newRow = [];
      for (var i = 0; i < messageData.length; i++) {
        let messageDataObj = messageData[i];
        newRow.push({
          caseNumber: messageDataObj.pstrxsrf,
          issueType: messageDataObj.pstrxiss,
          issueTypeDesc: messageDataObj.pstrxissdsc,
          incidentDate: messageDataObj.pstrxdat,
          policyId: messageDataObj.pstrxpid,
          vehicleNumber: messageDataObj.psvchcpl,
          policyName: messageDataObj.pstrxpnm,
        });
      }
      return returnSuccess(200, { data: newRow }, res);
    } else {
      return returnSuccess(200, { data: [] }, res);
    }
  }).catch(err => {
    console.log("Get RSA Error", err);
    return returnError(req, err.response.status, "", res, "GOASSISTERROR", err.response.data.message);
  });
}

// Check incident date is within the policy cover period or not - Commented as not using anymore
// exports.check_claim_eligibility = async (req, res) => {
//   let selectedDate = req.body.selectedDate ? req.body.selectedDate : "";
//   let policyVersionId = req.body.policyVersionId ? req.body.policyVersionId : "";
//   let policyId = req.body.policyId ? req.body.policyId : "";

//   let member = await psmbrprf.findOne({
//     where: {
//       psmbruid: req.user.psmbruid,
//     },
//     raw: true,
//   });
//   if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

//   if (policyId == "") {
//     if (!selectedDate || _.isEmpty(selectedDate)) {
//       console.log("Selected Date is empty.");
//       return returnError(req, 500, "RECORDIDISREQUIRED", res);
//     }

//     if (!policyVersionId || _.isEmpty(policyVersionId)) {
//       console.log("Policy Version Id is empty.");
//       return returnError(req, 500, "RECORDIDISREQUIRED", res);
//     }

//     const headers_i2go = {
//       "Content-Type": "application/json",
//       Authorization: "i2go-id " + member.psmbrptk,
//     };

//     let get_policy_version_url =
//       process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
//     get_policy_version_url = get_policy_version_url.replace("{{versionID}}", policyVersionId);

//     let policyVersion = await common
//       .getAPI(get_policy_version_url, {}, headers_i2go, req.user.psmbruid, "C", false)
//       .catch((err) => {
//         console.log(
//           "Get Policy Version Error",
//           err && err.response
//             ? err.response.data
//               ? err.response.data
//               : err.response
//             : err
//         );
//         return "";
//       });

//     let result = {};
//     if (!policyVersion || _.isEmpty(policyVersion))
//       return returnError(req, 500, "NORECORDFOUND", res);
//     else {
//       let startDate = policyVersion.startDate && policyVersion.startDate != "" ? policyVersion.startDate : "";
//       let endDate = policyVersion.endDate && policyVersion.endDate != "" ? policyVersion.endDate : "";

//       if (startDate == "" || endDate == "") {
//         console.log("Start Date or End Date is empty.");
//         return returnError(req, 500, "UNEXPECTEDERROR", res);
//       }

//       result.startDate = startDate;
//       result.endDate = endDate;

//       startDate = new Date(startDate);
//       endDate = new Date(endDate);
//       selectedDate = new Date(selectedDate);

//       if (selectedDate >= startDate && selectedDate <= endDate) {
//         result.eligible = true;
//       } else {
//         result.eligible = false;
//       }
//     }
//     return returnSuccess(200, { data: result, test: "Without RSA" }, res);
//   } else {
//     if (!selectedDate || _.isEmpty(selectedDate)) {
//       console.log("Selected Date is empty.");
//       return returnError(req, 500, "RECORDIDISREQUIRED", res);
//     }

//     const headers_i2go = {
//       "Content-Type": "application/json",
//       Authorization: "i2go-id " + member.psmbrptk,
//     };

//     let get_policy_url =
//       process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_detail.url;
//     get_policy_url = get_policy_url.replace("{{policyID}}", policyId);

//     let policy = await common
//       .getAPI(get_policy_url, {}, headers_i2go, req.user.psmbruid, "C", false)
//       .catch((err) => {
//         console.log(
//           "Get Policy Error",
//           err && err.response
//             ? err.response.data
//               ? err.response.data
//               : err.response
//             : err
//         );
//         return "";
//       });

//     if (!policy || _.isEmpty(policy)) { return returnError(req, 500, "NORECORDFOUND", res); }
//     else {
//       let polVerId = policy.versions[0].id;
//       if (!polVerId || _.isEmpty(polVerId)) {
//         console.log("Policy Version Id is empty.");
//         return returnError(req, 500, "RECORDIDISREQUIRED", res);
//       }

//       let get_policy_version_url =
//         process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
//       get_policy_version_url = get_policy_version_url.replace("{{versionID}}", polVerId);

//       let policyVersion = await common
//         .getAPI(get_policy_version_url, {}, headers_i2go, req.user.psmbruid, "C", false)
//         .catch((err) => {
//           console.log(
//             "Get Policy Version Error",
//             err && err.response
//               ? err.response.data
//                 ? err.response.data
//                 : err.response
//               : err
//           );
//           return "";
//         });

//       let result = {};
//       if (!policyVersion || _.isEmpty(policyVersion)) {
//         return returnError(req, 500, "NORECORDFOUND", res);
//       }
//       else {
//         let startDate = policyVersion.startDate && policyVersion.startDate != "" ? policyVersion.startDate : "";
//         let endDate = policyVersion.endDate && policyVersion.endDate != "" ? policyVersion.endDate : "";

//         if (startDate == "" || endDate == "") {
//           console.log("Start Date or End Date is empty.");
//           return returnError(req, 500, "UNEXPECTEDERROR", res);
//         }

//         result.startDate = startDate;
//         result.endDate = endDate;

//         startDate = new Date(startDate);
//         endDate = new Date(endDate);
//         selectedDate = new Date(selectedDate);

//         if (selectedDate >= startDate && selectedDate <= endDate) {
//           result.eligible = true;
//         } else {
//           result.eligible = false;
//         }
//       }
//       return returnSuccess(200, { data: result }, res);
//     }
//   }
// }

exports.check_claim_eligibility = async (req, res) => {
  let errorObj = {};
  if (!req.body.veh_no) errorObj.veh_no = "FIELDISREQUIRED";
  if (!req.body.dateOfAccident) errorObj.dateOfAccident = "FIELDISREQUIRED";
  if (!req.body.claimType) errorObj.claimType = "FIELDISREQUIRED";
  if (!req.body.policyNo) errorObj.policyNo = "FIELDISREQUIRED";

  if (!_.isEmpty(errorObj)) {
    return returnError(req, 400, errorObj, res);
  }

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let check_eligibility_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_check_eligibility.url;

  let body = {
    vehicleNumber: req.body.veh_no,
    dateOfAccident: req.body.dateOfAccident,
    claimType: req.body.claimType,
    policyNumber: req.body.policyNo
  }

  await common
    .postAPI(check_eligibility_url, body, headers_i2go, req.user.psmbruid, "C")
    .then((result) => {
      if (result) {
        return returnSuccess(200, { isEligible: true }, res);
      }
    })
    .catch((err) => {
      console.log(
        "Check Eligibility Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );

      let reasonText = "";
      if (err && err.response && err.response.data) {
        let error = err.response.data;
        if (error.data.dateOfAccident) {
          reasonText = error.data.dateOfAccident[0];
        }

        if (error.data.claimType) {
          reasonText = error.data.claimType[0];
        }
      }

      return returnSuccess(200, { isEligible: false, reason: reasonText }, res);
    });
}

exports.create_claim = async (req, res) => {
  let errorObj = {};
  if (!req.body.veh_no) errorObj.veh_no = "FIELDISREQUIRED";
  if (!req.body.dateOfAccident) errorObj.dateOfAccident = "FIELDISREQUIRED";
  if (!req.body.claimType) errorObj.claimType = "FIELDISREQUIRED";
  if (!req.body.policyNumber) errorObj.policyNumber = "FIELDISREQUIRED";
  if (req.body.attachmentName && req.body.attachmentName.length == 0) errorObj.attachmentName = "FIELDISREQUIRED";

  if (!_.isEmpty(errorObj)) {
    return returnError(req, 400, errorObj, res);
  }

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  let headers_i2go = {
    "Content-Type": "multipart/form-data",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let create_claim_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_create_claim.url;

  let attachmentsNameArray = req.body.attachmentName;
  let attachmentPathArray = [];
  for (var i = 0; i < attachmentsNameArray.length; i++) {
    let attObj = attachmentsNameArray[i];
    //Get Uploaded video or photo
    let docInfo = await psdocmas.findOne({
      where: {
        psdocfnm: attObj,
      },
      raw: true,
    });
    if (!docInfo) return returnError(req, 500, "ATTACHMENTNOTFOUND", res);

    let baseFilePath = returnBaseFilePath(docInfo.psdoctyp);
    let filePath = baseFilePath + docInfo.psdocfnm;
    if (fs.existsSync(filePath)) {
      attachmentPathArray.push({ path: filePath, name: docInfo.psdoconm });
    } else {
      return returnError(req, 500, "ATTACHMENTNOTEXIST", res);
    }
  }


  if (attachmentPathArray.length > 0) {
    const formData = new FormData();
    formData.append('vehicleNumber', req.body.veh_no);
    formData.append('dateOfAccident', req.body.dateOfAccident);
    formData.append('claimType', req.body.claimType);
    formData.append('policyNumber', req.body.policyNumber);

    attachmentPathArray.forEach(file => {
      formData.append('attachments', fs.createReadStream(file.path), { filename: file.name });
    });

    await common
      .postAPI(create_claim_url, formData, headers_i2go, req.user.psmbruid, "C")
      .then(async (result) => {
        if (result) {
          attachmentPathArray.forEach(async file => {
            if (fs.existsSync(file.path)) {
              fs.unlinkSync(file.path);
              console.log("Document Deleted : " + file.name);
            }

            // Remove from Document Master
            let document = await psdocmas.findOne({
              where: {
                psdocfnm: file.name
              }, raw: true
            });
            if (document) {
              await psdocmas.destroy({
                where: {
                  id: document.id
                }
              }).catch(err => {
                console.log("Delete Document Error", err);
              });
            }
          });

          //Retrieve Hotline number
          let hotline_number = "";
          await pssyspar.findOne({
            raw: true,
            attributes: ['psclmcnt']
          }).then(async syspar => {
            if (syspar) {
              hotline_number = syspar.psclmcnt;
            }
          }).catch(err => {
            console.log("Get Holine Error:", err);
          });

          return returnSuccess(200, { claimNo: result.data.number, claimUUID: result.data.self.id, hotline: hotline_number }, res);
        } else {
          return returnError(req, 500, "UNEXPECTEDERROR", res);
        }
      })
      .catch((err) => {
        console.log(
          "Create Claim Error",
          //err
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  } else {
    return returnError(req, 500, "ATTACHMENTNOTEXIST", res);
  }
}

exports.check_incident_type = async (req, res) => {
  let claimNumber = req.body.claim_number ? req.body.claim_number : "";
  if (!claimNumber || _.isEmpty(claimNumber)) {
    return returnError(req, 400, { claim_number: "FIELDISREQUIRED" }, res);
  }

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let get_claim_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_claim.url;
  get_claim_url = get_claim_url.replace("{{claimnumber}}", claimNumber);

  let claimInfo = await common
    .getAPI(get_claim_url, {}, headers_i2go, req.user.psmbruid, "C")
    .catch((err) => {
      console.log(
        "Get Claim Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });
  if (!claimInfo || _.isEmpty(claimInfo))
    return returnError(req, 500, "NORECORDFOUND", res);
  else {
    let resultObj = {};

    let claimInfoObj = claimInfo[0];
    resultObj = {
      claimNumber: claimInfoObj.number,
      claimStatus: claimInfoObj.status,
      incidentDate: claimInfoObj.incidentDate,
      incidentType: claimInfoObj.extraData.claimType,
      isWindscreen: claimInfoObj.extraData.claimType == "WINDSCREEN" ? true : false,
      isTheft: claimInfoObj.extraData.claimType == "THEFT" ? true : false,
      isApproved: claimInfoObj.status == "Approved" ? true : false,
      carMake: ""
    };

    //Get Vehicle Make
    let version_id = claimInfoObj.policyVersion.id;
    let policy_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
    policy_url = policy_url.replace("{{versionID}}", version_id);

    let policy = await common
      .getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C", true)
      .catch((err) => {
        console.log(
          "Get Policy Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });
    if (!policy) return returnError(req, 500, "NORECORDFOUND", res);

    // Get Item Information
    let url = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
    url = url.replace("{{vehicle}}", policy.items[0].id);
    let vehicle = await common
      .getAPI(url, {}, headers_i2go, req.user.psusrunm, "C", true)
      .catch((err) => {
        console.log(
          "Get Vehicle Details Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);

    let carMake = await vehicleCommon.getVehicle_field(vehicle.attributes, "make");
    if (!_.isEmpty(carMake)) {
      resultObj.carMake = carMake;
    }

    return returnSuccess(200, { data: resultObj }, res);
  }
}

exports.list_repairers = async (req, res) => {
  if (!req.query.isWarranty) return returnError(req, 400, { isWarranty: "FIELDISREQUIRED" }, res);
  if (req.query.isWarranty == "Y") {
    if (!req.query.veh_make) return returnError(req, 400, { veh_make: "FIELDISREQUIRED" }, res);
  }

  let url = goAssistConfig.base_URL + goAssistConfig.list_repairer_url;
  await common.getAPI(url, {
    psmbruid: req.user.psmbruid,
    isWarranty: req.query.isWarranty,
    carmake: req.query.veh_make
  }, { "api-key": goAssistConfig.api_key }, req.user.psmbruid, "C").then(async (resp) => {
    if (resp.message.data && resp.message.data.length > 0) {
      let messageData = resp.message.data;
      let newRow = [];

      for (var i = 0; i < messageData.length; i++) {
        let messageDataObj = messageData[i];
        newRow.push({
          workshopName: messageDataObj.pswrsnme,
          phoneNo: messageDataObj.pswrspph,
          workshopAddress: messageDataObj.pswrsadr,
          workshopPostcode: messageDataObj.pswrsadp,
          workshopCity: messageDataObj.pswrsact,
          workshopState: messageDataObj.pswrsast,
          workshopLongitude: messageDataObj.pswrslng,
          workshopLatitude: messageDataObj.pswrslat
        });
      }
      return returnSuccess(200, { data: newRow }, res);
    } else {
      return returnSuccess(200, { data: [] }, res);
    }
  }).catch(err => {
    console.log("Get Repairers Error", err);
    return returnError(req, err.response.status, "", res, "GOASSISTERROR", err.response.data.message);
  });
}

exports.list_claim_progress = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  let claimProgressArr = [];
  claimProgressArr.push({
    status: "Notification - Incoming",
    date: "2024-01-03",
    type: "incoming"
  });
  claimProgressArr.push({
    status: "Notification - Submitted",
    date: "2024-01-01",
    type: "submitted"
  });
  claimProgressArr.push({
    status: "Claim - In Progress",
    date: "2024-01-03",
    type: "in_progress"
  });
  claimProgressArr.push({
    status: "Claim - Pending For Offer",
    date: "2024-01-03",
    type: "offer"
  });
  claimProgressArr.push({
    status: "Claim - Pending Claimant Acceptance",
    date: "2024-01-03",
    type: "acceptance"
  });
  claimProgressArr.push({
    status: "Claim - Approved",
    date: "2024-01-06",
    type: "approved"
  });

  return returnSuccess(200, { data: claimProgressArr }, res);
}

exports.claim_type_ddl = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid
    }, raw: true
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": 'application/json',
    "Authorization": 'i2go-id ' + member.psmbrptk
  }

  let ddl_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_claim_type.url;
  ddl_url = ddl_url.replace("{{key}}", "");
  let ddl = await common.getAPI(ddl_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
    console.log("Get Claim Type DDL Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
    return { ddl: [] };
  });

  return returnSuccess(200, ddl, res);
}

function returnBaseFilePath(doctyp) {
  let DIR = "";
  if (doctyp == "1") DIR = constant.documentTempPath;
  else if (doctyp == "2") DIR = constant.notificationAttachmentPath;
  else if (doctyp == "3") DIR = constant.notificationImagePath;
  else if (doctyp == "4") DIR = constant.emailAttachmentPath;
  else if (doctyp == "5") DIR = constant.memberProfilePicturePath;
  else if (doctyp == "6") DIR = constant.samplePath;
  else if (doctyp == "7") DIR = constant.vehicleIconPath;
  else if (doctyp == "8") DIR = constant.vehicleImagePath;
  else if (doctyp == "9") DIR = constant.contentDocumentPath;

  return DIR;
}