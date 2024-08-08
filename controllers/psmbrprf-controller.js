// Import
const db = require("../models");
const _ = require("lodash");
const bcrypt = require("bcryptjs");
const moment = require("moment");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs");

// Table File
const psmbrprf = db.psmbrprf;
const pssysvrf = db.pssysvrf;
const psusrprf = db.psusrprf;
const psmbrths = db.psmbrths;
const psmbrnot = db.psmbrnot;
const psmbrprg = db.psmbrprg;
const psmbrstp = db.psmbrstp;
const psdocmas = db.psdocmas;
const psmbrnts = db.psmbrnts;
const psntspar = db.psntspar;
const psmbrrqt = db.psmbrrqt;
const psmbrveh = db.psmbrveh;
const psrwdmbr = db.psrwdmbr;
const psnotipf = db.psnotipf;
const psnotimg = db.psnotimg;
const psemldtl = db.psemldtl;
const psmbrpms = db.psmbrpms;
const psmbrvmd = db.psmbrvmd;
const psmbrlmt = db.psmbrlmt;
const psmbrdnm = db.psmbrdnm;

// Common Function
const Op = db.Sequelize.Op;
const sequelize = db.Sequelize;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const general = require("../common/general");
const connection = require("../common/db");
const campaign = require("../common/campaign");
const genConfig = require("../constant/generalConfig");
const reward_common = require("../common/rewards-common");
const token_common = require("../common/token-common");
const vehicle_common = require("../common/vehicle-common");

// Input Validation
const validatePsmbrprfInput = require("../validation/psmbrprf-validation");

// Constant
const i2goConfig = require("../constant/i2goConfig");
const onesignalConfig = require("../constant/onesignalConfig");
const goassistConfig = require("../constant/goassistConfig");

exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  if (req.query.search && !_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        { psmbruid: { [Op.eq]: req.query.search } },
        { psmbruid: { [Op.like]: "%" + req.query.search + "%" } },
        { psmbrnme: { [Op.eq]: req.query.search } },
        { psmbrnme: { [Op.like]: "%" + req.query.search + "%" } },
      ],
    };
  }

  if (req.query.psmbrphn && !_.isEmpty(req.query.psmbrphn)) {
    option.psmbrphn = {
      [Op.or]: [
        { [Op.like]: "%" + req.query.psmbrphn + "%" },
        { [Op.eq]: req.query.psmbrphn },
      ],
    };
  }

  const { count, rows } = await psmbrprf.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [["id", "ASC"]],
    raw: true,
    attributes: [
      ["psmbruid", "id"],
      "psmbruid",
      "psmbrnme",
      "psmbrctc",
      "psmbrraw",
      "psmbrphn",
      "psmbreml",
      "psmbrpid",
      "psmbrsts",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (!_.isEmpty(obj.psmbrsts)) {
      let gencode = await common.retrieveSpecificGenCodes(
        req,
        "USRSTS",
        obj.psmbrsts
      );
      obj.psmbrstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
    }

    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: rows,
        extra: { file: "psmbrprf", key: ["psmbruid"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.findOne = async (req, res) => {
  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    psmbrprf
      .findOne({
        where: {
          psmbruid: req.query.id,
        },
        raw: true,
        attributes: {
          exclude: [
            "psmbrptk",
            "psmbrpke",
            "psmbrttk",
            "psmbrtke",
            "psmbrtrt",
            "psmbrtri",
            "createdAt",
            "updatedAt",
          ],
        },
      })
      .then(async (mbr) => {
        if (mbr) {
          mbr.id = mbr.psmbruid;

          // Retrieve User Status
          if (mbr.psmbrsts && !_.isEmpty(mbr.psmbrsts)) {
            let status = await common.retrieveSpecificGenCodes(
              req,
              "USRSTS",
              mbr.psmbrsts
            );
            if (status && !_.isEmpty(status.prgedesc))
              mbr.psmbrstsdsc = status.prgedesc;
            else mbr.psmbrstsdsc = "";
          }

          // User Preferred Language
          if (mbr.psmbrpln && !_.isEmpty(mbr.psmbrpln)) {
            let language = await common.retrieveSpecificGenCodes(
              req,
              "LANG",
              mbr.psmbrpln
            );
            if (language && !_.isEmpty(language.prgedesc))
              mbr.psmbrplndsc = language.prgedesc;
            else mbr.psmbrplndsc = "";
          }

          if (mbr.psmbrref && !_.isEmpty(mbr.psmbrref)) {
            let referral = await psmbrprf.findOne({
              where: {
                psmbruid: mbr.psmbrref,
              },
              raw: true,
              attributes: ["psmbrnme"],
            });
            if (referral) mbr.psmbrrefdsc = referral.psmbrnme;
            else mbr.psmbrrefdsc = "";
          }
          const { count: subCount, rows: subRow } =
            await psntspar.findAndCountAll({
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
                where: { psmbruid: mbr.psmbruid, psnotgrp: obj.psnotgrp },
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

          mbr.psmbrnts = subRow;

          return returnSuccess(200, mbr, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.update = async (req, res) => {
  if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  // Validation
  const { errors, isValid } = validatePsmbrprfInput(req.body, "C");
  if (!isValid) return returnError(req, 400, errors, res);

  await psmbrprf
    .findOne({
      where: {
        psmbruid: req.body.id,
      },
      raw: true,
      attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
    })
    .then(async (mbr) => {
      if (mbr) {
        // Find User Profile
        let user = await psusrprf.findOne({
          where: {
            psmbruid: mbr.psmbruid,
          },
          raw: true,
          attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
        });
        if (!user) return returnError(req, 500, "NORECORDFOUND", res);

        let status = await common.retrieveSpecificGenCodes(
          req,
          "USRSTS",
          req.body.psmbrsts
        );
        if (!status || _.isEmpty(status.prgedesc))
          return returnError(req, 400, { psmbrsts: "INVALIDDATAVALUE" }, res);

        let language = await common.retrieveSpecificGenCodes(
          req,
          "LANG",
          req.body.psmbrpln
        );
        if (!language || _.isEmpty(language.prgedesc))
          return returnError(req, 400, { psmbrpln: "INVALIDDATAVALUE" }, res);

        let incomingNumber = "";
        let rawPhone = "";
        let phoneNumber = "";
        let countryCode = "60";

        if (req.body.psmbrphn && !_.isEmpty(req.body.psmbrphn)) {
          incomingNumber = await common.removeBeginningZero(req.body.psmbrphn);
          rawPhone = incomingNumber;
          phoneNumber = countryCode + incomingNumber;
        }

        let new_mbr = {
          psmbrnme: req.body.psmbrnme,
          psmbrctc: countryCode,
          psmbrraw: rawPhone,
          psmbrphn: phoneNumber,
          psmbrdob: req.body.psmbrdob,
          psmbrsts: req.body.psmbrsts,
          psmbrpln: req.body.psmbrpln,
          mntuser: req.user.psusrunm,
        };
        if (req.body.psmbrsts != mbr.psmbrsts) new_mbr.psmbrstd = new Date();

        psmbrprf
          .update(new_mbr, {
            where: {
              id: mbr.id,
            },
            returning: true,
            plain: true,
          })
          .then(async () => {
            let usr_option = {
              psusrnam: req.body.psmbrnme,
              psusrctc: countryCode,
              psusrraw: rawPhone,
              psusrphn: phoneNumber,
            };
            if (new_mbr.psmbrsts != user.psusrsts) {
              usr_option.psusrsts = req.body.psmbrsts;
              usr_option.psusrstd = new Date();
            }

            // Update User Status
            await psusrprf.update(
              usr_option,
              //     {
              //     psusrsts: new_mbr.psmbrsts,
              //     psusrstd: new Date()
              // }
              {
                where: {
                  id: user.id,
                },
              }
            );

            common.writeMntLog(
              "psusrprf",
              user,
              await psusrprf.findByPk(user.id, { raw: true }),
              user.psusrunm,
              "C",
              req.user.psusrunm
            );
            common.writeMntLog(
              "psmbrprf",
              mbr,
              await psmbrprf.findByPk(mbr.id, { raw: true }),
              mbr.psmbruid,
              "C",
              req.user.psusrunm
            );
            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
          })
          .catch((err) => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      } else return returnError(req, 500, "NORECORDFOUND", res);
    });
};

exports.delete = (req, res) => {
  if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  psmbrprf
    .findOne({
      where: {
        psmbruid: req.body.id,
      },
      raw: true,
    })
    .then(async (mbr) => {
      if (mbr) {
        // Find User
        let user = await psusrprf.findOne({
          where: {
            psusrunm: mbr.psmbrphn,
          },
          raw: true,
        });

        psmbrprf
          .destroy({
            where: { id: mbr.id },
          })
          .then(async () => {
            common.writeMntLog(
              "psmbrprf",
              null,
              null,
              mbr.psmbruid,
              "D",
              req.user.psusrunm,
              "",
              mbr.psmbruid
            );
            if (user) {
              await psusrprf.destryo({
                where: {
                  id: user.id,
                },
              });
              common.writeMntLog(
                "psusrprf",
                null,
                null,
                user.psusrunm,
                "D",
                req.user.psusrunm,
                "",
                user.psusrunm
              );
            }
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

exports.register = async (req, res) => {
  // //Validation
  const { errors, isValid } = validatePsmbrprfInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);

  // Code Validation
  let prefix = await common.retrieveSpecificGenCodes(
    req,
    "PHNPRE",
    req.body.psmbrphp
  );
  if (!prefix || _.isEmpty(prefix.prgedesc))
    return returnError(req, 400, { psmbrphp: "INVALIDDATAVALUE" }, res);
  let phn = req.body.psmbrphp.split("+")[1] + req.body.psmbrpnm;
  let phn2 = req.body.psmbrphp + req.body.psmbrpnm;
  // Find Verification
  let verification = await pssysvrf.findOne({
    where: {
      psotpref: req.body.reference,
      psvrfreq: {
        [Op.or]: [phn, phn2],
      },
      psvrfind: "Y",
    },
    raw: true,
  });
  if (!verification)
    return returnError(req, 400, { psmbrphn: "PHNNOTVERIFICATION" }, res);
  else {
    // Check Exist
    let dup_check = await psmbrprf
      .findOne({
        where: {
          psmbrphn: phn,
        },
        raw: true,
      })
      .catch((err) => {
        console.log(err);
      });
    if (dup_check) return returnError(req, 500, "USERALREADYEXIST", res);

    // Check Referral
    let referral = false;
    if (!_.isEmpty(req.body.psmbrref)) {
      let referral_check = await psmbrprf.findOne({
        where: {
          psmbrphn: req.body.psmbrref,
        },
        raw: true,
      });
      if (!referral_check)
        return returnError(req, 400, { psmbrref: "REFERRALNOTFOUND" }, res);
      else referral = true;
    }

    // Get Default Member Type
    let mbt = await common.retrieveSpecificGenCodes(req, "REG", "MBRTYPE");
    if (!mbt && !_.isEmpty(mbt.prgedesc)) mbt = mbt.prgedesc;
    else mbt = "BNZ";

    // Retrieve Member Prefix
    let mbr_prefix = await common.retrieveSpecificGenCodes(
      req,
      "MBR",
      "PREFIX"
    );
    if (!mbr_prefix || _.isEmpty(mbr_prefix.prgedesc)) mbr_prefix = "GP";
    else mbr_prefix = mbr_prefix.prgedesc;

    // Retrieve Member Start Sequence
    let mbr_sqn = await common.retrieveSpecificGenCodes(req, "MBR", "SEQN");
    if (!mbr_sqn || _.isEmpty(mbr_sqn.prgedesc)) mbr_sqn = "GP";
    else mbr_sqn = mbr_sqn.prgedesc;

    // Generate Member ID
    let next_sqn = await common.getNextRunning("MEM");
    if (!next_sqn || _.isEmpty("" + next_sqn)) next_sqn = mbr_sqn;
    else next_sqn = mbr_prefix + next_sqn;

    const t = await connection.sequelize.transaction();
    await psmbrprf
      .create(
        {
          psmbruid: next_sqn,
          psmbrnam: req.body.psmbrnam,
          psmbrphp: req.body.psmbrphp,
          psmbrpnm: req.body.psmbrpnm,
          psmbrphn: phn,
          psmbreml: req.body.psmbreml,
          psmbrdob: await common.formatDate(new Date(req.body.psmbrdob), "-"),
          psmbrtyp: mbt,
          psmbrref: referral ? req.body.psmbrref : "",
        },
        { transaction: t }
      )
      .then(async () => {
        // Create psusrprf
        bcrypt.genSalt(10, async (err, salt) => {
          if (err) {
            await t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          }
          bcrypt.hash(req.body.psmbrpwd, salt, async (err, hash) => {
            if (err) {
              await t.rollback();
              return returnError(req, 500, "UNEXPECTEDERROR", res);
            }
            await psusrprf
              .create(
                {
                  psusrunm: phn,
                  psusrnam: req.body.psmbrnam,
                  psusreml: req.body.psmbreml,
                  psusrpwd: hash,
                  psusrsts: "A",
                  psusrtyp: "MBR",
                  psusrphn: phn,
                  psusrrol: "MBR",
                },
                { transaction: t }
              )
              .then(async () => {
                // Write Member Tier History
                await psmbrths
                  .create(
                    {
                      psmbruid: next_sqn,
                      psmbrtie: "BNZ",
                      psmbrind: "N",
                      pstieacm: 0,
                    },
                    { transaction: t }
                  )
                  .then(async () => {
                    await psemldtl
                      .create({
                        psemladr: req.body.psmbreml,
                        psemlsts: "Y",
                        psemlstd: new Date(),
                        psemlamb: "Y",
                        psemlmbn: req.body.psmbrnam,
                        crtuser: req.user.psusrunm,
                        mntuser: req.user.psusrunm,
                      })
                      .then(async () => {
                        await t.commit();
                      })

                      .catch(async (err) => {
                        console.log("Email Leads Detail Error", err);
                        await t.rollback();
                        return returnError(req, 500, "UNEXPECTEDERROR", res);
                      });
                  })

                  .catch(async (err) => {
                    console.log("Tier History Error", err);
                    await t.rollback();
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                  });

                // Send Email
                let message = await common.formatTemplate(
                  "REGSUCCESS",
                  "EML",
                  "MBR",
                  "EML",
                  { psmbrnam: req.body.psmbrnam }
                );
                if (message.title)
                  general.sendEmail(
                    req,
                    req.body.psmbreml,
                    message.title,
                    message.msg,
                    "",
                    true,
                    "",
                    ""
                  );

                if (referral)
                  campaign.referralEntitlement(
                    phn,
                    req.body.psmbrref,
                    "REFERRAL"
                  );


                await generateNotiSettings(next_sqn, req)
                return returnSuccessMessage(
                  req,
                  200,
                  "REGISTRATIONCOMPLETED",
                  res
                );
              })
              .catch(async (err) => {
                console.log("Create psusrprf Error :", err);
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
              });
          });
        });
      })
      .catch((err) => {
        console.log("Registration Successfully", err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.check_exist = async (req, res) => {
  let psmbrphn = req.query.psmbrphn;
  if (!psmbrphn || _.isEmpty(psmbrphn))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let member = await psmbrprf
    .findOne({
      where: {
        psmbrphn: psmbrphn,
      },
      raw: true,
    })
    .catch((err) => console.log(err));
  if (!member) return returnSuccess(200, { new: "Y" }, res);
  else return returnSuccess(200, { new: "N" }, res);
};

exports.update_profile = async (req, res) => {
  if (req.user.psusrtyp != "MBR")
    return returnError(req, 500, "INVALIDAUTHORITY", res);
  let member = await psmbrprf.findOne({
    where: { psmbruid: req.user.psmbruid },
    raw: true,
    attributes: { exclude: ["updatedAt", "createdAt", "crtuser", "mntuser"] },
  });

  if (member) {
    let err = {};
    if (!req.body.psmbrnme || req.body.psmbrnme == "")
      err.psmbrnme = "FIELDISREQUIRED";
    if (!req.body.psmbrraw || req.body.psmbrraw == "")
      err.psmbrraw = "FIELDISREQUIRED";

    let toMove = false;
    let file = {};
    if (
      req.body.psmbrpic &&
      !_.isEmpty(req.body.psmbrpic) &&
      member.psmbrpic != req.body.psmbrpic
    ) {
      // Check Picture Existence
      file = await psdocmas.findOne({
        where: {
          psdocfnm: req.body.psmbrpic,
        },
        raw: true,
      });
      if (file) {
        await common
          .retrieveFile(req.body.psmbrpic)
          .then(async () => {
            toMove = true;
          })
          .catch((err) => {
            console.log("Retrieve File Error", err);
            err.psmbrpic = "INVALIDDATAVALUE";
          });
      } else {
        console.log("Retrieve File Error", err);
        err.psmbrpic = "INVALIDDATAVALUE";
      }
    }

    if (!_.isEmpty(err)) return returnError(req, 400, err, res);

    const t = await connection.sequelize.transaction();

    let incomingNumber = "";
    let rawPhone = "";
    let phoneNumber = "";
    let countryCode = "60";

    incomingNumber = await common.removeBeginningZero(req.body.psmbrraw);
    rawPhone = incomingNumber;
    phoneNumber = countryCode + incomingNumber;

    psmbrprf
      .update(
        {
          psmbrnme: req.body.psmbrnme,
          psmbrpic: req.body.psmbrpic,
          psmbrctc: countryCode,
          psmbrraw: rawPhone,
          psmbrphn: phoneNumber,
        },
        { where: { psmbruid: member.psmbruid }, transaction: t }
      )
      .then(async () => {
        psusrprf
          .findOne({ where: { psmbruid: member.psmbruid }, raw: true })
          .then(async (user) => {
            if (user) {
              psusrprf
                .update(
                  {
                    psusrnam: req.body.psmbrnme,
                    psusrctc: countryCode,
                    psusrraw: rawPhone,
                    psusrphn: phoneNumber,
                  },
                  { where: { id: user.id } }
                )
                .then(async () => {
                  let imgErr = false;
                  if (toMove) {
                    try {
                      let path =
                        genConfig.memberProfilePicturePath + req.body.psmbrpic;
                      if (
                        fs.existsSync(
                          genConfig.documentTempPath + req.body.psmbrpic
                        )
                      ) {
                        fs.renameSync(
                          genConfig.documentTempPath + req.body.psmbrpic,
                          path
                        );

                        // Update Document
                        await psdocmas
                          .update(
                            {
                              psdoctyp: "5",
                            },
                            {
                              where: {
                                id: file.id,
                              },
                              transaction: t,
                            }
                          )
                          .catch((err) => {
                            console.log("Update Document Master Error", err);
                            imgErr = true;
                          });
                      }
                    } catch (err) {
                      console.log("Moving Image Error", err);
                      imgErr = true;
                    }
                  }
                  if (imgErr) {
                    await t.rollback();
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                  }

                  await t.commit();
                  common.writeMntLog(
                    "psmbrprf",
                    member,
                    await psmbrprf.findOne({
                      where: { psmbruid: member.psmbruid },
                      raw: true,
                    }),
                    member.psmbruid,
                    "C",
                    req.user.psusrunm
                  );
                  common.writeMntLog(
                    "psusrprf",
                    user,
                    await psusrprf.findOne({
                      where: { psusrunm: user.psusrunm },
                      raw: true,
                    }),
                    user.psusrunm,
                    "C",
                    req.user.psusrunm
                  );
                  return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
                })
                .catch(async (err) => {
                  console.log(err);
                  await t.rollback();
                  return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
            } else {
              await t.rollback();
              return returnError(req, 500, "USERNOTFOUND", res);
            }
          });
      })
      .catch(async (err) => {
        console.log(err);
        await t.rollback();
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  } else return returnError(req, 500, "NORECORDFOUND", res);
};

exports.profile = async (req, res) => {
  if (req.user.psusrtyp != "MBR")
    return returnError(req, 500, "INVALIDAUTHORITY", res);
  else {
    psmbrprf
      .findOne({
        where: {
          psmbruid: req.user.psmbruid,
        },
        raw: true,
        attributes: [
          "psmbruid",
          "psmbrnme",
          "psmbrpnm",
          "psmbrctc",
          "psmbrraw",
          "psmbrphn",
          "psmbreml",
          "psmbrpln",
          "psmbrpic",
          "psmbrrfc",
          "psmbrref",
        ],
      })
      .then(async (mbr) => {
        if (mbr) {
          mbr.id = mbr.psmbruid;
          if (mbr.psmbrref && !_.isEmpty(mbr.psmbrref)) {
            let ref = await psmbrprf.findOne({
              where: {
                psmbruid: mbr.psmbrref,
              },
              raw: true,
            });
            if (ref) {
              mbr.psmbrrefdsc = ref.psmbrnme;
            } else mbr.psmbrrefdsc = "";
          } else mbr.psmbrrefdsc = "";
          let mbrstp = await psmbrstp.findOne({
            where: { psmbruid: mbr.psmbruid },
            raw: true,
            attributes: ["psmbrlsd"],
          });
          if (mbrstp) mbr.psmbrlsd = mbrstp.psmbrlsd;
          else mbr.psmbrlsd = null;
          return returnSuccess(200, mbr, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.home = async (req, res) => {
  let data = {};

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });

  if (member) {
    data.psmbrdid = member.psmbrdid;
    data.psmbrpid = member.psmbrpid;

    let user = await psusrprf.findOne({
      where: {
        psmbruid: member.psmbruid,
      },
      raw: true,
      attributes: ["psfstlgn", "id", "psmbruid"],
    });

    if (user && user.psfstlgn) {
      if (!member.psmbrref || _.isEmpty("" + member.psmbrref))
        data.prompt_referral = true;
      else data.prompt_referral = true;

      await psusrprf.update(
        {
          psfstlgn: false,
        },
        {
          where: {
            id: user.id,
          },
        }
      );
    } else data.prompt_referral = false;

    data.prompt_permission = false;
  }

  // Count Unread
  let unread = await psmbrnot.count({
    where: {
      psmbruid: req.user.psmbruid,
      psnotsts: "N",
    },
  });
  if (!unread) unread = 0;
  data.unread_count = unread;

  // Calculate Total Balance
  // data.credit_balance = "81,643.15";

  // Get EP Ong Careline Number
  let get_sp_url = goassistConfig.base_URL + "" + goassistConfig.get_service_provider_url;
  let service_provider = await common.getAPI(get_sp_url, {}, {
    "Api-Key": goassistConfig.api_key,
    "Content-Type": "application/json"
  }, req.user.psmbruid, "C", true).then((resp) => {
    return resp.message.psvenphn;
  }).catch(err => {
    console.log("Get SP from GoAssist Error", err);
    return "";
  });

  data.careline_number = service_provider

  // Get Member Credits
  let rewards_member = await psrwdmbr.findOne({
    where: {
      psrwluid: req.user.psmbruid
    }, raw: true
  });
  if (rewards_member) {
    let balances = await reward_common.balance_inquiry(rewards_member.psrwmuid);
    data.credit_balance = await common.formatDecimal(balances);
  }

  // Check if need to create damoov account
  // let driving = await psmbrveh.findAll({
  //   where: {
  //     [Op.and]: [
  //       {
  //         [Op.or]: [
  //           { psvehfav: "Y" },
  //           { psvehact: "Y" }
  //         ]
  //       }, {
  //         psmdruid: member.psmbrpid,
  //       }
  //     ]
  //   }, raw: true, limit: 1
  // });
  let isDriving = false;
  if (member.psmbrfav && !_.isEmpty(member.psmbrfav)) {
    isDriving = true;
  }
  let telematic_required = false;
  let create_account_required = false;
  if (isDriving && (member.psmbrdid || !_.isEmpty(member.psmbrdid) || member.psmbrdid != "")) {
    telematic_required = true;
  }
  else if (isDriving && (!member.psmbrdid || _.isEmpty(member.psmbrdid) || member.psmbrdid == "")) {
    // Check BP File
    let bp_file = await psmbrvmd.findOne({
      where: {
        psmbrpid: member.psmbrpid
      }, raw: true
    });
    if (bp_file)
      create_account_required = true;
  }
  data.telematic_on = telematic_required;
  data.create_account_required = create_account_required;

  // Renew I2Go Token
  await token_common.check_token_validity(member.psmbruid, "I")

  return returnSuccess(200, data, res);
};

exports.change_phone = async (req, res) => {
  let ph_prefix =
    req.body.psmbrphp && !_.isEmpty(req.body.psmbrphp) ? req.body.psmbrphp : "";
  if (!ph_prefix || _.isEmpty(ph_prefix))
    return returnError(req, 400, { psmbrphp: "FIELDISREQUIRED" }, res);

  let ph_number =
    req.body.psmbrpnm && !_.isEmpty(req.body.psmbrpnm) ? req.body.psmbrpnm : "";
  if (!ph_number || _.isEmpty(ph_number))
    return returnError(req, 400, { psmbrpnm: "FIELDISREQUIRED" }, res);

  let reference =
    req.body.reference && !_.isEmpty(req.body.reference)
      ? req.body.reference
      : "";
  if (!reference || _.isEmpty(reference))
    return returnError(req, 400, { reference: "FIELDISREQUIRED" }, res);

  // Code Validation
  let prefix = await common.retrieveSpecificGenCodes(req, "PHNPRE", ph_prefix);
  if (!prefix || _.isEmpty(prefix.prgedesc))
    return returnError(req, 400, { psmbrphp: "INVALIDDATAVALUE" }, res);
  let phn = ph_prefix.split("+")[1] + ph_number;
  let phn2 = ph_prefix + ph_number;
  // Find Verification
  let verification = await pssysvrf.findOne({
    where: {
      psotpref: req.body.reference,
      psvrfreq: {
        [Op.or]: [phn, phn2],
      },
    },
    raw: true,
  });
  if (!verification)
    return returnError(req, 400, { psmbrphn: "PHNNOTVERIFICATION" }, res);
  else {
    // Update Phone Number
    const t = await connection.sequelize.transaction();
    await psusrprf
      .update(
        {
          psusrunm: phn,
        },
        {
          where: {
            psusrunm: req.user.psmbrphn,
          },
          transaction: t,
        }
      )
      .catch(async (err) => {
        console.log("Error Updated Username", err);
        await t.rollback();
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });

    await psmbrprf
      .update(
        {
          psmbrphp: ph_prefix,
          psmbrpnm: ph_number,
          psmbrphn: phn,
        },
        {
          where: {
            psmbruid: req.user.psmbruid,
          },
          transaction: t,
        }
      )
      .catch(async (err) => {
        console.log("Error Updated Username", err);
        await t.rollback();
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });

    await t.commit();
    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
  }
};

exports.my_notifications = async (req, res) => {
  // Count Unread
  let unread = await psmbrnot.count({
    where: {
      psmbruid: req.user.psmbruid,
      psnotsts: "N",
    },
  });

  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let status = req.query.status ? req.query.status : "";
  let option = { psmbruid: req.user.psmbruid };
  if (status && !_.isEmpty(status)) option.psnotsts = status;

  let type = req.query.type ? req.query.type : "ACTVTY";
  option.psnottyp = type;

  // Fetch All Notification Order by Unred
  const { count, rows } = await psmbrnot.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [["createdAt", "DESC"]],
    raw: true,
    attributes: { exclude: ["psnotann"] },
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (obj.psnotsts && !_.isEmpty(obj.psnotsts)) {
      let status = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.psnotsts
      );
      if (status && !_.isEmpty(status.prgedesc))
        obj.psnotstsdsc = status.prgedesc;
    }

    if (obj.psnotacc && !_.isEmpty(obj.psnotacc)) {
      let status = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.psnotacc
      );
      if (status && !_.isEmpty(status.prgedesc))
        obj.psnotaccdsc = status.prgedesc;
    }

    if (obj.psnottyp && !_.isEmpty(obj.psnottyp)) {
      let type = await common.retrieveSpecificGenCodes(
        req,
        "MBRNTP",
        obj.psnottyp
      );
      if (type && !_.isEmpty(type.prgedesc)) obj.psnottypdsc = type.prgedesc;
    }

    if (obj.psnotstp && !_.isEmpty(obj.psnotstp)) {
      let type = await common.retrieveSpecificGenCodes(
        req,
        "MBRNSTP",
        obj.psnotstp
      );
      if (type && !_.isEmpty(type.prgedesc)) obj.psnotstpdsc = type.prgedesc;
    }

    newRows.push(obj);
  }

  return returnSuccess(200, { unread: unread, data: newRows }, res);
};

exports.notification_detail = async (req, res) => {
  if (!req.body.id || _.isEmpty("" + req.body.id))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let notification = await psmbrnot.findOne({
    where: {
      psnotref: req.body.id,
    },
    raw: true,
  });

  if (notification) {
    await psmbrnot.update(
      {
        psnotsts: "Y",
      },
      {
        where: {
          id: notification.id,
        },
      }
    );

    if (notification.psnotsts && !_.isEmpty(notification.psnotsts)) {
      let status = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        notification.psnotsts
      );
      if (status && !_.isEmpty(status.prgedesc))
        notification.psnotstsdsc = status.prgedesc;
    }

    if (notification.psnottyp && !_.isEmpty(notification.psnottyp)) {
      let type = await common.retrieveSpecificGenCodes(
        req,
        "MBRNTP",
        notification.psnottyp
      );
      if (type && !_.isEmpty(type.prgedesc))
        notification.psnottypdsc = type.prgedesc;
    }

    if (notification.psnotann && !_.isEmpty(notification.psnotann)) {
      notification.psnotanndsc = notification.psnotann;
    }

    return returnSuccess(200, notification, res);
  } else return returnError(req, 500, "NORECORDFOUND", res);
};

exports.read_all = async (req, res) => {
  await psmbrnot
    .update(
      {
        psnotsts: "Y",
      },
      {
        where: {
          psmbruid: req.user.psmbruid,
          psnotsts: "N",
        },
      }
    )
    .then(() => {
      return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    });
};

exports.request_purge = async (req, res) => {
  // Validation
  let psprgrsn = req.body.psprgrsn;
  let errors = {};
  let err_ind = false;
  if (!psprgrsn || _.isEmpty(psprgrsn)) {
    err_ind = true;
    errors.psprgrsn = "FIELDISREQUIRED";
  } else {
    let code = await common.retrieveSpecificGenCodes(req, "DELRSN", psprgrsn);
    if (!code || _.isEmpty(code.prgedesc)) {
      err_ind = true;
      errors.psprgrsn = "INVALIDDATAVALUE";
    }
  }

  let psprgrmk = req.body.psprgrmk;
  if (psprgrmk && !_.isEmpty(psprgrmk) && psprgrmk.length > 500) {
    err_ind = true;
    errors.psprgrmk = "INVALIDVALUELENGTH&500";
  }
  if (err_ind) return returnError(req, 400, errors, res);

  let reference = req.body.reference;
  if (!reference || _.isEmpty(reference))
    return returnError(req, 500, "PHNNOTVERIFICATION", res);

  // Find Verification
  let verification = await pssysvrf.findOne({
    where: {
      psotpref: req.body.reference,
      psotptyp: "VER",
    },
    raw: true,
  });

  if (!verification || verification.psvrfind != "Y")
    return returnError(req, 400, { psmbrphn: "PHNNOTVERIFICATION" }, res);
  else {
    let prev_request = await psmbrprg.findOne({
      where: {
        psmbruid: req.user.psmbruid,
        psprgsts: "PEN",
      },
      raw: true,
    });
    if (prev_request)
      return returnError(req, 500, "PREVIOUSREQUESTPENDING", res);
    let uuid = uuidv4();
    // Submit Purge Request
    await psmbrprg
      .create({
        psmbruid: req.user.psmbruid,
        psprgref: uuid,
        psprgrsn,
        psprgrmk,
        crtuser: req.user.psusrunm,
        mntuser: req.user.psusrunm,
      })
      .then(async (data) => {
        common.writeMntLog(
          "psmbrprg",
          null,
          null,
          uuid,
          "A",
          req.user.psusrunm,
          "",
          uuid
        );
        let created = data.get({ plain: true });
        return returnSuccess(200, created, res);
      })
      .catch((err) => {
        console.log("Purge Error", err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.purge_detail = async (req, res) => {
  let purge_request = await psmbrprg.findOne({
    where: {
      psmbruid: req.user.psmbruid,
      psprgsts: "PEN",
    },
    raw: true,
  });

  if (purge_request) {
    // Map Status Description
    let status = await common.retrieveSpecificGenCodes(
      req,
      "APRV",
      purge_request.psprgsts
    );
    if (status && !_.isEmpty(status.prgedesc))
      purge_request.psprgstsdsc = status.prgedesc;
    else purge_request.psprgstsdsc = purge_request.psprgsts;

    // Map Approval Description
    let reason = await common.retrieveSpecificGenCodes(
      req,
      "DELRSN",
      purge_request.psprgrsn
    );
    if (reason && !_.isEmpty(reason.prgedesc))
      purge_request.psprgrsndsc = reason.prgedesc;
    else purge_request.psprgrsndsc = purge_request.psprgrsn;

    if (purge_request.psprgpic && !_.isEmpty(purge_request.psprgpic)) {
      // Find PIC
      let pic = await psusrprf.findOne({
        where: {
          psusrunm: purge_request.psprgpic,
        },
        raw: true,
        attributes: ["psusrunm", "psusrnam"],
      });
      if (pic) purge_request.psprgpicdsc = pic.psusrnam;
      else purge_request.psprgpicdsc = purge_request.psprgpic;
    }

    purge_request.existing = true;
    purge_request.psmbrnam = req.user.psmbrnam;
    return returnSuccess(200, purge_request, res);
  } else return returnSuccess(200, { existing: "N" }, res);
};

exports.step_history = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  if (req.user.psmbrtyp == "ADM") {
    if (req.query.psmbruid || _.isEmpty("" + req.query.psmbruid))
      return returnError(req, 500, "RECORDIDISREQUIRED", res);
    option.psmbruid = req.query.psmbruid;
  } else option.psmbruid = req.user.psmbruid;

  let start_date = req.query.start_date ? req.query.start_date : "";
  let end_date = req.query.end_date ? req.query.end_date : "";
  if (start_date && !_.isEmpty("" + start_date)) {
    let startDate = new Date(start_date);
    startDate.setHours(0, 0, 0, 0);
    if (end_date && !_.isEmpty("" + end_date)) {
      let endDate = new Date(end_date);
      endDate.setHours(23, 59, 59, 999);

      option.psmbrsdt = {
        [Op.and]: [{ [Op.gte]: startDate }, { [Op.lte]: endDate }],
      };
    } else {
      option.psmbrsdt = { [Op.gte]: startDate };
    }
  } else if (end_date && !_.isEmpty("" + end_date)) {
    let endDate = new Date(end_date);
    endDate.setHours(23, 59, 59, 999);

    option.psmbrsdt = {
      [Op.and]: [{ [Op.lte]: endDate }],
    };
  }

  const { count, rows } = await psmbrstp.findAndCountAll({
    where: option,
    raw: true,
    limit: parseInt(limit),
    offset: from,
    attributes: ["psmbruid", "psmbrsdt", "psmbrstp", "psmbrlsd"],
    order: [["psmbrsdt", "desc"]],
  });

  let data = [];
  for (var i = 0; i < rows.length; i++) {
    let step = rows[i];
    step.psmbrsdt = await common.formatDate(step.psmbrsdt, "-");
    data.push(step);
  }

  return returnSuccess(200, { total: count, data: data }, res);
};

exports.update_step = async (req, res) => {
  // const t = await connection.sequelize.transaction();
  let error = {};
  let err = false;
  let err2 = false;

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
    attributes: ["createdAt"],
  });
  let reg_date = new Date(member.createdAt);

  for (var i = 0; i < req.body.steps.length; i++) {
    let obj = req.body.steps[i];

    // Validation
    if (!obj.date || _.isNaN(new Date(obj.date).getTime())) {
      error.steps = "INVALIDDATAVALUE";
      err = true;
    }

    if (obj.step < 0) {
      error.steps = "INVALIDDATAVALUE";
      err = true;
    }

    if (err) {
      break;
    } else {
      // Get Step History
      let today_start = new Date(obj.date);
      today_start.setHours(0, 0, 0, 0);
      let today_end = new Date(obj.date);
      today_end.setHours(23, 59, 59, 999);

      if (reg_date <= today_start) {
        let step = await psmbrstp.findOne({
          where: {
            psmbrsdt: {
              [Op.and]: [{ [Op.gte]: today_start }, { [Op.lte]: today_end }],
            },
            psmbruid: req.user.psmbruid,
          },
          raw: true,
          // transaction: t,
        });

        // Update Member Step
        if (step) {
          if (parseInt(step.psmbrstp) != parseInt(obj.step)) {
            await psmbrstp
              .update(
                {
                  psmbrstp:
                    req.body.replInd && req.body.replInd == "Y"
                      ? obj.step
                      : parseInt(step.psmbrstp) + parseInt(obj.step),
                  psmbrlsd: new Date(),
                },
                {
                  where: {
                    id: step.id,
                  },
                  // transaction: t,
                }
              )
              .catch(async (err) => {
                console.log(err);
                err2 = true;
              });
          }
        } else {
          if (parseInt(obj.step) > 0) {
            let startDate = new Date(obj.date);
            startDate.setHours(0, 0, 0, 0);
            await psmbrstp
              .create(
                {
                  psmbrsdt: startDate,
                  psmbruid: req.user.psmbruid,
                  psmbrstp: obj.step,
                  psmbrlsd: new Date(),
                },
                // { transaction: t }
              )
              .catch(async (err) => {
                console.log(err);
                err2 = true;
              });
          }
        }
        if (err2) break;
      }
    }

    if (err) break;
    if (err2) break;
  }

  if (err) {
    // await t.rollback();
    console.log("Error Updating Steps", err);
    return returnError(req, 400, error, res);
  } else if (err2) {
    // await t.rollback();
    console.log("Error Updating Steps 2", err2);
    return returnError(req, 500, "UNEXPECTEDERROR", res);
  } else {
    // await t.commit();
    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
  }
};

exports.member_info = async (req, res) => {
  if (req.headers["api-key"] != process.env.MEMBER_API_KEY)
    return returnError(req, 500, "INVALIDAUTHORITY", res);
  let option = {};

  if (req.query.psmbruid && !_.isEmpty(req.query.psmbruid))
    option = {
      psmbruid: {
        [Op.or]: [
          { [Op.like]: "%" + req.query.psmbruid + "%" },
          { [Op.eq]: req.query.psmbruid },
        ],
      },
    };
  let members = await psmbrprf.findAll({
    where: option,
    raw: true,
    attributes: ["psmbruid", "psmbrnme", "psmbrpnm", "psmbreml", "psmbrphn"],
  });

  let new_data = [];
  for (var i = 0; i < members.length; i++) {
    let member = members[i];

    // Format Vehicle
    member.vehicle = {
      psvchcpl:
        (await common.generateRandomLetterNum(3, "U")) +
        "" +
        (await common.generateRandomLetterNum(4, "N")),
      psvchmke: "", //await common.generateRandomText("MK"),
      psvchmdl: "", //await common.generateRandomText("MD"),
      psvchvnt: "",
      psvchclr: "",
      psvchcyr: await common.generateRandomText("YR"),
    };
    new_data.push(member);
  }
  return returnSuccess(200, new_data, res);
};

exports.find_referral = async (req, res) => {
  let referral = req.query.referral ? req.query.referral : "";
  if (!referral || _.isEmpty(referral))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let ref = await psmbrprf.findOne({
    where: {
      psmbrrfc: referral,
    },
    raw: true,
    attributes: ["psmbrrfc", "psmbrnme", "psmbruid"],
  });

  if (!ref) return returnError(req, 400, { referral: "REFERRALNOTFOUND" }, res);
  else {
    if (ref.psmbruid == req.user.psmbruid)
      return returnError(req, 400, { referral: "OWNREFER" }, res);
    return returnSuccess(200, ref, res);
  }
};

exports.update_referral = async (req, res) => {
  let referral = req.body.referral ? req.body.referral : "";
  if (!referral || _.isEmpty(referral))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let ref = await psmbrprf.findOne({
    where: {
      psmbrrfc: referral,
    },
    raw: true,
  });

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
    attributes: ["psmbruid", "psmbrnme", "psmbrref", "psmbrrfc", "id"],
  });

  if (ref && member) {
    if (ref.psmbrrfc == member.psmbrrfc)
      return returnError(req, 400, { referral: "OWNREFER" }, res);
    if (member.psmbrref && !_.isEmpty(member.psmbrref))
      return returnError(req, 500, "REFERRALEXISTS", res);

    await psmbrprf
      .update(
        {
          psmbrref: ref.psmbruid,
        },
        {
          where: {
            psmbruid: req.user.psmbruid,
          },
        }
      )
      .then(async () => {
        common.writeMntLog(
          "psmbrprf",
          member,
          await psmbrprf.findByPk(member.id, { raw: true }),
          member.psmbruid,
          "C",
          req.user.psusrunm
        );

        // Issue Friend Credits
        await reward_common
          .issue_fc(ref.psmbruid, req.user.psmbruid)
          .then(async () => {

            // GEN001 -- Friend Signup Credits -- psprdrfa

            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
          })
          .catch((err) => {
            console.log("Error Issue Referral Bonus", err);
            return returnError(req, 500, err, res);
          });
      });
  } else return returnError(req, 400, { referral: "REFERRALNOTFOUND" }, res);
};

exports.get_request = async (req, res) => {
  let request_id = req.query.request_id ? req.query.request_id : "";
  if (!request_id || _.isEmpty(request_id))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let request = await psmbrrqt.findOne({
    where: {
      [Op.or]: [
        { psmbruid: req.user.psmbruid },
        { psrqtmbr: req.user.psmbruid },
      ],
      psnotref: request_id,
    },
    raw: true,
  });
  if (!request) return returnError(req, 500, "NORECORDFOUND", res);
  else {
    if (request.psrqttyp == "AD") {
      // Get Vehicle
      let veh = await psmbrveh.findOne({
        where: {
          psmbrvid: request.psrqtkey,
        },
        raw: true,
      });
      if (!veh) {
        console.log("Vehicle Not Found");
        return returnError(req, 500, "NORECORDFOUND", res);
      }

      let creator_desc = "";
      let creator = "";
      if (veh.psmbruid && !_.isEmpty(veh.psmbruid)) {
        creator = await psmbrprf.findOne({
          where: {
            psmbruid: veh.psmbruid,
          },
          raw: true,
          attributes: ["psmbrnme", "psmbrptk"],
        });
        if (creator) creator_desc = creator.psmbrnme;
        else creator_desc = "";
      } else creator_desc = "";

      let vehicle = "";

      // Trigger i2go to get Vehicle List
      const headers_i2go = {
        "Content-Type": "application/json",
        Authorization: "i2go-id " + creator.psmbrptk,
      };

      // Get Vehicle from i2go
      let url = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
      url = url.replace("{{vehicle}}", request.psrqtkey);

      await common
        .getAPI(url, {}, headers_i2go, req.user.psmbruid, "C", true)
        .then(async (resp) => {
          if (resp) {
            vehicle = resp.attributes;
            vehicle.id = resp.self.id;

            // Get Notification
            let notification = await psmbrnot.findOne({
              where: {
                psmbruid: req.user.psmbruid,
                psnotref: request_id,
              },
              raw: true,
            });
            if (!notification) {
              console.log("Notification Not Found");
              return returnError(req, 500, "NORECORDFOUND", res);
            }

            // Format Response
            let status_desc = await common.retrieveSpecificGenCodes(
              req,
              "APRV",
              request.psrqtaut
            );
            if (status_desc && !_.isEmpty(status_desc.prgedesc))
              status_desc = status_desc.prgedesc;
            else status_desc = request.psrqtaut;

            let formatted = {
              request_id: request_id,
              veh_chasis: await getVehicle_field(vehicle, "chassis_number"),
              veh_no: await getVehicle_field(
                vehicle,
                "vehicle_registration_number"
              ),
              veh_description: await getVehicle_field(
                vehicle,
                "model_description"
              ),
              owner: creator_desc,
              status: request.psrqtaut,
              status_desc: status_desc,
              title: notification.psnotttl,
              content: notification.psnotbdy,
            };

            return returnSuccess(200, formatted, res);
          } else {
            console.log("i2go Vehicle Not Found");
            return returnError(req, 500, "NORECORDFOUND", res);
          }
        })
        .catch((err) => {
          console.log("Get Vehicle Details Error", err);
          return returnError(req, 500, "NORECORDFOUND", res);
        });
    } else return returnError(req, 500, "METHODUNAVAILABLE", res);
  }
};

exports.approve_request = async (req, res) => {
  let request_id = req.body.request_id ? req.body.request_id : "";
  let action = req.body.action ? req.body.action : "";

  // Validation
  let error = {};
  let err_ind = false;
  if (!request_id || _.isEmpty(request_id)) {
    error.request_id = "FIELDISREQUIRED";
    err_ind = true;
  }
  if (!action || _.isEmpty(action)) {
    error.action = "FIELDISREQUIRED";
    err_ind = true;
  } else if (action != "APV" && action != "REJ") {
    error.action = "INVALIDDATAVALUE";
    err_ind = true;
  }
  if (err_ind) return returnError(req, 400, error, res);

  await common
    .authorizeRequest(request_id, action, req.user.psmbruid)
    .then(async (approve_resp) => {
      // Find Notification
      let notification = await psmbrnot.findOne({
        where: {
          psnotref: request_id,
        },
        raw: true,
      });
      if (!notification) return returnError(req, 500, "NORECORDFOUND", res);

      let member = await psmbrprf.findOne({
        where: {
          psmbruid: req.user.psmbruid
        }, raw: true, attributes: ['psmbrptk', 'psmbrpid']
      });

      let requestor = await psmbrprf.findOne({
        where: {
          psmbruid: approve_resp.requestor
        }, raw: true, attributes: ['psmbrphn', 'psmbreml']
      });

      // Get i2go Policy Information
      const headers_i2go = {
        "Content-Type": "application/json",
        Authorization: "i2go-id " + member.psmbrptk, //"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
      };

      // Get Nickname
      let nickname = await psmbrdnm.findOne({
        where: {
          psmdruid: req.user.psmbrpid,
          psvehnme: vehicle_app_name,
        }, raw: true
      });

      // Get Policy Information
      let policy_information = await vehicle_common.get_policy_information(headers_i2go, approve_resp.id, true, true, false, req.user.psmbruid, true).catch(err => {
        console.log(
          "Get Policy Information Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });

      if (!policy_information || _.isEmpty('' + policy_information)) return returnError(req, 500, "POLICYNOTFOUND", res);
      let vehicle = policy_information.vehicle;

      if (approve_resp && approve_resp.approved) {
        if (vehicle && !_.isEmpty(vehicle)) {
          // Get Vehicle Object
          let vehicle_app_name = await vehicle_common.getVehicle_field(policy_information.vehicle.attributes, "app_vehicle");
          let vehicle_obj = await psmbrveh.findOne({
            where: {
              psvehnme: vehicle_app_name
            }, raw: true
          });

          if (!vehicle_obj) return returnError(req, 500, "VEHICLENOTFOUND", res);

          // Update Main Driver
          await psmbrveh.update(
            {
              psmdruid: member.psmbrpid,
            },
            {
              where: {
                id: vehicle_obj.id,
              },
            }
          );

          await psmbrprf.update({
            psmbrfav: version_id
          }, {
            where: {
              psmbruid: req.user.psmbruid
            }
          });

          // Update Pending Status to Complete
          await psmbrdnm.update({
            psdnmsts: "Y"
          },
            {
              where: {
                id: nickname.id
              }
            })

          let option = {};
          if (approve_resp && approve_resp.approved) option.psnotacr = "APV";
          else if (approve_resp && !approve_resp.approved)
            option.psnotacr = "REJ";
          else option.psnotacr = "";

          await psmbrnot.update(option, {
            where: {
              id: notification.id,
            },
          });

          return returnSuccessMessage(req, 200, "REQUESTAPV", res);
        } else return returnError(req, 500, "POLICYNOTFOUND", res);
      } else if (approve_resp && !approve_resp.approved) {
        // Remove Connection
        if (policy_information.main_driver) {
          let delete_maindriver_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_del.url;
          delete_maindriver_path = delete_maindriver_path.replace("{{policyPartnerRelationID}}", policy_information.main_driver.id)

          await common.postAPI(delete_maindriver_path, {}, headers_i2go, req.user.psmbruid, "C", "D").catch(err => {
            console.log(
              "Delete Main Driver Error",
              err && err.response
                ? err.response.data
                  ? err.response.data
                  : err.response
                : err
            );
          });
        }

        // Delete Nickname
        if (nickname) {
          // Remove Nickname
          await psmbrdnm.destroy({
            where: {
              id: nickname.id
            }
          });
        }

        // Send Notification to Inform the Request is Rejected
        let template = await psnotipf.findOne({
          where: {
            psnotcde: "SLS018",
            psnotchn: "PSH",
          },
          raw: true,
        });
        if (!template) return reject("TEMPLATENOTFOUND");

        let receivers = await common.formatReceiver(requestor.psmbreml, "PSH");
        let members_with_lang = receivers.members_lang;
        let strangers = receivers.not_found;

        let toSend = await common.formatPushRecvContent(members_with_lang, template, {
          psmbrnnm: nickname.psmbrnnm,
          igvhrgno: policy_information.policy.number,
        });

        await common.osSendPush(toSend, strangers, template.psnotcde, template.psmsptyp == 'ACTION' ? true : false, "SYS", "", "", template.psmsptyp, template.psmspstp, template.pskeybdy, template.psnotcat).catch(err => {
          console.log("Send Push Notification Error: ", err.response && err.response.data ? err.response.data : err.response);
        });

        // Update the Notification Result
        let option = {};
        if (approve_resp && approve_resp.approved) option.psnotacr = "APV";
        else if (approve_resp && !approve_resp.approved)
          option.psnotacr = "REJ";
        else option.psnotacr = "";

        await psmbrnot.update(option, {
          where: {
            id: notification.id,
          },
        });

        return returnSuccessMessage(req, 200, "REQUESTREJ", res);
      } else {
        console.log("Approve Response Error >", approve_resp);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      }
    })
    .catch((err) => {
      return returnError(req, 500, err, res);
    });
};

exports.update_subscription = async (req, res) => {
  let subscription_id = req.body.subscription_id
    ? req.body.subscription_id
    : "";
  if (!subscription_id || _.isEmpty(subscription_id))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
    attributes: ["id", "psmbruid", "psmbrsid"],
  });
  if (member) {
    // Write Subscription ID
    if (
      member.psmbrsid &&
      _.isEmpty(member.psmbrsid) &&
      member.psmbrsid == null
    ) {
      // Call OneSignal to Get All Active Subscriptions
      let os_active_sub_url =
        onesignalConfig.os_base_URL + "" + onesignalConfig.os_user_URL;
      os_active_sub_url = os_active_sub_url.replace(
        "{{app_id}}",
        process.env.ONE_SIGNAL_APP_ID
      );
      os_active_sub_url = os_active_sub_url.replace(
        "{{memberID}}",
        member.psmbruid
      );

      let active_subscriptions = await common
        .getAPI(
          os_active_sub_url,
          {},
          { accept: "application/json" },
          req.user.psmbruid,
          "C",
          true
        )
        .catch((err) => {
          console.log(
            "Get User Subscriptions Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return "";
        });
      if (
        active_subscriptions &&
        active_subscriptions.subscriptions.length > 0
      ) {
        for (var i = 0; i < active_subscriptions.subscriptions.length; i++) {
          let obj = active_subscriptions.subscriptions[i];
          if (obj.id != subscription_id) {
            // Delete Subscription
            let os_remove_subscription_URL =
              onesignalConfig.os_remove_subscription_URL;
            os_remove_subscription_URL = os_remove_subscription_URL.replace(
              "{app_id}",
              process.env.ONE_SIGNAL_APP_ID
            );
            os_remove_subscription_URL = os_remove_subscription_URL.replace(
              "{{subscription_id}}",
              obj.id
            );

            await common
              .postAPI(
                os_remove_subscription_URL,
                {},
                { accept: "application/json" },
                req.user.psmbruid,
                "C",
                "D"
              )
              .catch((err) => {
                console.log(
                  "Delete User Subscriptions Error",
                  err && err.response
                    ? err.response.data
                      ? err.response.data
                      : err.response
                    : err
                );
                return false;
              });
          }
        }
      }
    }
    await psmbrprf.update(
      {
        psmbrsid: subscription_id,
      },
      {
        where: {
          id: member.id,
        },
      }
    );

    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
  } else return returnError(req, 500, "NORECORDFOUND", res);
};

exports.get_referral_message = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
    attributes: ["psmbrpln", "psmbrrfc"],
  });
  let lang = 1;
  if (!member) lang = member.psmbrpln;

  // Get Template
  let template = await psnotipf.findOne({
    where: {
      psnotcde: "REFERRAL",
      psnotchn: "EML",
    },
    raw: true,
  });
  let message = "";
  if (template) {
    message = await common.formatOtherContent(template, lang, {
      psmbrrfc: member.psmbrrfc,
    });

    // Check if Message have URL
    message = message.replace(/&lt;/g, "<");
    message = message.replace(/&gt;/g, ">");
    message = message.replace(/&nbsp;/g, " ");

    let regex = /https?:\/\/[^\s]+/g;
    let hyperlinks = message.match(regex);
    for (var i = 0; i < hyperlinks.length; i++) {
      let obj = hyperlinks[i];
      obj = obj.replaceAll(/</gi, "");
      obj = obj.replaceAll(/>/gi, "");

      let newLink = await common.shortenURL(obj).catch((err) => {
        console.log("Error Shortened URL", err);
        return obj;
      });
      message = message.replace(obj, newLink);
    }
  } else {
    message =
      "Rev up your savings on car insurance renewal with this game-changing tip! Say hello to Limau – your ticket to earning credits when you renew your car insurance. Don't miss out on the perks! 🚗💰Download the app and sign up with my referral link to get RM20!";
  }
  message = message.replace(/<p>/gi, "");
  message = message.replace(/<\/p>/gi, "");

  return returnSuccess(200, message, res);
};

exports.validateVehicleNumber = async (req, res) => {
  if (!req.query.psmbruid)
    return returnError(req, 500, "RECORDIDISREQUIRED", res);
  let member = await psmbrprf.findOne({
    where: { psmbruid: req.query.psmbruid },
    raw: true,
    attributes: ["psmbrvhl"],
  });
  if (member) {
    let vehicleCount = await psmbrveh.count({
      where: { psmbruid: req.query.psmbruid },
      raw: true,
    });
    if (vehicleCount >= member.psmbrvhl)
      return returnSuccess(200, { add_vehicle: false }, res);
    else return returnSuccess(200, { add_vehicle: true }, res);
  } else return returnError(req, 500, "USERNOTFOUND", res);
};

exports.list_my_requests = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let my_requests = await psmbrlmt.findAll({
    limit: parseInt(limit),
    offset: from,
    where: {
      psmbruid: req.user.psmbruid
    }, raw: true, order: [['id', 'DESC']],
  });

  let newRows = [];
  for (var i = 0; i < my_requests.length; i++) {
    let obj = my_requests[i];

    if (obj.pslmtsts && !_.isEmpty(obj.pslmtsts)) {
      let description = await common.retrieveSpecificGenCodes(req, "APRV", obj.pslmtsts);
      if (!description && !_.isEmpty(description.prgedesc)) obj.pslmtstsdsc = description.prgedesc;
      else obj.pslmtstsdsc = obj.pslmtsts;
    }

    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: {},
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [], extra: {} }, res);
}

async function getVehicle_field(veh_attr, field, desc_ind) {
  return new Promise((resolve, reject) => {
    let found = false;
    let found_value = "";

    for (var i = 0; i < veh_attr.length; i++) {
      let attr = veh_attr[i];
      if (attr.key == field) {
        found = true;
        found_value = desc_ind ? attr.key : attr.value;
      }
      if (found) break;
    }
    return resolve(found_value);
  });
}

async function generateNotiSettings(psmbruid, req) {
  return new Promise(async (resolve, reject) => {

    await psmbrpms.create({ psmbruid, crtuser: req.user.psusrunm, mntuser: req.user.psusrunm })
      .then(() => {
        let created = data.get({ plain: true });
        common.writeMntLog('psmbrpms', null, null, created.psmbruid, 'A', req.user.psusrunm, "", created.psmbruid);
        return resolve(true)
      })
      .catch(err => {
        console.log(err);
        return reject(err);
      })
  })

}