// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");
const connection = require("../common/db");
const mime = require("mime");

// Table File
const pscontpf = db.pscontpf;
const pscondpf = db.pscondpf;
const pswebmas = db.pswebmas;
const pscommas = db.pscommas;
const psdocmas = db.psdocmas;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const conKey = require("../constant/generalConfig");

// Constant
const genConfig = require("../constant/generalConfig");
const fs = require("fs");
// Input Validation
const validatePscontpfValidation = require("../validation/pscontpf-validation");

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
        { psconuid: { [Op.eq]: req.query.search } },
        { psconuid: { [Op.like]: "%" + req.query.search + "%" } },
        { psconttl: { [Op.eq]: req.query.search } },
        { psconttl: { [Op.like]: "%" + req.query.search + "%" } },
        // { psconref: { [Op.eq]: req.query.search } },
        // { psconref: { [Op.like]: "%" + req.query.search + "%" } },
      ],
    };
  }

  if (!req.query.pswebuid || _.isEmpty(req.query.pswebuid))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else option.pswebuid = req.query.pswebuid;

  if (req.query.pscontyp || !_.isEmpty(req.query.pscontyp)) { option.pscontyp = req.query.pscontyp; }

  if (req.query.psconsts && !_.isEmpty(req.query.psconsts))
    option.psconsts = req.query.psconsts;

  const { count, rows } = await pscontpf.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [["id", "ASC"]],
    raw: true,
    attributes: [
      ["psconref", "id"],
      "psconuid",
      "psconref",
      "pswebuid",
      "pscontyp",
      "psconsqn",
      "psconttl",
      "psconltl",
      "psconcnt",
      "psconlcn",
      "psconstd",
      "psconetd",
      "psconsts",
      "psconaut",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (!_.isEmpty(obj.psdocsts)) {
      let gencode = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.psdocsts
      );
      obj.psdocstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
    }
    if (!_.isEmpty(obj.pscontyp)) {
      let gencode = await common.retrieveSpecificGenCodes(
        req,
        "CONTYPE",
        obj.pscontyp
      );
      obj.pscontypdsc = gencode.prgedesc ? gencode.prgedesc : "";
    }

    const { count: count2, rows: rows2 } = await pscondpf.findAndCountAll({
      where: { psconref: obj.psconref },
      order: [["id", "ASC"]],
      raw: true,
      attributes: [
        "psconsqn",
        "psdoctyp",
        "psdocfnm",
        "psdocstd",
        "psdocetd",
        "psdocsts",
      ],
    });

    let documents = [];

    for (var j = 0; j < rows2.length; j++) {
      let obj2 = rows2[j];

      if (!_.isEmpty(obj2.psdocsts)) {
        let gencode = await common.retrieveSpecificGenCodes(
          req,
          "YESORNO",
          obj2.psdocsts
        );
        obj2.psdocstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
      }

      if (!_.isEmpty(obj2.psdoctyp)) {
        let gencode = await common.retrieveSpecificGenCodes(
          req,
          "DOCTYPE",
          obj2.psdoctyp
        );
        obj2.psdoctypdsc = gencode.prgedesc ? gencode.prgedesc : "";
      }

      documents.push(obj2);
    }

    obj.pscondpf = documents;
    newRows.push(obj);
  }

  let company = await pscommas.findOne({
    // where: {
    //     pscomuid: req.query.pscomuid
    // }, 
    raw: true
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
        extra: { file: "pscontpf", key: ["psconref"], company: company_obj },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [], company: company_obj }, res);
};

