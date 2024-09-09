// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("sequelize");

// Table File
const psrwdtrx = db.psrwdtrx;
const psrwdacn = db.psrwdacn;
const pstrnscd = db.pstrnscd;
const psrwprdp = db.psrwprdp;
const psrwdmbr = db.psrwdmbr;
const psrwdpol = db.psrwdpol;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const rewardsCommon = require("../common/rewards-common");
const connection = require("../common/db");

// Input Validation
const validatePsrwdtrxInput = require("../validation/psrwdtrx-validation");

exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  // // 1. Get All Transactions
  // const { count, rows } = await psrwdtrx.findAndCountAll({
  //   limit: parseInt(limit),
  //   offset: from,
  //   order: [["createdAt", "DESC"]],
  //   where: {
  //     psrwpoid: req.query.psrwmuid
  //   },
  //   raw: true,
  // });

  // const { count: accCount, rows: accRows } = await psrwdacn.findAndCountAll({
  //   // limit: parseInt(limit),
  //   // offset: from,
  //   order: [["createdAt", "ASC"]],
  //   where: option2,
  //   raw: true,
  //   attributes: ["psrwaccn"],
  // });

  let option = {};
  // let option2 = {};
  if (!_.isEmpty(req.query.psrwaccn)) {
    option.psrwaccn = req.query.psrwaccn;
  } else if (!_.isEmpty(req.query.psrwpoid)) {
    option.psrwpoid = req.query.psrwpoid;
  }

  if (req.query.fromDate && !_.isEmpty("" + req.query.fromDate)) {
    let fromDate = new Date(req.query.fromDate);
    fromDate.setHours(0, 0, 0, 0);
    if (!_.isNaN(fromDate.getTime())) {
      if (req.query.toDate && !_.isEmpty("" + req.query.toDate)) {
        let toDate = new Date(req.query.toDate);
        toDate.setHours(23, 59, 59, 999);
        if (!_.isNaN(toDate.getTime())) {
          option.pstrxdat = {
            [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }],
          };
        } else {
          option.pstrxdat = {
            [Op.gte]: fromDate,
          };
        }
      } else {
        option.pstrxdat = {
          [Op.gte]: fromDate,
        };
      }
    }
  } else if (req.query.toDate && !_.isEmpty("" + req.query.toDate)) {
    let toDate = new Date(req.query.toDate);
    toDate.setHours(23, 59, 59, 999);
    if (!_.isNaN(toDate.getTime())) {
      option.pstrxdat = {
        [Op.lte]: toDate,
      };
    }
  }
  if (req.query.expiryFromDate && !_.isEmpty("" + req.query.expiryFromDate)) {
    let fromDate = new Date(req.query.expiryFromDate);
    fromDate.setHours(0, 0, 0, 0);
    if (!_.isNaN(fromDate.getTime())) {
      if (req.query.expiryToDate && !_.isEmpty("" + req.query.expiryToDate)) {
        let toDate = new Date(req.query.expiryToDate);
        toDate.setHours(23, 59, 59, 999);
        if (!_.isNaN(toDate.getTime())) {
          option.pstrxdat = {
            [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }],
          };
        } else {
          option.pstrxdat = {
            [Op.gte]: fromDate,
          };
        }
      } else {
        option.pstrxdat = {
          [Op.gte]: fromDate,
        };
      }
    }
  } else if (
    req.query.expiryToDate &&
    !_.isEmpty("" + req.query.expiryToDate)
  ) {
    let toDate = new Date(req.query.expiryToDate);
    toDate.setHours(23, 59, 59, 999);
    if (!_.isNaN(toDate.getTime())) {
      option.pstrxdat = {
        [Op.lte]: toDate,
      };
    }
  }

  if (!_.isEmpty(req.query.pstrndcr)) {
    let tranCodesArr = await pstrnscd.findAll({
      where: { pstrndcr: req.query.pstrndcr },
      raw: true,
      attributes: ["pstrnscd"],
    });

    let tranCodes = [];
    for (var i = 0; i < tranCodesArr.length; i++) {
      tranCodes.push(tranCodesArr[i].pstrnscd);
    }

    option.pstrxtcd = tranCodes;
  }

  let accArr = [];

  if (!_.isEmpty(req.query.psprdcid)) {
    let product = await psrwprdp.findAll({
      where: { psprdcid: req.query.psprdcid },
      attributes: ["psprdcde"],
      raw: true,
    });

    let arr = [];
    for (var i = 0; i < product.length; i++) {
      arr.push(product[i].psprdcde);
    }
    let accounts = await psrwdacn.findAll({
      where: { psrwaprd: arr },
      attributes: ["psrwaccn"],
      raw: true,
    });

    for (var i = 0; i < accounts.length; i++) {
      // const index = accArr.findIndex((object) => object === accounts[i].psrwaccn);
      // if (index === -1) {
      accArr.push(accounts[i].psrwaccn);
      // }
    }
    // accArr = accounts
  }

  if (!_.isEmpty(req.query.pstrnscd)) {
    option.pstrxtcd = req.query.pstrnscd;
  }
  if (!_.isEmpty(req.query.psrwaprd)) {
    let accounts = await psrwdacn.findAll({
      where: { psrwaprd: req.query.psrwaprd },
      raw: true,
      attributes: ["psrwaccn"],
    });
    let rows = [];
    for (var i = 0; i < accounts.length; i++) {
      rows.push(accounts[i].psrwaccn);
    }

    // for(var i=0;i<accounts.length;i++){
    //   const index = accArr.findIndex((object) => object === accounts[i].psrwaccn);
    //   if (index === -1) {
    //     accArr.push(accounts[i].psrwaccn);
    //   }
    // }
    accArr = rows;
    // option.psrwaccn = rows;
  }

  if (!_.isEmpty(req.query.psrwactp)) {
    let accounts = await psrwdacn.findAll({
      where: { psrwactp: "M" },
      attributes: ["psrwaccn"],
      raw: true,
    });
    // let arr = []
    let newArr = [];

    for (var i = 0; i < accounts.length; i++) {
      const index = accArr.findIndex(
        (object) => object === accounts[i].psrwaccn
      );
      if (index !== -1) {
        newArr.push(accounts[i].psrwaccn);
      }
    }
    accArr = newArr;
  }

  if (req.query.psrwactp === "M") {
    option.psrwaccn = accArr;
  }
  // const { count: accCount, rows: accRows } = await psrwdacn.findAndCountAll({
  //   // limit: parseInt(limit),
  //   // offset: from,
  //   order: [["createdAt", "ASC"]],
  //   where: option2,
  //   raw: true,
  //   attributes: ["psrwaccn"],
  // });

  // let rows = [];

  // for (var i = 0; i < accRows.length; i++) {

  const { count, rows } = await psrwdtrx.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [["pstrxdat", "ASC"]],
    where: option,
    raw: true,
    attributes: [
      ["psrwpoid", "id"],
      "psrwpoid",
      "psrwaccn",
      "pstrxref",
      "pstrxtcd",
      "pstrxamt",
      "pstrxdat",
      "pstrxsts",
      "pstrxstd",
      "pstrxran",
      "pstrxean",
      "pstrxatp",
      "pstrxaud",
      "pstrxrmk",
      "pstrxutz",
      "pstrxexp",
      "pstrxerb",
      "pstrxurb",
    ],
  });

  // rows.push(...trxRows);
  // }

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];
    if (!_.isEmpty(obj.pstrxsts)) {
      let sts = await common.retrieveSpecificGenCodes("TSTATUS", obj.pstrxsts);
      obj.pstrxstsdsc = sts.prgedesc ? sts.prgedesc : "";
    }
    if (!_.isEmpty(obj.pstrxtcd)) {
      let trnscd = await pstrnscd.findOne({
        where: { pstrnscd: obj.pstrxtcd },
        raw: true,
        attributes: ["pstrndsc", "pstrndcr"],
      });
      if (trnscd) {
        obj.pstrndsc = trnscd.pstrndsc ? trnscd.pstrndsc : "";
        obj.pstrndcr = trnscd.pstrndcr ? trnscd.pstrndcr : "";
        if (!_.isEmpty(trnscd.pstrndcr)) {
          let dcr = await common.retrieveSpecificGenCodes(
            "",
            "TRNSDORC",
            trnscd.pstrndcr
          );
          obj.pstrndcrdsc = dcr.prgedesc ? dcr.prgedesc : "";
        }
      }
    }
    if (!_.isEmpty(obj.psrwaccn)) {
      let acn = await psrwdacn.findOne({
        where: { psrwaccn: obj.psrwaccn },
        raw: true,
        attributes: ["psrwaprd"],
      });
      if (acn) {
        obj.psrwaprd = acn.psrwaprd ? acn.psrwaprd : "";
        if (!_.isEmpty(acn.psrwaprd)) {
          let prd = await psrwprdp.findOne({
            where: { psprdcde: acn.psrwaprd },
            attributes: ["psprddsc"],
          });
          obj.psprddsc = prd.psprddsc ? prd.psprddsc : "";
        }
      }
    }

    if (!_.isEmpty(obj.pstrxexp)) {
      obj.pstrxexp = await common.formatDate(obj.pstrxexp, "/");
    }

    obj.pstrxamt = await common.format_number(obj.pstrxamt);

    obj.pstrxdat = await common.formatDate(obj.pstrxdat, "-");
    obj.pstrxexp = await common.formatDate(obj.pstrxexp, "-");
    obj.pstrxstd = await common.formatDate(obj.pstrxstd, "-");

    newRows.push(obj);
  }

  let balances = [];

  if (req.query.psrwmuid) {
    let _balances = await calculateBalance(req.query.psrwmuid);
    balances.push(..._balances);
  }

  let psrwmbnm = "";
  let mbr = await psrwdmbr.findOne({
    where: { psrwmuid: req.query.psrwmuid },
    raw: true,
    attributes: ["psrwmbnm"],
  });
  if (mbr) psrwmbnm = mbr.psrwmbnm;

  // if (accCount > 0)
  return returnSuccess(
    200,
    {
      total: newRows.length, //accCount,
      data: { balances, rows: newRows, psrwmbnm },
      extra: { file: "psrwdtrx", key: ["psrwmuid"] },
    },
    res
  );
  // else
  //   return returnSuccess(
  //     200,
  //     {
  //       // total: 0,
  //       data: { balances, rows: [], psrwmbnm },
  //       extra: { file: "psrwdtrx", key: ["psrwmuid"] },
  //     },
  //     res
  //   );
};

