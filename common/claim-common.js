const db = require("../models/index.js");
const { v4: uuidv4 } = require("uuid");
const common = require("./common.js");
const _ = require("lodash");

// Model
const psmbrprf = db.psmbrprf;
const pssyspar = db.pssyspar;

const Op = db.Sequelize.Op;

// Constant
// const constant = require("../constant/generalConfig");
const i2goConfig = require("../constant/i2goConfig");

function checkClaim(member_id, policyVersionId, headers_i2go) {
  return new Promise(async (resolve, reject) => {
    if (_.isEmpty(policyVersionId)) return reject('POLICYVERSIONIDISREQUIRED');

    // let member = await psmbrprf.findOne({
    //   where: {
    //     psmbruid: member_id,
    //   },
    //   raw: true,
    // });
    // if (!member) return reject('MEMBERNOTFOUND');

    // const headers_i2go = {
    //   "Content-Type": "application/json",
    //   Authorization: "i2go-id " + member.psmbrptk,
    // };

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
    });

    let get_claim_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_claim_with_policyversionid.url;
    get_claim_url = get_claim_url.replace("{{policyversionid}}", policyVersionId);

    let claimInfo = await common
      .getAPI(get_claim_url, {}, headers_i2go, member_id, "C", true)
      .catch((err) => {
        console.log(
          "Get Claim Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return reject('I2GOCLAIMERROR');
      });
    if (!claimInfo || _.isEmpty(claimInfo) || claimInfo.length == 0)
      return resolve({ data: [], hotline: hotline_number });
    else {
      let finalResult = [];

      //Get claim description list
      let claim_desc_array = [];
      let claim_type_desc = "";
      let ddl_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_claim_type.url;
      ddl_url = ddl_url.replace("{{key}}", "");
      let ddl = await common.getAPI(ddl_url, {}, headers_i2go, member_id, "C").catch(err => {
        console.log("Get Claim Type DDL Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return { ddl: [] };
      });

      if (ddl && ddl.length > 0) {
        claim_desc_array = ddl;
      }

      for (var i = 0; i < claimInfo.length; i++) {
        let claimObj = claimInfo[i];
        let claimHistoryArr = claimObj.extraData.statusHistory || [];
        let completeArr = [];
        if (claimHistoryArr.length > 0) {
          for (var z = 0; z < claimHistoryArr.length; z++) {
            let claimArrObj = claimHistoryArr[z];

            if (claimArrObj.status == "Incoming") {
              completeArr.push({
                status: claimArrObj.status,
                code: "submitted",
                date: claimArrObj.updatedAt
              })
            } else if (claimArrObj.status == "In Progress") {
              completeArr.push({
                status: claimArrObj.status,
                code: "processing",
                date: claimArrObj.updatedAt
              })
            } else if (claimArrObj.status == "Approved") {
              completeArr.push({
                status: claimArrObj.status,
                code: "approved",
                date: claimArrObj.updatedAt
              })
            } else if (claimArrObj.status == "Closed") {
              completeArr.push({
                status: claimArrObj.status,
                code: "closed",
                date: claimArrObj.updatedAt
              })
            } else if (claimArrObj.status == "Re-open") {
              completeArr.push({
                status: "Re-open",
                code: "reopened",
                date: claimArrObj.updatedAt
              })
            }
          }
        } else {
          completeArr = [{
            status: "Incoming",
            code: "submitted",
            date: ""
          }, {
            status: "In Progress",
            code: "processing",
            date: ""
          }, {
            status: "Decision",
            code: "decision",
            date: ""
          }];
        }

        if (completeArr.length = 1) {
          completeArr.push({
            status: "In Progress",
            code: "processing",
            date: ""
          });
          completeArr.push({
            status: "Decision",
            code: "decision",
            date: ""
          });
        } else if (completeArr.length = 2) {
          completeArr.push({
            status: "Decision",
            code: "decision",
            date: ""
          });
        }

        //Retrieve specific Claim Type Description
        let claimType = claimObj.extraData.claimType;
        let filteredClaimTypeArray = claim_desc_array.filter((item) => item.key == claimType);
        claim_type_desc = filteredClaimTypeArray.length > 0 ? filteredClaimTypeArray[0].value : "";

        finalResult.push({
          claimNumber: claimObj.number,
          claimStatus: claimObj.status,
          incidentDate: claimObj.incidentDate,
          incidentType: claimObj.extraData.claimType,
          incidentTypeDesc: claim_type_desc || "",
          claimStatusHistory: completeArr,
        })
      }

      //Get latest records
      finalResult = [finalResult.reduce((latestClaim, currentClaim) => {
        let currentClaimNumber = currentClaim?.claimNumber || "0";
        if (currentClaimNumber != "") {
          currentClaimNumber = currentClaimNumber.split("-")[1];
        }
        let latestClaimNumber = latestClaim?.claimNumber || "0";
        if (latestClaimNumber != "") {
          latestClaimNumber = latestClaimNumber.split("-")[1];
        }

        return parseInt(currentClaimNumber) > parseInt(latestClaimNumber) ? currentClaim : latestClaim;
      })];

      return resolve({ data: finalResult, hotline: hotline_number });
    }
  });
}

module.exports = {
  checkClaim,
};
