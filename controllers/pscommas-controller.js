// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");
const moment = require("moment");

// Table File
const pscommas = db.pscommas;
const pscomphs = db.pscomphs;
const pspripar = db.pspripar;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const connection = require("../common/db");

// Input Validation
const validatePscommasInput = require("../validation/pscommas-validation");

exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};

  if (req.user.psusrtyp == "STF")
    option.pscomuid = req.user.pscomuid;
  else {
    if (req.query.search && !_.isEmpty(req.query.search)) {
      option = {
        [Op.or]: [
          { pscomuid: { [Op.eq]: req.query.search } },
          { pscomuid: { [Op.like]: "%" + req.query.search + "%" } },
          { pscomnme: { [Op.eq]: req.query.search } },
          { pscomnme: { [Op.like]: "%" + req.query.search + "%" } },
        ],
      };
    }
  }

  if (req.query.pscomsts && !_.isEmpty(req.query.pscomsts)) option.pscomsts = req.query.pscomsts;
  if (req.query.pscompln && !_.isEmpty(req.query.pscompln)) option.pscompln = req.query.pscompln;

  const { count, rows } = await pscommas.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [["id", "ASC"]],
    raw: true,
    attributes: [
      ["pscomuid", "id"],
      "pscomuid",
      "pscomnme",
      // "pscomlnm",
      "pscomrmk",
      // "pscomlrm",
      "pscomidt",
      "pscomidn",
      "pscompic",
      "pscomphn",
      "pscomeml",
      "pscompln",
      "pscomnpl",
      "pscomptp",
      "pscompsd",
      "pscomped",
      "pscomsts",
      "pscomstd",
      'pscomad1',
      "pscomad2",
      "pscomcty",
      "pscomsta",
      "pscomzip",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];
    if (!_.isEmpty(obj.pscomidt)) {
      let gencode = await common.retrieveSpecificGenCodes(
        req,
        "IDTYPE",
        obj.pscomidt
      );
      obj.pscomidtdsc = gencode.prgedesc ? gencode.prgedesc : "";
    }
    if (!_.isEmpty(obj.pscomptp)) {
      let gencode = await common.retrieveSpecificGenCodes(
        req,
        "PLANTYPE",
        obj.pscomptp
      );
      obj.pscomptpdsc = gencode.prgedesc ? gencode.prgedesc : "";
    }

    if (!_.isEmpty(obj.pscomsts)) {
      let gencode = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.pscomsts
      );
      obj.pscomstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
    }

    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "pscommas", key: ["pscomuid"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.findOne = async (req, res) => {
  if (req.user.psusrtyp == "ADM") {
    //return returnError(req, 500, "INVALIDAUTHORITY", res);
    if (!req.query.id || _.isEmpty('' + req.query.id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  }
  else if (req.user.psusrtyp == "STF") {
    req.query.id = req.user.pscomuid;
  } else return returnError(req, 500, "INVALIDAUTHORITY", res);

  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    pscommas
      .findOne({
        where: {
          pscomuid: req.query.id,
        },
        raw: true,
      })
      .then(async (com) => {
        if (com) {
          com.id = com.pscomuid;

          if (!_.isEmpty(com.pscomidt)) {
            let gencode = await common.retrieveSpecificGenCodes(
              req,
              "IDTYPE",
              com.pscomidt
            );
            com.pscomidtdsc = gencode.prgedesc ? gencode.prgedesc : "";
          }
          if (!_.isEmpty(com.pscomptp)) {
            let gencode = await common.retrieveSpecificGenCodes(
              req,
              "PLANTYPE",
              com.pscomptp
            );
            com.pscomptpdsc = gencode.prgedesc ? gencode.prgedesc : "";
          }

          if (!_.isEmpty(com.pscomsts)) {
            let gencode = await common.retrieveSpecificGenCodes(
              req,
              "YESORNO",
              com.pscomsts
            );
            com.pscomstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
          }

          return returnSuccess(200, com, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.create = async (req, res) => {
  if (req.user.psusrtyp !== "ADM")
    return returnError(req, 500, "INVALIDAUTHORITY", res);

  //Validation
  const { errors, isValid } = validatePscommasInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);

  const t = await connection.sequelize.transaction();
  pscommas
    .findOne({
      where: {
        pscomidn: req.body.pscomidn,
      },
      transaction: t,
      raw: true,
    })
    .then(async (data) => {
      if (data) return returnError(req, 500, "RECORDEXISTS", res);

      // Validate Code
      let ddlErrors = {};
      let IDTYPE = await common.retrieveSpecificGenCodes(
        req,
        "IDTYPE",
        req.body.pscomidt
      );
      if (!IDTYPE || _.isEmpty(IDTYPE.prgedesc))
        ddlErrors.pscomidt = "INVALIDDATAVALUE";
      let sts = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        req.body.pscomsts
      );
      if (!sts || _.isEmpty(sts.prgedesc))
        ddlErrors.pscomsts = "INVALIDDATAVALUE";
      if (req.body.pscomptp !== "" || req.body.pscomptp) {
        let plantype = await common.retrieveSpecificGenCodes(
          req,
          "PLANTYPE",
          req.body.pscomptp
        );
        if (!plantype || _.isEmpty(plantype.prgedesc))
          ddlErrors.pscomptp = "INVALIDDATAVALUE";
      }

      let plan = await pspripar.findOne({
        where: { pspricde: req.body.pscompln }, raw: true
      });
      if (!plan) ddlErrors.pscompln = "INVALIDDATAVALUE";

      if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res)

      // Retrieve Company Prefix
      let com_prefix = await common.retrieveSpecificGenCodes(
        req,
        "COM",
        "PREFIX"
      );
      if (!com_prefix || _.isEmpty(com_prefix.prgedesc)) com_prefix = "C";
      else com_prefix = com_prefix.prgedesc;
      // Retrieve Company Start Sequence
      let com_sqn = await common.retrieveSpecificGenCodes(req, "COM", "SEQN");
      if (!com_sqn || _.isEmpty(com_sqn.prgedesc)) com_sqn = "C";
      else com_sqn = com_sqn.prgedesc;

      // Generate Company ID
      let next_sqn = await common.getNextRunning("COM");
      if (!next_sqn || _.isEmpty("" + next_sqn)) next_sqn = com_sqn;
      else next_sqn = com_prefix + String(next_sqn).padStart(3, "0");

      let endDate = "";
      if (req.body.pscomped) endDate = req.body.pscomped;
      else {
        let momentDate = moment(req.body.pscompsd);
        let unit = plan.psprityp;
        let num = plan.pspritya
        if (num && num > 0) {
          if (unit === "M") endDate = momentDate.add(num, "month");
          else if (unit === "Y") endDate = momentDate.add(num, "year");
        }
      }
      
      const new_com = {
        pscomuid: next_sqn,
        pscomnme: req.body.pscomnme,
        // pscomlnm: req.body.pscomlnm,
        pscomrmk: req.body.pscomrmk,
        // pscomlrm: req.body.pscomlrm,
        pscomidt: req.body.pscomidt,
        pscomidn: req.body.pscomidn,
        pscompic: req.body.pscompic,
        pscomphn: req.body.pscomphn,
        pscomeml: req.body.pscomeml,
        pscompln: req.body.pscompln,
        pscomnpl: req.body.pscomnpl,
        pscomptp: req.body.pscomptp,
        pscompsd: req.body.pscompsd,
        pscomped: endDate,
        pscomsts: "Y",
        pscomstd: req.body.pscomstd,
        pscomad1: req.body.pscomad1,
        pscomad2: req.body.pscomad2,
        pscomcty: req.body.pscomcty,
        pscomsta: req.body.pscomsta,
        pscomzip: req.body.pscomzip,

        crtuser: req.user.psusrunm,
        mntuser: req.user.psusrunm,
      };

      pscommas
        .create(new_com, { transaction: t })
        .then(async (data) => {
          let created = data.get({ plain: true });
          await t.commit();
          
          common.writeMntLog(
            "pscommas",
            null,
            null,
            created.pscomuid,
            "A",
            req.user.psusrunm,
            "Company Master File",
            created.pscomuid,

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
  if (req.user.psusrtyp !== "ADM")
    return returnError(req, 500, "INVALIDAUTHORITY", res);

  if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  // //Validation
  const { errors, isValid } = validatePscommasInput(req.body, "C");
  if (!isValid) return returnError(req, 400, errors, res);

  const t = await connection.sequelize.transaction();
  await pscommas
    .findOne({
      where: {
        pscomuid: req.body.id,
      },
      transaction: t,
      raw: true,
      attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
    })
    .then(async (com) => {
      if (com) {
        // Validate Code
        let ddlErrors = {};
        let IDTYPE = await common.retrieveSpecificGenCodes(
          req,
          "IDTYPE",
          req.body.pscomidt
        );
        if (!IDTYPE || _.isEmpty(IDTYPE.prgedesc))
          ddlErrors.pscomidt = "INVALIDDATAVALUE";
        let sts = await common.retrieveSpecificGenCodes(
          req,
          "YESORNO",
          req.body.pscomsts
        );
        if (!sts || _.isEmpty(sts.prgedesc))
          ddlErrors.pscomsts = "INVALIDDATAVALUE";
        if (req.body.pscomptp && req.body.pscomptp !== "") {
          let plantype = await common.retrieveSpecificGenCodes(
            req,
            "PLANTYPE",
            req.body.pscomptp
          );
          if (!plantype || _.isEmpty(plantype.prgedesc))
            ddlErrors.pscomptp = "INVALIDDATAVALUE";
        }

        let plan = await pspripar.findOne({
          where: { pspricde: req.body.pscompln },
        });
        if (!plan) ddlErrors.pscompln = "INVALIDDATAVALUE";

        if (req.body.pscomnpl && req.body.pscomnpl !== "") {
          let next_plan = await pspripar.findOne({
            where: { pspricde: req.body.pscomnpl },
          });
          if (!next_plan) ddlErrors.pscomnpl = "INVALIDDATAVALUE";
        }

        if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);

        let endDate = "";
        // if (req.body.pscomped) endDate = req.body.pscomped;
        // else {
        let momentDate = moment(req.body.pscompsd);
        let unit = plan.psprityp;
        let num = plan.pspritya
        if (unit === "M") endDate = momentDate.add(num, "month");
        else if (unit === "Y") endDate = momentDate.add(num, "year");
        // }

        const new_com = {
          pscomnme: req.body.pscomnme,
          // pscomlnm: req.body.pscomlnm,
          pscomrmk: req.body.pscomrmk,
          // pscomlrm: req.body.pscomlrm,
          pscomidt: req.body.pscomidt,
          pscomidn: req.body.pscomidn,
          pscompic: req.body.pscompic,
          pscomphn: req.body.pscomphn,
          pscomeml: req.body.pscomeml,
          pscompln: req.body.pscompln,
          pscomnpl: req.body.pscomnpl,
          pscomptp: req.body.pscomptp,
          pscompsd: req.body.pscompsd,
          pscomped: endDate,
          pscomsts: req.body.pscomsts,
          pscomstd: req.body.pscomstd,
          pscomad1: req.body.pscomad1,
          pscomad2: req.body.pscomad2,
          pscomcty: req.body.pscomcty,
          pscomsta: req.body.pscomsta,
          pscomzip: req.body.pscomzip,
          mntuser: req.user.psusrunm,
        };

        pscommas
          .update(new_com, {
            where: {
              id: com.id,
            },
            transaction: t,
            returning: true,
            plain: true,
          })
          .then(async () => {
            // write into plan history
            if (req.body.pscompln !== com.pscompln) {
              pscomphs
                .create(
                  {
                    pscomuid: com.pscomuid,
                    pscomnpn: req.body.pscompln,
                    pscomppn: com.pscompln,
                  },
                  { transaction: t }
                )
                .then(async (data) => {
                  let created = data.get({ plain: true });

                  common.writeMntLog(
                    "pscomphs",
                    null,
                    null,
                    created.pscomuid,
                    "A",
                    req.user.psusrunm,
                    "Company History",
                    created.pscomuid,
                  );
                })
                .catch(async (err) => {
                  console.log(err);
                  await t.rollback();
                  return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
            }

            await t.commit();
            common.writeMntLog(
              "pscommas",
              com,
              await pscommas.findByPk(com.id, { raw: true }),
              com.pscomuid,
              "C",
              req.user.psusrunm,
              "Company Master File",
              com.pscomuid,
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
  pscommas
    .findOne({
      where: {
        pscomuid: req.body.id,
      },
      transaction: t,
      raw: true,
    })
    .then(async (com) => {
      if (com) {
        pscommas
          .destroy({
            where: { id: com.id },
            transaction: t,
          })
          .then(() => {
            pscomphs
              .destroy({
                where: { pscomuid: com.pscomuid },
              })
              .then(async () => {
                common.writeMntLog(
                  "pscommas",
                  null,
                  null,
                  com.pscomuid,
                  "D",
                  req.user.psusrunm,
                  "Company Master File",
                  com.pscomuid,
                );
                common.writeMntLog(
                  "pscomphs",
                  null,
                  null,
                  com.pscomuid,
                  "D",
                  req.user.psusrunm,
                  "Company History",
                  com.pscomuid,
                );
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

exports.myCompany = async (req, res) => {
  if (req.user.psusrtyp !== "STF")
    return returnError(req, 500, "INVALIDAUTHORITY", res);
  else {
    // pscomstf
    //   .findOne({
    //     where: { psstfuid: req.user.psstfuid },
    //     attributes: ["pscomuid"],
    //     raw: true,
    //   })
    //   .then(async (stf) => {
    // if (stf) {
    pscommas
      .findOne({
        where: {
          pscomuid: req.user.pscomuid,
        },
        raw: true,
      })
      .then(async (com) => {
        if (com) {
          com.id = com.pscomuid;

          if (!_.isEmpty(com.pscomidt)) {
            let gencode = await common.retrieveSpecificGenCodes(
              req,
              "IDTYPE",
              com.pscomidt
            );
            com.pscomidtdsc = gencode.prgedesc ? gencode.prgedesc : "";
          }
          if (!_.isEmpty(com.pscomptp)) {
            let gencode = await common.retrieveSpecificGenCodes(
              req,
              "PLANTYPE",
              com.pscomptp
            );
            com.pscomptpdsc = gencode.prgedesc ? gencode.prgedesc : "";
          }

          if (!_.isEmpty(com.pscomsts)) {
            let gencode = await common.retrieveSpecificGenCodes(
              req,
              "YESORNO",
              com.pscomsts
            );
            com.pscomstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
          }

          return returnSuccess(200, com, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
    // } else return returnError(req, 500, "NORECORDFOUND", res);
    // })
    // .catch((err) => {
    //   console.log(err);
    //   return returnError(req, 500, "UNEXPECTEDERROR", res);
    // });
  }
};
