const db = require("../models");
const Op = db.Sequelize.Op;
const usrlgnpf = db.usrlgnpf;
const passport = require('passport');
const returnError = require('../common/error');
const conKey = require('../constant/key');
const common = require('./common');
const jwtDecode = require("jwt-decode");
const _ = require("lodash");

const psmbrprf = db.psmbrprf;

module.exports = function authenticateRoute(req, res, next) {
  passport.authenticate('jwt', {
    session: false
  }, async (err, user, info) => {
    if (err || !user) {
      if (!err)
        return returnError(req, 408, "UNAUTHORIZED", res);
      else
        return returnError(req, "400", err, res);
    }

    // Single Session
    // Validate Token
    let userlgn = await usrlgnpf.findOne({
      where: {
        psusrunm: user.psusrunm
      }, raw: true
    });

    if (userlgn) {
      if (req.headers['authorization'] != userlgn.pslgntkn) return returnError(req, 408, "MULTIPLELOGIN", res);
      else if (userlgn.pslgntkn == '') return returnError(req, 408, "UNAUTHORIZED", res);
    } else return returnError(req, 408, "UNAUTHORIZED", res);

    // Check Telematic Token -- Start
    let member = await psmbrprf.findOne({
      where: {
        psmbruid: user.psmbruid
      }, raw: true, attributes: ['psmbruid', 'psmbrttk', 'psmbrtrt', 'psmbrtri', 'psmbrtke']
    });

    if (member && member.psmbrttk && !_.isEmpty(member.psmbrttk)) {
      // Check to Renew Token (Telematic)
      if (member && member.psmbrtri && !_.isNaN(new Date(member.psmbrtri).getTime())) {
        let expiryDate = new Date(member.psmbrtri);
        expiryDate.setSeconds(expiryDate.getSeconds() + member.psmbrtke);
        if (expiryDate.getTime() < new Date().getTime()) {
          // Refresh Token
          await common.postAPI(telematicConfig.tm_base_URL + telematicConfig.tm_refresh_URL, {
            AccessToken: member.psmbrttk,
            RefreshToken: member.psmbrtrt,
          }, tm_headers, member.psmbruid, "C").then(async (response) => {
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

              // Update Member Token
              await psmbrprf.update(t_option,
                { where: { psmbruid: member.psmbruid } }).catch(err => {
                  console.log("Update Token Error", err)
                });
            }
          }).catch(err => {
            console.log("Error Refresh Telematic Token", err);
          });
        }
      }
    }
    // Check Telematic Token -- End

    // Checking on blocking//
    req.user = user;

    if (req.headers['api-key'] !== process.env.API_KEY) {
      return returnError(req, 400, "INVALIDKEY", res);
    }

    next();
    //return next();
  })(req, res, next);

};