exports.list2 = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let from_date = req.query.from_date ? req.query.from_date : "";
  let to_date = req.query.to_date ? req.query.to_date : "";
  let trx_code = req.query.trx_code ? req.query.trx_code : "";
  let product = req.query.product ? req.query.product : "";

  let cashable_ind = req.query.cashable_ind ? req.query.cashable_ind : "N";

  // Get All Account Balance
  let accounts = await psrwdacn.findAll({
    where: {
      psrwmuid: req.query.psrwmuid,
    },
    raw: true,
  });

  // Calculate Each Account Current Balance
  let balances = [];
  let cashable_account = [];
  let non_cashable_account = [];

  for (var i = 0; i < accounts.length; i++) {
    let acc = accounts[i];
    let bal = await rewardsCommon.calculate_balance(acc, true);
    let unearnedBal = await rewardsCommon.calculate_balance(acc, false);
    // Get Account's Product
    let prd = await psrwprdp.findOne({
      where: {
        psprdcde: acc.psrwaprd,
      },
      raw: true,
    });
    acc.product = prd.psprdcde + " - " + prd.psprddsc;
    if (unearnedBal !== "0") bal += " (" + unearnedBal + ")";
    balances.push({
      account: prd.psprdcde + " - " + prd.psprddsc,
      balance: bal,
    });

    if (prd.psprdcid == "Y") cashable_account.push(acc.psrwaccn);
    else non_cashable_account.push(acc.psrwaccn);
  }

  // Get Transactions
  let option = {};
  if (cashable_ind == "Y") option.psrwaccn = cashable_account;
  else option.psrwaccn = non_cashable_account;

  // Format Date
  if (!_.isEmpty(from_date)) {
    let start_date = new Date(from_date);
    start_date.setHours(0, 0, 0, 0);
    if (!_.isEmpty(to_date)) {
      let end_date = new Date(to_date);
      end_date.setHours(23, 59, 59, 999);

      option.pstrxdat = {
        [Op.and]: [{ [Op.gte]: start_date }, { [Op.lte]: end_date }],
      };
    } else option.pstrxdat = { [Op.gte]: start_date };
  }

  if (_.isEmpty(from_date) && !_.isEmpty(to_date)) {
    let end_date = new Date(to_date);
    end_date.setHours(23, 59, 59, 999);
    option.pstrxdat = { [Op.lte]: end_date };
  }

  if (!_.isEmpty(trx_code)) {
    option.pstrxtcd = trx_code;
  }

  if (!_.isEmpty(product)) {
    // Filter out from Accounts
    let acc_arr = accounts.filter((acc) => {
      return acc.psrwaprd == product;
    });

    let acc_by_product = [];
    for (var i = 0; i < acc_arr.length; i++) {
      let obj = acc_arr[i];
      acc_by_product.push(obj.psrwaccn);
    }
    option.psrwaccn = acc_by_product;
  }

  // Get All the Transactions
  const { count, rows } = await psrwdtrx.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [["createdAt", "DESC"]],
    where: option,
    raw: true,
    attributes: [
      ["pstrxref", "id"],
      "pstrxref",
      "pstrxdat",
      "pstrxamt",
      "pstrxerb",
      "pstrxurb",
      "pstrxtcd",
      "pstrxexp",
      "psrwaccn",
      "pstrxrmk",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    // Get Account Based on Transaction's Account Number
    let account = accounts.filter((acc) => {
      return acc.psrwaccn == obj.psrwaccn;
    });

    // Get Product Description
    if (account.length > 0) {
      account = account[0];
      obj.product = account.product;
    }

    // Get Transaction Code Description
    let trx_code_desc = await pstrnscd.findOne({
      where: {
        pstrnscd: obj.pstrxtcd,
      },
      raw: true,
      attributes: ["pstrndsc"],
    });

    obj.pstrxtcddsc = trx_code_desc ? trx_code_desc.pstrndsc : "";
    obj.pstrxdat = await common.formatDate(obj.pstrxdat);
    newRows.push(obj);
  }

  let psrwmbnm = "";
  let mbr = await psrwdmbr.findOne({
    where: { psrwmuid: req.query.psrwmuid },
    raw: true,
    attributes: ["psrwmbnm"],
  });
  if (mbr) psrwmbnm = mbr.psrwmbnm;

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { psrwmbnm, balances, file: "psrwdtrx", key: ["pstrxref"] },
      },
      res
    );
  else
    return returnSuccess(
      200,
      { total: 0, data: [], extra: { balances, psrwmbnm } },
      res
    );
};

