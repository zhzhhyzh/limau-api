// Import
const db = require("../models");
const _ = require("lodash");
const async = require("async");
const sequelize = require("sequelize");

// Table File
const psrwprdp = db.psrwprdp;
const psrwdacn = db.psrwdacn;
const psrwdmbr = db.psrwdmbr;
const psrwdtrx = db.psrwdtrx;
const pstrnscd = db.pstrnscd;
const psmbrprc = db.psmbrprc;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const db_query = require("../common/db").sequelize;
const rewardsCommon = require("../common/rewards-common");

exports.main = async (req, res) => {
  // set date range
  let obj = {};
  let today = new Date();
  let start = new Date(today);
  let end = new Date(today);

  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);

  let data1 = await earnRedemp(start, end, false);
  obj.earnRedemp = data1;
  let data2 = await top10Member(null);
  obj.top10Member = data2;
  let data3 = await promoCodeRedemp(start, end, false);
  obj.promoCodeRedemp = data3;

  return returnSuccess(200, obj, res);
};

exports.listEarnRedemp = async (req, res) => {
  // set breakdown type
  let report = req.query.report ? req.query.report : "T";
  // set date range
  let obj = {};
  let today = new Date();
  let start = new Date(today);
  let end = new Date(today);

  // past seven days
  if (report == "S") {
    end = new Date();
    end.setHours(23, 59, 59, 999);
    start.setDate(end.getDate() - 7);
    start.setHours(0, 0, 0, 0);
  } else if (report == "M") {
    // if by month
    start.setDate(1);
    start.setMonth(today.getMonth());
    start.setHours(0, 0, 0, 0);
    end.setMonth(today.getMonth() + 1);
    end.setDate(0);
    end.setHours(23, 59, 59, 999);
  } else if (report == "Y") {
    // if by year
    start.setDate(1);
    start.setMonth(0);
    start.setHours(0, 0, 0, 0);
    end.setDate(0);
    end.setMonth(0);
    end.setFullYear(start.getFullYear() + 1);
    end.setHours(23, 59, 59, 999);
  } else if (report == "T") {
    // if by month
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
  }

  let data = [];

  if (report === "L") {
    data = await earnRedemp(start, end, true);
  } else {
    data = await earnRedemp(start, end, false);
  }

  return returnSuccess(200, data, res);
};
exports.listPromoCodeRedemp = async (req, res) => {
  // set breakdown type
  let report = req.query.report ? req.query.report : "T";
  // set date range
  let obj = {};
  let today = new Date();
  let start = new Date(today);
  let end = new Date(today);

  // past seven days
  if (report == "S") {
    end = new Date();
    end.setHours(23, 59, 59, 999);
    start.setDate(end.getDate() - 7);
    start.setHours(0, 0, 0, 0);
  } else if (report == "M") {
    // if by month
    start.setDate(1);
    start.setMonth(today.getMonth());
    start.setHours(0, 0, 0, 0);
    end.setMonth(today.getMonth() + 1);
    end.setDate(0);
    end.setHours(23, 59, 59, 999);
  } else if (report == "Y") {
    // if by year
    start.setDate(1);
    start.setMonth(0);
    start.setHours(0, 0, 0, 0);
    end.setDate(0);
    end.setMonth(0);
    end.setFullYear(start.getFullYear() + 1);
    end.setHours(23, 59, 59, 999);
  } else if (report == "T") {
    // if by month
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
  }

  let data = [];

  if (report === "L") {
    data = await promoCodeRedemp(start, end, true);
  } else {
    data = await promoCodeRedemp(start, end, false);
  }

  return returnSuccess(200, data, res);
};

