// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");

// Table File
const pswebmas = db.pswebmas;
const pscommas = db.pscommas;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");

// Input Validation
const validatePswebmasInput = require("../validation/pswebmas-validation");

exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  if (req.query.pscomsts) {
    option.pscomsts = req.query.pscomsts;
  }
  //if (req.user.psusrtyp === "ADM") {
  if (req.query.search && !_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        // { pscomuid: { [Op.eq]: req.query.search } },
        // { pscomuid: { [Op.like]: '%' + req.query.search + '%' } },
        { pswebuid: { [Op.eq]: req.query.search } },
        { pswebuid: { [Op.like]: "%" + req.query.search + "%" } },
        { pswebnme: { [Op.eq]: req.query.search } },
        { pswebnme: { [Op.like]: "%" + req.query.search + "%" } },
      ],
    };
  }

  // if (!req.query.pscomuid || _.isEmpty(req.query.pscomuid)) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  // option.pscomuid = req.query.pscomuid;
  //}
  // else {
  //     let company = await pscommas.findOne({ where: { pscomuid: req.user.pscomuid }, raw: true, attributes: ['pscomuid'] })
  //     if (company) {
  //         option = {
  //             ...option,
  //             [Op.and]: [
  //                 { pscomuid: { [Op.eq]: company.pscomuid } },
  //             ]
  //         }
  //     } else return returnSuccess(200, { total: 0, data: [] }, res);
  // }

  const { count, rows } = await pswebmas.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [["id", "ASC"]],
    raw: true,
    attributes: [
      ["pswebuid", "id"],
      "pswebuid",
      "pswebkey",
      "psweburl",
      "pswebnme",
      "psweblnm",
      "pswebdsc",
      "psweblds",
      "pswebsts",
      "pswebstd",
      "pscomuid",
      "psweblvd",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (!_.isEmpty(obj.pswebsts)) {
      let gencode = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.pswebsts
      );
      obj.pswebstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
    }

    // obj.psweblvd = await common.formatDate(psweblvd, '-');
    newRows.push(obj);
  }

  let company = await pscommas.findOne({
    // where: {
    //     pscomuid: req.query.pscomuid
    // },
    raw: true,
  });
  let company_obj = {};
  if (company) {
    company_obj.pscomnme = company.pscomnme;
    company_obj.pscomidn = company.pscomidn;
    company_obj.pscomeml = company.pscomeml;
    company_obj.pscomphn = company.pscomphn;
    company_obj.pscompic = company.pscompic;
    company_obj.pscomuid = company.pscomuid;
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "pswebmas", key: ["pswebuid"], company: company_obj },
      },
      res
    );
  else
    return returnSuccess(
      200,
      { total: 0, data: [], company: company_obj },
      res
    );
};

