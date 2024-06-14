// Import
const db = require("../models");
const _ = require("lodash");
const fs = require("fs");
// Table File
const prnottrc = db.prnottrc;
const psusrprf = db.psusrprf;
const psmbrprf = db.psmbrprf;
const psusrscb = db.psusrscb;
const psnotimg = db.psnotimg;
const psnotipf = db.psnotipf;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const general = require("../common/general");
const fieldNames = require("../constant/fieldNames");

// Input Validation
const validatePrnottrcInput = require("../validation/prnottrc-validation");
// Constant
const genConfig = require("../constant/generalConfig");

exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  let userNameArr = [];
  if (req.query.search && !_.isEmpty(req.query.search)) {
    let userInfo = await psusrprf.findAll({
      where: {
        [Op.or]: [
          { psusrunm: { [Op.eq]: req.query.search } },
          { psusrunm: { [Op.like]: "%" + req.query.search + "%" } },
          { psusrnam: { [Op.eq]: req.query.search } },
          { psusrnam: { [Op.like]: "%" + req.query.search + "%" } },
          { psusreml: { [Op.eq]: req.query.search } },
          { psusreml: { [Op.like]: "%" + req.query.search + "%" } },
        ],
      }, raw: true, attributes: ["psusrunm"]
    });

    if (userInfo.length > 0) {
      for (var i = 0; i < userInfo.length; i++) {
        userNameArr.push(userInfo[i].psusrunm);
      }
    }

    if (userNameArr.length > 0) {
      option.psusrunm = userNameArr;
    } else {
      option.psusrunm = "";
    }
  }

  if (!_.isEmpty(req.query.pstrctyp)) {
    option.pstrctyp = req.query.pstrctyp;
    // from = 0;
  }

  if (!_.isEmpty(req.query.psrsvsts)) {
    option.psrsvsts = req.query.psrsvsts;
    // from = 0;
  }

  const { count, rows } = await prnottrc.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [["id", "ASC"]],
    raw: true,
    attributes: ["id", "psusrunm", "pstrctyp", "pstrcphm", "psapptkn"],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];
    let user = await psusrprf.findOne({
      where: { psusrunm: obj.psusrunm },
      raw: true,
      attributes: ["psusrnam", "psusreml", "psapptkn", 'psusrunm', "psusrphn"],
    });

    if (user) {
      obj.psusrnam = user.psusrnam;
      obj.psusreml = user.psusreml;
      obj.pstrcphn = user.psusrphn;
      // if (!obj.psapptkn || _.isEmpty(obj.psapptkn)) obj.psapptkn = user.psapptkn;

      // Find member
      let member = await psmbrprf.findOne({
        where: {
          psmbreml: user.psusrunm
        }, raw: true, attributes: ['psmbruid']
      });
      if (member) obj.psmbruid = member.psmbruid;
      else obj.psmbruid = "";
    }

    if (!_.isEmpty(obj.pstrctyp)) {
      let trctype = await common.retrieveSpecificGenCodes(
        req,
        "TRCTYPE",
        obj.pstrctyp
      );
      obj.pstrctypdsc = trctype.prgedesc ? trctype.prgedesc : "";
    }

    newRows.push(obj);
  }

  // Search Template Use Metadata
  let psnotcde = req.query.psnotcde;
  let psnotchn = req.query.psnotchn;
  let psmsglng = req.query.psmsglng;
  let metadata = {};
  let extraData = {};
  if (psnotcde && psnotchn && psmsglng && !_.isEmpty('' + psnotcde) && !_.isEmpty('' + psnotchn) && !_.isEmpty('' + psmsglng)) {
    // Search Template Message
    let message = await psnotimg.findOne({
      where: {
        psnotcde,
        psnotchn,
        psmsglng
      }, raw: true, attributes: ['psmsgmta']
    });
    if (message){
      metadata = message.psmsgmta;
    }

    let extraDataInfo = await psnotipf.findOne({
      where: {
        psnotcde,
        psnotchn
      }, raw: true, attributes: ['pskeybdy']
    });

    if (extraDataInfo){
      extraData = extraDataInfo.pskeybdy;
    }
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "prnottrc", key: ["psusrunm", "pstrctyp"], metadata, extraData },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.findOne = async (req, res) => {
  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    await prnottrc.findOne({
      where: {
        id: req.query.id
      }, raw: true
    }).then(async nottrc => {
      if (nottrc) {
        if (!_.isEmpty(nottrc.pstrctyp)) {
          let trctype = await common.retrieveSpecificGenCodes(
            req,
            "TRCTYPE",
            nottrc.pstrctyp
          );
          nottrc.pstrctypdsc = trctype.prgedesc ? trctype.prgedesc : "";
        }
        if (!_.isEmpty(nottrc.psrsvsts)) {
          let YESORNO = await common.retrieveSpecificGenCodes(
            req,
            "YESORNO",
            nottrc.psrsvsts
          );
          nottrc.psrsvstsdsc = YESORNO.prgedesc ? YESORNO.prgedesc : "";
        }

        let user = await psusrprf.findOne({
          where: { psusrunm: nottrc.psusrunm },
          raw: true,
          attributes: ["psusrnam", "psusreml", "psusrunm", "psusrphn"],
        });

        if (user) {
          nottrc.psusrnam = user.psusrnam;
          nottrc.psusreml = user.psusreml;
          nottrc.pstrcphm = user.psusrphn;

          // Find Member
          let member = await psmbrprf.findOne({
            where: {
              psmbreml: user.psusrunm
            }, raw: true
          });
          if (member) nottrc.psmbruid = member.psmbruid;
          else nottrc.psmbruid = "";
        }

        return returnSuccess(200, nottrc, res);
      } else return returnError(req, 500, 'NORECORDFOUND', res);
    }).catch(err => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
  }
}