exports.listTop10Member = async (req, res) => {
  let report = req.query.report ? req.query.report : "T";
  // set date range
  let today = new Date();
  let start = new Date(today);
  let end = new Date(today);

  if (report == "S") {
    end = new Date();
    end.setHours(23, 59, 59, 999);
    start.setDate(end.getDate() - 7);
    start.setHours(0, 0, 0, 0);
  } else if (report == "M") {
    start.setDate(1);
    start.setHours(0, 0, 0, 0);
    end.setMonth(end.getMonth() + 1);
    end.setDate(0);
    end.setHours(23, 59, 59, 999);
  } else if (report == "Y") {
    start.setDate(1);
    start.setMonth(0);
    start.setHours(0, 0, 0, 0);
    end.setFullYear(end.getFullYear() + 1);
    end.setMonth(0);
    end.setDate(0);
    end.setHours(23, 59, 59, 999);
  } else if (report == "T") {
    // if by hours
    start.setHours(0, 0, 0, 0);
    // end.setDate(0);
    // end.setMonth(0);
    // end.setFullYear(start.getFullYear() + 1);
    end.setHours(23, 59, 59, 999);
  }

  let top10 = [];
  if (report != "L") top10 = await top10Member(req.query.psrwaprd);
  else top10 = await top10Member(req.query.psrwaprd);

  return returnSuccess(200, top10, res);
};

const earnRedemp = async (start, end, ltdInd) => {
  return new Promise(async (resolve, reject) => {
    let option = {};

    if (!ltdInd) {
      option.pstrxdat = {
        [Op.and]: [{ [Op.gte]: start }, { [Op.lte]: end }],
      };
    }

    let products = await psrwprdp.findAll({
      raw: true,
      attributes: ["psprdcde"],
    });
    let data = [];
    for (var i = 0; i < products.length; i++) {
      let accounts = await psrwdacn.findAll({
        where: { psrwaprd: products[i].psprdcde },
        raw: true,
        attributes: ["psrwaccn"],
      });
      let accNums = [];
      for (var j = 0; j < accounts.length; j++) {
        accNums.push(accounts[j].psrwaccn);
      }
      let earningSum = await psrwdtrx.sum("pstrxamt", {
        where: { psrwaccn: accNums, pstrxtcd: ["10", "12"], ...option },
      });
      let redempSum = await psrwdtrx.sum("pstrxamt", {
        where: { psrwaccn: accNums, pstrxtcd: ["50"], ...option },
      });

      data.push({
        product: products[i].psprdcde,
        earning: earningSum,
        redemption: redempSum,
      });
    }

    return resolve(data);
  });
};

const promoCodeRedemp = async (start, end, ltdInd) => {
  return new Promise(async (resolve, reject) => {
    let option = {};
    // if (ltdInd) {
    //     option.createdAt = { [Op.lte]: new Date() }
    // } else {
    if (!ltdInd) {
      option.psprcrsd = {
        [Op.and]: [{ [Op.gte]: start }, { [Op.lte]: end }],
      };
    }

    option.psprcrst = "CMP";

    const { count: count1, rows } = await psmbrprc.findAndCountAll({
      where: option,
      group: ["psprccde"],
      attributes: ["psprccde", [sequelize.fn("COUNT", "id"), "count"]],
      raw: true,
    });

    return resolve(rows);
  });
};

const top10Member = async (product) => {
  return new Promise(async (resolve, reject) => {
    let data = [];
    let members = await psrwdmbr.findAll({
      raw: true,
      attributes: ["psrwmuid", "psrwmbnm"],
    });

    for (let i = 0; i < members.length; i++) {
      let option = {};
      option.psrwmuid = members[i].psrwmuid;
      let balanceSum = 0;
      if (!product) {
        balanceSum = await rewardsCommon.balance_inquiry(members[i].psrwmuid);
      } else {
        option.psrwaprd = product;
        let accounts = await psrwdacn.findAll({
          where: option,
          raw: true,
          attributes: ["psrwaccn", "psrwacbl"],
        });
        for (var j = 0; j < accounts.length; j++) {
          let account = accounts[j];
          balanceSum += (await rewardsCommon.account_balance_inquiry(account.psrwaccn)).earned
          // let mtdEarning = await calculate_earning(account, false);
          // let ltdEarning = await calculate_earning(account, true);
          // balanceSum += accounts.psrwacbl;
          // mtdEarningSum += mtdEarning;
          // ltdEarningSum += ltdEarning;
        }
      }

      // let mtdEarningSum = 0;
      // let ltdEarningSum = 0;
   
      data.push({
        psrwmbnm: members[i].psrwmbnm,
        psrwmuid: members[i].psrwmuid,
        balanceSum:  await common.format_number(balanceSum),
        // mtdEarningSum,
        // ltdEarningSum,
      });
    }
    let sortedArrOutput = data.sort((a, b) => b.balanceSum - a.balanceSum);
    sortedArrOutput = sortedArrOutput.slice(0, 10);
    return resolve(sortedArrOutput);
  });
};

