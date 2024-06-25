// Import
const db = require("../models");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const _ = require("lodash");
const connection = require("../common/db");
const genConfig = require("../constant/generalConfig");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

// Table File
const psrwprcp = db.psrwprcp;
const psrwprel = db.psrwprel;
const psmbrprc = db.psmbrprc;
const psmbrprf = db.psmbrprf;
const psafbpar = db.psafbpar;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");

// Input Validation
const validateRwprcpInput = require("../validation/psrwprcp-validation");
const validateRwprelInput = require("../validation/psrwprel-validation");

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
        { psprccde: { [Op.like]: "%" + req.query.search + "%" } },
        { psprccde: req.query.search },
        { psprcdsc: { [Op.like]: "%" + req.query.search + "%" } },
        { psprcdsc: req.query.search },
      ],
    };
  }

  if (!_.isEmpty(req.query.psprcaud)) {
    option.psprcaud = req.query.psprcaud;
  }

  const { count, rows } = await psrwprcp.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [["psprccde", "ASC"]],
    raw: true,
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];
    if (!_.isEmpty(obj.psprcaud)) {
      let description = await common.retrieveSpecificGenCodes(
        req,
        "RWDAUD",
        obj.psprcaud
      );
      obj.psprcauddsc = description.prgedesc ? description.prgedesc : "";
    }

    // if (!_.isEmpty(obj.psprcbin)) {
    //     let description = await common.retrieveSpecificGenCodes(
    //         req,
    //         "ADDPRL",
    //         obj.psprcbin
    //     );
    //     obj.psprcbindsc = description.prgedesc ? description.prgedesc : "";
    // }

    if (!_.isEmpty(obj.psprcbin)) {
      let description = await retrieveAfbpar(
        req,

        obj.psprcbin
      );
      obj.psprcbindsc = description.psafbdsc ? description.psafbdsc : "";
    }

    if (!_.isEmpty(obj.psprcrld)) {
      let description = await common.retrieveSpecificGenCodes(
        req,
        "FREQ",
        obj.psprcrld
      );
      obj.psprcrlddsc = description.prgedesc ? description.prgedesc : "";
    }

    if (!_.isEmpty(obj.psprcrlm)) {
      let description = await common.retrieveSpecificGenCodes(
        req,
        "FREQ",
        obj.psprcrlm
      );
      obj.psprcrlmdsc = description.prgedesc ? description.prgedesc : "";
    }

    if (!_.isEmpty(obj.psprcrlt)) {
      let description = await common.retrieveSpecificGenCodes(
        req,
        "FREQ",
        obj.psprcrlt
      );
      obj.psprcrltdsc = description.prgedesc ? description.prgedesc : "";
    }

    if (!_.isEmpty("" + obj.psprcmpa)) {
      obj.psprcmpa = await common.formatDecimal(obj.psprcmpa);
    }

    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "psrwprcp", key: ["psprccde"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.findOne = async (req, res) => {
  if (!req.query.id) return returnError(req, 400, "RECORDISREQUIRED", res);
  else {
    psrwprcp
      .findOne({
        where: {
          psprccde: req.query.id,
        },
        raw: true,
      })
      .then(async (obj) => {
        if (!obj) return returnError(req, 400, "NORECORDFOUND", res);
        else {
          if (!_.isEmpty(obj.psprcaud)) {
            let description = await common.retrieveSpecificGenCodes(
              req,
              "RWDAUD",
              obj.psprcaud
            );
            obj.psprcauddsc = description.prgedesc ? description.prgedesc : "";
          }
          // if (!_.isEmpty(obj.psprcbin)) {
          //     let description = await common.retrieveSpecificGenCodes(
          //         req,
          //         "ADDPRL",
          //         obj.psprcbin
          //     );
          //     obj.psprcbindsc = description.prgedesc ? description.prgedesc : "";
          // }

          if (!_.isEmpty(obj.psprcbin)) {
            let description = await retrieveAfbpar(
              req,

              obj.psprcbin
            );
            obj.psprcbindsc = description.psafbdsc ? description.psafbdsc : "";
          }

          if (!_.isEmpty("" + obj.psprcmpa)) {
            obj.psprcmpa = await common.formatDecimal(obj.psprcmpa);
          }

          if (obj.psrwprel) {
            obj.psrwprel.sort((a, b) => a.psrwtrmt - b.psrwtrmt);
          }
          const promises = [];
          const psrwprelPromise = psrwprel.findAndCountAll({
            where: { psprccde: obj.psprccde },
            order: [["psprccde", "ASC"]],
            raw: true,
            attributes: [
              ["psprccde", "id"],
              "psrwtrmt",
              "psrwtrpt",
              "psrwtrpv",
              "psrwtrcv",
            ],
          });

          promises.push(
            psrwprelPromise.then(async ({ count, rows }) => {
              if (rows) {
                const newRows = await Promise.all(
                  rows.map(async (obj1) => {
                    if (!_.isEmpty(obj1.psrwtrpt)) {
                      let wkhtyp = await common.retrieveSpecificGenCodes(
                        req,
                        "PRMTYPE",
                        obj1.psrwtrpt
                      );
                      obj1.psrwtrptdsc = wkhtyp.prgedesc || "";
                    }
                    return obj1;
                  })
                );

                newRows.sort((a, b) => a.psrwtrmt - b.psrwtrmt);

                obj.psrwprel = newRows;
              }
            })
          );

          await Promise.all(promises);

          return returnSuccess(200, obj, res);
        }
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.create = async (req, res) => {
  const { errors, isValid } = validateRwprcpInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);

  let err_ind = false;
  const new_rwprel = req.body.new_rwprel;
  const psrwtrpt = new_rwprel[0].psrwtrpt;
  
  for(var i=0;i<new_rwprel.length;i++){
    if(new_rwprel.find((data,j)=>parseFloat(data.psrwtrmt)===parseFloat(new_rwprel[i].psrwtrmt)&&i!==j)){
      return returnError(req, 400, {psrwtrmt:"RECORDEXISTS"}, res);
      break
    }
  }
  let errors1 = [];

  for (var i = 0; i < new_rwprel.length; i++) {
    let wk = new_rwprel[i];
    const wkValidation = validateRwprelInput(wk, "A");

    if (!wkValidation.isValid) {
      err_ind = true;
      // Initialize errors1[i] as an array if it doesn't exist
      if (!errors1[i]) {
        errors1[i] = [];
      }
      errors1[i].push(wkValidation.errors);
    }
  }
  if (err_ind) {
    return returnError(req, 400, errors1, res);
  }

  const psprcmpa = req.body.psprcmpa;
  for (var i = 0; i < new_rwprel.length; i++) {
    let wwk = new_rwprel[i];
    if (parseFloat(psprcmpa) > parseFloat(wwk.psrwtrmt)) {
      err_ind = true;
    }
  }
  if (err_ind)
    return returnError(
      req,
      400,
      { psprcmpa: "Cannot greater than any Tier Amount" },
      res
    );

  const description1 = await common.retrieveSpecificGenCodes(
    req,
    "RWDAUD",
    req.body.psprcaud
  );

  if (!description1 || _.isEmpty(description1.prgedesc)) {
    return returnError(req, 400, { psprcaud: "INVALIDDATAVALUE" }, res);
  }

  const description5 = await retrieveAfbpar(
    req,

    req.body.psprcbin
  );

  if (!description5 || _.isEmpty(description5.psafbdsc)) {
    return returnError(req, 400, { psprcbin: "INVALIDDATAVALUE" }, res);
  }
  // if (req.body.psprcbin) {
  //     const description = await common.retrieveSpecificGenCodes(
  //         req,
  //         "ADDPRL",
  //         req.body.psprcbin
  //     );

  //     if (!description || _.isEmpty(description.prgedesc)) {
  //         return returnError(req, 400, { psprcbin: "INVALIDDATAVALUE" }, res);
  //     }
  // }
  await psrwprcp
    .findOne({
      where: {
        psprccde: req.body.psprccde,
      },
      raw: true,
    })
    .then(async (found) => {
      if (found)
        return returnError(req, 400, { psprccde: "RECORDEXISTS" }, res);
      else {
        let wkhmntglogdsc = [];
        for (var i = 0; i < req.body.new_rwprel.length; i++) {
          let svc = req.body.new_rwprel[i];

          const description = await common.retrieveSpecificGenCodes(
            req,
            "PRMTYPE",
            svc.psrwtrpt
          );

          if (!description || _.isEmpty(description.prgedesc)) {
            return returnError(req, 400, { psrwtrpt: "INVALIDDATAVALUE" }, res);
          }
          wkhmntglogdsc.push(description.prgedesc);
        }
        const t = await connection.sequelize.transaction();

        const new_found = {
          psprccde: req.body.psprccde,
          psprcdsc: req.body.psprcdsc,
          psprclds: req.body.psprclds,
          psprcaud: req.body.psprcaud ? req.body.psprcaud : "N",
          psprcefd: req.body.psprcefd,
          psprcexp: req.body.psprcexp ? req.body.psprcexp : null,
          psprcmpa: req.body.psprcmpa ? req.body.psprcmpa : 0,
          psprcrld: req.body.psprcrld,
          psprcrla: req.body.psprcrla,
          psprcrlm: req.body.psprcrlm,
          psprcrlb: req.body.psprcrlb,
          psprcrlc: req.body.psprcrlc,
          psprcrlt: req.body.psprcrlt,
          psprcbin: req.body.psprcbin,
          psprcrmk: req.body.psprcrmk,
          psprclrm: req.body.psprclrm,
          crtuser: req.user.psusrunm,
        };

        psrwprcp
          .create(new_found, { transaction: t })
          .then(async (data) => {
            let created = data.get({ plain: true });

            let process_err = false;
            let wkhmntglog = [];
            for (const wk of new_rwprel) {
              await psrwprel
                .create(
                  {
                    psprccde: created.psprccde,
                    psrwtrmt: wk.psrwtrmt,
                    psrwtrpt: psrwtrpt,
                    psrwtrpv: wk.psrwtrpv,
                    psrwtrcv: wk.psrwtrcv,
                    crtuser: req.user.psusrunm,
                    mntuser: req.user.psusrunm,
                  },
                  { transaction: t }
                )
                .then((createData) => {
                  const created2 = createData.get({ plain: true });
                  wkhmntglog.push(created2.psrwtrmt);
                })
                .catch((err) => {
                  console.log("Error Creating Promo Code Eligibility", err);
                  process_err = true;
                });
            }

            if (process_err) {
              await t.rollback();
              return returnError(req, 500, "UNEXPECTEDERROR", res);
            }

            await t.commit();
            for (let m = 0; m < wkhmntglog.length; m++) {
              common.writeMntLog(
                "psrwprel",
                null,
                null,
                created.psprccde + "-" + wkhmntglog[m],
                "A",
                req.user.psusrunm,
                "Promo Code Parameter Eligibility",
                created.psprccde + "-" + wkhmntglog[m]
              );
            }
            common.writeMntLog(
              "psrwprcp",
              null,
              null,
              created.psprccde,
              "A",
              req.user.psusrunm,
              "",
              created.psprccde
            );

            return returnSuccessMessage(req, 200, "RECORDCREATED", res);
          })
          .catch(async (err) => {
            console.log(err);
            await t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      }
    });
};

exports.update = async (req, res) => {
  //Validation
  const { errors, isValid } = validateRwprcpInput(req.body, "C");
  if (!isValid) return returnError(req, 400, errors, res);

  let err_ind = false;
  const new_rwprel = req.body.new_rwprel;
  const psrwtrpt = new_rwprel[0].psrwtrpt;
  
  for(var i=0;i<new_rwprel.length;i++){
    if(new_rwprel.find((data,j)=>parseFloat(data.psrwtrmt)===parseFloat(new_rwprel[i].psrwtrmt)&&i!==j)){
      return returnError(req, 400, {psrwtrmt:"RECORDEXISTS"}, res);
      break
    }
  }
  let errors1 = [];
  for (var i = 0; i < new_rwprel.length; i++) {
    let wk = new_rwprel[i];
    const wkValidation = validateRwprelInput(wk, "A");

    if (!wkValidation.isValid) {
      err_ind = true;
      // Initialize errors1[i] as an array if it doesn't exist
      if (!errors1[i]) {
        errors1[i] = [];
      }
      errors1[i].push(wkValidation.errors);
    }
  }
  if (err_ind) {
    return returnError(req, 400, errors1, res);
  }

  const psprcmpa = req.body.psprcmpa;
  for (var i = 0; i < new_rwprel.length; i++) {
    let wwk = new_rwprel[i];
    if (parseFloat(psprcmpa) > parseFloat(wwk.psrwtrmt)) {
      err_ind = true;
    }
  }
  if (err_ind)
    return returnError(
      req,
      400,
      { psprcmpa: "Cannot greater than any Tier Amount" },
      res
    );

  const psprccde = req.body.psprccde;

  const description1 = await common.retrieveSpecificGenCodes(
    req,
    "RWDAUD",
    req.body.psprcaud
  );

  if (!description1 || _.isEmpty(description1.prgedesc)) {
    return returnError(req, 400, { psprcaud: "INVALIDDATAVALUE" }, res);
  }

  const description5 = await retrieveAfbpar(
    req,

    req.body.psprcbin
  );

  if (!description5 || _.isEmpty(description5.psafbdsc)) {
    return returnError(req, 400, { psprcbin: "INVALIDDATAVALUE" }, res);
  }
  // if (req.body.psprcbin) {
  //     const description = await common.retrieveSpecificGenCodes(
  //         req,
  //         "ADDPRL",
  //         req.body.psprcbin
  //     );

  //     if (!description || _.isEmpty(description.prgedesc)) {
  //         return returnError(req, 400, { psprcbin: "INVALIDDATAVALUE" }, res);
  //     }
  // }

  await psrwprcp
    .findOne({
      where: {
        psprccde: psprccde,
      },
      raw: true,
      attributes: { exclude: ["mntuser", "createdAt"] },
    })
    .then(async (found) => {
      if (!found) {
        return returnError(req, 400, { psprccde: "NORECORDFOUND" }, res);
      }

      if (
        isNaN(new Date(req.body.updatedAt)) ||
        new Date(found.updatedAt).getTime() !==
          new Date(req.body.updatedAt).getTime()
      )
        return returnError(req, 500, "RECORDOUTOFSYNC", res);

      req.body.mntuser = req.user.psusrunm;

      const new_found = {
        psprcdsc: req.body.psprcdsc,
        psprclds: req.body.psprclds,
        psprcaud: req.body.psprcaud ? req.body.psprcaud : "N",
        psprcefd: req.body.psprcefd,
        psprcexp: req.body.psprcexp ? req.body.psprcexp : null,
        psprcmpa: req.body.psprcmpa ? req.body.psprcmpa : 0,
        psprcrld: req.body.psprcrld,
        psprcrla: req.body.psprcrla,
        psprcrlm: req.body.psprcrlm,
        psprcrlb: req.body.psprcrlb,
        psprcrlc: req.body.psprcrlc,
        psprcrlt: req.body.psprcrlt,
        psprcbin: req.body.psprcbin,
        psprcrmk: req.body.psprcrmk,
        psprclrm: req.body.psprclrm,
        mntuser: req.user.psusrunm,
      };
      const t = await connection.sequelize.transaction();
      psrwprcp.update(new_found, {
        where: {
          id: found.id,
        },
        returning: true,
        plain: true,
        transaction: t,
      });

      let svcdelmntglog = [];
      let svcdelmntglogdsc = [];
      let svcaddmntglogdsc = [];
      let svcaddmntglog = [];
      let svcchangemntglog = [];
      let svcchangeobjmntglog = [];
      let noErrFlag = true;
      let createflag = true;
      const svcfound = await psrwprel.findAll({
        where: { psprccde: psprccde },
        raw: true,
        attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
      });

      // del
      for (var i = 0; i < svcfound.length; i++) {
        if (
          !new_rwprel.find((item) => item.psrwtrmt === svcfound[i].psrwtrmt)
        ) {
          svcdelmntglog.push(psprccde + "-" + svcfound[i].psrwtrmt);
          await psrwprel
            .destroy({
              where: {
                psprccde: svcfound[i].psprccde,
                psrwtrmt: svcfound[i].psrwtrmt,
                // psrwtrpt: svcfound[i].psrwtrpt,
                // psrwtrpv: svcfound[i].psrwtrpv,
                // psrwtrcv: svcfound[i].psrwtrcv,
              },
            })
            .catch(async (err) => {
              await t.rollback();
              console.log(err, "Promo Code Eligibility Delete Fail");
              noErrFlag = false;
              return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        }
      }
      // add
      for (var i = 0; i < new_rwprel.length; i++) {
        if (
          !svcfound.find((item) => item.psrwtrmt === new_rwprel[i].psrwtrmt)
        ) {
            new_rwprel[i].psprccde = psprccde
          await psrwprel
            .create(new_rwprel[i], { transaction: t })
            .then((svcdata) => {
              const svccreate = svcdata.get({ plain: true });
              svcaddmntglog.push(psprccde + "-" + new_rwprel[i].psrwtrmt);
            })
            .catch(async (err) => {
              await t.rollback();
              console.log(err, "Promo Code Eligibility Add fail");
              noErrFlag = false;
              return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        }
      }
      //update
      for (var i = 0; i < new_rwprel.length; i++) {
        let obj = svcfound.find((item) => item.psrwtrmt === new_rwprel[i].psrwtrmt)

        if (
          obj
        ) {
          await psrwprel
            .update(new_rwprel[i], {where:{psprccde,psrwtrmt: new_rwprel[i].psrwtrmt},transaction: t })
            .then((svcdata) => {
            //   const svccreate = svcdata.get({ plain: true });
            svcchangeobjmntglog.push( obj);
              svcchangemntglog.push(psprccde + "-" + new_rwprel[i].psrwtrmt);
            })
            .catch(async (err) => {
              await t.rollback();
              console.log(err, "Promo Code Eligibility Change fail");
              noErrFlag = false;
              return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        }
      }
      // for (var i = 0; i < svcfound.length; i++) {
      //     for (var k = 0; k < new_rwprel.length; k++) {

      //         if (new_rwprel[k].psrwtrmt == svcfound[i].psrwtrmt
      //             && psrwtrpt == svcfound[i].psrwtrpt
      //             && new_rwprel[k].psrwtrpv == svcfound[i].psrwtrpv
      //             && new_rwprel[k].psrwtrcv == svcfound[i].psrwtrcv) {
      //             createflag = false;
      //         }
      //     }
      //     if (createflag) {
      //         svcdelmntglog.push(svcfound[i].psrwtrmt)
      //         svcdelmntglogdsc.push(svcfound[i].psrwtrpt)
      //         await psrwprel.destroy({
      //             where: {
      //                 psprccde: svcfound[i].psprccde,
      //                 psrwtrmt: svcfound[i].psrwtrmt,
      //                 psrwtrpt: svcfound[i].psrwtrpt,
      //                 psrwtrpv: svcfound[i].psrwtrpv,
      //                 psrwtrcv: svcfound[i].psrwtrcv,
      //             }
      //         }).catch(async (err) => {
      //             await t.rollback();
      //             console.log(err, "Promo Code Eligibility Delete Fail");
      //             noErrFlag = false;
      //             return returnError(req, 500, "UNEXPECTEDERROR", res);
      //         });
      //     }
      //     createflag = true;
      // }
      // for (var i = 0; i < req.body.new_rwprel.length; i++) {
      //     let svc = req.body.new_rwprel[i];
      //     svc.psprccde = psprccde;
      //     svc.mntuser = req.user.psusrunm;
      //     svc.crtuser = req.user.psusrunm;
      //     let findsvc = await psrwprel.findOne({
      //         where: { psprccde: psprccde, psrwtrmt: svc.psrwtrmt, psrwtrpt: psrwtrpt, psrwtrpv: svc.psrwtrpv, psrwtrcv: svc.psrwtrcv },
      //         raw: true,
      //     }).then(async (svcvalue) => {
      //         if (!svcvalue) {
      //             svc.psprccde = psprccde;
      //             svc.mntuser = req.user.psusrunm;
      //             svc.crtuser = req.user.psusrunm;
      //             await psrwprel.create(svc, { transaction: t }).then((svcdata) => {
      //                 const svccreate = svcdata.get({ plain: true });
      //                 svcaddmntglog.push(svccreate.psrwtrmt)
      //                 svcaddmntglogdsc.push(svccreate.psrwtrpt)
      //             }).catch(async (err) => {
      //                 await t.rollback();
      //                 console.log(err, "Promo Code Eligibility Add fail");
      //                 noErrFlag = false;
      //                 return returnError(req, 500, "UNEXPECTEDERROR", res);
      //             });
      //         }
      //     })
      // }

      await t.commit();
      if (noErrFlag) {
        // if (svcdelmntglog) {
          for (var k = 0; k < svcdelmntglog.length; k++) {
            common.writeMntLog(
              "psrwprel",
              null,
              null,
             svcdelmntglog[k],
              "D",
              req.user.psusrunm,
              "Promo Code Eligibility",
              svcdelmntglog[k]
            );
          }
        // }
        // if (svcaddmntglog) {
          for (var k = 0; k < svcaddmntglog.length; k++) {
            common.writeMntLog(
              "psrwprel",
              null,
              null,
              svcaddmntglog[k],
              "A",
              req.user.psusrunm,
              "Promo Code Eligibility",
              svcaddmntglog[k]
            );
          }
        // }
        for (var k = 0; k < svcchangemntglog.length; k++) {
            common.writeMntLog(
              "psrwprel",
              svcchangeobjmntglog[k],
              await psrwprel.findOne({where:{psprccde,psrwtrmt:svcchangeobjmntglog[k].psrwtrmt}}, { raw: true }),
              svcchangemntglog[k],
              "C",
              req.user.psusrunm,
              "Promo Code Eligibility",
             svcchangemntglog[k]
            );
          }
        common.writeMntLog(
          "psrwprcp",
          found,
          await psrwprcp.findByPk(found.id, { raw: true }),
          found.psprccde,
          "C",
          req.user.psusrunm
        );
        return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
      } else {
        await t.rollback();
        return returnError(req, 500, "NORECORDFOUND", res);
      }
    });
};

exports.delete = async (req, res) => {
  const t = await connection.sequelize.transaction();

  try {
    const id = req.body.id;
    const found = await psrwprcp.findOne({
      where: { id: id },
      raw: true,
    });

    if (!found) {
      return returnError(req, 400, { id: "NORECORDFOUND" }, res);
    }

    await psrwprcp.destroy({
      where: { id: found.id },
      transaction: t,
    });

    const toBeDestroyed = await psrwprel.findAll({
      where: { psprccde: found.psprccde },
      raw: true,
      transaction: t,
    });

    const mntlogs = toBeDestroyed.map((svc) => svc.psrwtrmt);

    if (mntlogs.length > 0) {
      await psrwprel.destroy({
        where: { psprccde: found.psprccde },
        transaction: t,
      });

      mntlogs.forEach((mntlog) => {
        common.writeMntLog(
          "psrwprel",
          null,
          null,
          found.psprccde + "-" + mntlog,
          "D",
          req.user.psusrunm,
          "Promo Code Parameter Eligibility",
          found.psprccde + "-" + mntlog
        );
      });
    }
    await t.commit();

    common.writeMntLog(
      "psrwprcp",
      null,
      null,
      found.psprccde,
      "D",
      req.user.psusrunm,
      "Promo Code",
      found.psprccde
    );
    return returnSuccessMessage(req, 200, "RECORDDELETED", res);
  } catch (err) {
    console.log(err);
    await t.rollback();
    return returnError(req, 500, "UNEXPECTEDERROR", res);
  }
};

exports.listRedemption = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let psprccde = req.query.id;

  let option = {};

  if (!_.isEmpty(psprccde)) {
    option.psprccde = psprccde;
  } else {
    return returnError(req, 400, { id: "RECORDISREQUIRED" }, res);
  }

  if (!_.isEmpty(req.query.from_date)) {
    let from = new Date(req.query.from_date);
    from.setHours(0, 0, 0, 0);
    if (!_.isEmpty(req.query.to_date)) {
      let to = new Date(req.query.to_date);
      to.setHours(23, 59, 59, 999);
      option.psprcrdt = {
        [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
      };
    } else {
      option.psprcrdt = {
        [Op.gte]: from,
      };
    }
  }

  if (!_.isEmpty(req.query.to_date) && _.isEmpty(req.query.from_date)) {
    let to = new Date(req.query.to_date);
    to.setHours(23, 59, 59, 999);
    option.psprcrdt = {
      [Op.lte]: to,
    };
  }

  const prcdetail = await psrwprcp.findOne({
    where: {
      psprccde: psprccde,
    },
    raw: true,
    attributes: {
      exclude: ["createdAt", "updatedAt", "prcrtusr", "prmntusr"],
    },
  });

  if (!prcdetail) {
    return returnError(req, 400, "Promo Code Detail Not Found", res);
  }

  const { count, rows } = await psmbrprc.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [["id", "DESC"]],
    raw: true,
    attributes: {
      exclude: ["createdAt", "updatedAt", "prcrtusr", "prmntusr"],
    },
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];
    if (!_.isEmpty(obj.psprcrst)) {
      let description = await common.retrieveSpecificGenCodes(
        req,
        "PRCSTATUS",
        obj.psprcrst
      );
      obj.psprcrstdsc = description.prgedesc ? description.prgedesc : "";
    }

    if (!_.isEmpty(obj.psmbruid)) {
      let mbrname = await psmbrprf.findOne({
        where: {
          psmbruid: obj.psmbruid,
        },
        raw: true,
        attributes: ["psmbruid", "psmbrnme", "psmbrpnm"],
      });
      obj.psmbrnme = mbrname.psmbrnme;
      obj.psmbrpnm = mbrname.psmbrpnm;
    }

    obj.psprcram = await common.format_number(obj.psprcram);

    newRows.push(obj);
  }
  let daily = await common.countPromoCodeUsage(prcdetail, "D");
  let monthly = await common.countPromoCodeUsage(prcdetail, "M");
  let yearly = await common.countPromoCodeUsage(prcdetail, "T");

  newRows.push(daily);
  newRows.push(monthly);
  newRows.push(yearly);

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "psrwprcp", key: ["psprccde"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

async function retrieveAfbpar(req, afbcde) {
  return new Promise((resolve, reject) => {
    psafbpar
      .findOne({
        where: {
          psafbcde: afbcde,
        },
        raw: true,
        attributes: ["psafbcde", "psafbdsc", "psafblds"],
      })
      .then((cde) => {
        if (cde) {
          if (
            req &&
            req.headers &&
            req.headers["locale"] &&
            req.headers["locale"].toLowerCase() == "zh"
          )
            cde.psafbdsc = cde.psafblds;
          else cde.psafbdsc = cde.psafbdsc;
          resolve(cde);
        } else resolve("");
      });
  });
}
