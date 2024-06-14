const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const db = require("../models");
const psusrprf = db.psusrprf;
const pscommas = db.pscommas;
const psmbrprf = db.psmbrprf;
const opts = {};

opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = "secret";

module.exports = passport => {
  passport.use(
    new JwtStrategy(opts, (jwt_payload, done) => {
      // Check if it is admin token
      psusrprf.findByPk(jwt_payload.id, { raw: true }).then(async result => {
        if (result) {
          let user = {
            id: result.id,
            psusrunm: result.psusrunm,
            psusrnme: result.psusrnme,
            psusrnam: result.psusrnam,
            psusreml: result.psusreml,
            psusrtyp: result.psusrtyp,
            psfstlgn: result.psfstlgn,
            pstfaact: result.pstfaact,
            pschgpwd: result.pschgpwd,
            psusrsts: result.psusrsts,
            psusrphn: result.psusrphn,
            psusrals: result.psusrals,
            psusrrol: result.psusrrol
          }

          // // let member = await psmbrprf.findOne({where:{psmbruid:result.psmbruid},raw:true,result:['psmbruid','psmbrpid']})
          // if(member){
          //   user.psmbruid = member.psmbruid;
          //   user.psmbrpid = member.psmbrpid;
          // }else{
          user.psmbruid = "";
          user.psmbrpid = "";
          // }

          return done(null, user);
        } else {
          // Check if it is member token
          let user = await psusrprf.findOne({
            where: {
              psmbrpid: jwt_payload.user_id
            }, raw: true, attributes: ['psusrunm', 'psusrnam', 'psusreml', 'psusrtyp', 'psfstlgn', 'pstfaact', 'pschgpwd', 'psusrsts', 'psusrphn', 'psusrrol']
          });

          if (!user) return done(null, false);
          else {
            let member = await psmbrprf.findOne({
              where: {
                psmbrpid: jwt_payload.user_id
              }, raw: true
            });
            if (member) {
              user.psmbruid = member.psmbruid;
              user.psmbrpid = member.psmbrpid;
              user.psmbrpln = member.psmbrpln;
            } else {
              user.psmbruid = "";
              user.psmbrpid = "";
              user.psmbrpln = "1";
            }
            return done(null, user);
          }
        }
      }).catch(err => console.log(err));
    }));
};