exports.expiringCredits = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let from_date = req.query.from_date ? req.query.from_date : "";
  let to_date = req.query.to_date ? req.query.to_date : "";

  // Get All Account Balance
  let accounts = await psrwdacn.findAll({
    where: {
      psrwmuid: req.query.psrwmuid,
    },
    raw: true,
  });

  // Calculate Each Account Current Balance
  let balances = [];
  let cashable_account = [];
  let non_cashable_account = [];

  for (var i = 0; i < accounts.length; i++) {
    let acc = accounts[i];
    let bal = await rewardsCommon.calculate_balance(acc, true);
    let unearnedBal = await rewardsCommon.calculate_balance(acc, false);

    // Get Account's Product
    let prd = await psrwprdp.findOne({
      where: {
        psprdcde: acc.psrwaprd,
      },
      raw: true,
    });
    acc.product = prd.psprdcde + " - " + prd.psprddsc;
    if (unearnedBal !== "0") bal += " (" + unearnedBal + ")";

    balances.push({
      account: prd.psprdcde + " - " + prd.psprddsc,
      balance: bal,
    });

    if (prd.psprdcid == "Y") cashable_account.push(acc.psrwaccn);
    else non_cashable_account.push(acc.psrwaccn);
  }

  // Get Transactions
  let option = {};
  option.psrwaccn = [...cashable_account, ...non_cashable_account];

  // Format Date
  if (!_.isEmpty(from_date)) {
    let start_date = new Date(from_date);
    start_date.setHours(0, 0, 0, 0);
    if (!_.isEmpty(to_date)) {
      let end_date = new Date(to_date);
      end_date.setHours(23, 59, 59, 999);

      option.pstrxexp = {
        [Op.and]: [{ [Op.gte]: start_date }, { [Op.lte]: end_date }],
      };
    } else option.pstrxexp = { [Op.gte]: start_date };
  }

  if (_.isEmpty(from_date) && !_.isEmpty(to_date)) {
    let end_date = new Date(to_date);
    end_date.setHours(23, 59, 59, 999);
    option.pstrxexp = { [Op.lte]: end_date };
  }
  if (_.isEmpty(from_date) && _.isEmpty(to_date)) {
    let date = new Date();
    date.setHours(23, 59, 59, 999);
    option.pstrxexp = { [Op.lte]: date };
  }

  // Get All the Transactions
  const { count, rows } = await psrwdtrx.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [["pstrxexp", "ASC"]],
    where: option,
    raw: true,
    attributes: [
      ["pstrxref", "id"],
      "pstrxref",
      "pstrxdat",
      "pstrxamt",
      "pstrxerb",
      "pstrxurb",
      "pstrxtcd",
      "pstrxexp",
      "psrwaccn",
      "pstrxrmk",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    // Get Account Based on Transaction's Account Number
    let account = accounts.filter((acc) => {
      return acc.psrwaccn == obj.psrwaccn;
    });

    let psrwaveh = "";
    let psrwmbnm = "";
    // Get Product Description
    if (account.length > 0) {
      account = account[0];
      let policy = await psrwdpol.findOne({
        where: { psrwpoid: account.psrwpoid },
        raw: true,
        attributes: ["psrwaveh", "psrwmuid"],
      });

      if (policy) {
        psrwaveh = policy.psrwaveh;
        let member = await psrwdmbr.findOne({
          where: { psrwmuid: policy.psrwmuid },
          raw: true,
          attributes: ["psrwmbnm"],
        });
        if (member) psrwmbnm = member.psrwmbnm;
      }
    }

    obj.psrwaveh = psrwaveh;
    obj.psrwmbnm = psrwmbnm;
    obj.psrwpoid = account.psrwpoid;
    // Get Transaction Code Description
    let trx_code_desc = await pstrnscd.findOne({
      where: {
        pstrnscd: obj.pstrxtcd,
      },
      raw: true,
      attributes: ["pstrndsc"],
    });

    obj.pstrxtcddsc = trx_code_desc ? trx_code_desc.pstrndsc : "";
    obj.pstrxdat = await common.formatDate(obj.pstrxdat, "-");
    obj.pstrxexp = await common.formatDate(obj.pstrxexp, "-");
    newRows.push(obj);
  }

  let psrwmbnm = "";
  let mbr = await psrwdmbr.findOne({
    where: { psrwmuid: req.query.psrwmuid },
    raw: true,
    attributes: ["psrwmbnm"],
  });
  if (mbr) psrwmbnm = mbr.psrwmbnm;

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { psrwmbnm, balances, file: "psrwdtrx", key: ["pstrxref"] },
      },
      res
    );
  else
    return returnSuccess(
      200,
      { total: 0, data: [], extra: { balances, psrwmbnm } },
      res
    );
};

