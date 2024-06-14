// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const psrwdmbr = db.psrwdmbr;
const psrwdacn = db.psrwdacn;
const psrwprdp = db.psrwprdp;
const pstiepar = db.pstiepar;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const rewardsCommon = require("../common/rewards-common");
const connection = require("../common/db");

// Input Validation
const validatePsrwdmbrInput = require("../validation/psrwdmbr-validation");

exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};

  let optionArr = []
  if (req.query.psrwmuid && !_.isEmpty(req.query.psrwmuid)) {
    optionArr.push({
      [Op.or]: [
        { psrwmuid: { [Op.eq]: req.query.psrwmuid } },
        { psrwmuid: { [Op.like]: "%" + req.query.psrwmuid + "%" } },
      ]
    });
  }

  if (req.query.psrwmbnm && !_.isEmpty(req.query.psrwmbnm)) {
    optionArr.push({
      [Op.or]: [
        { psrwmbnm: { [Op.eq]: req.query.psrwmbnm } },
        { psrwmbnm: { [Op.like]: "%" + req.query.psrwmbnm + "%" } },
      ]
    });
  }

  if (req.query.psrwmeml && !_.isEmpty(req.query.psrwmeml)) {
    optionArr.push({
      [Op.or]: [
        { psrwmeml: { [Op.eq]: req.query.psrwmeml } },
        { psrwmeml: { [Op.like]: "%" + req.query.psrwmeml + "%" } },
      ]
    });
  }

  if (req.query.psrwmphn && !_.isEmpty(req.query.psrwmphn)) {
    optionArr.push({
      [Op.or]: [
        { psrwmphn: { [Op.eq]: req.query.psrwmphn } },
        { psrwmphn: { [Op.like]: req.query.psrwmphn + "%" } },
      ]
    });
  }

  if (optionArr.length > 0) {
    option = {
      [Op.and]: optionArr
    }
  }

  const { count, rows } = await psrwdmbr.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [["createdAt", "ASC"]],
    where: option,
    raw: true,
    attributes: [
      ["psrwmuid", "id"],
      "psrwmuid",
      "psrwmrid",
      "psrwmter",
      "psrwmbnm",
      "psrwmphn",
      "psrwmeml",
      "psrwluid",
      "psrwpuid",
      "psrwduid",
      "psrwcbal",
      "psrwcupd",
      "psrwmsts",
      "psrwmstd",
      "pswrrsts",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (!_.isEmpty(obj.psrwmter)) {
      let tier = await pstiepar.findOne({
        where: { pstiecde: obj.psrwmter },
        raw: true,
        attributes: ["pstiedsc"],
      });
      if (tier) obj.psrwmterdsc = tier.pstiedsc ? tier.pstiedsc : "";
      else obj.psrwmterdsc = "";
    }
    if (!_.isEmpty(obj.pswrrsts)) {
      let gencode = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.pswrrsts
      );
      obj.pswrrstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
    }
    if (!_.isEmpty(obj.psrwmsts)) {
      let gencode = await common.retrieveSpecificGenCodes(
        req,
        "USRSTS",
        obj.psrwmsts
      );
      obj.psrwmstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
    }

    // let accounts = await psrwdacn.findAll({
    //   where: { psrwmuid: obj.psrwmuid },
    //   raw: true,
    //   attributes: ["psrwacbc", "psrwacbn", "psrwaccn", "psrwaprd"],
    // });

    let cashable = 0.00;
    let nonCashable = 0.00;
    // for (var j = 0; j < accounts.length; j++) {
    //   let acc = accounts[j];
    //   let balance = await rewardsCommon.calculate_balance(acc, true);

    //   // Get Account Product
    //   let product = await psrwprdp.findOne({
    //     where: {
    //       psprdcde: acc.psrwaprd
    //     }, raw: true, attributes: ['psprdcid']
    //   });

    //   if (product && product.psprdcid == 'Y') cashable = cashable + balance;
    //   else nonCashable = nonCashable + balance;
    // }
    // obj.cashable = parseFloat(cashable);
    // obj.nonCashable = parseFloat(nonCashable);

    // obj.cashable = accounts.reduce((accumulator, object) => {
    //   return accumulator + object.psrwacbc;
    // }, 0);

    // obj.nonCashable = accounts.reduce((accumulator, object) => {
    //   return accumulator + object.psrwacbn;
    // }, 0);

    let balance = await rewardsCommon.balance_inquiry_by_acc(obj.psrwmuid);
    let account_types = await rewardsCommon.get_account_types();

    let grouped_balance = [];
    for (var j = 0; j < account_types.length; j++) {
      let type_balance = await rewardsCommon.balance_grouping_by_type(balance, account_types[j]);
      grouped_balance.push(type_balance);
    }

    for (var z = 0; z < grouped_balance.length; z++) {
      let bal = grouped_balance[z];

      // Get Account Product
      let product = await psrwprdp.findOne({
        where: {
          psprdcde: bal.account_type
        }, raw: true, attributes: ['psprdcid']
      });

      if (product && product.psprdcid == 'Y') cashable = cashable + bal.earned;
      else nonCashable = nonCashable + bal.earned;
    }

    obj.cashable = await common.format_number(cashable);
    obj.nonCashable = await common.format_number(nonCashable);

    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "psrwdmbr", key: ["psrwmuid"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.create = async (req, res) => {
  // //Validation
  const { errors, isValid } = validatePsrwdmbrInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);

  // Validate Code
  let ddlErrors = {};

  if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);

  const new_member = {
    // psrwmuid: next_sqn,
    psrwmrid: req.body.psrwmrid,
    psrwmbnm: req.body.psrwmbnm,
    psrwmphn: req.body.psrwmphn,
    psrwmeml: req.body.psrwmeml,
    psrwluid: req.body.psrwluid,
    psrwpuid: req.body.psrwpuid,
    psrwcupd: new Date(),
    psrwmsts: "A",
    psrwmstd: new Date(),
    crtuser: req.user.psusrunm,
    mntuser: req.user.psusrunm,
  };
  const t = await connection.sequelize.transaction();
  try {
    let { mntlogs, created } = await rewardsCommon.generateMember(req, new_member, t)
    common.writeMntLog(
      "psrwdmbr",
      null,
      null,
      created.psrwmuid,
      "A",
      req.user.psusrunm,
      "Reward Member",
      created.psrwmuid
    );

    for (var k = 0; k < mntlogs.length; k++) {
      common.writeMntLog(
        "psrwdacn",
        null,
        null,
        mntlogs[k],
        "A",
        req.user.psusrunm,
        "Reward Account",
        mntlogs[k].psrwaccn
      );
    }

    await t.commit();
    return returnSuccessMessage(req, 200, "RECORDCREATED", res)
  } catch (err) {
    await t.rollback();
    console.log(err);
    return returnError(req, 500, "UNEXPECTEDERROR", res);
  }


};