exports.findOne = async (req, res) => {
  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    pscontpf
      .findOne({
        where: {
          psconref: req.query.id,
        },
        raw: true,
      })
      .then(async (con) => {
        if (con) {
          con.id = con.psconref;

          if (!_.isEmpty(con.pscontyp)) {
            let gencode = await common.retrieveSpecificGenCodes(
              req,
              "CONTYPE",
              con.pscontyp
            );
            con.pscontypdsc = gencode.prgedesc ? gencode.prgedesc : "";
          }

          if (!_.isEmpty(con.pswebsts)) {
            let gencode = await common.retrieveSpecificGenCodes(
              req,
              "YESORNO",
              con.pswebsts
            );
            con.pswebstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
          }
          const { count: count2, rows: rows2 } = await pscondpf.findAndCountAll(
            {
              where: { psconref: con.psconref },
              order: [["id", "ASC"]],
              raw: true,
              attributes: [
                "psconsqn",
                "psdoctyp",
                "psdocfnm",
                "psdocstd",
                "psdocetd",
                "psdocsts",
              ],
            }
          );

          let documents = [];

          for (var i = 0; i < rows2.length; i++) {
            let obj2 = rows2[i];

            if (!_.isEmpty(obj2.psdocsts)) {
              let gencode = await common.retrieveSpecificGenCodes(
                req,
                "YESORNO",
                obj2.psdocsts
              );
              obj2.psdocstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
            }
            if (!_.isEmpty(obj2.psdoctyp)) {
              let gencode = await common.retrieveSpecificGenCodes(
                req,
                "DOCTYPE",
                obj2.psdoctyp
              );
              obj2.psdoctypdsc = gencode.prgedesc ? gencode.prgedesc : "";
            }

            let docmas = await psdocmas.findOne({ where: { psdocfnm: obj2.psdocfnm }, raw: true, attributes: ['psdoconm'] })
            if (docmas) obj2.psdoconm = docmas.psdoconm

            obj2.imgURL = conKey.imageURL + "" + obj2.psdocfnm;

            documents.push(obj2);
          }

          con.pscondpf = documents;

          return returnSuccess(200, con, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.create = async (req, res) => {
  // if(req.user.psusrtyp!=="ADM") return returnError(req,500,"INVALIDAUTHORITY",res)

  //Validation
  try {
    const { errors, isValid } = validatePscontpfValidation(req.body, "A");
    if (!isValid) return returnError(req, 400, errors, res);
  } catch (err) {
    console.log(err);
  }

  // Validate Code
  let ddlErrors = {};

  let contype = await common.retrieveSpecificGenCodes(
    req,
    "CONTYPE",
    req.body.pscontyp
  );

  if (!contype || _.isEmpty(contype.prgedesc))
    ddlErrors.pscontyp = "INVALIDDATAVALUE";
  let status = await common.retrieveSpecificGenCodes(
    req,
    "YESORNO",
    req.body.psconsts
  );
  if (!status || _.isEmpty(status.prgedesc))
    ddlErrors.psconsts = "INVALIDDATAVALUE";

  for (var i = 0; i < req.body.pscondpf.length; i++) {
    let doc = req.body.pscondpf[i];

    let docstatus = await common.retrieveSpecificGenCodes(
      req,
      "YESORNO",
      doc.psdocsts
    );
    if (!docstatus || _.isEmpty(docstatus.prgedesc))
      ddlErrors.psdocsts = "INVALIDDATAVALUE";
    let img_exist = fs.existsSync(genConfig.documentTempPath + doc.psdocfnm);
    if (!img_exist) ddlErrors.psdocfnm = "INVALIDDATAVALUE";
    else {
      let mime_type = mime.getType(genConfig.documentTempPath + doc.psdocfnm);
      doc.psdoctyp = await getDocType(mime_type).catch((err) => {
        console.log("Image Type Error", err);
        ddlErrors.psdoctyp = "INVALIDDATAVALUE";
      });
    }
  }

  let website = await pswebmas.findOne({
    where: { pswebuid: req.body.pswebuid },
    attributes: ["pswebuid"],
    raw: true,
  });
  if (!website) ddlErrors.pswebuid = "INVALIDDATAVALUE";

  let start_date = new Date(req.body.psconstd);
  let end_date = new Date(req.body.psconetd);
  if (end_date.getTime() < start_date.getTime()) {
    ddlErrors.psconstd = "Invalid Date Range. Effective Date cannot be greater than Expiry Date";
    // ddlErrors.psconetd = "INVALIDDATERANGE";
  }

  if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);

  let conref = uuidv4();
  // Image Validation

  let { rows: last_con } = await pscontpf.findAndCountAll({
    where: { pswebuid: req.body.pswebuid },
    limit: 1,
    raw: true,
    order: [["psconsqn", "DESC"]],
    attributes: ["psconsqn"],
  });
  const t = await connection.sequelize.transaction();

  let con_sqn = 1;
  if (last_con.length > 0) con_sqn = parseInt(last_con[0].psconsqn) + 1;

  // Retrieve Company Prefix
  let stf_prefix = await common.retrieveSpecificGenCodes(req, "CON", "PREFIX");
  if (!stf_prefix || _.isEmpty(stf_prefix.prgedesc)) stf_prefix = "CN";
  else stf_prefix = stf_prefix.prgedesc;
  // Retrieve Company Start Sequence
  let stf_sqn = await common.retrieveSpecificGenCodes(req, "CON", "SEQN");
  if (!stf_sqn || _.isEmpty(stf_sqn.prgedesc)) stf_sqn = "CN";
  else stf_sqn = stf_sqn.prgedesc;

  // Generate Company ID
  let next_sqn = await common.getNextRunning("CON");
  if (!next_sqn || _.isEmpty("" + next_sqn)) next_sqn = stf_sqn;
  else next_sqn = stf_prefix + String(next_sqn).padStart(3, "0");

  const new_con = {
    pswebuid: req.body.pswebuid,
    pscontyp: req.body.pscontyp,
    psconref: conref,
    psconsqn: con_sqn,
    psconuid: next_sqn,
    psconttl: req.body.psconttl,
    psconltl: req.body.psconltl,
    psconcnt: req.body.psconcnt,
    psconlcn: req.body.psconlcn,
    psconstd: req.body.psconstd,
    psconetd: req.body.psconetd,
    psconsts: req.body.psconsts,
    psconaut: req.body.psconaut,
    crtuser: req.user.psusrunm,
    mntuser: req.user.psusrunm,
  };

  pscontpf
    .create(new_con, { transaction: t })
    .then(async (data) => {
      let created = data.get({ plain: true });

      let mntlogs = [];
      for (var i = 0; i < req.body.pscondpf.length; i++) {
        let doc = req.body.pscondpf[i];
        await pscondpf
          .create(
            {
              psconref: conref,
              psconsqn: i + 1,
              psdoctyp: doc.psdoctyp,
              psdocfnm: doc.psdocfnm,
              psdocstd: req.body.psconstd,
              psdocetd: req.body.psconetd,
              psdocsts: doc.psdocsts,
            },
            { transaction: t }
          )
          .then(async (data) => {
            try {
              // // Move Image
              // fs.renameSync(
              //   genConfig.documentTempPath + doc.psdocfnm,
              //   genConfig.contentDocumentPath + doc.psdocfnm
              // );

              await common.writeImage(genConfig.documentTempPath,
                genConfig.contentDocumentPath, doc.psdocfnm, req.user.psusrunm, "9")
            } catch (err) {
              i = req.body.pscondpf.length;
              console.log(err);
              await t.rollback();
              return returnError(req, 500, "UNEXPECTEDERROR", res);
            }
            let created = data.get({ plain: true });
            mntlogs.push({ key: conref + "-" + created.psconsqn });
          })
          .catch(async (err) => {
            i = req.body.pscondpf.length;
            console.log(err);
            await t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      }

      common.writeMntLog(
        "pscontpf",
        null,
        null,
        created.psconref,
        "A",
        req.user.psusrunm,
        "Website Content",
        created.psconref,
      );

      for (var k = 0; k < mntlogs.length; k++) {
        common(
          "pscondpf",
          null,
          null,
          mntlogs[k].key,
          "A",
          req.user.psusrunm
        );
      }

      await t.commit();
      return returnSuccessMessage(req, 200, "RECORDCREATED", res);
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
  try {
    const { errors, isValid } = validatePscontpfValidation(req.body, "C", true);
    if (!isValid) return returnError(req, 400, errors, res);
  } catch (err) {
    console.log(err);
  }

  await pscontpf
    .findOne({
      where: {
        psconref: req.body.id,
      },
      raw: true,
      attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
    })
    .then(async (con) => {
      if (con) {
        // Validate Code
        let ddlErrors = {};

        let contype = await common.retrieveSpecificGenCodes(
          req,
          "CONTYPE",
          req.body.pscontyp
        );
        if (!contype || _.isEmpty(contype.prgedesc))
          ddlErrors.pscontyp = "INVALIDDATAVALUE";
        let status = await common.retrieveSpecificGenCodes(
          req,
          "YESORNO",
          req.body.psconsts
        );
        if (!status || _.isEmpty(status.prgedesc))
          ddlErrors.psconsts = "INVALIDDATAVALUE";

        let website = await pswebmas.findOne({
          where: { pswebuid: req.body.pswebuid },
          attributes: ["pswebuid"],
          raw: true,
        });
        if (!website) ddlErrors.pswebuid = "INVALIDDATAVALUE";

        let start_date = new Date(req.body.psconstd);
        let end_date = new Date(req.body.psconetd);
        if (end_date.getTime() < start_date.getTime()) {
          ddlErrors.psconstd = "Invalid Date Range. Effective Date cannot be greater than Expiry Date";
          // ddlErrors.psconetd = "INVALIDDATERANGE";
        }

        if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);

        // Validate Image
        if (req.body.pscondpf.length < 0)
          return returnError(req, 400, { pscondpf: "FIELDISREQUIRED" }, res);

        let toMoveImg = [];
        let latestSQN = 0;
        for (var i = 0; i < req.body.pscondpf.length; i++) {
          let doc = req.body.pscondpf[i];
          if (!doc.psconsqn) {
            let img_exist = fs.existsSync(
              genConfig.documentTempPath + doc.psdocfnm
            );

            if (!img_exist) ddlErrors.psdocfnm = "INVALIDDATAVALUE";
            else {
              let mime_type = mime.getType(
                genConfig.documentTempPath + doc.psdocfnm
              );
              doc.psdoctyp = await getDocType(mime_type).catch((err) => {
                console.log("Image Type Error", err);
                ddlErrors.psdoctyp = "INVALIDDATAVALUE";
              });
            }

            // Calculate new SQN
            if (latestSQN != 0) latestSQN++;
            else {
              // Get Latest SQN
              let last_sqn = await pscondpf.findAll({
                where: {
                  psconref: con.psconref,
                },
                raw: true,
                limit: 1,
                sort: [["psconsqn", "desc"]],
              });
              if (last_sqn.length > 0)
                latestSQN = parseInt(last_sqn[0].psconsqn) + 1;
              else latestSQN = 1;
            }
            doc.uid = latestSQN;
            toMoveImg.push(doc);
          }
        }

        const new_con = {
          // pswebuid: req.body.pswebuid, // Key cant be edit
          pscontyp: req.body.pscontyp,
          psconsqn: req.body.psconsqn,
          psconttl: req.body.psconttl,
          psconltl: req.body.psconltl,
          psconcnt: req.body.psconcnt,
          psconlcn: req.body.psconlcn,
          psconstd: req.body.psconstd,
          psconetd:
            req.body.psconetd && !_.isNaN(new Date(req.body.psconetd).getTime())
              ? req.body.psconetd
              : null,
          psconsts: req.body.psconsts,
          psconaut: req.body.psconaut,
          crtuser: req.user.psusrunm,
          mntuser: req.user.psusrunm,
        };
        const t = await connection.sequelize.transaction();

        let newDocMaintLog = []
        pscontpf
          .update(new_con, { where: { id: con.id }, transaction: t })
          .then(async () => {
            if (toMoveImg.length > 0) {
              let err = false;
              for (var i = 0; i < toMoveImg.length; i++) {
                let img = toMoveImg[i];

                if (fs.existsSync(genConfig.documentTempPath + img.psdocfnm)) {
                  // Create Document Record
                  await pscondpf
                    .create(
                      {
                        psconref: con.psconref,
                        psconsqn: img.uid,
                        psdoctyp: img.psdoctyp,
                        psdocfnm: img.psdocfnm,
                        psdocstd: req.body.psconstd,
                        psdocetd:
                          req.body.psconetd &&
                            !_.isNaN(new Date(req.body.psconetd).getTime())
                            ? req.body.psconetd
                            : null,
                        psdocsts: "Y",
                      },
                      { transaction: t }
                    )
                    .then(() => {
                      newDocMaintLog.push(con.psconref + "-" + img.psdocfnm)
                    })
                    .catch(async (err) => {
                      console.log("Error Creating Document > " + (i + 1), err);
                      err = true;
                      // return returnError(req, 500, "UNEXPECTEDERROR", res);
                    });
                }
                if (err) break;
              }
              if (err) {
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
              }

              for (var i = 0; i < toMoveImg.length; i++) {
                let doc = toMoveImg[i];
                if (fs.existsSync(genConfig.documentTempPath + doc.psdocfnm))
                  // Move Image
                  // fs.renameSync(
                  //   genConfig.documentTempPath + doc.psdocfnm,
                  //   genConfig.contentDocumentPath + doc.psdocfnm
                  // );
                  await common.writeImage(genConfig.documentTempPath,
                    genConfig.contentDocumentPath, doc.psdocfnm, req.user.psusrunm, "9")
              }
            }

            let oriDocs = await pscondpf.findAll({
              where: { psconref: con.psconref },
              raw: true,
              attributes: ["psdocfnm", "psconref"],
            });

            let deleteDocMntLog = []
            for (var i = 0; i < oriDocs.length; i++) {
              if (
                !req.body.pscondpf.find(
                  (dpf) => dpf.psdocfnm === oriDocs[i].psdocfnm
                )
              ) {
                await pscondpf
                  .destroy({ where: { psdocfnm: oriDocs[i].psdocfnm }, transaction: t })
                  .then(() => {
                    deleteDocMntLog.push(oriDocs[i].psconref + "-" + oriDocs[i].psdocfnm)

                    if (fs.existsSync(genConfig.contentDocumentPath + oriDocs[i].psdocfnm))
                      // Remove Image
                      fs.unlinkSync(
                        genConfig.contentDocumentPath + oriDocs[i].psdocfnm
                      );

                  })
                  .catch(async (err) => {
                    console.log(err);

                    await t.rollback();
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                  });
              }
            }
            await t.commit();

            for (var i = 0; i < deleteDocMntLog.length; i++) {
              common.writeMntLog(
                "pscondpf",
                null,
                null,
                deleteDocMntLog[i],
                "D",
                req.user.psusrunm,
                "Website Content Document",
                deleteDocMntLog[i],

              );

            }
            for (var i = 0; i < newDocMaintLog.length; i++) {
              common.writeMntLog(
                "pscondpf",
                null,
                null,
                newDocMaintLog[i],
                "A",
                req.user.psusrunm,
                "Website Content Document",
                newDocMaintLog[i],

              );

            }
            common.writeMntLog(
              "pscontpf",
              con,
              await pscontpf.findByPk(con.id, { raw: true }),
              con.psconref,
              "C",
              req.user.psusrunm,
              "Website Content",
              con.psconref,

            );

            return returnSuccessMessage(req, 200, "RECORDCREATED", res);
          })
          .catch((err) => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      } else return returnError(req, 500, "NORECORDFOUND", res);
    });
};

exports.update_document = async (req, res) => {
  if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  if (!req.body.uid) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  try {
    // //Validation
    const { errors, isValid } = validatePscontpfValidation(
      req.body,
      "C",
      false
    );
    if (!isValid) return returnError(req, 400, errors, res);
  } catch (err) {
    console.log(err);
  }

  const t = await connection.sequelize.transaction();
  await pscondpf
    .findOne({
      where: {
        psconref: req.body.id,
        psconsqn: req.body.uid,
      },
      transaction: t,
      raw: true,
      attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
    })
    .then(async (doc) => {
      if (doc) {
        // Validate Code
        let ddlErrors = {};

        let docsts = await common.retrieveSpecificGenCodes(
          req,
          "YESORNO",
          req.body.psdocsts
        );
        if (!docsts || _.isEmpty(docsts.prgedesc))
          ddlErrors.psdocsts = "INVALIDDATAVALUE";
        let doctype = await common.retrieveSpecificGenCodes(
          req,
          "DOCTYPE",
          req.body.psdoctyp
        );
        if (!doctype || _.isEmpty(doctype.prgedesc))
          ddlErrors.psdoctyp = "INVALIDDATAVALUE";

        if (req.body.psdocfnm !== doc.psdocfnm) {
          let img_exist = fs.existsSync(
            genConfig.documentTempPath + req.body.psdocfnm
          );
          if (!img_exist) ddlErrors.psdocimg = "INVALIDDATAVALUE";
        }

        if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);

        if (req.body.psdocfnm !== doc.psdocfnm) {
          try {
            // Move Image
            // fs.renameSync(
            //   genConfig.documentTempPath + req.body.psdocfnm,
            //   genConfig.contentDocumentPath + req.body.psdocfnm
            // );
            await common.writeImage(genConfig.documentTempPath,
              genConfig.contentDocumentPath, doc.psdocfnm, req.user.psusrunm, "9")
            // Remove Old Image
            if (fs.existsSync(genConfig.contentDocumentPath + doc.psdocfnm)) {
              fs.unlinkSync(genConfig.contentDocumentPath + doc.psdocfnm);
            }
          } catch (err) {
            console.log("Move Image Error : ", err);
            await t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          }
        }

        // let old_doc = await pscondpf.findOne({
        //   where: { psconref: con.psconref },
        //   raw: true,
        // });

        // if (!old_doc) {
        //   await t.rollback();
        //   return returnError(req, 500, "NORECORDFOUND", res);
        // }
        pscondpf
          .update(
            {
              psconsqn: req.body.psconsqn,
              psdoctyp: req.body.psdoctyp,
              psdocfnm: req.body.psdocfnm,
              psdocstd: req.body.psdocstd,
              psdocetd: req.body.psdocetd,
              psdocsts: req.body.psdocsts,
            },
            { where: { id: doc.id }, transaction: t }
          )
          .then(async () => {
            let mntlogs = [];

            // resequencing
            if (req.body.psconsqn !== req.body.uid) {
              const { count, rows } = await pscondpf.findAndCountAll({
                where: {
                  psconref: req.body.id,
                  psconsqn: {
                    [Op.gte]: req.body.psconsqn,
                  },
                },
              });

              for (var i = 0; i < rows.length; i++) {
                await pscondpf
                  .update(
                    {
                      psconsqn: parseInt(rows[i].psconsqn) + 1,
                    },
                    { where: { id: rows[i].id }, transaction: t }
                  )
                  .then(() => {
                    mntlogs.push({
                      oldData: rows[i],
                      id: rows[i].id,
                      psconsqn: parseInt(rows[i].psconsqn) + 1,
                    });
                  })
                  .catch(async (err) => {
                    console.log(err);
                    i = rows.length;
                    await t.rollback();
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                  });
              }
            }

            for (var k = 0; k < mntlogs.length; k++) {
              common.writeMntLog(
                "pscondpf",
                mntlogs[k].oldData,
                await pscondpf.findByPk(mntlogs[k].id, { raw: true }),
                doc.psconref + " - " + mntlogs[k].psconsqn,
                "C",
                req.user.psusrunm,
                "Website Content Document",
                doc.psconref + " - " + mntlogs[k].psconsqn,
              );
            }

            common.writeMntLog(
              "pscondpf",
              doc,
              await pscondpf.findByPk(doc.id, { raw: true }),
              doc.psconref + " - " + doc.psconsqn,
              "C",
              req.user.psusrunm,
              "Website Content Document",
              doc.psconref + " - " + doc.psconsqn,
            );
            await t.commit();
            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
          })
          .catch(async (err) => {
            console.log(err);
            await t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
        //   })
        //   .catch(async (err) => {
        //     console.log(err);
        //     await t.rollback();
        //     return returnError(req, 500, "UNEXPECTEDERROR", res);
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
  pscontpf
    .findOne({
      where: {
        psconref: req.body.id,
      },
      raw: true,
      transaction: t,
    })
    .then((con) => {
      if (con) {
        pscontpf
          .destroy({
            where: { id: con.id },
            transaction: t,
          })
          .then(async () => {
            let { count, rows } = await pscondpf.findAndCountAll({
              where: { psconref: con.psconref },
            });

            for (var i = 0; i < rows.length; i++) {
              try {
                // Remove Image
                if (
                  fs.existsSync(
                    genConfig.contentDocumentPath + rows[i].psdocfnm
                  )
                ) {
                  fs.unlinkSync(
                    genConfig.contentDocumentPath + rows[i].psdocfnm
                  );
                }
              } catch (err) {
                console.log("Remove Image Error :", err);
                i = rows.length;
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
              }
            }
            pscondpf
              .destroy({
                where: { psconref: con.psconref },
              })
              .then(async () => {
                common.writeMntLog(
                  "pscontpf",
                  null,
                  null,
                  con.psconref,
                  "D",
                  req.user.psusrunm,
                  "Website Content",
                  con.psconref,
                );

                for (var k = 0; k < rows.length; k++) {
                  common.writeMntLog(
                    "pscondpf",
                    null,
                    null,
                    con.psconref + rows[k].psconsqn,
                    "D",
                    req.user.psusrunm,
                    "Website Content Document",
                    con.psconref + rows[k].psconsqn,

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
exports.delete_document = async (req, res) => {
  if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  if (!req.body.uid) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  const t = await connection.sequelize.transaction();
  pscondpf
    .findOne({
      where: {
        psconref: req.body.id,
        psconsqn: req.body.uid,
      },
      raw: true,
      transaction: t,
    })
    .then(async (doc) => {
      if (doc) {
        pscondpf
          .destroy({
            where: { id: doc.id },
            transaction: t,
          })
          .then(async () => {
            try {
              // Remove Image
              if (fs.existsSync(genConfig.contentDocumentPath + doc.psdocfnm)) {
                fs.unlinkSync(genConfig.contentDocumentPath + doc.psdocfnm);
              }
            } catch (err) {
              console.log("Remove Image Error :", err);
              await t.rollback();
              return returnError(req, 500, "UNEXPECTEDERROR", res);
            }

            common.writeMntLog(
              "pscondpf",
              null,
              null,
              doc.psconref + " - " + doc.psconsqn,
              "D",
              req.user.psusrunm,
              "Website Content Document",
              doc.psconref + " - " + doc.psconsqn,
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

exports.get_content = async (req, res) => {
  let web_key =
    req.headers["web-key"] && !_.isEmpty(req.headers["web-key"])
      ? req.headers["web-key"]
      : "";
  let api_key =
    req.headers["api-key"] && !_.isEmpty(req.headers["api-key"])
      ? req.headers["api-key"]
      : "";
  let type = req.query.type && !_.isEmpty(req.query.type) ? req.query.type : "";

  if (!type || _.isEmpty(type))
    return returnError(req, 500, "CONTTYPEISREQUIRED", res);
  if (api_key != process.env.API_KEY)
    return returnError(req, 500, "INVALIDAPIKE,Y", res);
  if (!web_key || _.isEmpty(web_key))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    // Find Company & Website Information
    let website = await pswebmas.findOne({
      where: {
        pswebkey: web_key,
      },
      raw: true,
    });
    if (!website) return returnError(req, 500, "INVALIDWEBKEY", res);

    if (website.pswebsts != "Y")
      return returnError(req, 500, "INVALIDWEBSTATUS", res);
    let company = await pscommas.findOne({
      where: {
        pscomuid: website.pscomuid,
      },
      raw: true,
    });
    if (!company) return returnError(req, 500, "INVALIDWEBKEY", res);
    if (company.pscomsts != "Y")
      return returnError(req, 500, "INVALIDWEBSTATUS", res);

    // Get Contents
    let contentsArr = [];
    let contents = await pscontpf.findAll({
      where: {
        pswebuid: website.pswebuid,
        pscontyp: type,
        psconsts: "Y",
      },
      raw: true,
    });

    for (var i = 0; i < contents.length; i++) {
      let content = contents[i];
      // Find Content's Document
      let documents = await pscondpf.findAll({
        where: {
          psconref: content.psconref,
        },
        raw: true,
        order: [["psconsqn", "desc"]],
      });

      content.documents = documents;
      contentsArr.push(content);
    }

    return returnSuccess(200, contentsArr, res);
  }
};

async function getDocType(mimetype) {
  return new Promise(async (resolve, reject) => {
    try {
      let type = "";
      switch (mimetype) {
        case "image/jpg":
        case "image/jpeg":
        case "image/png":
          type = "IMG";
          break;
        case "video/mp4":
        case "video/quicktime":
          type = "VID";
          break;
        case "text/csv":
        case "text/comma-separated-values":
        case "application/vnd.ms-excel":
        case "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
        case "application/pdf":
        case "application/vnd.ms-powerpoint":
        case "application/vnd.openxmlformats-officedocument.presentationml.presentation":
        case "text/plain":
        case "application/msword":
        case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        case "audio/wav":
          type = "DOC";
          break;
        default:
          type = "";
          break;
      }
      if (type != "") return resolve(type);
      else return reject(false);
    } catch (err) {
      return reject(err);
    }
  });
}
