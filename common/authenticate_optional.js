const passport = require('passport');
const returnError = require('../common/error');
const conKey = require('../constant/key');
const db = require("../models");
const psusrprf = db.psusrprf;

module.exports = function authenticateRoute(req, res, next) {
  passport.authenticate('jwt', {
    session: false
  }, async (err, user, info) => {
    if (err || !user) {
      if (req.headers['api-key'] == process.env.I2GO_API_KEY) {
        // Auto Default as i2go user
        let isError = false;
        await psusrprf.findOne({
          where: {
            psusrunm: "i2gouser"
          }, raw: true
        }).then(async result => {
          if (result) {
            user = {
              id: result.id,
              psusrunm: result.psusrunm,
              psusrnam: result.psusrnam,
              psusreml: result.psusreml,
              psusrrol: result.psusrrol,
              psfstlgn: result.psfstlgn,
              pstfaact: result.pstfaact,
              pschgpwd: result.pschgpwd,
              psusrsts: result.psusrsts,
              prusrbrn: result.prusrbrn,
              psusrphn: result.psusrphn
            }
          } else isError = false;
        }).catch(err => { isError = false; })

        if (isError) return returnError(req, 408, "UNAUTHORIZED", res);
      } else if (req.headers['api-key'] == process.env.STATICWEB_API_KEY) {
        // Auto Default as Static Website user
        let isError = false;
        await psusrprf.findOne({
          where: {
            psusrunm: "staticweb"
          }, raw: true
        }).then(async result => {
          if (result) {
            user = {
              id: result.id,
              psusrunm: result.psusrunm,
              psusrnam: result.psusrnam,
              psusreml: result.psusreml,
              psusrrol: result.psusrrol,
              psfstlgn: result.psfstlgn,
              pstfaact: result.pstfaact,
              pschgpwd: result.pschgpwd,
              psusrsts: result.psusrsts,
              prusrbrn: result.prusrbrn,
              psusrphn: result.psusrphn
            }
          } else isError = false;
        }).catch(err => { isError = false; })

        if (isError) return returnError(req, 408, "UNAUTHORIZED", res);
      } else if (req.headers['api-key'] == process.env.AMLA_API_KEY) {
        // Auto Default as AMLA user
        let isError = false;
        await psusrprf.findOne({
          where: {
            psusrunm: "amlauser"
          }, raw: true
        }).then(async result => {
          if (result) {
            user = {
              id: result.id,
              psusrunm: result.psusrunm,
              psusrnam: result.psusrnam,
              psusreml: result.psusreml,
              psusrrol: result.psusrrol,
              psfstlgn: result.psfstlgn,
              pstfaact: result.pstfaact,
              pschgpwd: result.pschgpwd,
              psusrsts: result.psusrsts,
              prusrbrn: result.prusrbrn,
              psusrphn: result.psusrphn
            }
          } else isError = false;
        }).catch(err => { isError = false; })

        if (isError) return returnError(req, 408, "UNAUTHORIZED", res);

      } else if (req.headers['api-key'] == process.env.GOASSIST_API_KEY) {
        // Auto Default as GO-Assist user
        let isError = false;
        await psusrprf.findOne({
          where: {
            psusrunm: "goassistuser"
          }, raw: true
        }).then(async result => {
          if (result) {
            user = {
              id: result.id,
              psusrunm: result.psusrunm,
              psusrnam: result.psusrnam,
              psusreml: result.psusreml,
              psusrrol: result.psusrrol,
              psfstlgn: result.psfstlgn,
              pstfaact: result.pstfaact,
              pschgpwd: result.pschgpwd,
              psusrsts: result.psusrsts,
              prusrbrn: result.prusrbrn,
              psusrphn: result.psusrphn
            }
          } else isError = false;
        }).catch(err => { isError = false; })

        if (isError) return returnError(req, 408, "UNAUTHORIZED", res);
      } else {
        if (!err)
          return returnError(req, 408, "UNAUTHORIZED", res);
        else
          return returnError(req, 500, err, res);
      }
    }

    // Checking on blocking//
    req.user = user;
    if (user.psusrsts != 'A') return returnError(req, 408, "UNAUTHORIZED", res);

    if (req.headers['api-key'] !== process.env.API_KEY && req.headers['api-key'] !== process.env.I2GO_API_KEY && req.headers['api-key'] !== process.env.STATICWEB_API_KEY && req.headers['api-key'] !== process.env.AMLA_API_KEY && req.headers['api-key'] !== process.env.GOASSIST_API_KEY) {
      return returnError(req, 408, "UNAUTHORIZED", res);
    }

    next();
    //return next();
  })(req, res, next);

};
