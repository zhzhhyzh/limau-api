const db = require("../models");
const _ = require("lodash");
const jwt = require("jwt-decode");

// Model
const psmbrprf = db.psmbrprf;
const psmbrvmd = db.psmbrvmd;

// Constant
const constant = require("../constant/generalConfig");
const telematicConfig = require("../constant/telematicConfig");
const i2goConfig = require("../constant/i2goConfig");

// Common
const common = require("./common");

async function check_token_validity(member_id, type) {
  return new Promise(async (resolve, reject) => {
    let member = await psmbrprf.findOne({
      where: {
        psmbruid: member_id
      }, raw: true
    });

    if (!member) return resolve(false);
    else {
      if (type == 'D') {
        if (!member || _.isEmpty(member.psmbrdid)) return resolve(false);
        else if (member && member.psmbrdid && !_.isEmpty(member.psmbrdid)) {
          // Check Expired
          let expired = false;
          if (member.psmbrttk && !_.isEmpty(member.psmbrttk)) {
            let decoded = await jwt(member.psmbrttk);
            if (!decoded || !decoded.exp) {
              expired = true;
            }
            const currentTime = Math.floor(Date.now() / 1000);
            if (decoded.exp < currentTime) expired = true;
          }

          if ((!member.psmbrttk || _.isEmpty(member.psmbrttk)) || expired) {
            if (expired) {
              // Renew Token
              await renewDamoovToken(member)
            } else {
              // Login Damoov
              await loginDamoov(member)
            }
          } else if (member.psmbrttk && !_.isEmpty(member.psmbrttk) && !expired) return resolve(true);
          else return resolve(false);
        }
        return resolve(false);
      } else {
        if (!member) return resolve(false);

        let today = new Date();
        if (member.psmbrptk && !_.isEmpty(member.psmbrptk)) {
          let expiry_date = new Date(member.psmbrpke);
          expiry_date.setDate(expiry_date.getDate() - 1);
          expiry_date.setHours(0, 0, 0, 0);
          today.setHours(0, 0, 0, 0);
          if (expiry_date.getTime() <= today.getTime()) {
            // Renew
            await loginI2go(member);
          }
        } else {
          // Login
          await loginI2go(member);
        }

        return resolve(true);
      }
    }
  })
}

function loginDamoov(member) {
  return new Promise(async (resolve, reject) => {
    // Login Telematic
    const tm_headers = {
      "content-type": "application/json",
      "accept": "application/json",
      "InstanceId": process.env.TM_API_ID
    }

    const tm_body = {
      "LoginFields": {
        "Devicetoken": member.psmbrdid
      },
      "Password": process.env.TM_API_KEY
    };

    await common.postAPI(
      telematicConfig.tm_base_URL + telematicConfig.tm_login_URL,
      tm_body,
      tm_headers,
      member.psmbruid,
      "C").then(async (response) => {
        // response = response.data;
        if (response && response.Status === 200) {
          response = response.Result ? response.Result : {};
          let t_option = {}
          if (response.AccessToken && response.AccessToken.Token)
            t_option.psmbrttk = response.AccessToken.Token;
          if (response.AccessToken && response.AccessToken.ExpiresIn)
            t_option.psmbrtke = response.AccessToken.ExpiresIn
          if (response.RefreshToken)
            t_option.psmbrtrt = response.RefreshToken;

          // Update Member Token - Telematic
          t_option.psmbrptk = i2go_token;
          await psmbrprf.update(t_option,
            { where: { psmbruid: member.psmbruid } }).catch(err => {
              console.log("Update Token Error", err)
              return reject(err);
            });
        }
      }).catch(err => {
        console.log("Error Telematic", err);
        return reject(err);
      });

    return resolve(true);
  })
}

function renewDamoovToken(member) {
  return new Promise(async (resolve, reject) => {
    // Renew Telematic Token
    const tm_headers = {
      "content-type": "application/json",
      "accept": "application/json",
    }

    const tm_body = {
      "AccessToken": member.psmbrttk,
      "RefreshToken": member.psmbrtrt
    }

    await common.postAPI(
      telematicConfig.tm_base_URL + telematicConfig.tm_refresh_URL,
      tm_body,
      tm_headers,
      member.psmbruid,
      "C").then(async (response) => {
        // response = response.data;
        if (response && response.Status === 200) {
          response = response.Result ? response.Result : {};
          let t_option = {}
          if (response.AccessToken && response.AccessToken.Token)
            t_option.psmbrttk = response.AccessToken.Token;
          if (response.AccessToken && response.AccessToken.ExpiresIn)
            t_option.psmbrtke = response.AccessToken.ExpiresIn
          if (response.RefreshToken)
            t_option.psmbrtrt = response.RefreshToken;

          // Update Member Token - Telematic
          t_option.psmbrptk = i2go_token;
          await psmbrprf.update(t_option,
            { where: { psmbruid: member.psmbruid } }).catch(err => {
              console.log("Update Token Error", err)
              return reject(err);
            });
        } else if (response && response.Status === 400) await loginDamoov(member);
      }).catch(err => {
        console.log("Error Telematic", err);
        return reject(err);
      });

    return resolve(true);
  })
}

function loginI2go(member) {
  return new Promise(async (resolve, reject) => {
    // Get BP Profile
    let bp_user = await psmbrvmd.findOne({
      where: {
        psmbrpid: member.psmbrpid
      }, raw: true
    });

    // Login i2go
    const i2go_headers = {
      "content-type": "application/json",
      "accept": "application/json",
    }

    const i2go_body = {
      "username": bp_user.psmbrunm,
      "password": bp_user.psmbrpwd
    };

    await common.postAPI(process.env.I2GO_BASE_URL + i2goConfig.i2go_login.url, i2go_body, i2go_headers, member.psmbruid, "C").then(async (resp) => {
      // Update i2go member token
      await psmbrprf.update({
        psmbrptk: resp.data.token,
        psmbrpke: resp.data.expiry,
      }, {
        where: {
          id: member.id
        }
      });
    }).catch(err => {
      console.log("Login to i2go Error", err);
      // return returnError(req, 500, "UNEXPECTEDERROR", res);
    });

  });
}

module.exports = {
  check_token_validity
};
