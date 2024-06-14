// Import
const db = require("../models");
const _ = require("lodash");
const async = require("async");
const sequelize = require("sequelize");

// Table File
const psnotdev = db.psnotdev;
const psnotgrp = db.psnotgrp;
const psmbrnot = db.psmbrnot;
const psmbrnts = db.psmbrnts;
const psmbrprf = db.psmbrprf;
const psnotdvh = db.psnotdvh;
const psnotimg = db.psnotimg;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const db_query = require("../common/db").sequelize;

exports.main = async (req, res) => {
  // set date range
  let obj = {};
  let today = new Date();
  let start = new Date(today);
  let end = new Date(today);

  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);

  let notiCountArr = [];

  notiCountArr.push(await notificationCount(start, end, "ADH", false, "TYPE"));
  notiCountArr.push(await notificationCount(start, end, "SCH", false, "TYPE"));
  notiCountArr.push(await notificationCount(start, end, "FAL", false, "STS"));
  notiCountArr.push(await notificationCount(start, end, "CMP", false, "STS"));
  notiCountArr.push(await notificationCount(start, end, "EML", false, "CHNL"));
  notiCountArr.push(await notificationCount(start, end, "PSH", false, "CHNL"));
  notiCountArr.push(await notificationCount(start, end, "WAP", false, "CHNL"));

  obj.notiCount = notiCountArr;
  let tempDate = new Date(start);
  let tempDate2 = new Date(start);
  let data = [];

  for (var i = 0; i < 12; i++) {
    tempDate.setHours(start.getHours() + i * 2);
    tempDate2 = new Date(tempDate);
    tempDate2.setHours(tempDate2.getHours() + 1, 59, 59, 999);

    let { sent, clicked } = await sentAndClicked(
      tempDate,
      tempDate2,
      false,
      "PSH"
    );

    data.push({
      raw: i + 1,
      unit:
        String(tempDate.getHours()).padStart(2, "0") +
        ":" +
        String(tempDate.getMinutes()).padStart(2, "0"),
      label: "Hours",
      sent,
      clicked,
    });
  }

  // Perform Sorting
  data.sort((a, b) => a.raw - b.raw);
  obj.sentAndClicked = data;

  obj.subscriberStatus = await subscriber_master();
  start = new Date(today);
  end = new Date(today);

  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);

  obj.top_5_notification = await top_5_notification(start, end, false);

  return returnSuccess(200, obj, res);
};

exports.listNotificationCount = async (req, res) => {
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

  let notiCountArr = [];

  if (report === "L") {
    notiCountArr.push(await notificationCount(start, end, "ADH", true, "TYPE"));
    notiCountArr.push(await notificationCount(start, end, "SCH", true, "TYPE"));
    notiCountArr.push(await notificationCount(start, end, "FAL", true, "STS"));
    notiCountArr.push(await notificationCount(start, end, "CMP", true, "STS"));
    notiCountArr.push(await notificationCount(start, end, "EML", true, "CHNL"));
    notiCountArr.push(
      await notificationCount(start, end, "PSH", true, "CHNL")
    );
    notiCountArr.push(
      await notificationCount(start, end, "WAP", true, "CHNL")
    );
  } else {
    notiCountArr.push(
      await notificationCount(start, end, "ADH", false, "TYPE")
    );
    notiCountArr.push(
      await notificationCount(start, end, "SCH", false, "TYPE")
    );
    notiCountArr.push(await notificationCount(start, end, "FAL", false, "STS"));
    notiCountArr.push(await notificationCount(start, end, "CMP", false, "STS"));
    notiCountArr.push(
      await notificationCount(start, end, "EML", false, "CHNL")
    );
    notiCountArr.push(
      await notificationCount(start, end, "PSH", false, "CHNL")
    );
    notiCountArr.push(
      await notificationCount(start, end, "WAP", false, "CHNL")
    );
  }

  return returnSuccess(200, { notiCount: notiCountArr }, res);
};

