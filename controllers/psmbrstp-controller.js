// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const psmbrstp = db.psmbrstp;
const psrwprdp = db.psrwprdp;

// Common Function
const Op = db.Sequelize.Op;
const sequelize = db.Sequelize;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");

exports.step_history_chart = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  if (!req.user.psmbruid || _.isEmpty("" + req.user.psmbruid)) { return returnError(req, 500, "RECORDIDISREQUIRED", res); }
  else {
    option.psmbruid = req.user.psmbruid;
  }

  let start_date = req.query.start_date ? req.query.start_date : "";
  let end_date = req.query.end_date ? req.query.end_date : "";

  if (!start_date || _.isEmpty('' + start_date)) return returnError(req, 400, { start_date: "FIELDISREQUIRED" }, res);
  if (!end_date || _.isEmpty('' + end_date)) return returnError(req, 400, { end_date: "FIELDISREQUIRED" }, res);

  if (start_date && !_.isEmpty("" + start_date)) {
    let startDate = new Date(start_date);
    startDate.setHours(0, 0, 0, 0);
    if (end_date && !_.isEmpty("" + end_date)) {
      let endDate = new Date(end_date);
      endDate.setHours(23, 59, 59, 999);

      option.psmbrsdt = {
        [Op.and]: [{ [Op.gte]: startDate }, { [Op.lte]: endDate }],
      };
    } else {
      option.psmbrsdt = { [Op.gte]: startDate };
    }
  } else if (end_date && !_.isEmpty("" + end_date)) {
    let endDate = new Date(end_date);
    endDate.setHours(23, 59, 59, 999);

    option.psmbrsdt = {
      [Op.and]: [{ [Op.lte]: endDate }],
    };
  }

  const { count, rows } = await psmbrstp.findAndCountAll({
    where: option,
    raw: true,
    limit: parseInt(limit),
    offset: from,
    attributes: ["psmbruid", "psmbrsdt", "psmbrstp", "psmbrlsd"],
    order: [["psmbrsdt", "asc"]],
  });

  let data = [];
  if (rows.length > 0) {
    const result = removeDuplicatesData(rows);

    for (var i = 0; i < result.length; i++) {
      let step = result[i];
      step.psmbrstp = await common.format_number(step.psmbrstp, true);
      data.push(step);
    }

    //Get Today Steps
    let filterStart = new Date();
    filterStart.setHours(0, 0, 0, 0);
    let filterEnd = new Date();
    filterEnd.setHours(23, 59, 59, 999);

    let todayStepsRecord = await psmbrstp.findAll({
      where: {
        psmbruid: req.user.psmbruid,
        psmbrsdt: {
          [Op.between]: [filterStart, filterEnd]
        },
      },
      order: [["psmbrlsd", "desc"]],
      raw: true
    });
    
    const filteredTodayStepsRecord = removeDuplicatesData(todayStepsRecord);
    
    let todaySteps = 0;
    if (filteredTodayStepsRecord && filteredTodayStepsRecord.length > 0) {
      todaySteps = filteredTodayStepsRecord[0].psmbrstp;
    } else {
      todaySteps = 0;
    }

    //Accumulated Steps
    let currentMonthStart = new Date();
    currentMonthStart.setDate(1);
    currentMonthStart.setHours(0, 0, 0, 0);
    let currentMonthEnd = new Date();
    let currentMonthStepsRecord = await psmbrstp.findAll({
      where: {
        psmbruid: req.user.psmbruid,
        psmbrsdt: {
          [Op.between]: [currentMonthStart, currentMonthEnd]
        },
      },
      order: [["psmbrsdt", "asc"]],
      raw: true
    });

    const filteredCurrentMonthStepsRecord = removeDuplicatesData(currentMonthStepsRecord);
    let averageCurrentMonthSteps = 0;
    if (filteredCurrentMonthStepsRecord && filteredCurrentMonthStepsRecord.length > 0) {
      let totalSteps = 0;
      for (var i = 0; i < filteredCurrentMonthStepsRecord.length; i++) {
        let currentObj = filteredCurrentMonthStepsRecord[i];
        totalSteps = totalSteps + currentObj.psmbrstp;
      }

      averageCurrentMonthSteps = totalSteps / filteredCurrentMonthStepsRecord.length;
    }

    let lastMonthStart = new Date();
    let lastMonthEnd = new Date();
    lastMonthStart.setMonth(lastMonthStart.getMonth() - 1);
    lastMonthStart.setDate(1);
    lastMonthStart.setHours(0, 0, 0, 0);

    lastMonthEnd.setMonth(lastMonthEnd.getMonth());
    lastMonthEnd.setDate(0);
    lastMonthEnd.setHours(23, 59, 59, 999);

    let lastMonthStepsRecord = await psmbrstp.findAll({
      where: {
        psmbruid: req.user.psmbruid,
        psmbrsdt: {
          [Op.between]: [lastMonthStart, lastMonthEnd]
        },
      },
      order: [["psmbrsdt", "asc"]],
      raw: true
    });

    const filteredLastMonthStepsRecord = removeDuplicatesData(lastMonthStepsRecord);

    let averageLastMonthSteps = 0;
    if (filteredLastMonthStepsRecord && filteredLastMonthStepsRecord.length > 0) {
      let totalSteps = 0;

      for (var i = 0; i < filteredLastMonthStepsRecord.length; i++) {
        let lastMonthObj = filteredLastMonthStepsRecord[i];
        totalSteps = totalSteps + lastMonthObj.psmbrstp;
      }
      averageLastMonthSteps = totalSteps / filteredLastMonthStepsRecord.length;
    }
    let accumulatedSteps = 0;
    accumulatedSteps = Math.floor(averageCurrentMonthSteps + averageLastMonthSteps);

    // Targeted Steps
    let targetedStepsRecord = await psrwprdp.findOne({
      where: {
        psprdcde: "SC",
      }, attributes: ["psprdaws"], raw: true
    });
    let targetedSteps = 0;
    if (targetedStepsRecord) {
      targetedSteps = targetedStepsRecord.psprdaws;
    } else {
      targetedSteps = 0;
    }

    let extraDataObj = {
      todayStep: await common.format_number(todaySteps, true),
      accStep: await common.format_number(accumulatedSteps, true),
      targetedStep: await common.format_number(targetedSteps, true)
    }
    return returnSuccess(200, { total: count, data: data, extraData: extraDataObj }, res);
  } else {
    return returnSuccess(200, {
      total: 0, data: [], extraData: {
        todayStep: 0,
        accStep: 0,
        targetedStep: 0
      }
    }, res);
  }
};

