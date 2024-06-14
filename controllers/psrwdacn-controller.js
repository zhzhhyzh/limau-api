// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const psrwdacn = db.psrwdacn;
const psrwprdp = db.psrwprdp;
const psrwdtrx = db.psrwdtrx;
const pstrnscd = db.pstrnscd;
const psrwdpol = db.psrwdpol;
const psrwdmbr = db.psrwdmbr;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const rewardsCommon = require("../common/rewards-common");

// Input Validation
const validatePsrwdacnInput = require("../validation/psrwdacn-validation");

exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  if (!_.isEmpty(req.query.psrwmuid)) {
    option.psrwmuid = req.query.psrwmuid;
  }
  if (!_.isEmpty(req.query.psrwpoid)) {
    option.psrwpoid = req.query.psrwpoid;
  }
  if (!_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        { psrwaccn: { [Op.like]: "%" + req.query.search + "%" } },
        { psrwaccn: req.query.search },
        { psrwaprd: { [Op.like]: "%" + req.query.search + "%" } },
        { psrwaprd: req.query.search },
      ],
    };
  }
  const { count, rows } = await psrwdacn.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [["createdAt", "ASC"]],
    where: option,
    raw: true,
    attributes: [
      ["psrwaccn", "id"],
      "psrwmuid",
      "psrwpoid",
      "psrwaccn",
      "psrwactp",
      "psrwaprd",
      "psrwacbl",
      "psrwacup",
      "psrwasts",
      "psrwastd",
      "psrwacbc",
      "psrwacbn",
    ],
  });

  let newRows = [];
  let cashable_balance = 0.00;
  let nonCashable_balance = 0.00;
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    // Calculate Balance
    let balance = await rewardsCommon.calculate_balance(obj, true);
    obj.psrwacbl = await common.format_number(balance, false);

    if (!_.isEmpty(obj.psrwactp)) {
      let ractyp = await common.retrieveSpecificGenCodes(
        "RACTYP",
        obj.psrwactp
      );
      obj.psrwactpdsc = ractyp.prgedesc ? ractyp.prgedesc : "";
    }
    if (!_.isEmpty(obj.psrwasts)) {
      let sts = await common.retrieveSpecificGenCodes("STATUS", obj.psrwasts);
      obj.psrwastsdsc = sts.prgedesc ? sts.prgedesc : "";
    }

    if (!_.isEmpty(obj.psrwaprd)) {
      let prd = await psrwprdp.findOne({
        where: { psprdcde: obj.psrwaprd },
        raw: true,
        attributes: ["psprddsc", "psprdccr", "psprdcid"],
      });
      if (prd) {
        obj.psrwaprddsc = prd.psprddsc ? prd.psprddsc : "";
        obj.psprdccr = prd.psprdccr ? prd.psprdccr : "";

        if (prd.psprdcid == 'Y') cashable_balance = cashable_balance + balance;
        else nonCashable_balance = nonCashable_balance + balance;
      }
    }

    // obj.psrwacbl = await common.format_number(obj.psrwacbl, false);


    // obj.cashable = await common.format_number(obj.cashable)
    // obj.nonCashable = await common.format_number(obj.nonCashable)

    newRows.push(obj);
  }

  let mbr = await psrwdmbr.findOne({
    where: { psrwmuid: req.query.psrwmuid },
    raw: true,
    attributes: ["psrwmbnm", "psrwmphn", "psrwmeml"],
  });

  let psrwmbnm = "";
  let psrwmphn = "";
  let psrwmeml = "";
  if (mbr) {
    psrwmbnm = mbr.psrwmbnm;
    psrwmphn = mbr.psrwmphn;
    psrwmeml = mbr.psrwmeml;
  }

  // let policy = await psrwdpol.findOne({
  //   where: { psrwpoid: req.query.psrwpoid },
  //   raw: true,
  //   attributes: ["psrwaveh", "psrwptyp", "psrwhoid"],
  // });

  // let psrwptypdsc = "";
  // if (policy && policy.psrwptyp) {
  //   let rwptyp = await common.retrieveSpecificGenCodes(
  //     req,
  //     "POLTYPE",
  //     policy.psrwptyp
  //   );
  //   psrwptypdsc = rwptyp.prgedesc ? rwptyp.prgedesc : "";
  // }

  // let psrwhoiddsc = "";

  // if (policy && policy.psrwhoid) {
  //   let policyHolder = await psrwdmbr.findOne({
  //     where: { psrwmuid: policy.psrwhoid },
  //     raw: true,
  //     attributes: ["psrwmbnm"],
  //   });

  //   if (policyHolder && policyHolder.psrwmbnm) {
  //     psrwhoiddsc = policyHolder.psrwmbnm;
  //   }
  // }

  // let totalCashable = newRows.reduce((accumulator, object) => {
  //   return accumulator + object.psrwacbc;
  // }, 0);
  // let totalNonCashable = newRows.reduce((accumulator, object) => {
  //   return accumulator + object.psrwacbn;
  // }, 0);

  totalCashable = await common.format_number(cashable_balance, false);
  totalNonCashable = await common.format_number(nonCashable_balance, false);

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: {
          totalCashable,
          totalNonCashable,
          rows: newRows,
          psrwmbnm,
          psrwmphn,
          psrwmeml,
          // psrwptypdsc,
          // psrwhoiddsc,
          // psrwaveh: policy ? policy.psrwaveh : "",
        },
        extra: { file: "psrwdacn", key: ["psrwmuid"] },
      },
      res
    );
  else
    return returnSuccess(
      200,
      {
        total: 0,
        data: {
          totalCashable,
          totalNonCashable,
          rows: [],
          psrwmbnm,
          psrwptypdsc,
          psrwaveh: policy ? policy.psrwaveh : "",
          psrwhoiddsc,
        },
      },
      res
    );
};