exports.listSentAndClicked = async (req, res) => {
  // set breakdown type
  let report = req.query.report ? req.query.report : "T";

  // let type = req.query.type ? req.query.type : "L";
  let channel = req.query.channel ? req.query.channel : "PSH";
  // set date range
  let obj = {};
  let today = new Date();
  let start = new Date(today);
  let end = new Date(today);

  // past seven days
  if (report == "S") {
    start.setHours(0, 0, 0, 0);
    end.setDate(0);
    end.setMonth(today.getMonth() + 1);
    end.setHours(23, 59, 59, 999);

    start.setDate(start.getDate() - 7);
    let tempDate = new Date(start);
    let tempDate2 = new Date(start);
    let data = [];
    for (var i = 0; i < 7; i++) {
      tempDate.setDate(start.getDate() + i);
      tempDate.setHours(0, 0, 0, 0);
      tempDate2 = new Date(tempDate);
      tempDate2.setHours(23, 59, 59, 999);

      let { sent, clicked } = await sentAndClicked(
        tempDate,
        tempDate2,
        false,
        channel
      );
      data.push({
        unit:
          _.padStart(tempDate.getDate(), 2, "0") +
          "/" +
          _.padStart(tempDate.getMonth() + 1, 2, "0"), //await formatDay(tempDate.getDay()),
        label: "Date",
        sent,
        clicked,
      });

      obj.sentAndClicked = data;
    }
  } else if (report == "M") {
    // if by month
    start.setDate(1);
    start.setMonth(today.getMonth());
    start.setHours(0, 0, 0, 0);
    end.setDate(0);
    end.setMonth(today.getMonth() + 1);
    end.setHours(23, 59, 59, 999);

    let week = [];
    let tempDate = new Date(start);
    let tempDate2 = new Date(tempDate);
    for (var i = 0; i < 4; i++) {
      tempDate.setDate(start.getDate() + i * 7);
      tempDate2.setDate(tempDate.getDate() + 6);
      tempDate2.setHours(23, 59, 59, 999);
      let { sent, clicked } = await sentAndClicked(
        tempDate,
        tempDate2,
        false,
        channel
      );
      week.push({
        unit: i + 1,
        date:
          _.padStart(tempDate.getDate(), 2, "0") +
          "/" +
          _.padStart(tempDate.getMonth() + 1, 2, "0") +
          " - " +
          _.padStart(tempDate2.getDate(), 2, "0") +
          "/" +
          _.padStart(tempDate2.getMonth() + 1, 2, "0"),
        label: "Week",
        sent,
        clicked,
      });
    }

    if (tempDate2.getTime() != end.getTime()) {
      let { sent, clicked } = await sentAndClicked(
        tempDate2,
        end,
        false,
        channel
      );
      week[3].date =
        _.padStart(tempDate.getDate(), 2, "0") +
        "/" +
        _.padStart(tempDate.getMonth() + 1, 2, "0") +
        " - " +
        _.padStart(end.getDate(), 2, "0") +
        "/" +
        _.padStart(end.getMonth() + 1, 2, "0");
      week[3].sent = week[3].sent + sent;
      week[3].clicked = week[3].clicked + clicked;
    }

    obj.sentAndClicked = week;
  } else if (report == "Y") {
    // if by year
    start.setDate(1);
    start.setMonth(0);
    start.setHours(0, 0, 0, 0);
    // end.setDate(1);
    // end.setMonth(0);
    // end.setFullYear(start.getFullYear() + 1);
    // end.setHours(0, 0, 0, 0);

    let data = [];
    for (var i = 0; i < 12; i++) {
      let tempDate = new Date(start);

      let tempDate2 = new Date(start);
      tempDate.setMonth(tempDate.getMonth() + i);
      tempDate2 = new Date(tempDate);
      tempDate2.setMonth(tempDate2.getMonth() + 1);
      tempDate2.setDate(0);
      tempDate2.setHours(23, 59, 59, 999);
      let { sent, clicked } = await sentAndClicked(
        tempDate,
        tempDate2,
        false,
        channel
      );

      data.push({
        raw: i,
        unit: await formatMonth(tempDate.getMonth()),
        label: "Month",
        sent,
        clicked,
      });
    }
    // Perform Sorting
    data.sort((a, b) => a.raw - b.raw);
    obj.sentAndClicked = data;
  } else if (report == "L") {
    // if ltd

    let data = await sentAndClicked(start, end, true, channel);

    obj.sentAndClicked = data;
  } else if (report == "T") {
    // if by hours
    start.setHours(0, 0, 0, 0);
    // end.setDate(0);
    // end.setMonth(0);
    // end.setFullYear(start.getFullYear() + 1);
    // end.setHours(23, 59, 59, 999);

    let tempDate = new Date(start);
    let tempDate2 = new Date(start);
    let data = [];

    for (var i = 0; i < 12; i++) {
      tempDate.setHours(start.getHours() + i * 2);
      tempDate2 = new Date(tempDate);
      tempDate2.setHours(tempDate2.getHours() + 1, 59, 59, 999);

      let { sent, clicked } = await sentAndClicked(
        tempDate,
        tempDate2,
        false,
        channel
      );

      data.push({
        raw: i + 1,
        unit:
          String(tempDate.getHours()).padStart(2, "0") +
          ":" +
          String(tempDate.getMinutes()).padStart(2, "0"),
        label: "Hours",
        sent,
        clicked,
      });
    }

    // Perform Sorting
    data.sort((a, b) => a.raw - b.raw);
    obj.sentAndClicked = data;
  }

  return returnSuccess(200, obj, res);
};

exports.listSubscriberStatus = async (req, res) => {
  let obj = {};

  obj.subscriberStatus = await subscriber_master();
  return returnSuccess(200, obj, res);
};