// without cashable and non cashable
exports.transHistory = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let from_date = req.query.from_date ? req.query.from_date : "";
  let to_date = req.query.to_date ? req.query.to_date : "";
  let trx_code = req.query.trx_code ? req.query.trx_code : "";
  let product = req.query.product ? req.query.product : "";

  // Get Transactions
  let option = {};
  option.psrwaccn = req.query.psrwaccn;

  // Format Date
  if (!_.isEmpty(from_date)) {
    let start_date = new Date(from_date);
    start_date.setHours(0, 0, 0, 0);
    if (!_.isEmpty(to_date)) {
      let end_date = new Date(to_date);
      end_date.setHours(23, 59, 59, 999);

      option.pstrxdat = {
        [Op.and]: [{ [Op.gte]: start_date }, { [Op.lte]: end_date }],
      };
    } else option.pstrxdat = { [Op.gte]: start_date };
  }

  if (_.isEmpty(from_date) && !_.isEmpty(to_date)) {
    let end_date = new Date(to_date);
    end_date.setHours(23, 59, 59, 999);
    option.pstrxdat = { [Op.lte]: end_date };
  }

  if (!_.isEmpty(trx_code)) {
    option.pstrxtcd = trx_code;
  }

  if (!_.isEmpty(product)) {
    // Filter out from Accounts
    let acc_arr = accounts.filter((acc) => {
      return acc.psrwaprd == product;
    });

    let acc_by_product = [];
    for (var i = 0; i < acc_arr.length; i++) {
      let obj = acc_arr[i];
      acc_by_product.push(obj.psrwaccn);
    }
    option.psrwaccn = acc_by_product;
  }

  // Get All the Transactions
  const { count, rows } = await psrwdtrx.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [["createdAt", "DESC"]],
    where: option,
    raw: true,
    attributes: [
      ["pstrxref", "id"],
      "pstrxref",
      "pstrxdat",
      "pstrxamt",
      "pstrxerb",
      "pstrxurb",
      "pstrxtcd",
      "pstrxexp",
      "psrwaccn",
      "pstrxrmk",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    // // Get Account Based on Transaction's Account Number
    // let account = accounts.filter((acc) => {
    //   return acc.psrwaccn == obj.psrwaccn;
    // });

    // // Get Product Description
    // if (account.length > 0) {
    //   account = account[0];
    //   obj.product = account.product;
    // }

    // Get Transaction Code Description
    let trx_code_desc = await pstrnscd.findOne({
      where: {
        pstrnscd: obj.pstrxtcd,
      },
      raw: true,
      attributes: ["pstrndsc"],
    });

    obj.pstrxtcddsc = trx_code_desc ? trx_code_desc.pstrndsc : "";
    obj.pstrxdat = await common.formatDate(obj.pstrxdat);
    newRows.push(obj);
  }

  // let psrwmbnm = "";
  // let mbr = await psrwdmbr.findOne({
  //   where: { psrwmuid: req.query.psrwmuid },
  //   raw: true,
  //   attributes: ["psrwmbnm"],
  // });
  // if (mbr) psrwmbnm = mbr.psrwmbnm;

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { balances, psrwmbnm, file: "psrwdtrx", key: ["pstrxref"] },
      },
      res
    );
  else
    return returnSuccess(
      200,
      { total: 0, data: [], extra: { balances, psrwmbnm } },
      res
    );
};

