// Import
const db = require("../models");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const _ = require("lodash");

// Table File
const psmbrpms = db.psmbrpms;
const psmbrpmh = db.psmbrpmh;
const psmbrprf = db.psmbrprf;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const connection = require("../common/db");

// // Input Validation
const validatePsmbrpmsInput = require("../validation/psmbrpms-validation");

exports.list_change_history = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  if (!_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        // { psmbruid: { [Op.like]: "%" + req.query.search + "%" } },
        // { psmbruid: req.query.search },
        { pspmstyp: { [Op.like]: "%" + req.query.search + "%" } },
        { pspmstyp: req.query.search },
      ],
    };
  }

  if (req.query.psmbruid) option.psmrbuid = req.query.psmbruid;
  // if (req.query.pspmscoc) option.pspmscoc = req.query.pspmscoc;
  if (req.query.pspmstyp) option.pspmstyp = req.query.pspmstyp;
  if (req.query.from && !_.isEmpty("" + req.query.from)) {
    let fromDate = new Date(req.query.from);
    fromDate.setHours(0, 0, 0, 0);
    if (!_.isNaN(fromDate.getTime())) {
      if (req.query.to && !_.isEmpty("" + req.query.to)) {
        let toDate = new Date(req.query.to);
        toDate.setHours(23, 59, 59, 999);
        if (!_.isNaN(toDate.getTime())) {
          option.pspmsdat = {
            [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }],
          };
        } else {
          option.pspmsdat = {
            [Op.gte]: fromDate,
          };
        }
      } else {
        option.pspmsdat = {
          [Op.gte]: fromDate,
        };
      }
    }
  } else if (req.query.to && !_.isEmpty("" + req.query.to)) {
    let toDate = new Date(req.query.to);
    toDate.setHours(23, 59, 59, 999);
    if (!_.isNaN(toDate.getTime())) {
      option.pspmsdat = {
        [Op.lte]: toDate,
      };
    }
  }
  const { count, rows } = await psmbrpmh.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [["pspmsdat", "DESC"]],
    // order: [
    // [db.sequelize.literal('CAST(psstpscr AS SIGNED)'), 'ASC']
    // ],
    raw: true,
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];
    obj.pspmsdat = await common.formatDate(obj.pspmsdat, "-");
    let gencde = "";
    gencde = await common.retrieveSpecificGenCodes(
      req,
      "PMSTYPE",
      obj.pspmstyp
    );
    obj.pspmstypdsc = gencde.prgedesc ? gencde.prgedesc : "";
   
    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "psmbrpms", key: [] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.findOne = async (req, res) => {
  if (!req.user.psmbruid&&!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    psmbrpms
      .findOne({
        where: {
          psmbruid: req.user.psmbruid?req.user.psmbruid:req.query.id,
        },
        raw: true,
      })
      .then(async (obj) => {
        if (obj) {
          let mbr  = await psmbrprf.findOne({where:{psmbruid:obj.psmbruid},raw:true,attributes:['psmbrnme']})
          if(mbr) obj.psmbrnme = mbr.psmbrnme 
          else obj.psmbrnme = ""
          return returnSuccess(200, obj, res);
        } else {
          return returnSuccess(200, {
            pspmsnot: "",
            pspmsmkt: "",
            pspmscoc: "",
            pspmswth: "",
            pspmsmot: "",
            pspmsloc: "",
            pspmsact: "",
            pspmsbto: "",
            pspmsblt: "",
          }, res)
        }
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.update = async (req, res) => {
  //Validation
  const { errors, isValid } = validatePsmbrpmsInput(req.body, "C");
  if (!isValid) return returnError(req, 400, errors, res);
  // const t = await connection.sequelize.transaction();

  await psmbrpms
    .findOne({
      where: {
        psmbruid: req.user.psmbruid,
      },
      raw: true,
      attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
    })
    .then(async (pms) => {
      if (pms) {
        let new_pms = {
          pspmsnot: req.body.pspmsnot ? req.body.pspmsnot : pms.pspmsnot,
          // pspmsmkt: req.body.pspmsnot ? req.body.pspmsnot === "Y" ? req.body.pspmsmkt || pms.pspmsmkt : "N" : pms.pspmsnot == 'Y' ? pms.pspmsmkt : "N",
          // pspmscoc: req.body.pspmsnot === "Y" ? req.body.pspmscoc || pms.pspmscoc : "N",
          // pspmswth: req.body.pspmsnot === "Y" ? req.body.pspmswth || pms.pspmswth : "N",
          pspmsmot: req.body.pspmsmot ? req.body.pspmsmot : pms.pspmsmot,
          pspmsloc: req.body.pspmsloc ? req.body.pspmsloc : pms.pspmsloc,
          pspmsact: req.body.pspmsact ? req.body.pspmsact : pms.pspmsact,
          pspmsbto: req.body.pspmsbto ? req.body.pspmsbto : pms.pspmsbto,
          pspmsblt: req.body.pspmsblt ? req.body.pspmsblt : pms.pspmsblt,
          pspmsacg: req.body.pspmsacg ? req.body.pspmsacg : pms.pspmsacg,
          mntuser: req.user.psusrunm,
        };

        if (req.body.pspmsnot && !_.isEmpty(req.body.pspmsnot)) {
          new_pms.pspmsmkt = req.body.pspmsnot == 'Y' ? req.body.pspmsmkt?req.body.pspmsmkt:pms.pspmsmkt : 'N';
          new_pms.pspmscoc = req.body.pspmsnot == 'Y' ? req.body.pspmscoc?req.body.pspmscoc:pms.pspmscoc : 'N';
          new_pms.pspmswth = req.body.pspmsnot == 'Y' ? req.body.pspmswth? req.body.pspmswth:pms.pspmswth : 'N';
        } else {
          new_pms.pspmsmkt = pms.pspmsnot == 'Y' ? req.body.pspmsmkt?req.body.pspmsmkt:pms.pspmsmkt : 'N';
          new_pms.pspmscoc = pms.pspmsnot == 'Y' ? req.body.pspmscoc?req.body.pspmscoc:pms.pspmscoc: 'N';
          new_pms.pspmswth = pms.pspmsnot == 'Y' ? req.body.pspmswth? req.body.pspmswth:pms.pspmswth  : 'N';
        }

        await psmbrpms
          .update(new_pms, {
            where: {
              id: pms.id,
            },
            // transaction: t,
          })
          .then(async () => {
            // await t.commit();
            await notificationChangeHistory(req, pms);
            common.writeMntLog(
              "psmbrpms",
              pms,
              await psmbrpms.findByPk(pms.id, { raw: true }),
              pms.psmbruid,
              "C",
              req.user.psusrunm,
              "Member Permission Settings",
              pms.psmbruid
            );
            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
          })
          .catch(async (err) => {
            console.log(err);
            // await t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      } else {
        let option = {
          psmbruid: req.user.psmbruid,
          crtuser: req.user.psusrunm,
          mntuser: req.user.psusrunm,
        }

        if (req.body.pspmsnot && !_.isEmpty(req.body.pspmsnot))
          option.pspmsnot = req.body.pspmsnot
        if (req.body.pspmsmkt && !_.isEmpty(req.body.pspmsmkt))
          option.pspmsmkt = req.body.pspmsmkt
        if (req.body.pspmscoc && !_.isEmpty(req.body.pspmscoc))
          option.pspmscoc = req.body.pspmscoc
        if (req.body.pspmswth && !_.isEmpty(req.body.pspmswth))
          option.pspmswth = req.body.pspmswth
        if (req.body.pspmsmot && !_.isEmpty(req.body.pspmsmot))
          option.pspmsmot = req.body.pspmsmot
        if (req.body.pspmsloc && !_.isEmpty(req.body.pspmsloc))
          option.pspmsloc = req.body.pspmsloc
        if (req.body.pspmsact && !_.isEmpty(req.body.pspmsact))
          option.pspmsact = req.body.pspmsact
        if (req.body.pspmsbto && !_.isEmpty(req.body.pspmsbto))
          option.pspmsbto = req.body.pspmsbto
        if (req.body.pspmsblt && !_.isEmpty(req.body.pspmsblt))
          option.pspmsblt = req.body.pspmsblt
        if (req.body.pspmsacg && !_.isEmpty(req.body.pspmsacg))
          option.pspmsacg = req.body.pspmsacg

        await psmbrpms.create(option).then((resp) => {
          let created = resp.get({ plain: true });

          common.writeMntLog(
            "psmbrpms",
            null,
            created,
            req.user.psmbruid,
            "A",
            req.user.psusrunm,
            "Member Permission Settings",
            req.user.psmbruid
          );
          return returnSuccessMessage(req, 200, "RECORDCREATED", res);
        })
        // return returnError(req, 500, "NORECORDFOUND", res);
      }
    });
};

async function notificationChangeHistory(req, pms) {
  return new Promise(async (resolve, reject) => {
    if (req.body.pspmsnot && req.body.pspmsnot !== pms.pspmsnot) {
      await psmbrpmh
        .create({
          psmbruid: req.user.psmbruid,
          pspmstyp: "PMSNOT",
          pspmsval: req.body.pspmsnot,
        })
        .catch(async (err) => {
          console.log(err);
          return reject(err);
          // await t.rollback();
          // return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
    if (req.body.pspmsmkt && req.body.pspmsmkt !== pms.pspmsmkt) {
      await psmbrpmh
        .create({
          psmbruid: req.user.psmbruid,
          pspmstyp: "MKTNOT",
          pspmsval: req.body.pspmsmkt,
        })
        .catch(async (err) => {
          console.log(err);
          return reject(err);
          // await t.rollback();
          // return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
    if (req.body.pspmscoc && req.body.pspmscoc !== pms.pspmscoc) {
      await psmbrpmh
        .create({
          psmbruid: req.user.psmbruid,
          pspmstyp: "COACHNOT",
          pspmsval: req.body.pspmscoc,
        })
        .catch(async (err) => {
          console.log(err);
          return reject(err);
          // await t.rollback();
          // return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
    if (req.body.pspmswth && req.body.pspmswth !== pms.pspmswth) {
      await psmbrpmh
        .create({
          psmbruid: req.user.psmbruid,
          pspmstyp: "WTHNOT",
          pspmsval: req.body.pspmswth,
        })
        .catch(async (err) => {
          console.log(err);
          return reject(err);
          // await t.rollback();
          // return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
    if (req.body.pspmsmot && req.body.pspmsmot !== pms.pspmsmot) {
      await psmbrpmh
        .create({
          psmbruid: req.user.psmbruid,
          pspmstyp: "PMSMOT",
          pspmsval: req.body.pspmsmot,
        })
        .catch(async (err) => {
          console.log(err);
          return reject(err);
          // await t.rollback();
          // return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
    if (req.body.pspmsloc && req.body.pspmsloc !== pms.pspmsloc) {
      await psmbrpmh
        .create({
          psmbruid: req.user.psmbruid,
          pspmstyp: "PMSLOC",
          pspmsval: req.body.pspmsloc,
        })
        .catch(async (err) => {
          console.log(err);
          return reject(err);
          // await t.rollback();
          // return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
    if (req.body.pspmsact && req.body.pspmsact !== pms.pspmsact) {
      await psmbrpmh
        .create({
          psmbruid: req.user.psmbruid,
          pspmstyp: "PMSACT",
          pspmsval: req.body.pspmsact,
        })
        .catch(async (err) => {
          console.log(err);
          return reject(err);
          // await t.rollback();
          // return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
    if (req.body.pspmsbto && req.body.pspmsbto !== pms.pspmsbto) {
      await psmbrpmh
        .create({
          psmbruid: req.user.psmbruid,
          pspmstyp: "PMSBTO",
          pspmsval: req.body.pspmsbto,
        })
        .catch(async (err) => {
          console.log(err);
          return reject(err);
          // await t.rollback();
          // return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
    if (req.body.pspmsblt && req.body.pspmsblt !== pms.pspmsblt) {
      await psmbrpmh
        .create({
          psmbruid: req.user.psmbruid,
          pspmstyp: "PMSBLT",
          pspmsval: req.body.pspmsblt,
        })
        .catch(async (err) => {
          console.log(err);
          return reject(err);
          // await t.rollback();
          // return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
    if (req.body.pspmsacg && req.body.pspmsacg !== pms.pspmsacg) {
      await psmbrpmh
        .create({
          psmbruid: req.user.psmbruid,
          pspmstyp: "PMSACG",
          pspmsval: req.body.pspmsacg,
        })
        .catch(async (err) => {
          console.log(err);
          return reject(err);
          // await t.rollback();
          // return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }

    return resolve(true);
  })
}