exports.findOne = async (req, res) => {
  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    pswebmas
      .findOne({
        where: {
          pswebuid: req.query.id,
        },
        raw: true,
      })
      .then(async (web) => {
        if (web) {
          web.id = web.pswebuid;

          if (!_.isEmpty(web.pswebsts)) {
            let gencode = await common.retrieveSpecificGenCodes(
              req,
              "YESORNO",
              web.pswebsts
            );
            web.pswebstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
          }

          return returnSuccess(200, web, res);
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
  const { errors, isValid } = validatePswebmasInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);

  // Validate Code
  let ddlErrors = {};

  // let sts = await common.retrieveSpecificGenCodes(req, 'YESORNO', req.body.pswebsts);
  // if (!sts || _.isEmpty(sts.prgedesc)) ddlErrors.pswebsts = "INVALIDDATAVALUE"
  let company = await pscommas.findOne({
    where: { pscomuid: req.body.pscomuid },
    attributes: ["pscomuid"],
    raw: true,
  });
  if (!company) ddlErrors.pscomuid = "INVALIDDATAVALUE";

  let live_date = new Date(req.body.psweblvd);
  let request_date = new Date(req.body.pswebrqd);
  if (live_date.getTime() < request_date.getTime()) {
    ddlErrors.pswebrqd = "Invalid Date Range. Request Date cannot be greater than Live Date";

    // ddlErrors.psweblvd = "INVALIDDATERANGE";
  }

  if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);
  // Retrieve Company Prefix
  let web_prefix = await common.retrieveSpecificGenCodes(req, "web", "PREFIX");
  if (!web_prefix || _.isEmpty(web_prefix.prgedesc)) web_prefix = "W";
  else web_prefix = web_prefix.prgedesc;
  // Retrieve Company Start Sequence
  let web_sqn = await common.retrieveSpecificGenCodes(req, "web", "SEQN");
  if (!web_sqn || _.isEmpty(web_sqn.prgedesc)) web_sqn = "W";
  else web_sqn = web_sqn.prgedesc;

  // Generate Web UID
  let next_sqn = await common.getNextRunning("web");
  if (!next_sqn || _.isEmpty("" + next_sqn)) next_sqn = web_sqn;
  else next_sqn = web_prefix + String(next_sqn).padStart(3, "0");

  const new_web = {
    pscomuid: req.body.pscomuid,
    pswebuid: next_sqn,
    pswebkey: uuidv4(),
    pswebnme: req.body.pswebnme,
    psweblnm: req.body.psweblnm,
    pswebdsc: req.body.pswebdsc,
    psweblds: req.body.psweblds,
    pswebsts: "Y",
    pswebstd: new Date(),
    psweburl: req.body.psweburl,
    pswebrqd: new Date(req.body.pswebrqd),
    psweblvd: new Date(req.body.psweblvd),
    crtuser: req.user.psusrunm,
    mntuser: req.user.psusrunm,
  };

  pswebmas
    .create(new_web)
    .then((data) => {
      let created = data.get({ plain: true });
      common.writeMntLog(
        "pswebmas",
        null,
        null,
        created.pswebuid,
        "A",
        req.user.psusrunm,
        "Website Master File",
        created.pswebuid,

      );
      return returnSuccessMessage(req, 200, "RECORDCREATED", res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

exports.update = async (req, res) => {
  if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  // //Validation
  const { errors, isValid } = validatePswebmasInput(req.body, "C");
  if (!isValid) return returnError(req, 400, errors, res);

  await pswebmas
    .findOne({
      where: {
        pswebuid: req.body.id,
      },
      raw: true,
      attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
    })
    .then(async (web) => {
      if (web) {
        // Validate Code
        let ddlErrors = {};
        let company = await pscommas.findOne({
          where: { pscomuid: req.body.pscomuid },
          attributes: ["pscomuid"],
          raw: true,
        });
        if (!company) ddlErrors.pscomuid = "INVALIDDATAVALUE";
        let sts = await common.retrieveSpecificGenCodes(
          req,
          "YESORNO",
          req.body.pswebsts
        );
        if (!sts || _.isEmpty(sts.prgedesc))
          ddlErrors.pswebsts = "INVALIDDATAVALUE";

        let live_date = new Date(req.body.psweblvd);
        let request_date = new Date(req.body.pswebrqd);
        if (live_date.getTime() < request_date.getTime()) {
          ddlErrors.pswebrqd = "Invalid Date Range. Request Date cannot be greater than Live Date";
          // ddlErrors.psweblvd = "INVALIDDATERANGE";
        }

        if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);

        const new_web = {
          pswebnme: req.body.pswebnme,
          pscomuid: req.body.pscomuid,
          psweblnm: req.body.psweblnm,
          pswebdsc: req.body.pswebdsc,
          psweblds: req.body.psweblds,
          pswebsts: req.body.pswebsts,
          pswebstd: req.body.pswebstd,
          psweburl: req.body.psweburl,
          pswebrqd: new Date(req.body.pswebrqd),
          psweblvd: new Date(req.body.psweblvd),
          mntuser: req.user.psusrunm,
        };

        pswebmas
          .update(new_web, {
            where: {
              id: web.id,
            },
            returning: true,
            plain: true,
          })
          .then(async () => {
            common.writeMntLog(
              "pswebmas",
              web,
              await pswebmas.findByPk(web.id, { raw: true }),
              web.pswebuid,
              "C",
              req.user.psusrunm,
              "Website Master File",
              web.pswebuid,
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

  pswebmas
    .findOne({
      where: {
        pswebuid: req.body.id,
      },
      raw: true,
    })
    .then((web) => {
      if (web) {
        pswebmas
          .destroy({
            where: { id: web.id },
          })
          .then(() => {
            common.writeMntLog(
              "pswebmas",
              null,
              null,
              web.pswebuid,
              "D",
              req.user.psusrunm,
              "Website Master File",
              web.pswebuid,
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