exports.raise = async (req, res) => {
  // //Validation
  const { errors, isValid } = validatePsrwdtrxInput(
    JSON.parse(req.body.psrqtbdy),
    "A"
  );
  if (!isValid) return returnError(req, 400, errors, res);
  // Validate Code
  let ddlErrors = {};
  // let sts = await common.retrieveSpecificGenCodes(
  //   req,
  //   "APRV",
  //   JSON.parse(req.body.psrqtbdy).psrqtsts
  // );
  // if (!sts || _.isEmpty(sts.prgedesc)) ddlErrors.psrqtsts = "INVALIDDATAVALUE";

  if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);
  let body = JSON.parse(req.body.psrqtbdy);
  // let isExist = await psrwdtrx.findOne({
  //   where: { pstrxref: body.pstrxref },
  //   raw: true,
  //   attributes: ["pstrxref"],
  // });
  // if (isExist) return returnError(req, 400, { pstrxref: "RECORDEXISTS" }, res);

  let account = await psrwdacn.findOne({
    where: { psrwaccn: body.psrwaccn },
    attributes: ["psrwmuid", "psrwpoid", "psrwactp"],
  });

  if (account) {
    if (account.psrwactp === "S") {
      body.psrwpoid = account.psrwpoid;
    } else {
      body.psrwpoid = account.psrwmuid;
    }
  }

  body.pstrxref = uuidv4();
  req.body.psrqtkey = JSON.stringify({ pstrxref: body.pstrxref });

  req.body.psrqtbdy = JSON.stringify(body);
  const t = await connection.sequelize.transaction();
  try {
    common.generateRequest(req, t);
  } catch (err) {
    await t.rollback();
    console.log(err);
    return returnError(req, 500, "UNEXPECTEDERROR", res);
  } finally {
    return returnSuccessMessage(req, 200, "REQUESTSENT", res);
  }
};

