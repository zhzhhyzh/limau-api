// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const psrwdpfl = db.psrwdpfl;
const psrwdacn = db.psrwdacn;
const psrwprdp = db.psrwprdp;
const psrwdpol = db.psrwdpol;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");

// Input Validation
// const validatePrconvpfInput = require('../validation/prconvpf-validation');

exports.findOne = async (req, res) => {
  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  if (!req.query.psrwaprd) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    await psrwdacn
      .findOne({
        where: {
          psrwpoid: req.query.id,
          psrwaprd: req.query.psrwaprd,
        },
        raw: true,
      })
      .then(async (acc) => {
        if (acc) {
          let pfl = await psrwdpfl.findAll({ where: { psrwaccn: acc.psrwaccn }, raw: true })
          pfl.sort(compare);

          if (acc.psrwaprd == "UC") {
            for (var i = 0; i < pfl.length; i++) {
              if (i == 0 || i == 1 || i == 2) {
                pfl[i].avgODPPaid = 0;
                pfl[i].avgDaysPaid = 0;
                pfl[i].avgLuc = 0;
                pfl[i].avgNetLuc = 0;
                pfl[i].ucEarned = 0;
              } else {
                pfl[i].avgDaysPaid =
                  (pfl[i - 3].pspflpdy +
                    pfl[i - 2].pspflpdy +
                    pfl[i - 1].pspflpdy) /
                  3;
                pfl[i].avgLuc =
                  (pfl[i - 3].pspflldy +
                    pfl[i - 2].pspflldy +
                    pfl[i - 1].pspflldy) /
                  3;
                pfl[i].avgNetLuc =
                  (pfl[i - 3].pspflldy +
                    pfl[i - 2].pspflldy +
                    pfl[i - 1].pspflldy) /
                  3 -
                  pfl[i].pspfladc;
                pfl[i].avgODPPaid =
                  (pfl[i - 3].pspflppd +
                    pfl[i - 2].pspflppd +
                    pfl[i - 1].pspflppd) /
                  3;

                // avg net / avg days * avg paid
                pfl[i].ucEarned =
                  ((((pfl[i - 3].pspflldy +
                    pfl[i - 2].pspflldy +
                    pfl[i - 1].pspflldy) /
                    3 -
                    pfl[i].pspfladc) /
                    ((pfl[i - 3].pspflpdy +
                      pfl[i - 2].pspflpdy +
                      pfl[i - 1].pspflpdy) /
                      3)) *
                    (pfl[i - 3].pspflppd +
                      pfl[i - 2].pspflppd +
                      pfl[i - 1].pspflppd)) /
                  3;
              }
            }
          } else if (acc.psrwaprd == "DC") {
            for (var i = 0; i < pfl.length; i++) {
              let product = await psrwprdp.findOne({
                where: { psprdcde: acc.psrwaprd },
                raw: true,
                attributes: ["psprddsp"],
              });
              pfl[i].psprddsp = product.psprddsp;
              if (i == 0 || i == 1 || i == 2) {
                pfl[i].avgDaysPaid = 0;
                pfl[i].avgLuc = 0;
                pfl[i].avgNetLuc = 0;
                pfl[i].avgODPPaid = 0;
                pfl[i].avgScore = 0;
                pfl[i].dcEarned = 0

              } else {
                pfl[i].avgDaysPaid =
                  (pfl[i - 3].pspflpdy +
                    pfl[i - 2].pspflpdy +
                    pfl[i - 1].pspflpdy) /
                  3;
                pfl[i].avgLuc =
                  (pfl[i - 3].pspflldy +
                    pfl[i - 2].pspflldy +
                    pfl[i - 1].pspflldy) /
                  3;
                pfl[i].avgNetLuc =
                  (pfl[i - 3].pspflldy +
                    pfl[i - 2].pspflldy +
                    pfl[i - 1].pspflldy) /
                  3 -
                  pfl[i].pspfladc;
                pfl[i].avgODPPaid =
                  (pfl[i - 3].pspflppd +
                    pfl[i - 2].pspflppd +
                    pfl[i - 1].pspflppd) /
                  3;
                pfl[i].avgODPPaid =
                  (pfl[i - 3].pspflppd +
                    pfl[i - 2].pspflppd +
                    pfl[i - 1].pspflppd) /
                  3;
                pfl[i].avgScore =
                  (pfl[i - 3].pspfldsc +
                    pfl[i - 2].pspfldsc +
                    pfl[i - 1].pspfldsc) /
                  3;
                // avg paid * dc%
                pfl[i].dcEarned = (pfl[i - 3].pspflppd +
                  pfl[i - 2].pspflppd +
                  pfl[i - 1].pspflppd) /
                  3 * pfl[i].psprddsp;
              }
            }
          } else if (acc.psrwaprd == "SC") {
            for (var i = 0; i < pfl.length; i++) {
              let product = await psrwprdp.findOne({
                where: { psprdcde: acc.psrwaprd },
                raw: true,
                attributes: ["psprdaws", "psprdscp"],
              });
              pfl[i].psprdaws = product.psprdaws;

              if (i == 0 || i == 1 || i == 2) {
                pfl[i].avgDaysPaid = 0;
                pfl[i].avgLuc = 0;
                pfl[i].avgNetLuc = 0;
                pfl[i].avgODPPaid = 0;

                pfl[i].avrSteps = 0;
              } else {
                pfl[i].avgDaysPaid =
                  (pfl[i - 3].pspflpdy +
                    pfl[i - 2].pspflpdy +
                    pfl[i - 1].pspflpdy) /
                  3;
                pfl[i].avgLuc =
                  (pfl[i - 3].pspflldy +
                    pfl[i - 2].pspflldy +
                    pfl[i - 1].pspflldy) /
                  3;
                pfl[i].avgNetLuc =
                  (pfl[i - 3].pspflldy +
                    pfl[i - 2].pspflldy +
                    pfl[i - 1].pspflldy) /
                  3 -
                  pfl[i].pspfladc;
                pfl[i].avgODPPaid =
                  (pfl[i - 3].pspflppd +
                    pfl[i - 2].pspflppd +
                    pfl[i - 1].pspflppd) /
                  3;

                pfl[i].avrSteps =
                  (pfl[i - 3].psprdaws +
                    pfl[i - 2].psprdaws +
                    pfl[i - 1].psprdaws) /
                  3;
              }
            }
          } else if (acc.psrwaprd == "FC") {
            for (var i = 0; i < pfl.length; i++) {
              let startDate = new Date();
              startDate.setFullYear(pfl[i].pspflpyr);
              startDate.setMonth(pfl[i].pspflpmn - 1);
              startDate.setDate(1);
              startDate.setHours(0, 0, 0, 0);

              let endDate = startDate;
              endDate.setMonth(endDate.getMonth() + 1);
              endDate.setDate(0);
              endDate.setHours(23, 59, 59, 999);

              let transactions = await psrwdtrx.findAll({
                where: {
                  psrwaccn: req.query.id,
                  pstrxdat: {
                    [Op.gte]: startDate,
                    [Op.lte]: endDate,
                  },
                  pstrxtcd: ["11", "12"],
                },
                raw: true,
                attributes: ["pstrxtcd"],
              });
              let active = 0;
              let followUp = 0;
              for (var j = 0; j < transactions.length; j++) {
                if (transactions[i].pstrxtcd === "11") {
                  followUp++;
                } else if (transactions[i].pstrxtcd === "12") {
                  active++;
                }
              }

              pfl[i].totalFc = active + followUp;
              pfl[i].fcActive = active;
              pfl[i].fcFollowUp = followUp;
            }
          }

        } else return returnError(
          req, 500, "NORECORDFOUND", res
        );
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.detail = async (req, res) => {
  let policy_id = req.query.psrwpoid ? req.query.psrwpoid : "";
  // let type = req.query.type ? req.query.type : "";
  let year = req.query.year ? req.query.year : new Date().getFullYear();

  let policy = await psrwdpol.findOne({
    where: {
      psrwpoid: policy_id
    }, raw: true, attributes: ['psrwpoid', 'psrwpref']
  });

  if (policy) {
    let from_date = new Date();
    from_date.setDate(1);
    from_date.setMonth(0);
    from_date.setFullYear(year);
    from_date.setHours(0, 0, 0, 0);

    let convertedYear = parseInt(year);
    let to_date = new Date(from_date);
    to_date.setFullYear(convertedYear + 1);
    to_date.setDate(to_date.getDate() - 1);
    to_date.setHours(23, 59, 59, 999);

    // Get Accounts
    // let account = await psrwdacn.findOne({
    //   where: {
    //     psrwpoid: policy_id,
    //     psrwaprd: type
    //   }, raw: true
    // });
    // if (!account) return returnError(req, 500, "NORECORDFOUND", res);

    // Get Profiling
    let profiles = await psrwdpfl.findAll({
      where: {
        psrwpref: policy.psrwpref,
        pspflpdt: {
          [Op.and]: [
            { [Op.gte]: from_date },
            { [Op.lte]: to_date }
          ]
        }
      }, raw: true, order: [['pspflpmn', 'asc']]
    });

    let newRows = [];
    for (var i = 0; i < profiles.length; i++) {
      let obj = profiles[i];
      let month = await getMonthDescription(obj.pspflpmn)
      obj.pspflpmn = month + " " + String(from_date.getFullYear()).slice(-2);
      obj.pspflpdt = await common.formatDateTime(obj.pspflpdt, "", "DD/MM/YYYY");

      obj.pspflldy = await common.format_number(obj.pspflldy, true);
      obj.pspfladp = await common.format_number(obj.pspfladp);
      obj.pspflala = await common.format_number(obj.pspflala);
      obj.pspflaln = await common.format_number(obj.pspflaln);
      obj.pspflpmt = await common.format_number(obj.pspflpmt);
      obj.pspflppd = await common.format_number(obj.pspflppd);
      obj.pspflapa = await common.format_number(obj.pspflapa);
      obj.pspfllen = await common.format_number(obj.pspfllen);
      obj.pspfldse = await common.format_number(obj.pspfldse);

      obj.pspflast = await common.format_number(obj.pspflast, true);
      obj.pspflacs = await common.format_number(obj.pspflacs, true);
      obj.pspflste = await common.format_number(obj.pspflste);

      newRows.push(obj);
    }
    return returnSuccess(200, { total: newRows.length, data: newRows }, res);
  } else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.update_payment = async (req, res) => {
  let policy_number = req.body.policy_number ? req.body.policy_number : "";
  let payment_date = req.body.payment_date ? req.body.payment_date : "";
  let payment_amount = req.body.payment_amount ? req.body.payment_amount : 0;
  let days_paid = req.body.days_paid ? req.body.days_paid : 0;

  // Find The Policy Information
  let policy = await psrwdpol.findOne({
    where: {
      psrwpnum: policy_number
    }, raw: true
  });

  if (!policy || _.isEmpty(policy)) {
    // Create
  } else {
    // Find The profiling Record
    let start_date = new Date(payment_date);
    start_date.setDate(1);
    start_date.setHours(0, 0, 0, 0);
    let end_date = new Date(start_date);
    end_date.setMonth(end_date.getMonth() + 1);
    end_date.setDate(end_date.getDate() - 1);
    end_date.setHours(23, 59, 59, 999);
    let prev_date = new Date(start_date);
    prev_date.setDate(-1);
    prev_date.setHours(23, 59, 59, 999);

    let profile = await psrwdpfl.findOne({
      where: {
        psrwpref: policy.psrwpref,
        pspflpdt: {
          [Op.and]: [
            { [Op.gte]: start_date },
            { [Op.lte]: end_date }
          ]
        }
      }, raw: true
    });

    if (profile) {
      // Find Past 3 Months
      let past_records = await psrwdpfl.findAll({
        where: {
          psrwpref: policy.psrwpref,
          pspflpdt: {
            [Op.lte]: prev_date
          }
        }, raw: true, limit: 3, order: [['createdAt', 'desc']]
      });
      let three_months = false;
      if (past_records.length > 2) three_months = true;

      if (three_months) {
        // Calculate Average
        let average_premium = 0;
        let average_days_paid = 0;
        for (var i = 0; i < past_records.length; i++) {
          let obj = past_records[i];
          average_premium = average_premium + obj.pspflppd;
          average_days_paid = average_days_paid + obj.pspflpdy;
        }
      }

      // Update Premium Paid & Days Paid / Average
      await psrwdpfl.update({
        pspflppd: payment_amount, // Premium Paid
        pspflpdy: days_paid, // Days Paid
        pspflapa: average_premium,
        pspfladp: average_days_paid
      }, {
        where: {
          id: profile.id
        }
      }).then(() => {
        return returnSuccessMessage(req, 200, "RECORDUPDATED", res)
      }).catch(err => {
        console.log("Error Updating UC Profile", err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      })
    } else return returnError(req, 500, "NORECORDFOUND", res);
  }
}

exports.complete_payment = async (req, res) => {
  let policy_number = req.body.policy_number ? req.body.policy_number : "";
  let old_policy_number = req.body.old_policy_number ? req.body.old_policy_number : ""; // Possible
  let effective_date = req.body.effective_date ? req.body.effective_date : "";
  let expiry_date = req.body.expiry_date ? req.body.expiry_date : "";
  let payment_amount = req.body.payment_amount ? req.body.payment_amount : 0;
  let premium_amount = req.body.premium_amount ? req.body.premium_amount : 0;
  let payment_scheme = req.body.payment_scheme ? req.body.payment_scheme : "";
  let payment_type = req.body.payment_type ? req.body.payment_type : ""; // First Payment, Recurring Payment , Annual Payment, MISC Payment (TBD), ADD Payment (TBD)
  let payment_date = req.body.payment_date ? req.body.payment_date : "";

  let start_date = new Date(effective_date);
  start_date.setHours(0, 0, 0, 0);
  let end_date = new Date(expiry_date);
  end_date.setHours(0, 0, 0, 0);
  payment_date = new Date(payment_date);

  let policy = await psrwdpol.findOne({
    where: {
      psrwpnum: policy_number
    }, raw: true
  });

  let payment_month = 0;
  let days_difference = (payment_date - start_date) / (1000 * 60 * 60 * 24);
  if (days_difference < 0) {
    // Subsequent Payment
    if (!policy) return returnError(req, 500, "NORECORDFOUND", res);
    let premium_month = payment_date.getMonth() + 1

    let profiling = await psrwdpfl.findOne({
      where: {
        psrwpref: psrwpref,
        pspflpmn: premium_month
      }, raw: true
    });

    let late_payment = payment_date.getTime() > new Date(profiling.pspflsfd).getTime() ? true : false;
    if (!late_payment)
      days_difference = (new Date(profiling.pspflstd).getTime() - payment_date.getTime()) / (1000 * 60 * 60 * 24);
    else
      days_difference = (new Date(profiling.pspflstd).getTime() - new Date(profiling.pspflsfd).getTime()) / (1000 * 60 * 60 * 24);

    if (profiling) {
      // Update Payment Records
      await psrwdpfl.update({
        pspflpdy: days_difference,
        pspflppd: payment_amount,
      }, {
        id: profiling.id
      });
      payment_month = premium_month;
    } return returnError(req, 500, "METHODUNAVAILABLE", res);
    // else {
    //   // Get Next Payment Date
    //   profiling = await psrwdpfl.findAll({
    //     where: {
    //       psrwpref: psrwpref,
    //     }, raw: true, order: [['createdAt', 'desc']], limit: 1
    //   });
    //   if (profiling) {
    //     // Create new Profiling Record

    //   } else {
    //     console.log("No Profiling at all, What to do?");
    //     return returnError(req, 500, "UNEXPECTEDERROR", res);
    //   }
    //   // Create Whole Year Records
    //   start_date = new Date(effective_date);
    //   end_date = new Date(expiry_date);
    //   // Get Days Difference
    //   days_difference = Math.abs(expiry_date - effective_date) / (1000 * 60 * 60 * 24);

    //   do {
    //     // Check Current Months How Many Days
    //     let tempDate = new Date(start_date);
    //     tempDate.setMonth(tempDate.getMonth() + 1);
    //     tempDate.setDate(tempDate.getDate() - 1);

    //     // How Many Days For this Statement Month?
    //     let days_left = tempDate.getTime() - start_date.getTime();
    //     days_left = days_left / (1000 * 60 * 60 * 24);

    //     await psrwdpfl.create({

    //     })

    //     days_difference = days_difference - days_left;
    //   } while (days_difference > 0);
    // }
  } else {
    // First Payment
    let counter = 0;
    do {
      let today = new Date(start_date);
      let month_end = new Date(today);
      month_end.setMonth(month_end.getMonth() + 1);
      month_end.setDate(month_end.getDate() - 1);

      let diff = month_end.getDate() - today.getDate() + 1;

      await psrwdpfl.create({
        psrwpref: policy.psrwpref,
        psrwmuid: policy.psrwmuid,
        pspflpdt: payment_scheme == 'Yearly' ? payment_date : i == 0 ? payment_date : null,
        pspflpmn: counter + 1,
        pspflpmt: premium_amount,
        pspflpdy: payment_scheme == 'Yearly' ? diff : counter == 0 ? diff : 0,
        pspflppd: payment_scheme == 'Yearly' ? (payment_amount / 12) : i == 0 ? payment_amount : 0,
      });
      counter++;
      start_date.setMonth(start_date.getMonth() + 1);
    } while (end_date.getTime() > start_date.getTime())
  }

  // Calculate Average
  await rewards_common.calculateAverage(policy_number, payment_month, payment_month > 0 ? true : false).then(() => {
    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
  }).catch(err => {
    console.log("Update Average error. Will Process at EOD", err);
    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
  })
}

function compare(a, b) {
  if (a.pspflpyr < b.pspflpyr) {
    return -1;
  } else if (a.pspflpyr > b.pspflpyr) {
    return 1;
  } else {
    if (a.pspflpmt < b.pspflpmt) {
      return -1;
    } else {
      return 1;
    }
  }
  return 0;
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