exports.create = async (req, res) => {
  //Validation
  const { errors, isValid } = validatePrnottrcInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);

  let ddlErrors = {};
  let trctyp = await common.retrieveSpecificGenCodes(
    req,
    "TRCTYPE",
    req.body.pstrctyp
  );
  if (!trctyp || trctyp.prgedesc == "") ddlErrors.pstrctyp = "INVALIDDATAVALUE";
  let user = await psusrprf.findOne({
    where: { psusrunm: req.body.psusrunm },
    raw: true,
    attributes: ["psusrunm"],
  });
  if (!user) ddlErrors.psusrunm = "USERNOTFOUND";

  if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);

  prnottrc
    .findOne({
      where: {
        psusrunm: req.body.psusrunm,
        pstrctyp: req.body.pstrctyp,
        //psapptkn: req.body.psapptkn
      },
      raw: true,
    })
    .then(async (data) => {
      if (data) return returnError(req, 500, "RECORDEXISTS", res);
      console.log()
      const new_trc = {
        psusrunm: req.body.psusrunm,
        pstrctyp: req.body.pstrctyp,
        pstrcphm: req.body.pstrcphm,
        psapptkn: req.body.psapptkn,
        // psrsvsts: req.body.psrsvsts,
        crtuser: req.user.psusrunm,
        mntuser: req.user.psusrunm,
      };

      await prnottrc
        .create(new_trc)
        .then((data) => {
          let created = data.get({ plain: true });
          common.writeMntLog(
            "prnottrc",
            null,
            null,
            created.psusrunm + "-" + created.pstrctyp,
            "A",
            req.user.psusrunm
          );
          return returnSuccessMessage(req, 200, "RECORDCREATED", res);
        })
        .catch((err) => {
          console.log(err);
          return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

exports.update = async (req, res) => {
  //Validation
  const { errors, isValid } = validatePrnottrcInput(req.body, 'C');
  if (!isValid) return returnError(req, 400, errors, res);

  await prnottrc.findOne({
    where: {
      psusrunm: req.body.psusrunm,
      pstrctyp: req.body.pstrctyp
    }
    , raw: true, attributes: { exclude: ['mntuser', 'updatedAt', 'createdAt'] }
  }).then(nottrc => {
    if (nottrc) {
      const new_nottrc = {
        psapptkn: req.body.psapptkn,
        pstrcphm: req.body.pstrcphm,
        mntuser: req.user.psusrunm
      }

      prnottrc.update(new_nottrc,
        {
          where: {
            id: nottrc.id
          }, returning: true, plain: true
        }).then(async () => {
          common.writeMntLog('prnottrc', nottrc, await prnottrc.findByPk(nottrc.id, { raw: true }), nottrc.psusrunm + "-" + nottrc.pstrctyp, 'C', req.user.psusrunm);
          return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
        }).catch(err => {
          console.log(err);
          return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    } else return returnError(req, 500, "NORECORDFOUND", res);
  });
}

exports.delete = (req, res) => {
  if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  prnottrc
    .findOne({
      where: {
        id: req.body.id,
      },
      raw: true,
    })
    .then(async (trc) => {
      if (trc) {
        await prnottrc
          .destroy({
            where: { id: trc.id },
          })
          .then(() => {
            common.writeMntLog(
              "prnottrc",
              null,
              null,
              trc.psusrunm + "-" + trc.pstrctyp,
              "D",
              req.user.psusrunm
            );
            return returnSuccessMessage(req, 200, "RECORDDELETED", res);
          })
          .catch((err) => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      } else return returnError(req, 500, "NORECORDFOUND", res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

exports.test = async (req, res) => {
  if (!req.body.pstrctyp || req.body.pstrctyp === "")
    return returnError(req, 400, { pstrctyp: "FIELDISREQUIRED" }, res);
  else {
    let msg = formatTemplate(req.body.prnotmsg);
    if (req.body.pstrctyp === "EML") {
      let attachments = [];
      for (var i = 0; i < req.body.prnotiat.length; i++) {
        let obj = {};
        obj.filename = req.body.prnotiat[i].prnotonm;
        let exists = false;
        exists = fs.existsSync(
          genConfig.documentTempPath + req.body.prnotiat[i].prnotsnm
        );

        if (exists) {
          obj.path = genConfig.documentTempPath + req.body.prnotiat[i].prnotsnm;
          attachments.push(obj);
        } else {
          let exists2 = fs.existsSync(
            genConfig.notificationAttachmentPath + req.body.prnotiat[i].prnotsnm
          );

          if (exists2) {
            obj.path =
              genConfig.notificationAttachmentPath +
              req.body.prnotiat[i].prnotsnm;
            attachments.push(obj);
          }
        }
      }

      for (let k = 0; k < req.body.psusreml.length; k++) {
        await general.sendEmail(
          req,
          req.body.psusreml[k],
          req.body.prnotttl,
          msg,
          "TEST",
          false,
          null,
          [],
          attachments
        );
      }

      return returnSuccessMessage(req, 200, "EMAILSENT", res);
    } else if (req.body.pstrctyp === "PSH") {
      for (let k = 0; k < req.body.psusrunm.length; k++) {
        let user = await psusrprf.findOne({
          where: { psusrunm: req.body.psusrunm[k] },
          raw: true,
          attributes: ["psusrunm", "psusrphn"],
        });
        let mbr = await psmbrprf.findOne({
          where: { psmbrphn: req.body.psusrunm[k] },
          raw: true,
          attributes: ["psmbruid"],
        });
        if (mbr)
          await general.appPush(
            req.body.prnotttl,
            msg,
            user.psusrphn,
            "TEST",
            mbr.psmbruid
          );
      }
      // let exists = false;
      let imageObj = null;
      let exists = fs.existsSync(
        genConfig.documentTempPath + req.body.prnotimg
      );
      let exists2 = fs.existsSync(
        genConfig.notificationImagePath + req.body.prnotimg
      );
      // if (exists) {
      //   imageObj = genConfig.documentTempPath + req.body.prnotimg;
      // } else {
      //   let exists2 = fs.existsSync(
      //     genConfig.notificationImagePath + req.body.prnotimg
      //   );

      //   if (exists2) {
      //     imageObj = genConfig.notificationImagePath + req.body.prnotimg;
      //   }
      // }

      for (var i = 0; i < req.body.psusrunm.length; i++) {
        // Handle Web Push
        let subscribed = await psusrscb.findOne({
          where: {
            psusrunm: req.body.psusrunm[i],
          },
          raw: true,
        });
        if (subscribed)
          await general.webPush(
            req.body.prnotttl,
            msg,
            req.body.prnotimg,
            req.body.prnoturl,
            {
              endpoint: subscribed.endpoint,
              keys: {
                p256dh: subscribed.auth_p256dh,
                auth: subscribed.auth_key,
              },
            },
            req.protocol +
            "://" +
            req.headers.host +
            `/api/document/detail?type=${exists ? "1" : exists2 && "9"
            }&document=`
          ).catch(async (err) => {
            console.log(err);
            i = psusrunm.length;
            // await prnotdev.update({ prnotist: "FAL" }, { where: { id: notdev.id } });
            // await prnotfhs.create({
            //   prnotref: notdev.prnotref,
            //   prnotfmg: JSON.stringify('' + err)
            // }).catch(err => {
            //   console.log(err);
            // });
            return returnError(req, 500, "WRONGTESTTYPE", res);
          });
      }

      return returnSuccessMessage(req, 200, "NOTIFICATIONPUSHED", res);
    } else {
      return returnError(req, 500, "WRONGTESTTYPE", res);
    }
  }
};

const formatTemplate = (oldMsg) => {
  let msg = oldMsg;
  // Format Message
  let rows = [];
  for (let i = 0; i < Object.values(fieldNames).length; i++) {
    obj = {
      prnotdsp: Object.keys(fieldNames)[i],
      prnotdlm: "!@#",
      prnotfie: Object.values(fieldNames)[i],
    };

    rows.push(obj);
  }

  if (rows.length > 0) {
    for (var i = 0; i < rows.length; i++) {
      let obj = rows[i];
      let replce = obj.prnotdlm + obj.prnotfie + obj.prnotdlm;
      if (msg.indexOf(replce) >= 0) {
        if (!_.isEmpty("" + incoming[obj.prnotfie])) {
          let newMsg = msg;
          newMsg =
            msg.substring(0, msg.indexOf(replce)) +
            incoming[obj.prnotfie] +
            msg.substring(msg.indexOf(replce) + replce.length, msg.length);
          msg = newMsg;
          console.log("Message", newMsg);
        }
      }
    }
  }
  return msg;
};