exports.update = async (req, res) => {
  if (!req.body.psrwmuid)
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  // Validation
  const { errors, isValid } = validatePsrwdmbrInput(req.body, "C");
  if (!isValid) return returnError(req, 400, errors, res);

  await psrwdmbr
    .findOne({
      where: {
        psrwmuid: req.body.psrwmuid,
      },
      raw: true,
      attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
    })
    .then(async (mbr) => {
      if (mbr) {
        // Validate Code
        let ddlErrors = {};

        if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);

        const new_mbr = {
          psrwmrid: req.body.psrwmrid,
          psrwmbnm: req.body.psrwmbnm,
          psrwmphn: req.body.psrwmphn,
          psrwpuid: mbr.psrwpuid ? mbr.psrwpuid : req.body.psrwpuid,
          psrwduid: mbr.psrwduid ? mbr.psrwduid : req.body.psrwduid,
          mntuser: req.user.psusrunm,
        };

        psrwdmbr
          .update(new_mbr, {
            where: {
              id: mbr.id,
            },
            returning: true,
            plain: true,
          })
          .then(async () => {
            common.writeMntLog(
              "psrwdmbr",
              mbr,
              await psrwdmbr.findByPk(mbr.id, { raw: true }),
              mbr.psrwmuid,
              "C",
              req.user.psusrunm,
              "Reward Member Parameter",
              mbr.psrwmuid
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

exports.findReferral = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};

  // if (req.query.search && !_.isEmpty(req.query.search)) {
  //   option = {
  //     [Op.or]: [
  //       { psrwmuid: { [Op.eq]: req.query.search } },
  //       { psrwmuid: { [Op.like]: "%" + req.query.search + "%" } },
  //       { psrwmbnm: { [Op.eq]: req.query.search } },
  //       { psrwmbnm: { [Op.like]: "%" + req.query.search + "%" } },
  //     ],
  //   };
  // }

  if (!req.query.psrwmrid && !req.query.psrwmeml)
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  if (req.query.psrwmrid) option.psrwmrid = req.query.psrwmrid;
  else if (req.query.psrwmeml) option.psrwmeml = req.query.psrwmeml;

  const { count, rows } = await psrwdmbr.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [["createdAt", "ASC"]],
    where: option,
    raw: true,
    attributes: [
      ["psrwmuid", "id"],
      "psrwmuid",
      "psrwmrid",
      "psrwmter",
      "psrwmbnm",
      "psrwmphn",
      "psrwmeml",
      "psrwluid",
      "psrwpuid",
      "psrwduid",
      "psrwcbal",
      "psrwcupd",
      "psrwmsts",
      "psrwmstd",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (!_.isEmpty(obj.psrwmter)) {
      let tier = await pstiepar.findOne({
        where: { pstiecde: obj.psrwmter },
        raw: true,
        attributes: ["pstiedsc"],
      });
      if (tier) obj.psrwmterdsc = tier.pstiedsc ? tier.pstiedsc : "";
      else obj.psrwmterdsc = "";
    }
    if (!_.isEmpty(obj.pswrrsts)) {
      let gencode = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.pswrrsts
      );
      obj.pswrrstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
    }
    if (!_.isEmpty(obj.psrwmsts)) {
      let gencode = await common.retrieveSpecificGenCodes(
        req,
        "USRSTS",
        obj.psrwmsts
      );
      obj.psrwmstsdsc = gencode.prgedesc ? gencode.prgedesc : "";
    }
    let accounts = await psrwdacn.findAll({
      where: { psrwmuid: obj.psrwmuid },
      raw: true,
      attributes: ["psrwacbc", "psrwacbn"],
    });
    obj.cashable = accounts.reduce((accumulator, object) => {
      return accumulator + object.psrwacbc;
    }, 0);
    obj.nonCashable = accounts.reduce((accumulator, object) => {
      return accumulator + object.psrwacbn;
    }, 0);

    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "psrwdmbr", key: ["psrwmuid"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};
