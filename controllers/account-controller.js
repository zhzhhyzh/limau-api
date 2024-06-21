// GoReward Account Controller

// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const psrwdacn = db.psrwdacn;
const psrwdtrx = db.psrwdtrx;
const pstrnscd = db.pstrnscd;
const psrwdpol = db.psrwdpol;
const psrwdmbr = db.psrwdmbr;
const psmbrref = db.psmbrref;
const psmbrprf = db.psmbrprf;
const psrwprdp = db.psrwprdp;
const psrwdtre = db.psrwdtre;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const rewards_common = require("../common/rewards-common");

exports.account = async (req, res) => {
  let type = req.query.type ? req.query.type : "FC";
  let policy_id = req.query.psrwpoid ? req.query.psrwpoid : "";
  let member_id = req.query.psrwmuid ? req.query.psrwmuid : "";

  let member = await psrwdmbr.findOne({
    where: {
      psrwmuid: member_id
    }, raw: true
  });
  if (!member) return returnError(req, 500, "MEMBERNOTFOUND", res);

  let headers = await rewards_common.format_header(member, policy_id);
  let acc_option = {}
  if (type == "FC") {
    acc_option = {
      psrwmuid: member.psrwmuid,
      psrwaprd: type
    }
  } else {
    if (!policy_id || _.isEmpty(policy_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    acc_option = {
      psrwpoid: policy_id,
      psrwaprd: type
    }
  }

  let account = await psrwdacn.findOne({
    where: acc_option, raw: true
  });

  if (account) {
    // Get Statistics
    let mtd = await calculate_statistic(account.psrwaccn, "M").catch(err => { return { earning: 0.00, redemption: 0.00 } });
    let ytd = await calculate_statistic(account.psrwaccn, "Y").catch(err => { return { earning: 0.00, redemption: 0.00 } });
    let ltd = await calculate_statistic(account.psrwaccn, "L").catch(err => { return { earning: 0.00, redemption: 0.00 } });

    account.headers = headers;
    account.statistics = {
      mtd, ytd, ltd
    }

    if (account.psrwacbl && !_.isEmpty(account.psrwacbl)) {
      account.psrwacbl = await common.format_number(account.psrwacbl);
    }

    if (account.psrwaubl && !_.isEmpty(account.psrwaubl)) {
      account.psrwaubl = await common.format_number(account.psrwaubl);
    }

    // Get Product Currency Code
    let product = await psrwprdp.findOne({
      where: {
        psprdcde: account.psrwaprd
      }, raw: true
    });
    if (product) { account.psrwaprddsc = product.psprddsc; account.currency = product.psprdccr; }

    return returnSuccess(200, account, res);
  } else return returnError(req, 500, "NORECORDFOUND", res);
}

exports.referral_information = async (req, res) => {
  let member_id = req.query.psrwmuid ? req.query.psrwmuid : "";
  if (!member_id || _.isEmpty(member_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let year = req.query.year && !_.isNaN(req.query.year) ? parseInt(req.query.year) : new Date().getFullYear();

  let year_start = new Date();
  year_start.setDate(1);
  year_start.setMonth(0);
  year_start.setHours(0, 0, 0, 0);
  year_start.setFullYear(year);

  let year_end = new Date();
  year_end.setMonth(year_end.getMonth() + 1);
  year_end.setDate(year_end.getDate() - 1);
  year_end.setHours(23, 59, 59, 999);

  // Get Months for the Year
  let month_difference = year_end.getMonth() + 1;

  let monthly_records = [];
  for (var i = 0; i < month_difference; i++) {
    let temp_start = new Date(year_start);
    temp_start.setDate(1);
    temp_start.setMonth(i);

    let temp_end = new Date(temp_start);
    temp_end.setMonth(temp_end.getMonth() + 1);
    temp_end.setDate(temp_end.getDate() - 1);

    // Get Referee in this month
    let referees = await psmbrref.findAll({
      where: {
        psmbrrmi: member_id,
        psrefdat: {
          [Op.and]: [
            { [Op.gte]: temp_start },
            { [Op.lte]: temp_end }
          ]
        }
      }, raw: true, order: [['psrefdat', 'asc']]
    })

    let active = 0;
    let inactive = 0;
    let referrer_earned = 0;
    let referee_earned = 0;
    for (var j = 0; j < referees.length; j++) {
      let referee = referees[j];

      if (referee.psreftf1 && !_.isEmpty(referee.psreftf1)) {
        // Find Referee Earned Amount
        let trx = await psrwdtrx.findOne({
          where: {
            pstrxref: referee.psreftf1
          }, raw: true
        });
        if (trx) referee_earned = parseFloat(referee_earned) + parseFloat(trx.pstrxamt);
      }

      if (referee.psrefsts == 'Y') {
        active++;

        if (referee.psreftf2 && !_.isEmpty(referee.psreftf2)) {
          // Find Referrer Earned Amount
          let trx = await psrwdtrx.findOne({
            where: {
              pstrxref: referee.psreftf2
            }, raw: true
          });
          if (trx) referrer_earned = parseFloat(referrer_earned) + parseFloat(trx.pstrxamt);
        }
      }
      else {
        inactive++;
      }
    }

    monthly_records.push({
      date: await getMonthDescription(i),
      total_fc: referees.length,
      fc_active: active,
      fc_inactive: inactive,
      referrer_earned,
      referee_earned
    });
  }

  if(monthly_records.length > 0) return returnSuccess(200, { total: monthly_records.length, data: monthly_records }, res); 
  else return returnSuccess(200, { total: 0, data: [] }, res);
  
}

exports.expiring_credits = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let member_id = req.query.psrwmuid ? req.query.psrwmuid : "";
  if (!member_id || _.isEmpty(member_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  let account_number = req.query.psrwaccn ? req.query.psrwaccn : "";
  if (!account_number || _.isEmpty(account_number)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let member = await psrwdmbr.findOne({
    where: {
      psrwmuid: member_id
    }, raw: true
  });
  if (!member) return returnError(req, 500, "MEMBERNOTFOUND", res);

  let account = await psrwdacn.findOne({
    where: {
      psrwaccn: account_number
    }, raw: true
  });
  if (!account) {
    console.log("Account not found")
    return returnSuccess(200, { total: 0, data: [] }, res);
  }

  let policy = await psrwdpol.findOne({
    where: {
      psrwpoid: account.psrwpoid
    }, raw: true
  });

  let product = await psrwprdp.findOne({
    where: {
      psprdcde: account.psrwaprd
    }, raw: true
  });

  if (product.psprdexv > 0) {
    let option = {}
    if (req.query.from_date && !_.isEmpty('' + req.query.from_date)) {
      let from = new Date(req.query.from_date);
      from.setHours(0, 0, 0, 0);

      if (req.query.to_date && !_.isEmpty('' + req.query.to_date)) {
        let to = new Date(req.query.to_date);
        to.setHours(23, 59, 59, 999);

        option.pstrxexp = {
          [Op.and]: [
            { [Op.gte]: from },
            { [Op.lte]: to }
          ]
        }
      } else {
        option.pstrxexp = {
          [Op.gte]: from
        }
      }
    } else if (req.query.to_date && !_.isEmpty('' + req.query.to_date)) {
      let date = new Date(req.query.to_date);
      date.setHours(23, 59, 59, 999);
      option.pstrxexp = {
        [Op.lte]: date
      }
    }
    option.psrwaccn = account_number;
    option.pstrxcbl = { [Op.gt]: 0 };

    // Check Pending Expiry Credits
    const { count, rows } = await psrwdtre.findAndCountAll({
      limit: parseInt(limit),
      offset: from,
      where: option,
      order: [['pstrxexp', 'ASC']],
      raw: true
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
      let obj = rows[i];

      // Get Transaction
      let transaction = await psrwdtrx.findOne({
        where: {
          pstrxref: obj.pstrxref
        }, raw: true
      });

      if (transaction) {
        // Policy Number  
        if (policy && policy.psrwpoid) obj.policy_number = policy.psrwpnum
        else obj.policy_number = "";

        // Transaction Code
        let trx_code = await pstrnscd.findOne({
          where: {
            pstrnscd: transaction.pstrxtcd
          }, raw: true
        });
        if (trx_code) {
          obj.pstrxtcd = transaction.pstrxtcd;
          obj.pstrxtcddsc = trx_code.pstrndsc;
        }
      } else {
        obj.policy_number = "";
        obj.pstrxtcd = "";
        obj.pstrxtcddsc = "";
      }

      obj.pstrxdat = await common.formatDateTime(obj.pstrxdat, "24")
      obj.pstrxexp = await common.formatDateTime(obj.pstrxexp, "24")
      newRows.push(obj);
    }

    if (count > 0) return returnSuccess(200, { total: count, data: newRows }, res);
    else return returnSuccess(200, { total: 0, data: [] }, res);
  } else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.list_transaction = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let from_date = req.query.from_date ? req.query.from_date : "";
  let to_date = req.query.to_date ? req.query.to_date : "";
  let trx_code = req.query.trx_code ? req.query.trx_code : "";

  let account_number = req.query.psrwaccn ? req.query.psrwaccn : "";
  if (!account_number || _.isEmpty(account_number)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let account = await psrwdacn.findOne({
    where: {
      psrwaccn: account_number
    }, raw: true
  });
  if (!account) {
    return returnSuccess(200, { total: 0, data: [] }, res);
  }

  let policy = await psrwdpol.findOne({
    where: {
      psrwpoid: account.psrwpoid
    }, raw: true
  });

  let option = {};
  if (from_date && !_.isEmpty('' + from_date)) {
    let from = new Date(from_date);
    from.setHours(0, 0, 0, 0);

    if (to_date && !_.isEmpty('' + to_date)) {
      let to = new Date(to_date);
      to.setHours(23, 59, 59, 999);
      option.pstrxdat = {
        [Op.and]: [
          { [Op.gte]: from },
          { [Op.lte]: to },
        ]
      }
    } else {
      option.pstrxdat = {
        [Op.gte]: from
      }
    }
  } else if (to_date && !_.isEmpty('' + to_date)) {
    let date = new Date(to_date);
    date.setHours(23, 59, 59, 999);

    option.pstrxdat = { [Op.lte]: date }
  }

  if (trx_code && !_.isEmpty('' + trx_code)) option.pstrxtcd = trx_code

  option.psrwaccn = account_number

  const { count, rows } = await psrwdtrx.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [['id', 'DESC']],
    raw: true
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];
    if (policy && policy.psrwpoid) obj.policy_number = policy.psrwpnum
    else obj.policy_number = "";

    if (obj.pstrxtcd && !_.isEmpty(obj.pstrxtcd)) {
      let trx_code = await pstrnscd.findOne({
        where: {
          pstrnscd: obj.pstrxtcd
        }, raw: true
      });
      if (trx_code) {
        obj.pstrxtcddsc = trx_code.pstrndsc;

        // Get DCR Code
        let dcr_code = await common.retrieveSpecificGenCodes(req, 'TRNSDORC', trx_code.pstrndcr);
        if (dcr_code && !_.isEmpty(dcr_code.prgedesc)) obj.pstrndcrdsc = dcr_code.prgedesc;
      }
    }

    if (obj.pstrxsts && !_.isEmpty(obj.pstrxsts) && obj.pstrxsts == 'R') {
      let trx_sts = await common.retrieveSpecificGenCodes(req, 'TSTATUS', obj.pstrxsts);
      if (trx_sts && !_.isEmpty(trx_sts.prgedesc)) obj.pstrxstsdsc = trx_sts.prgedesc;
    }

    if (obj.pstrxerb && !_.isEmpty(obj.pstrxerb)) {
      obj.pstrxerb = await common.format_number(obj.pstrxerb);
    }

    if (obj.pstrxurb && !_.isEmpty(obj.pstrxurb)) {
      obj.pstrxurb = await common.format_number(obj.pstrxurb);
    }

    obj.pstrxdat = await common.formatDateTime(obj.pstrxdat, "24");

    if (obj.pstrxamt && !_.isEmpty(obj.pstrxamt)) {
      obj.pstrxamt = await common.format_number(obj.pstrxamt);
    }

    newRows.push(obj);
  }

  if (count > 0) return returnSuccess(200, { total: count, data: newRows }, res);
  else return returnSuccess(200, { total: 0, data: [] }, res);
}

function format_header(member, policy_id) {
  return new Promise(async (resolve, reject) => {
    let header_balances = [];
    let balance = await rewards_common.balance_inquiry_by_acc(member.psrwmuid);
    for (var z = 0; z < balance.length; z++) {
      let balanceObj = balance[z];
      header_balances.push({
        earned: await common.format_number(balanceObj.earned),
        unearned: await common.format_number(balanceObj.unearned),
        account_type: balanceObj.account_type,
        description: balanceObj.description
      })
    }

    let header_information = {
      psrwmbnm: member.psrwmbnm,
      psrwmphn: member.psrwmphn,
      psrwmeml: member.psrwmeml,
      psrwluid: member.psrwluid
    }

    let policy_information = {};
    if (policy_id && !_.isEmpty(policy_id)) {
      // Get Policy
      let policy = await psrwdpol.findOne({
        where: {
          psrwpoid: policy_id
        }, raw: true
      });

      if (policy) {
        let vehicle = "";

        let main_driver = await psrwdmbr.findOne({
          where: {
            psrwmuid: policy.psrwduid
          }, raw: true
        });

        let policy_holder = await psrwdmbr.findOne({
          where: {
            psrwmuid: policy.psrwhoid
          }, raw: true
        });

        if (policy.psrwaveh && !_.isEmpty(policy.psrwaveh)) vehicle = policy.psrwaveh;
        if (!vehicle || _.isEmpty(vehicle)) vehicle = policy.psrwachn;

        policy_information = {
          psrwpnum: policy.psrwpnum, // Policy Number
          vehicle: vehicle, // Vehicle Number / Chassis Number
          main_driver: main_driver && !_.isEmpty(main_driver) ? main_driver.psrwmbnm : "",
          policy_holder: policy_holder && !_.isEmpty(policy_holder) ? policy_holder.psrwmbnm : "",
        }
      }
    }
    return resolve({ header_balances, header_information, policy_information });
  })
}

function calculate_statistic(account_number, type) {
  return new Promise(async (resolve, reject) => {
    let from_date = new Date();
    from_date.setHours(0, 0, 0, 0);
    let to_date = new Date(from_date);
    to_date.setHours(23, 59, 59, 999);

    if (type == 'M') {
      // Month to Date
      from_date.setDate(1);
    } else if (type == "Y") {
      from_date.setDate(1);
      from_date.setMonth(0);
      // Year to Date
    } else {
      // Life to Date
      from_date = null;
    }

    // Get TC by Transaction Type
    let earning_tcs = await pstrnscd.findAll({
      where: {
        pstrntyp: "ERN"
      }, raw: true
    });

    let earning_arr = [];
    for (var i = 0; i < earning_tcs.length; i++) {
      let obj = earning_tcs[i];
      earning_arr.push(obj.pstrnscd)
    }

    let redp_tcs = await pstrnscd.findAll({
      where: {
        pstrntyp: "RDM"
      }, raw: true
    });
    let redp_arr = [];
    for (var i = 0; i < redp_tcs.length; i++) {
      let obj = redp_tcs[i];
      redp_arr.push(obj.pstrnscd)
    }

    let exp_tcs = await pstrnscd.findAll({
      where: {
        pstrntyp: "EXP"
      }, raw: true
    });
    let exp_arr = [];
    for (var i = 0; i < exp_tcs.length; i++) {
      let obj = exp_tcs[i];
      exp_arr.push(obj.pstrnscd)
    }

    let adj_tcs = await pstrnscd.findAll({
      where: {
        pstrntyp: "ADJ"
      }, raw: true
    });
    let adj_arr = [];
    for (var i = 0; i < adj_tcs.length; i++) {
      let obj = adj_tcs[i];
      adj_arr.push(obj.pstrnscd)
    }

    let earning_option = {
      psrwaccn: account_number,
      pstrxsts: "C",
      pstrxtcd: earning_arr,
      pstrxdat: {
        [Op.lte]: to_date
      }
    }

    let redemption_option = {
      psrwaccn: account_number,
      pstrxsts: "C",
      pstrxtcd: redp_arr,
      pstrxdat: {
        [Op.lte]: to_date
      }
    }

    let expiry_option = {
      psrwaccn: account_number,
      pstrxsts: "C",
      pstrxtcd: exp_arr,
      pstrxdat: {
        [Op.lte]: to_date
      }
    }

    let adjustment_option = {
      psrwaccn: account_number,
      pstrxsts: "C",
      pstrxtcd: adj_arr,
      pstrxdat: {
        [Op.lte]: to_date
      }
    }

    if (from_date) {
      earning_option.pstrxdat = {
        [Op.and]: [
          { [Op.gte]: from_date },
          { [Op.lte]: to_date }
        ]
      }

      redemption_option.pstrxdat = {
        [Op.and]: [
          { [Op.gte]: from_date },
          { [Op.lte]: to_date }
        ]
      }

      expiry_option.pstrxdat = {
        [Op.and]: [
          { [Op.gte]: from_date },
          { [Op.lte]: to_date }
        ]
      }

      adjustment_option.pstrxdat = {
        [Op.and]: [
          { [Op.gte]: from_date },
          { [Op.lte]: to_date }
        ]
      }
    }

    // Find Transactions
    let earning = await psrwdtrx.sum("pstrxamt", {
      where: earning_option
    });
    if (earning) {
      earning = await common.formatDecimal(earning)
    } else {
      earning = 0.00;
    }

    let redemption = await psrwdtrx.sum("pstrxamt", {
      where: redemption_option
    });
    if (redemption) {
      redemption = await common.formatDecimal(redemption)
    } else {
      redemption = 0.00;
    }

    let expired = await psrwdtrx.sum("pstrxamt", {
      where: expiry_option
    });
    if (expired) {
      expired = await common.formatDecimal(expired)
    } else {
      expired = 0.00;
    }

    let adjustment = await psrwdtrx.sum("pstrxamt", {
      where: adjustment_option
    });
    if (adjustment) {
      adjustment = await common.formatDecimal(adjustment)
    } else {
      adjustment = 0.00;
    }

    return resolve({ earning: earning, redemption: redemption, expired: expired, adjustment: adjustment });
  })
}

function getMonthDescription(month) {
  return new Promise((resolve, reject) => {
    let month_desc = "";
    switch (month) {
      case 0:
        month_desc = "Jan";
        break;
      case 1:
        month_desc = "Feb";
        break;
      case 2:
        month_desc = "Mar";
        break;
      case 3:
        month_desc = "Apr";
        break;
      case 4:
        month_desc = "May";
        break;
      case 5:
        month_desc = "Jun";
        break;
      case 6:
        month_desc = "Jul";
        break;
      case 7:
        month_desc = "Aug";
        break;
      case 8:
        month_desc = "Sep";
        break;
      case 9:
        month_desc = "Oct";
        break;
      case 10:
        month_desc = "Nov";
        break;
      case 11:
        month_desc = "Dec";
        break;
    }

    return resolve(month_desc);
  })
}