exports.listTop5 = async (req, res) => {
  // 4. top 10 visiting customers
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

  let obj = {};
  let top5 = 0;
  if (report != "L") top5 = await top_5_notification(start, end, false);
  else top5 = await top_5_notification(start, end, true);

  obj.top_5_notification = top5;
  return returnSuccess(200, obj, res);
};

const notificationCount = async (start, end, filter, ltdInd, filterType) => {
  // filter type = STS / TYPE (adhoc or scheduled) /  CHNL
  return new Promise(async (resolve, reject) => {
    let option = {};
    // if (ltdInd) {
    //     option.createdAt = { [Op.lte]: new Date() }
    // } else {
    if (!ltdInd) {
      option.psnotdvd = {
        [Op.and]: [{ [Op.gte]: start }, { [Op.lte]: end }],
      };
    }

    if (filterType === "TYPE") {
      option.psnottyp = filter;
    } else if (filterType === "STS") {
      option.psnotist = filter;
    } else {
      option.psnotchn = filter;
    }

    // const arr = await psnotdev.findAll({
    //   where: option,
    //   // attributes: ["psnotref"],
    //   raw: true,
    // });

    // let count  = 0 ;
    // for(var i=0;i<arr.length;i++){
    //   count += await psmbrnot.count({where:{psnotref: arr[i].psnotref},raw:true})
    // }
    const count = await psnotdev.count({
      where: option,
      // attributes: ["psnotref"],
      raw: true,
    });

   

    return resolve(count);
  });
};

const sentAndClicked = async (start, end, ltdInd, channel) => {
  return new Promise(async (resolve, reject) => {
    let option = {};
    // if (ltdInd) {
    //     option.createdAt = { [Op.lte]: new Date() }
    // } else {
    if (!ltdInd) {
      option.psnotdvd = {
        [Op.and]: [{ [Op.gte]: start }, { [Op.lte]: end }],
      };
    }

    // option.psnotist = "CMP";
    option.psnotchn = channel;

    const { count: count1, rows } = await psnotdev.findAndCountAll({
      where: option,
      attributes: ["psnotref"],
      raw: true,
    });

    let count2 = 0;

    if (channel === "PSH") {
      for (let i = 0; i < rows.length; i++) {
        count2 += await psmbrnot.count({
          where: { psnotsts: "Y", psnotref: rows[i].psnotref },
          // attributes: ["psmbruid"],
          raw: true,
        });
      }
    }

    return resolve({ sent: count1, clicked: count2 });
  });
};

const subscriber_master = async () => {
  return new Promise(async (resolve, reject) => {
    let groups = await psnotgrp.findAll({
      raw: true,
      attributes: ["psngpcde", "psngpdsc"],
    });
    for (let i = 0; i < groups.length; i++) {
      let count = await subscriber(groups[i].psngpcde);
      groups[i].subscriber = count;
    }
    return resolve(groups);
  });
};

const subscriber = async (group) => {
  return new Promise(async (resolve, reject) => {
    var option = {
      psnotgrp: group,
    };

    const subscribedCount = await psmbrnts.count({
      raw: true,
      where: option,
    });

    const unsubscribedCount = (await psmbrprf.count()) - subscribedCount;

    return resolve({
      subscribedCount,
      unsubscribedCount,
    });
  });
};

const top_5_notification = async (start, end, ltdInd) => {
  return new Promise(async (resolve, reject) => {
    let option = {};
    // if (ltdInd) {
    //     option.createdAt = { [Op.lte]: new Date() }
    // } else {
    if (!ltdInd) {
      option.psnotdvd = {
        [Op.and]: [{ [Op.gte]: start }, { [Op.lte]: end }],
      };
    }
    // option.psnotist = "CMP";
    // option.psnotchn = "PSH"
    const notifications = await psnotdvh.findAll({
      where: option,
      attributes: ["psnothrf","psnotcde"],
      raw: true,
    });

    let arr = [];
    for (let j = 0; j < notifications.length; j++) {
      let clicked = 0
      let obj = notifications[j];
      const {rows,count:total} = await psnotdev.findAndCountAll({
        where: { psnothrf: notifications[j].psnothrf, psnotist:"CMP",psnotchn:"PSH", },
        raw: true,
        attributes:['psnotref']
      });

      for(let k=0;k<rows.length;k++){
        clicked += await psmbrnot.count({
          where: {
            psnotref: rows[k].psnotref,
            psnotsts: "Y",
          },
          raw: true,
        });
      }
      
      let notimg = await psnotimg.findAll({where:{psnotchn:"PSH",psnotcde:notifications[j].psnotcde},raw:true,attributes:['psmsgttl','psmsgbdy']})
      obj.psnotbdy = notimg.psmsgbdy;
      obj.psnotttl = notimg.psmgttl
      obj.clicked = clicked;
      obj.clickRate = (clicked / (total ? total : 0)) * 100;

      arr.push(obj);
    }

    arr.sort((a, b) => b.clickRate - a.clickRate);
    arr.slice(0, 5);

    return resolve(arr);
  });
};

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