exports.step_history_list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  if (!req.user.psmbruid || _.isEmpty("" + req.user.psmbruid)) { return returnError(req, 500, "RECORDIDISREQUIRED", res); }
  else {
    option.psmbruid = req.user.psmbruid;
  }

  const { count, rows } = await psmbrstp.findAndCountAll({
    where: option,
    raw: true,
    limit: parseInt(limit),
    offset: from,
    attributes: ["psmbruid", "psmbrsdt", "psmbrstp", "psmbrlsd"],
    order: [["psmbrsdt", "desc"]],
  });

  if (rows.length < 1) return returnSuccess(200, { total: 0, data: [] }, res);

  const result = removeDuplicatesData(rows);

  let data = [];
  for (var i = 0; i < result.length; i++) {
    let step = result[i];
    step.psmbrstp = await common.format_number(step.psmbrstp, true);
    data.push(step);
  }

  return returnSuccess(200, { total: result.length, data: result }, res);
};

function removeDuplicatesData(dataArrayObj) {
  const latest = new Map();

  dataArrayObj.forEach(record => {
    const key = `${record.psmbruid}_${record.psmbrsdt}`;
    const currentSyncDate = new Date(record.psmbrlsd);

    if (!latest.has(key) || currentSyncDate > new Date(latest.get(key).psmbrlsd)) {
      latest.set(key, record);
    }
  });

  return Array.from(latest.values());
}