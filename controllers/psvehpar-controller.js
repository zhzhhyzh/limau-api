// Import
const db = require("../models");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const _ = require("lodash");
const fs = require("fs");

// Table File
const psvehpar = db.psvehpar;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const connection = require("../common/db");
const file_common = require("../common/file-common");

// Input Validation
const validatePsvehparInput = require("../validation/psvehpar-validation");
const generalConfig = require("../constant/generalConfig");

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
        { psbdytyp: { [Op.like]: "%" + req.query.search + "%" } },
        { psbdytyp: req.query.search },
        { psbdyclr: { [Op.like]: "%" + req.query.search + "%" } },
        { psbdyclr: req.query.search },
      ],
    };
  }

  if (req.query.psbdytyp) {
    option.psbdytyp = req.query.psbdytyp
  }

  if (req.query.psbdyclr) {
    option.psbdyclr = req.query.psbdyclr
  }

  const { count, rows } = await psvehpar.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [
      ["psbdytyp", "ASC"],
      ["psbdyclr", "ASC"],
    ],
    where: option,
    raw: true,
    attributes: [["id", "id"], "psbdytyp", "psbdyclr", "psclrcde", "psdocfnm"],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];
    if (!_.isEmpty(obj.psbdytyp)) {
      let bdytype = await common.retrieveSpecificGenCodes(
        req,
        "BDYTYPE",
        obj.psbdytyp
      );
      obj.psbdytypdsc = bdytype.prgedesc ? bdytype.prgedesc : "";
    }
    if (!_.isEmpty(obj.psbdyclr)) {
      let bdytype = await common.retrieveSpecificGenCodes(
        req,
        "BDYCLR",
        obj.psbdyclr
      );
      obj.psbdyclrdsc = bdytype.prgedesc ? bdytype.prgedesc : "";
    }
    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "psvehpar", key: ["psbdytyp", "psbdyclr"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.findOne = async (req, res) => {
  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    await psvehpar
      .findOne({
        where: {
          id: req.query.id,
        },
        raw: true,
      })
      .then(async (obj) => {
        if (obj) {
          if (!_.isEmpty(obj.psbdytyp)) {
            let gentype = await common.retrieveSpecificGenCodes(
              req,
              "BDYTYPE",
              obj.psbdytyp
            );
            obj.psbdytypdsc = gentype.prgedesc ? gentype.prgedesc : "";
          }
          if (!_.isEmpty(obj.psbdyclr)) {
            let gentype = await common.retrieveSpecificGenCodes(
              req,
              "BDYCLR",
              obj.psbdyclr
            );
            obj.psbdyclrdsc = gentype.prgedesc ? gentype.prgedesc : "";
          }

          obj.document_url = await file_common.generateS3URL(obj.psdocfnm, false).catch(err => { return "" });
          obj.download_url = await file_common.generateS3URL(obj.psdocfnm, true).catch(err => { return "" });
          return returnSuccess(200, obj, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.create = async (req, res) => {
  //Validation
  const { errors, isValid } = validatePsvehparInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);

  if (!_.isEmpty(req.body.psbdytyp)) {
    let description = await common.retrieveSpecificGenCodes(
      req,
      "BDYTYPE",
      req.body.psbdytyp
    );

    if (!description || _.isEmpty(description.prgedesc)) {
      return returnError(req, 400, { psbdytyp: "INVALIDDATAVALUE" }, res);
    }
  }
  if (!_.isEmpty(req.body.psbdyclr)) {
    let description = await common.retrieveSpecificGenCodes(
      req,
      "BDYCLR",
      req.body.psbdyclr
    );

    if (!description || _.isEmpty(description.prgedesc)) {
      return returnError(req, 400, { psbdyclr: "INVALIDDATAVALUE" }, res);
    }
  }
  if (!_.isEmpty(req.body.psdocfnm)) {
    if (!fs.existsSync(generalConfig.documentTempPath + req.body.psdocfnm))
      return returnError(req, 400, { psdocfnm: "IMAGENOTFOUND" }, res);
  }

  psvehpar
    .findOne({
      where: {
        psbdytyp: req.body.psbdytyp,
        psbdyclr: req.body.psbdyclr,
      },
      raw: true,
    })
    .then(async (obj) => {
      if (obj) return returnError(req, 400, { psbdytyp: "RECORDEXISTS" }, res);
      else {
        const t = await connection.sequelize.transaction();
        const new_obj = {
          psbdytyp: req.body.psbdytyp,
          psbdyclr: req.body.psbdyclr,
          psclrcde: req.body.psclrcde,
          psdocfnm: req.body.psdocfnm,
          crtuser: req.user.psusrunm,
        };

        psvehpar
          .create(new_obj, { transaction: t })
          .then(async (data) => {
            common
              .writeImage(
                generalConfig.documentTempPath,
                generalConfig.vehicleImagePath,
                req.body.psdocfnm,
                // req.body.psdoconm,
                req.user.psusrunm,
                8
              )
              .then(async () => {
                let created = data.get({ plain: true });
                await t.commit();
                common.writeMntLog(
                  "psvehpar",
                  null,
                  null,
                  created.psbdytyp + "-" + created.psbdyclr,
                  "A",
                  req.user.psusrunm,
                  "Vehicle Parameter",
                  created.psbdytyp + "-" + created.psbdyclr,

                );
                return returnSuccessMessage(req, 200, "RECORDCREATED", res);
              })
              .catch(async (err) => {
                console.log(err);
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
              });
          })
          .catch(async (err) => {
            console.log(err);
            await t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      }
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

exports.update = async (req, res) => {
  //Validation
  const { errors, isValid } = validatePsvehparInput(req.body, "C");
  if (!isValid) return returnError(req, 400, errors, res);

  if (!_.isEmpty(req.body.psbdytyp)) {
    let description = await common.retrieveSpecificGenCodes(
      req,
      "BDYTYPE",
      req.body.psbdytyp
    );

    if (!description || _.isEmpty(description.prgedesc)) {
      return returnError(req, 400, { psbdytyp: "INVALIDDATAVALUE" }, res);
    }
  }
  if (!_.isEmpty(req.body.psbdyclr)) {
    let description = await common.retrieveSpecificGenCodes(
      req,
      "BDYCLR",
      req.body.psbdyclr
    );

    if (!description || _.isEmpty(description.prgedesc)) {
      return returnError(req, 400, { psbdyclr: "INVALIDDATAVALUE" }, res);
    }
  }
  await psvehpar
    .findOne({
      where: {
        id: req.body.id,
      },
      raw: true,
      attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
    })
    .then(async (obj) => {
      if (obj) {
        const new_obj = {
          // psbdytyp: req.body.psbdytyp,
          // psbdyclr: req.body.psbdyclr,
          psclrcde: req.body.psclrcde,
          psdocfnm: req.body.psdocfnm,
          mntuser: req.user.psusrunm,
        };
        const t = await connection.sequelize.transaction();
        psvehpar
          .update(new_obj, {
            where: {
              id: obj.id,
            },
            transaction: t,
          })
          .then(async () => {
            if (req.body.psdocfnm !== obj.psdocfnm) {
              if (!_.isEmpty(req.body.psdocfnm)) {
                if (!fs.existsSync(generalConfig.documentTempPath + req.body.psdocfnm)) {
                  await t.rollback()
                  return returnError(req, 400, { psdocfnm: "IMAGENOTFOUND" }, res);
                }
              }

              // Delete Previous File -- Old
              // if (fs.existsSync(generalConfig.vehicleImagePath + obj.psdocfnm))
              //   fs.unlinkSync(generalConfig.vehicleImagePath + obj.psdocfnm);
              // Delete Previous File -- New
              await file_common.deleteS3Object(obj.psdocfnm).catch(err => {
                console.log("Delete File Error", err);
              });

              await common
                .writeImage(
                  generalConfig.documentTempPath,
                  generalConfig.vehicleImagePath,
                  req.body.psdocfnm,
                  // req.body.psdoconm,
                  req.user.psusrunm,
                  8
                )
                .then(async () => {

                })
                .catch(async (err) => {
                  console.log(err);
                  await t.rollback();
                  return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
            }
            await t.commit();
            common.writeMntLog(
              "psvehpar",
              obj,
              await psvehpar.findByPk(obj.id, { raw: true }),
              obj.psbdytyp + "-" + obj.psbdyclr,
              "C",
              req.user.psusrunm,
              "Vehicle Parameter",
              obj.psbdytyp + "-" + obj.psbdyclr,
            );
            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
          })
          .catch(async (err) => {
            console.log(err);
            await t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      } else {
        return returnError(req, 500, "NORECORDFOUND", res);
      }
    });
};

exports.delete = (req, res) => {
  const id = req.body.id;
  if (!id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  psvehpar
    .findOne({
      where: {
        id,
      },
      raw: true,
    })
    .then((obj) => {
      if (obj) {
        psvehpar
          .destroy({
            where: { id: obj.id },
          })
          .then(async () => {
            // if (fs.existsSync(generalConfig.vehicleImagePath + obj.psdocfnm))
            //   fs.unlinkSync(generalConfig.vehicleImagePath + obj.psdocfnm);
            await file_common.deleteS3Object(obj.psdocfnm).catch((err)=> {
              console.log("Remove Attachemnt Error: ", err);
            });
            common.writeMntLog(
              "psvehpar",
              null,
              null,
              obj.psbdytyp + "-" + obj.psbdyclr,
              "D",
              req.user.psusrunm,
              "Vehicle Parameter",
              obj.psbdytyp + "-" + obj.psbdyclr,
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
