// Import
const db = require("../models");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const _ = require("lodash");
const fs = require('fs')
// Constant
const genConfig = require("../constant/generalConfig");

// Table File
const prnotipf = db.prnotipf;
const prnotimg = db.prnotimg;
const prnotiat = db.prnotiat;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const connection = require("../common/db");

// Input Validation
const validateNotificationMsgInput = require("../validation/prnotimg-validation");

exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  // if (_.isEmpty(req.query.prnotcde)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let option = {
    // prnotcde: req.query.prnotcde
  };

  if (!_.isEmpty(req.query.prnotchn)) {
    //Checking
    await common
      .retrieveSpecificGenCodes(req, "NOTCHNL", req.query.prnotchn)
      .then((type) => {
        if (!type) return returnError(req, 500, "INVALIDDATAVALUE", res);
      });
    option.prnotchn = req.query.prnotchn;
    from = 0;
  }
  if (!_.isEmpty(req.query.prnotist)) {
    //Checking
    await common
      .retrieveSpecificGenCodes(req, "NOTSTAT", req.query.prnotist)
      .then((type) => {
        if (!type) return returnError(req, 500, "INVALIDDATAVALUE", res);
      });
    option.prnotist = req.query.prnotist;
    from = 0;
  }

  const { count, rows } = await prnotimg.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [["id", "ASC"]],
    raw: true,
    attributes: [
      ["prnotcde","id",],
      "prnotcde",
      "prnotlng",
      "prnotchn",
      "prnotist",
      "prnotttl",
      "prnotimg",
      "prnoturl",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    let notcde = await prnotipf.findOne({
      where: {
        prnotcde: obj.prnotcde,
      },
      raw: true,
    });
    if (notcde) obj.prnotcdedsc = notcde.prnotdsc;
    else obj.prnotcdedsc = "";

    const { count, rows: documents } = await prnotiat.findAndCountAll({
      where: { prnotcde: obj.prnotcde },
      order: [["id", "ASC"]],
      raw: true,
      attributes: ["id", "prnotsnm", "prnotonm","prnotast"],
    });

    obj.prnotiat = documents;

    if (!_.isEmpty(obj.prnotchn)) {
      let notchn = await common.retrieveSpecificGenCodes(
        req,
        "NOTCHNL",
        obj.prnotchn
      );
      obj.prnotchndsc = notchn.prgedesc ? notchn.prgedesc : "";
    }
    if (!_.isEmpty(obj.prnotist)) {
      let notsts = await common.retrieveSpecificGenCodes(
        req,
        "NOTSTAT",
        obj.prnotist
      );
      obj.prnotistdsc = notsts.prgedesc ? notsts.prgedesc : "";
    }
    if (!_.isEmpty(obj.prnotlng)) {
      let notlng = await common.retrieveSpecificGenCodes(
        req,
        "LANG",
        obj.prnotlng
      );
      obj.prnotlngdsc = notlng.prgedesc ? notlng.prgedesc : "";
    }

    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "prnotimg", key: ["prnotcde", "prnotchn", "prnotlng"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.findOne = async (req, res) => {
  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  prnotimg
    .findOne({
      where: {
        prnotcde: req.query.id,
      },
      raw: true,
      attributes: [
        "id",
        "prnotcde",
        "prnotlng",
        "prnotchn",
        "prnotist",
        "prnotmsg",
        "prnotttl",
        "prnotimg",
        "prnoturl",
      ],
    })
    .then(async (notcode) => {
      if (notcode) {
        const { count, rows: documents } = await prnotiat.findAndCountAll({
          where: { prnotcde: notcode.prnotcde },
          order: [["id", "ASC"]],
          raw: true,
          attributes: ["id", "prnotsnm", "prnotonm","prnotast"],
        });

        notcode.prnotiat = documents;

        if (!_.isEmpty(notcode.prnotchn)) {
          let notchn = await common.retrieveSpecificGenCodes(
            req,
            "NOTCHNL",
            notcode.prnotchn
          );
          notcode.prnotchndsc = notchn.prgedesc ? notchn.prgedesc : "";
        }
        if (!_.isEmpty(notcode.prnotist)) {
          let notsts = await common.retrieveSpecificGenCodes(
            req,
            "NOTSTAT",
            notcode.prnotist
          );
          notcode.prnotistdsc = notsts.prgedesc ? notsts.prgedesc : "";
        }
        if (!_.isEmpty(notcode.prnotlng)) {
          let notlng = await common.retrieveSpecificGenCodes(
            req,
            "LANG",
            notcode.prnotlng
          );
          notcode.prnotlngdsc = notlng.prgedesc ? notlng.prgedesc : "";
        }
        return returnSuccess(200, notcode, res);
      } else return returnError(req, 500, "NORECORDFOUND", res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

exports.create = async (req, res) => {
  //Validation
  const { errors, isValid } = validateNotificationMsgInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);
  // let notipf = await prnotipf.findOne({
  //   where: {
  //     prnotcde: req.body.prnotcde,
  //   },
  //   raw: true,
  // });
  // if (!notipf) return returnError(req, 500, "TEMPLATENOTFOUND", res);

  let channel = await common.retrieveSpecificGenCodes(
    req,
    "NOTCHNL",
    req.body.prnotchn
  );
  if (!channel || channel.prgedesc == "")
    return returnError(req, 400, { prnotchn: "INVALIDDATAVALUE" }, res);
  let language = await common.retrieveSpecificGenCodes(
    req,
    "LANG",
    req.body.prnotlng
  );
  if (!language || language.prgedesc == "")
    return returnError(req, 400, { prnotlng: "INVALIDDATAVALUE" }, res);

  // Image Validation
  if (req.body.prnotimg && req.body.prnotimg !== "") {
    let img_exist = fs.existsSync(
      genConfig.documentTempPath + req.body.prnotimg
    );
    if (!img_exist)
      return returnError(req, 400, { prnotimg: "INVALIDDATAVALUE" }, res);
  }

  const t = await connection.sequelize.transaction();

  prnotimg
    .findOne({
      where: {
        prnotcde: req.body.prnotcde,
        // prnotlng: req.body.prnotlng,
        // prnotchn: req.body.prnotchn,
      },
      raw: true,
      transaction: t,
    })
    .then(async (data) => {
      if (data) {
        await t.rollback();
        return returnError(req, 500,  "RECORDEXISTS" , res);
      }

      const new_notmsg = {
        prnotcde: req.body.prnotcde,
        prnotchn: req.body.prnotchn,
        prnotlng: req.body.prnotlng,
        prnotttl: req.body.prnotttl,
        prnotmsg: req.body.prnotmsg,
        prnotimg: req.body.prnotimg,
        prnoturl: req.body.prnoturl,
        crtuser: req.user.psusrunm,
        mntuser: req.user.psusrunm,
      };

      prnotimg
        .create(new_notmsg, { transaction: t })
        .then(async (data) => {
          let created = data.get({ plain: true });
          if (req.body.prnotimg && req.body.prnotimg !== "") {
            if (!fs.existsSync(genConfig.documentTempPath + req.body.prnotimg))
              return returnError(req, 500, "IMAGENOTFOUND", res);

            try {
              // Move Image
              fs.renameSync(
                genConfig.documentTempPath + req.body.prnotimg,
                genConfig.notificationImagePath + req.body.prnotimg
              );
            } catch (err) {
              console.log("Move Image Error : ", err);
              await t.rollback();
              return returnError(req, 500, "UNEXPECTEDERROR", res);
            }
          }

          let mntlogs = []

          if (req.body.prnotiat.length > 0) {
            for (var i = 0; i < req.body.prnotiat.length; i++) {
              let doc = req.body.prnotiat[i];
              if (!fs.existsSync(genConfig.documentTempPath + doc.prnotsnm))
              return returnError(req, 400, {prnotsnm:"INVALIDDATAVALUE"}, res);
              await prnotiat
                .create(
                  {
                    prnotsnm: doc.prnotsnm,
                    prnotonm: doc.prnotonm,
                    prnotcde: req.body.prnotcde,
                  },
                  { transaction: t }
                )
                .then(async (data) => {
                  
                  try {
                    // Move Image
                    fs.renameSync(
                      genConfig.documentTempPath + doc.prnotsnm,
                      genConfig.notificationAttachmentPath + doc.prnotsnm
                    );
                  } catch (err) {
                    i = req.body.prnotiat.length;
                    console.log(err);
                    // await t.rollback();
                    // return returnError(req, 500, "UNEXPECTEDERROR", res);
                  }
                  let created = data.get({ plain: true });
                  mntlogs.push({ key: created.id });
                })
                .catch(async (err) => {
                  i = req.body.prnotiat.length;
                  console.log(err);
                  await t.rollback();
                  return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
            }
          }

          
          for (var q = 0; q < mntlogs.length; q++) {
            common.writeMntLog(
              "prnotiat",
              null,
              null,
              mntlogs[q].key,
              'A',
              req.user.psusrunm
            );
          }

          await t.commit();
          common.writeMntLog(
            "prnotimg",
            null,
            null,
            created.prnotcde + "-" + created.prnotchn + "-" + created.prnotlng,
            "A",
            req.user.psusrunm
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
};

exports.update = async (req, res) => {
  if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  //Validation
  const { errors, isValid } = validateNotificationMsgInput(req.body, "C");
  if (!isValid) return returnError(req, 400, errors, res);
  // Image Validation
  // if (req.body.prnotimg && req.body.prnotimg !== "") {
  //   let img_exist = fs.existsSync(
  //     genConfig.documentTempPath + req.body.prnotimg
  //   );
  //   if (!img_exist)
  //     return returnError(req, 400, { prnotimg: "INVALIDDATAVALUE" }, res);
  // }

  const t = await connection.sequelize.transaction();

  await prnotimg
    .findOne({
      where: {
        prnotcde: req.body.id,
      },
      raw: true,
      attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
      transaction: t,
    })
    .then(async (notmsg) => {
      if (notmsg) {
        let status = await common.retrieveSpecificGenCodes(
          req,
          "NOTSTAT",
          req.body.prnotist
        );
        if (!status || _.isEmpty(status))
          return returnError(req, 400, { prnotist: "INVALIDDATAVALUE" }, res);
        let channel = await common.retrieveSpecificGenCodes(
          req,
          "NOTCHNL",
          req.body.prnotchn
        );
        if (!channel || channel.prgedesc == "")
          return returnError(req, 400, { prnotchn: "INVALIDDATAVALUE" }, res);
        let language = await common.retrieveSpecificGenCodes(
          req,
          "LANG",
          req.body.prnotlng
        );
        if (!language || language.prgedesc == "")
          return returnError(req, 400, { prnotlng: "INVALIDDATAVALUE" }, res);

        const new_notmsg = {
          prnotttl: req.body.prnotttl,
          prnotchn: req.body.prnotchn,
          prnotmsg: req.body.prnotmsg,
          prnotist: req.body.prnotist,
          prnoturl: req.body.prnoturl,
          prnotimg: req.body.prnotimg,
          mntuser: req.user.psusrunm,
        };

        prnotimg
          .update(new_notmsg, {
            where: {
              id: notmsg.id,
            },
            returning: true,
            plain: true,
            transaction: t,
          })
          .then(async () => {

            if (
              notmsg.prnotimg &&
              notmsg.prnotimg !== "" &&
              req.body.prnotimg !== notmsg.prnotimg
            ) {
              try {
                // Remove Old Image
                if (
                  fs.existsSync(genConfig.notificationImagePath + notmsg.prnotimg)
                ) {
                  fs.unlinkSync(
                    genConfig.notificationImagePath + notmsg.prnotimg
                  );
                }
              } catch (err) {
                console.log("Move Image Error : ", err);
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
              }
            }

            if (
              req.body.prnotimg &&
              req.body.prnotimg !== "" &&
              req.body.prnotimg !== notmsg.prnotimg
            ) {
              if (
                !fs.existsSync(genConfig.documentTempPath + req.body.prnotimg)
              )
                return returnError(req, 500, "IMAGENOTFOUND", res);

              try {
                // Move Image
                fs.renameSync(
                  genConfig.documentTempPath + req.body.prnotimg,
                  genConfig.notificationImagePath + req.body.prnotimg
                );
              } catch (err) {
                console.log("Move Image Error : ", err);
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
              }
            }

          

            let mntlogs = [];
            if (req.body.prnotiat.length > 0) {
              for (var i = 0; i < req.body.prnotiat.length; i++) {
                let doc = req.body.prnotiat[i];

                let exists = await prnotiat.findOne({
                  where: { prnotsnm: doc.prnotsnm },
                });
                if (!exists) {
                  await prnotiat
                    .create(
                      {
                        prnotsnm: doc.prnotsnm,
                        prnotonm: doc.prnotonm,
                        prnotcde: req.body.prnotcde,
                      },
                      { transaction: t }
                    )
                    .then(async (data) => {
                      try {
                        // Move Image
                        fs.renameSync(
                          genConfig.documentTempPath + doc.prnotsnm,
                          genConfig.notificationAttachmentPath + doc.prnotsnm
                        );
                      } catch (err) {
                        i = req.body.prnotiat.length;
                        console.log(err);
                        // await t.rollback();
                        // return returnError(req, 500, "UNEXPECTEDERROR", res);
                      }
                      let created = data.get({ plain: true });
                      mntlogs.push({ key: created.id, action: "A" });
                    })
                    .catch(async (err) => {
                      i = req.body.prnotiat.length;
                      console.log(err);
                      await t.rollback();
                      return returnError(req, 500, "UNEXPECTEDERROR", res);
                    });
                }
              }

              let { count, rows } = await prnotiat.findAndCountAll({
                where: { prnotcde: notmsg.prnotcde },
              });

              for (var j = 0; j < rows.length; j++) {
                let exists = req.body.prnotiat.find(
                  (doc) => doc.prnotsnm === rows[j].prnotsnm
                );
                if (!exists) {
                  await prnotiat
                    .destroy({ where: { id: rows[j].id }, transaction: t })
                    .then(async () => {
                      try {
                        // Remove Image
                        if (
                          fs.existsSync(
                            genConfig.notificationAttachmentPath + rows[j].prnotsnm
                          )
                        ) {
                          fs.unlinkSync(
                            genConfig.notificationAttachmentPath + rows[j].prnotsnm
                          );
                        }
                      } catch (err) {
                        console.log("Remove Image Error :", err);
                        j = rows.length;
                        // await t.rollback();
                        // return returnError(req, 500, "UNEXPECTEDERROR", res);
                      }
                      mntlogs.push({ key: rows[j].id, action: "D" });
                    })
                    .catch(async (err) => {
                      j = req.body.prnotiat.length;
                      console.log(err);
                      // await t.rollback();
                      // return returnError(req, 500, "UNEXPECTEDERROR", res);
                    });
                }
              }
            }

            for (var q = 0; q < mntlogs.length; q++) {
              common.writeMntLog(
                "prnotiat",
                null,
                null,
                mntlogs[q].key,
                mntlogs[q].action,
                req.user.psusrunm
              );
            }

            common.writeMntLog(
              "prnotimg",
              notmsg,
              await prnotimg.findByPk(notmsg.id, { raw: true }),
              notmsg.prnotcde + "-" + notmsg.prnotchn + "-" + notmsg.prnotlng,
              "C",
              req.user.psusrunm
            );
            await t.commit();
            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
          })
          .catch(async (err) => {
            console.log(err);
            await t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      } else {
        await t.rollback();
        return returnError(req, 500, "NORECORDFOUND", res);
      }
    })
    .catch(async (err) => {
      console.log(err);
      await t.rollback();
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

exports.delete = async (req, res) => {
  if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  const t = await connection.sequelize.transaction();
  prnotimg
    .findOne({
      where: {
        prnotcde: req.body.id,
      },
      raw: true,
      transaction: t,
    })
    .then((not) => {
      if (not) {
        prnotimg
          .destroy({
            where: { id: not.id },
            transaction: t,
          })
          .then(async () => {
            let { count, rows } = await prnotiat.findAndCountAll({
              where: { prnotcde: not.prnotcde },
            });

            for (var i = 0; i < rows.length; i++) {
              try {
                // Remove Image
                if (
                  fs.existsSync(
                    genConfig.notificationAttachmentPath + rows[i].prnotsnm
                  )
                ) {
                  fs.unlinkSync(
                    genConfig.notificationAttachmentPath + rows[i].prnotsnm
                  );
                }
              } catch (err) {
                console.log("Remove Image Error :", err);
                i = rows.length;
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
              }
            }
            prnotiat
              .destroy({
                where: { prnotcde: not.prnotcde },
              })
              .then(async () => {
                common.writeMntLog(
                  "prnotimg",
                  null,
                  null,
                  not.prnotcde,
                  "D",
                  req.user.psusrunm
                );

                for (var k = 0; k < rows.length; k++) {
                  common.writeMntLog(
                    "prnotiat",
                    null,
                    null,
                    rows[k].id,
                    "D",
                    req.user.psusrunm
                  );
                }

                await t.commit();
                return returnSuccessMessage(req, 200, "RECORDDELETED", res);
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
      } else return returnError(req, 500, "NORECORDFOUND", res);
    })
    .catch(async (err) => {
      console.log(err);
      await t.rollback();
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

exports.delete_attachment = async (req, res) => {
  if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  const t = await connection.sequelize.transaction();
  prnotiat
    .findOne({
      where: {
        id: req.body.id,
      },
      raw: true,
      transaction: t,
    })
    .then(async (doc) => {
      if (doc) {
        prnotiat
          .destroy({
            where: { id: doc.id },
            transaction: t,
          })
          .then(async () => {
            try {
              // Remove Image
              if (
                fs.existsSync(
                  genConfig.notificationAttachmentPath + doc.psdocfnm
                )
              ) {
                fs.unlinkSync(
                  genConfig.notificationAttachmentPath + doc.psdocfnm
                );
              }
            } catch (err) {
              console.log("Remove Image Error :", err);
              await t.rollback();
              return returnError(req, 500, "UNEXPECTEDERROR", res);
            }

            common.writeMntLog(
              "prnotiat",
              null,
              null,
              doc.id,
              "D",
              req.user.psusrunm
            );
            await t.commit();
            return returnSuccessMessage(req, 200, "RECORDDELETED", res);
          })
          .catch(async (err) => {
            console.log(err);
            await t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      } else return returnError(req, 500, "NORECORDFOUND", res);
    })
    .catch(async (err) => {
      console.log(err);
      await t.rollback();
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};