exports.findOne = async (req, res) => {
  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    await psrwdacn
      .findOne({
        where: {
          psrwaccn: req.query.id,
        },
        raw: true,
      })
      .then(async (acn) => {
        if (acn) {
          if (!_.isEmpty(acn.psrwactp)) {
            let ractyp = await common.retrieveSpecificGenCodes(
              "RACTYP",
              acn.psrwactp
            );
            acn.psrwactpdsc = ractyp.prgedesc ? ractyp.prgedesc : "";
          }
          if (!_.isEmpty(acn.psrwasts)) {
            let sts = await common.retrieveSpecificGenCodes(
              "STATUS",
              acn.psrwasts
            );
            acn.psrwastsdsc = sts.prgedesc ? sts.prgedesc : "";
          }
          if (!_.isEmpty(acn.psrwaprd)) {
            let prd = await psrwprdp.findOne({
              where: { psprdcde: acn.psrwaprd },
              raw: true,
              attributes: ["psprddsc", "psprdccr"],
            });
            if (prd) {
              acn.psrwaprddsc = prd.psprddsc ? prd.psprddsc : "";
              acn.psprdccr = prd.psprdccr ? prd.psprdccr : "";
              if (!_.isEmpty(prd.psprdccr)) {
                let ccr = await common.retrieveSpecificGenCodes(
                  "PRDCCR",
                  acn.psprdccr
                );
                acn.psprdccrdsc = ccr.prgedesc ? ccr.prgedesc : "";
              }
            }
          }

          // Statistics
          let ytdTrx = await getTransactions("Y");
          let mtdTrx = await getTransactions("M");
          let ltdTrx = await getTransactions("L");

          let ytdTrxEarning = 0,
            ytdTrxRedemption = 0,
            mtdTrxEarning = 0,
            mtdTrxRedemption = 0,
            ltdTrxEarning = 0,
            ltdTrxRedemption = 0;

          for (var i = 0; i < ytdTrx.length; i++) {
            let trnscd = await pstrnscd.findOne({
              where: { pstrnscd: ytdTrx[i].pstrxtcd },
              raw: true,
              attributes: ["pstrndcr"],
            });
            if (trnscd === "C") ytdTrxEarning += ytdTrx[i].pstrxamt;
            if (trnscd === "D") ytdTrxRedemption += ytdTrx[i].pstrxamt;
          }
          for (var i = 0; i < mtdTrx.length; i++) {
            let trnscd = await pstrnscd.findOne({
              where: { pstrnscd: mtdTrx[i].pstrxtcd },
              raw: true,
              attributes: ["pstrndcr"],
            });
            if (trnscd === "C") mtdTrxEarning += mtdTrx[i].pstrxamt;
            if (trnscd === "D") mtdTrxRedemption += mtdTrx[i].pstrxamt;
          }
          for (var i = 0; i < ltdTrx.length; i++) {
            let trnscd = await pstrnscd.findOne({
              where: { pstrnscd: ltdTrx[i].pstrxtcd },
              raw: true,
              attributes: ["pstrndcr"],
            });
            if (trnscd === "C") ltdTrxEarning += ltdTrx[i].pstrxamt;
            if (trnscd === "D") ltdTrxRedemption += ltdTrx[i].pstrxamt;
          }

          acn.ytdTrxEarning = await common.format_number(ytdTrxEarning, false);
          acn.ytdTrxRedemption = await common.format_number(ytdTrxRedemption, false);
          acn.mtdTrxEarning = await common.format_number(mtdTrxEarning, false);
          acn.mtdTrxRedemption = await common.format_number(mtdTrxRedemption, false);
          acn.ltdTrxEarning = await common.format_number(ltdTrxEarning, false);
          acn.ltdTrxRedemption = await common.format_number(ltdTrxRedemption, false);
          acn.unearned = await rewardsCommon.calculate_balance(acn, false);

          return returnSuccess(200, acn, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};
exports.create = (req, res) => {
  // //Validation
  const { errors, isValid } = validatePsrwdacnInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);

  psrwdacn
    .findOne({
      where: {
        psrwaccn: req.body.psrwaccn,
      },
      raw: true,
    })
    .then(async (data) => {
      if (data) return returnError(req, 500, "RECORDEXISTS", res);

      // Validate Code
      let ddlErrors = {};
      let actyp = await common.retrieveSpecificGenCodes(
        req,
        "RACTYP",
        req.body.psrwactp
      );
      if (!actyp || _.isEmpty(actyp.prgedesc))
        ddlErrors.psrwactp = "INVALIDDATAVALUE";
      if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);

      // Retrieve Company Prefix
      let rwdacn_prefix = await common.retrieveSpecificGenCodes(
        req,
        "ACN",
        "PREFIX"
      );
      if (!rwdacn_prefix || _.isEmpty(rwdacn_prefix.prgedesc))
        rwdacn_prefix = "ACN";
      else rwdacn_prefix = rwdacn_prefix.prgedesc;
      // Retrieve Company Start Sequence
      let rwdacn_sqn = await common.retrieveSpecificGenCodes(
        req,
        "ACN",
        "SEQN"
      );
      if (!rwdacn_sqn || _.isEmpty(rwdacn_sqn.prgedesc)) rwdacn_sqn = "1000";
      else rwdacn_sqn = rwdacn_sqn.prgedesc;

      // Generate Member ID
      let next_sqn = await common.getNextRunning("ACN");
      if (!next_sqn || _.isEmpty("" + next_sqn)) next_sqn = rwdacn_sqn;
      else next_sqn = rwdacn_prefix + String(next_sqn).padStart(4, "0");

      const new_acc = {
        psrwaccn: next_sqn,
        psrwmuid: req.body.psrwmuid,
        psrwduid: req.body.psrwduid,
        psrwpuid: req.body.psrwpuid,
        psrwpoid: req.body.psrwpoid,
        psrwaveh: req.body.psrwaveh,
        psrwachn: req.body.psrwachn,
        psrwactp: req.body.psrwactp,
        psrwaprd: req.body.psrwaprd,
        psrwacbl: req.body.psrwacbl,
        psrwacup: new Date(),
        psrwasts: "A",
        psrwastd: new Date(),
        psrwacbc: req.body.psrwacbc,
        psrwacbn: req.body.psrwacbn,
        crtuser: req.user.psusrunm,
        mntuser: req.user.psusrunm,
      };

      psrwdacn
        .create(new_acc)
        .then((data) => {
          let created = data.get({ plain: true });
          common.writeMntLog(
            "psrwdacn",
            null,
            null,
            created.psrwaccn,
            "A",
            req.user.psusrunm,
            "Reward Account",
            created.psrwaccn
          );
          return returnSuccessMessage(req, 200, "RECORDCREATED", res);
        })
        .catch((err) => {
          console.log(err);
          return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};
async function getTransactions(type) {
  let startDate = new Date();
  let endDate = new Date();
  if (type === "Y") {
    startDate = new Date();
    startDate.setMonth(0);
    startDate.setDate(1);
    startDate.setHours(0, 0, 0, 0);

    endDate = startDate;
    endDate.setMonth(12);
    endDate.setDate(31);
    endDate.setHours(23, 59, 59, 999);
  } else if (type === "M") {
    startDate = new Date();
    startDate.setDate(1);
    startDate.setHours(0, 0, 0, 0);

    endDate = startDate;
    endDate.setMonth(endDate.getMonth() + 1);
    endDate.setDate(0);
    endDate.setHours(23, 59, 59, 999);
  }

  let trx = await psrwdtrx.findAll({
    where: {
      pstrxdat:
        type !== "L"
          ? {
            [Op.gte]: startDate,
            [Op.lte]: endDate,
          }
          : {},
    },
    raw: true,
    attributes: ["pstrxtcd"],
  });

  return trx;
}
