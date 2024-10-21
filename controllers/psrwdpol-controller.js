// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const psrwdpol = db.psrwdpol;
const psrwdmbr = db.psrwdmbr;
const psrwdacn = db.psrwdacn;
const psrwprdp = db.psrwprdp;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const rewardsCommon = require("../common/rewards-common");
const sequelize = db.Sequelize;
const connection = require("../common/db");
const vehicle_common = require("../common/vehicle-common");

// Input Validation
const validatePsrwdpolInput = require("../validation/psrwdpol-validation");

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
        { psrwpnum: { [Op.eq]: req.query.search } },
        { psrwpnum: { [Op.like]: "%" + req.query.search + "%" } },
        { psrwpvno: { [Op.eq]: req.query.search } },
        { psrwpvno: { [Op.like]: "%" + req.query.search + "%" } },
      ],
    };
  }
  if (!_.isEmpty(req.query.psrwmuid)) {
    option.psrwmuid = req.query.psrwmuid;
  }

  const { count, rows } = await psrwdpol.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [["createdAt", "ASC"]],
    where: option,
    raw: true,
    attributes: [
      ["psrwpoid", "id"],
      "psrwmuid",
      "psrwpoid",
      "psrwpnum",
      "psrwduid",
      "psrwhoid",
      "psrwaveh",
      "psrwachn",
      "psrwptyp",
      "psrwpsts",
      "psrwpstd",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];
    if (!_.isEmpty(obj.psrwptyp)) {
      let typ = await common.retrieveSpecificGenCodes("POLTYPE", obj.psrwptyp);
      obj.psrwptypdsc = typ.prgedesc ? typ.prgedesc : "";
    }
    if (!_.isEmpty(obj.psrwpsts)) {
      let sts = await common.retrieveSpecificGenCodes("STATUS", obj.psrwpsts);
      obj.psrwpstsdsc = sts.prgedesc ? sts.prgedesc : "";
    }
    if (!_.isEmpty(obj.psrwduid)) {
      let mbr = await psrwdmbr.findOne({
        where: { psrwpuid: obj.psrwduid },
        raw: true,
        attributes: ["psrwmbnm"],
      });
      if (mbr) obj.psrwduiddsc = mbr.psrwmbnm ? mbr.psrwmbnm : "";
    }
    if (!_.isEmpty(obj.psrwhoid)) {
      let mbr = await psrwdmbr.findOne({
        where: { psrwpuid: obj.psrwhoid },
        raw: true,
        attributes: ["psrwmbnm"],
      });
      if (mbr) obj.psrwhoiddsc = mbr.psrwmbnm ? mbr.psrwmbnm : "";
      else {
        const headers_i2go = {
          "Content-Type": 'application/json',
          "Authorization": 'i2go ' + process.env.I2GO_SYSTEM_TOKEN
        }

        let mbr_name = await vehicle_common.get_bp_information(headers_i2go, obj.psrwhoid, req.user.psusrunm).catch(err => {
          return "";
        });
        if (mbr_name && !_.isEmpty(mbr_name)) obj.psrwhoiddsc = mbr_name;
      }
    }

    // let accounts = await psrwdacn.findAll({
    //   where: { psrwpoid: obj.psrwpoid },
    //   raw: true,
    //   attributes: ["psrwacbc", "psrwacbn"],
    // });
    // obj.cashable = accounts.reduce((accumulator, object) => {
    //   return accumulator + object.psrwacbc;
    // }, 0);
    // obj.nonCashable = accounts.reduce((accumulator, object) => {
    //   return accumulator + object.psrwacbn;
    // }, 0);

    let cashable = 0.00;
    let nonCashable = 0.00;

    let balance = await rewardsCommon.cashable_noncashable_inquiry_by_policy(obj.psrwpoid);
    let account_types = await rewardsCommon.get_account_types();

    let grouped_balance = [];
    for (var j = 0; j < account_types.length; j++) {
      let type_balance = await rewardsCommon.balance_grouping_by_type(balance, account_types[j]);
      grouped_balance.push(type_balance);
    }

    for (var z = 0; z < grouped_balance.length; z++) {
      let bal = grouped_balance[z];

      if (bal.account_type != "FC") {
        // Get Account Product
        let product = await psrwprdp.findOne({
          where: {
            psprdcde: bal.account_type
          }, raw: true, attributes: ['psprdcid']
        });

        if (product && product.psprdcid == 'Y') cashable = cashable + bal.earned;
        else nonCashable = nonCashable + bal.earned;
      }
    }

    obj.cashable = await common.format_number(cashable);
    obj.nonCashable = await common.format_number(nonCashable);

    newRows.push(obj);
  }

  let balances = await calculateBalance(req.query.psrwmuid);
  let psrwmbnm = "";
  let psrwmeml = "";
  let psrwmphn = "";

  let mbr = await psrwdmbr.findOne({
    where: { psrwmuid: req.query.psrwmuid },
    raw: true,
    attributes: ["psrwmbnm", "psrwmeml", "psrwmphn"],
  });
  if (mbr) {
    psrwmbnm = mbr.psrwmbnm;
    psrwmeml = mbr.psrwmeml;
    psrwmphn = mbr.psrwmphn;
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: { balances, rows: newRows, psrwmbnm, psrwmeml, psrwmphn },
        extra: { file: "psrwdpol", key: ["psrwmuid"] },
      },
      res
    );
  else
    return returnSuccess(
      200,
      { total: 0, data: { balances, rows: [], psrwmbnm, psrwmeml, psrwmphn } },
      res
    );
};
exports.create = async (req, res) => {
  // //Validation
  const { errors, isValid } = validatePsrwdpolInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);

  // Validate Code
  let ddlErrors = {};

  if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);

  const new_pol = {
    psrwmuid: req.body.psrwmuid,
    psrwpoid: req.body.psrwpoid,
    psrwpnum: req.body.psrwpnum,
    psrwduid: req.body.psrwduid,
    psrwhoid: req.body.psrwhoid,
    psrwaveh: req.body.psrwaveh,
    psrwachn: req.body.psrwachn,
    psrwptyp: req.body.psrwptyp,
    crtuser: req.user.psusrunm,
    mntuser: req.user.psusrunm,
  };
  const t = await connection.sequelize.transaction();
  psrwdpol
    .create(new_pol, { transaction: t })
    .then(async (data) => {
      let created = data.get({ plain: true });

      let mntlogs = [];

      let products = await psrwprdp.findAll({
        where: { psprdoai: "Y" },
        raw: true,
      });

      for (var i = 0; i < products.length; i++) {
        try {
          let data = await rewardsCommon.generateRewardsAccount(
            req,
            req.body,
            "S",
            products[i].psprdcde,
            t
          );

          mntlogs.push(data.psrwaccn);
        } catch (err) {
          console.log(err);
          await t.rollback();
          return returnError(req, 500, "UNEXPECTEDERROR", res);
        }
      }

      await t.commit();

      common.writeMntLog(
        "psrwdmbr",
        null,
        null,
        created.psrwmuid,
        "A",
        req.user.psusrunm,
        "Rewards Member",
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
          "Rewards Account",
          mntlogs[k].psrwaccn
        );
      }

      return returnSuccessMessage(req, 200, "RECORDCREATED", res);
    })
    .catch(async (err) => {
      console.log(err);
      await t.rollback();
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

async function calculateBalance(memberId) {
  let credits = [];
  let balance = await rewardsCommon.balance_inquiry_by_acc(memberId);
  let account_types = await rewardsCommon.get_account_types();

  let grouped_balance = [];
  for (var i = 0; i < account_types.length; i++) {
    let type_balance = await rewardsCommon.balance_grouping_by_type(balance, account_types[i]);
    grouped_balance.push(type_balance);
  }

  let earned = 0;
  let unearned = 0;
  for (var i = 0; i < grouped_balance.length; i++) {
    let bal = grouped_balance[i];

    earned = parseFloat(earned) + parseFloat(bal.earned);
    unearned = parseFloat(unearned) + parseFloat(bal.unearned);
    credits.push({
      earned: await common.formatDecimal(bal.earned),
      account_type: bal.account_type,
      description: bal.description
    });
  }

  // let accounts = await psrwdacn.findAll({
  //   where: { psrwmuid: memberId },
  //   raw: true,
  //   attributes: ["psrwaprd", [sequelize.fn("sum", sequelize.col("psrwacbl")), "earned"]],
  //   group: ["psrwaprd"],
  // });

  // for (var i = 0; i < accounts.length; i++) {
  //   let prd = await psrwprdp.findOne({
  //     where: { psprdcde: accounts[i].psrwaprd },
  //     raw: true,
  //     attributes: ["psprddsc"],
  //   });
  //   accounts[i].psprddsc = prd.psprddsc;
  //   accounts[i].account_type = accounts[i].psrwaprd;
  // }

  return credits;
}
