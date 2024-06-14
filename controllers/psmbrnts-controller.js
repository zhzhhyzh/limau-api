// Import
const db = require("../models");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const _ = require("lodash");

// Table File
const psmbrnts = db.psmbrnts;
const psntspar = db.psntspar;
const psmbrprf = db.psmbrprf;
const psnotgrp = db.psnotgrp;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");

// Input Validation
// const validatepsmbrntsInput = require("../validation/psmbrnts-validation");

exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  if (!_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        { psmbruid: { [Op.like]: "%" + req.query.search + "%" } },
        { psmbruid: req.query.search },
        { psnotgrp: { [Op.like]: "%" + req.query.search + "%" } },
        { psnotgrp: req.query.search },
      ],
    };
  }

  if (!_.isEmpty(req.query.psmbruid)) {
    option.psmbruid = req.query.psmbruid;
  }else{
    return returnError(req,500,"RECORDIDISREQUIRED",res)
  }

  const { count: subCount, rows: subRow } = await psntspar.findAndCountAll({
    // limit: parseInt(limit),
    // offset: from,
    // order: [["psmbruid", "ASC"]],
    // where: {psmbruid:mbr.psmbruid},
    raw: true,
    attributes: [
      //   ["psmbruid", "id"],
      //   "psmbruid",
      "psnotgrp",
      "psntsman",
      // "psntsind",
    ],
  });

  const newRows = [];
  for (var i = 0; i < subRow.length; i++) {
    let obj = subRow[i];
    if (obj.psntsman) {
      obj.isSubscribed = "Yes";
    } else {
      const mbrnts = await psmbrnts.findOne({
        // limit: parseInt(limit),
        // offset: from,
        // order: [["psmbruid", "ASC"]],
        where: { psmbruid: req.query.psmbruid, psnotgrp: obj.psnotgrp },
        raw: true,
        attributes: [
          //   ["psmbruid", "id"],
          //   "psmbruid",
          "psnotgrp",
          // "psntsind",
        ],
      });

      if (mbrnts) obj.isSubscribed = "Yes";
      else obj.isSubscribed = "No";
    }
    if (!_.isEmpty(obj.psnotgrp)) {
      let notgrp = await common.retrieveSpecificGenCodes(
        req,
        "NOTCATG",
        obj.psnotgrp
      );
      obj.psnotgrpdsc = notgrp.prgedesc ? notgrp.prgedesc : "";
    }
    newRows.push(obj);
  }
  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "psmbrnts", key: ["id"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.update = async (req, res) => {
  let psmbruid = req.body.psmbruid;
  let notgrp = req.body.psnotgrp;

  if (!req.body.psmbruid)
    return returnError(req, 400, { psmbruid: "FIELDISREQUIRED" }, res);
  if (!req.body.psnotgrp)
    return returnError(req, 400, { psnotgrp: "FIELDISREQUIRED" }, res);

  let member = await psmbrprf.findOne({
    where: { psmbruid },
    raw: true,
    attributes: ["psmbruid"],
  });
  if (!member)
    return returnError(req, 400, { psmbruid: "INVALIDDATAVALUE" }, res);
  let group = await psnotgrp.findOne({
    where: { psngpcde: notgrp },
    raw: true,
    attributes: ["psngpcde"],
  });
  if (!group)
    return returnError(req, 400, { psnotgrp: "INVALIDDATAVALUE" }, res);

  await psmbrnts
    .findOne({ where: { psnotgrp: notgrp, psmbruid }, raw: true })
    .then(async (mbrnts) => {
      if (mbrnts) {
        await psmbrnts
          .destroy({
            where: {
              psmbruid,
              psnotgrp: notgrp,
            },
          })
          .then(() => {
            common.writeMntLog(
              "psntspar",
              null,
              null,
              mbrnts.id,
              "D",
              req.user.psusrunm,
              "",
              mbrnts.id
            );
            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
          });
      } else {
        await psmbrnts
          .create({
            psmbruid,
            psnotgrp: notgrp,
          })
          .then((data) => {
            let created = data.get({ plain: true });
            common.writeMntLog(
              "psmbrnts",
              null,
              null,
              created.id,
              "A",
              req.user.psusrunm,
              "",
              created.id,
            );
            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
          });
      }
    });
};