async function calculate_earning(account, ltd_ind) {
  return new Promise(async (resolve, reject) => {
    let options = {};

    options.pstrnaf1 = "BAL";
    options.pstrnscd = ["10", "12"];

    let tcs = await pstrnscd.findAll({
      where: options,
      raw: true,
    });

    let today = new Date();
    let start = new Date(today);
    let end = new Date(today);
    start.setDate(1);
    start.setMonth(today.getMonth());
    start.setHours(0, 0, 0, 0);
    end.setMonth(today.getMonth() + 1);
    end.setDate(0);
    end.setHours(23, 59, 59, 999);

    let credits = 0;
    let debits = 0;
    for (var i = 0; i < tcs.length; i++) {
      let obj = tcs[i];
      if (!ltd_ind) {
        let unearned_cr_trx = await psrwdtrx.sum("pstrxamt", {
          where: {
            psrwaccn: account.psrwaccn,
            pstrxtcd: obj.pstrnscd,
            pstrxsts: "C",
            pstrxdat: {
              [Op.and]: [{ [Op.gte]: start }, { [Op.lte]: end }],
            },
          },
        });

        if (obj.pstrndcr == "CR") {
          credits = credits + unearned_cr_trx;
        } else {
          debits = debits + unearned_cr_trx;
        }
      } else {
        let unearned_cr_trx = await psrwdtrx.sum("pstrxamt", {
          where: {
            psrwaccn: account.psrwaccn,
            pstrxtcd: obj.pstrnscd,
            pstrxsts: "C",
          },
        });

        if (obj.pstrndcr == "CR") {
          credits = credits + unearned_cr_trx;
        } else {
          debits = debits + unearned_cr_trx;
        }
      }
    }

    balance = credits - debits;
    return resolve(balance);
  });
}
// Internal Function
async function formatDay(day) {
  return new Promise((resolve, reject) => {
    let day_string = "";
    switch (day) {
      case 0:
        day_string = "Sun";
        break;
      case 1:
        day_string = "Mon";
        break;
      case 2:
        day_string = "Tue";
        break;
      case 3:
        day_string = "Wed";
        break;
      case 4:
        day_string = "Thu";
        break;
      case 5:
        day_string = "Fri";
        break;
      case 6:
        day_string = "Sat";
        break;
      default:
        day_string = "";
        break;
    }
    return resolve(day_string);
  });
}

async function formatMonth(month) {
  return new Promise((resolve, reject) => {
    let month_string = "";
    switch (month) {
      case 0:
        month_string = "Jan";
        break;
      case 1:
        month_string = "Feb";
        break;
      case 2:
        month_string = "Mar";
        break;
      case 3:
        month_string = "Apr";
        break;
      case 4:
        month_string = "May";
        break;
      case 5:
        month_string = "Jun";
        break;
      case 6:
        month_string = "Jul";
        break;
      case 7:
        month_string = "Aug";
        break;
      case 8:
        month_string = "Sep";
        break;
      case 9:
        month_string = "Oct";
        break;
      case 10:
        month_string = "Nov";
        break;
      case 11:
        month_string = "Dec";
        break;
      default:
        month_string = "";
        break;
    }
    return resolve(month_string);
  });
}