exports.create = async (req, res) => {
  const { errors, isValid } = validatePsrwdtrxInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);
  req.body.crtuser = req.user.psusrunm;
  req.body.mntuser = req.user.psusrunm;

  let rewards_account = await psrwdacn.findOne({
    where: {
      psrwaccn: req.body.psrwaccn,
    },
    raw: true,
  });
  if (!rewards_account) return returnError(req, 500, "ACCOUNTNOTFOUND", res);

  let rewards_member = await psrwdmbr.findOne({
    where: {
      psrwmuid: rewards_account.psrwmuid,
    },
    raw: true,
  });
  await rewardsCommon
    .credit_transaction(
      rewards_member.psrwluid,
      rewards_account.psrwaccn,
      req.body.pstrxtcd,
      req.body.pstrxamt,
      req.body.crtuser,
      req.body.pstrxref,
      "",
      "",
      rewards_account.psrwpoid
    )
    .then(() => {
      return returnSuccessMessage(req, 200, "RECORDCREATED", res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};
exports.reject = async (req, res) => {
  const { errors, isValid } = validatePsrwdtrxInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);
  req.body.crtuser = req.user.psusrunm;
  req.body.mntuser = req.user.psusrunm;
  // todo
  let rewards_account = await psrwdacn.findOne({
    where: {
      psrwaccn: req.body.psrwaccn,
    },
    raw: true,
  });
  if (!rewards_account) return returnError(req, 500, "ACCOUNTNOTFOUND", res);

  let rewards_member = await psrwdmbr.findOne({
    where: {
      psrwmuid: rewards_account.psrwmuid,
    },
    raw: true,
  });
  await psrwdtrx
    .create({
      psrwmuid: rewards_member.psrwluid,
      psrwaccn: rewards_account.psrwaccn,
      pstrxtcd: req.body.pstrxtcd,
      pstrxamt: req.body.pstrxamt,
      pstrxsts: "R",
      psrwpoid: rewards_account.psrwpoid,
      pstrxref: req.body.pstrxref,
    })
    .then(() => {
      return returnSuccessMessage(req, 200, "RECORDCREATED", res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

async function calculateBalance(memberId) {
  let accounts = await psrwdacn.findAll({
    where: { psrwmuid: memberId },
    raw: true,
    attributes: [sequelize.fn("sum", sequelize.col("psrwacbl"))],
    group: ["psrwaprd"],
  });

  for (var i = 0; i < accounts.length; i++) {
    // For Every Account Exists, Call Calculate Balance, rewards_common.calculate_balance(account_number, unearned_indicator)
    // unearned_indicator - Pass true when you want to get all unEarned Balance
    // unearned_indicator - Pass false / ignore when you want to get earned balance

    let prd = await psrwprdp.findOne({
      where: { psprdcde: accounts[i].psrwaprd },
      raw: true,
      attributes: ["psprddsc"],
    });
    accounts[i].psprddsc = prd.psprddsc;

    accounts[i]["sum(psrwacbl)"] = await common.format_number(
      accounts[i]["sum(psrwacbl)"]
    );
  }

  return accounts;
}
