const db = require("../models");
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");

const config = require("../constant/generalConfig");
const short = require("short-uuid");
const _ = require("lodash");
const fs = require("fs");
const fsP = require("fs/promises");
const db_query = require("../common/db").sequelize;
const sequelize = require("sequelize");

// Input Validation
const validatePrrpttmpInput = require("../validation/prrpttmp-validation");

// Model
const prrpthis = db.prrpthis;
const psusrprf = db.psusrprf;
const psnotimg = db.psnotimg;
const psnotipf = db.psnotipf;
const psmbrnot = db.psmbrnot;
const psnotdev = db.psnotdev;
const psnotdvh = db.psnotdvh;

// Path Variable
const RPTPath = config.reportPath;

const puppeteer = require("puppeteer");
const { degrees, PDFDocument, rgb, StandardFonts } = require("pdf-lib");
const { report } = require("../routes/report");

exports.generate = async (req, res) => {
  let type = req.body.type ? req.body.type : "L";
  let rpt_type = "OMNISEND"
  // if (!rpt_type || _.isEmpty(rpt_type))
  //   return returnError(req, 500, "REPORTTYPEISREQUIRED", res);

  let format = req.body.format ? req.body.format : "CSV";

  let from = req.body.from;
  let to = req.body.to;
  let year = req.body.year ? req.body.year : new Date().getFullYear();
  let month = req.body.month;

  if (_.isEmpty(type))
    return returnError(req, 500, "REPORTTYPEISREQUIRED", res);

  let rows = [];
  let start_date = new Date();
  let end_date = new Date();
  // if (type == "M") {
  //   if (!month || month <= 0 || isNaN(month))
  //     return returnError(req, 500, "INVALIDMONTH", res);
  //   if (!year || year < 1900 || isNaN(year))
  //     return returnError(req, 500, "INVALIDYEAR", res);

  //   start_date.setDate(1);
  //   start_date.setHours(0, 0, 0, 0);
  //   start_date.setMonth(month - 1);
  //   start_date.setFullYear(year);

  //   end_date.setFullYear(year);
  //   end_date.setMonth(month);
  //   end_date.setDate(0);
  // } else if (type == "Y") {
  //   if (!year || year < 1900 || isNaN(year))
  //     return returnError(req, 500, "INVALIDYEAR", res);

  //   start_date.setDate(1);
  //   start_date.setMonth(0);
  //   start_date.setFullYear(year);
  //   start_date.setHours(0, 0, 0, 0);

  //   end_date.setDate(0);
  //   end_date.setMonth(0);
  //   end_date.setFullYear(year + 1);
  //   end_date.setHours(23, 59, 59, 999);
  // } else if (type == "R") {
    if (from && !_.isEmpty("" + from)) {
      start_date = new Date(from);
      start_date.setHours(0, 0, 0, 0);

      if (to && !_.isEmpty("" + to)) {
        let end_date = new Date(to);
        end_date.setHours(23, 59, 59, 999);
      } else end_date = false;
    } else {
      if (to && !_.isEmpty("" + to)) {
        start_date = false;
        end_date = new Date(to);
        end_date.setHours(23, 59, 59, 999);
      } else {
        return returnError(req, 500, "DATERANGEISREQUIRED", res);
      }
    }
  // } else if (type == "L") {
  //   start_date = false;
  //   end_date = new Date();
  //   end_date.setHours(23, 59, 59, 999);
  // }
  {
    let option = {};
    if (start_date && !_.isNaN(start_date.getTime())) {
      if (end_date && !_.isNaN(end_date.getTime())) {
        option.psnotdvd = {
          [Op.and]: [{ [Op.gte]: start_date }, { [Op.lte]: end_date }],
        };
      } else {
        option.psnotdvd = { [Op.gte]: start_date };
      }
    } else {
      if (end_date && !_.isNaN(end_date.getTime())) {
        option.psnotdvd = {
          [Op.lte]: end_date,
        };
      } else {
        let today = new Date();
        today.setHours(23, 59, 59, 999);
        option.psnotdvd = {
          [Op.lte]: today,
        };
        // return returnError(req, 500, "DATERANGEISREQUIRED", res);
      }
    
    }

    if(req.query.psnottyp) option.psnottyp = req.query.psnottyp
    if(req.query.psnotcat) option.psnotcat = req.query.psnotcat
    if(req.query.psnotchn) option.psnotchn = req.query.psnotchn

    rows = await psnotdvh.findAll({
      where: option,
      attributes: ["psnotcde", "psnotdvd", "psnotscn", "psnothrf", "psnotfcn","psnotchn"],
      raw: true,
      order: [["createdAt", "asc"]],
    });
  }

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    let notimg = await psnotimg.findOne({
      where: {
        psnotcde: obj.psnotcde,
      },
      raw: true,
    });
    let notipf = await psnotipf.findOne({
      where: {
        psnotcde: obj.psnotcde,
      },
      raw: true,
    });
    if (notimg) obj.psmsgttl = notimg.psmsgttl;
    else obj.psmsgttl = "";
    // if (notipf) obj.psmsptyp = notipf.psmsptyp;
    // else obj.psmsptyp = "";
    if (notipf) obj.psnotcat = notipf.psnotcat;
    else obj.psnotcat = "";

    obj.psnotdvd = await common.formatDate(obj.psnotdvd, "-");

    if(notimg)
    if (!_.isEmpty(notimg.psnotchn) && notimg.psnotchn === "PSH") {
      const { count, rows: notdevRows } = await psnotdev.findAndCountAll({
        where: {
          prnotprf: obj.psnothrf,
        },
        attributes: ["prnotref"],
        raw: true,
      });

      if (notdevRows.length > 0) {
        let totalSent = count;
        let totalClicked = 0;
        let totalUnclicked = 0;

        for (var i = 0; i < notdevRows.length; i++) {
          let notdevObj = notdevRows[i];
          totalClicked += await psmbrnot.count({
            where: { psnotsts: "Y", psnotref: notdevObj.prnotref },
            raw: true,
          });
        }

        totalUnclicked = totalSent - totalClicked;

        obj.totalSent = totalSent;
        obj.totalClicked = totalClicked;
        obj.totalClickedRate = (totalClicked / totalSent) * 100;
        obj.totalUnclicked = totalUnclicked;
        obj.totalUnclickedRate = (totalUnclicked / totalSent) * 100;
      }
    } else {
      obj.totalSent = obj.psnotscn + obj.psnotfcn;
      if(!obj.totalClicked) obj.totalClicked = "-"
      if(!obj.totalClickedRate) obj.totalClickedRate = "-"

    }

    if(!obj.totalSent) obj.totalSent = 0
    if(!obj.totalClicked) obj.totalClicked = 0
    if(!obj.totalClickedRate) obj.totalClickedRate = 0


    if(obj.psnotdvd) obj.psnotdvd = await common.formatDate(obj.psnotdvd,"-")

    newRows.push(obj);
  }

  // Write to Excel
  let header = [];

  header = [
    { id: "psnotcde", title: "Notification Code" },
    { id: "psnotttl", title: "Title" },
    { id: "psnotchn", title: "Notification Type" },
    { id: "psnotcat", title: "Notification Category" },
    { id: "psnotdvd", title: "Sent At" },
    { id: "totalSent", title: "Total Sent" },
    { id: "totalClicked", title: "Total Clicked" },
    { id: "totalClickedRate", title: "Clicked Rate" },
  ];

  let report_type = "";
  let filename = "";

  report_type = await common.retrieveSpecificGenCodes(
    req,
    "RPTTYPE",
    rpt_type
  );
  if (!start_date || _.isNaN(start_date.getTime())) start_date = new Date();
  if (!end_date || _.isNaN(end_date.getTime())) end_date = new Date();

  let dd_start = start_date.getDate();
  let mm_start = start_date.getMonth() + 1;
  let yy_start = start_date.getFullYear().toString().substring(-2);
  let dd_end = end_date.getDate();
  let mm_end = end_date.getMonth() + 1;
  let yy_end = end_date.getFullYear().toString().substring(-2);
  let month_desc = await formatMonth(parseInt(month) - 1, "S");

  // if (type == "M") filename = "" + report_type.prgedesc + "-" + month_desc;
  // else if (type == "Y") filename = "" + report_type.prgedesc + "-" + year;
  // else if (type == "R")
  //   filename =
  //     "" +
  //     report_type.prgedesc +
  //     "-" +
  //     yy_start +
  //     _.padStart(mm_start, "2", "0") +
  //     _.padStart(dd_start, "2", "0") +
  //     "-" +
  //     yy_end +
  //     _.padStart(mm_end, "2", "0") +
  //     _.padStart(dd_end, "2", "0");
  // else filename = "" + report_type.prgedesc;

  let deliveryType = await common.retrieveSpecificGenCodes(
    req,
    "NOTTYPE ",
    req.body.psnottyp
  );
  filename =  deliveryType.prgedesc + " "+report_type.prgedesc + " as at " + await common.formatDate(new Date(),"-")

  let end = "";
  if (format == "CSV") end = ".csv";
  else end = ".pdf";

  let running_number = 1;
  let dup_check = await prrpthis.findOne({
    where: {
      prrptnme: filename + "-" + running_number + end,
    },
    raw: true,
  });
  while (dup_check) {
    running_number++;
    dup_check = await prrpthis.findOne({
      where: {
        prrptnme: filename + "-" + running_number + end,
      },
      raw: true,
    });
  }
  filename = filename + "-" + running_number + end;

  let rpthis = "";
  // // Write to Report Table
  await prrpthis
    .create({
      prrptnme: filename,
      prrpttyp: "OMNISEND",
      prrptgdt: new Date(),
      prrptsts: "P",
      prrptusr: req.user.psusrunm,
    })
    .then((data) => {
      rpthis = data.get({ plain: true });
    });

  let date = "";
  if (type == "M") date = await formatMonth(parseInt(month) - 1, "F");
  else if (type == "Y") date = year;
  else if (type == "R")
    date =
      yy_start +
      "/" +
      _.padStart(mm_start, "2", "0") +
      "/" +
      _.padStart(dd_start, "2", "0") +
      " - " +
      yy_end +
      "/" +
      _.padStart(mm_end, "2", "0") +
      "/" +
      _.padStart(dd_end, "2", "0");

  // let fontSize = 10
  // if(req.body.fontSize&&req.body.fontSize!==""&&!isNaN(parseInt(req.body.fontSize))){
  //     fontSize = parseInt(req.body.fontSize)
  // }
  // let margin = 10
  // if(req.body.margin&&req.body.margin!==""&&!isNaN(parseInt(req.body.margin))){
  //     margin = parseInt(req.body.margin)
  // }

  // console.log("rpthis>>>>>>", rpthis);
  // console.log("filename>>>>", filename)
  // console.log("type>>>>", type)
  // console.log("date>>>>", date)
  // console.log("format>>>>", format)

  common
    .writeReport(
      req,
      header,
      newRows,
      rpthis,
      filename,
      type,
      date,
      format,
      req.body.htmlCode
    )
    .catch((err) => {
      console.log(err);
    });

  return returnSuccessMessage(req, 200, "REQUESTSUBMITTED", res);
  // } return returnSuccessMessage(req, 200, "REQUESTSUBMITTED", res);
};

exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  if (req.query.prrpttyp && !_.isEmpty(req.query.prrpttyp))
    option.prrpttyp = req.query.prrpttyp;


    option.prrpttyp = "OMNISEND"

  const { count, rows } = await prrpthis.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    raw: true,
    attributes: {
      exclude: ["createdAt", "updatedAt", "prcrtusr", "prmntusr"],
    },
    order: [["createdAt", "desc"]],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (!_.isEmpty(obj.prrpttyp)) {
      let rpttyp = "";

      rpttyp = await common.retrieveSpecificGenCodes(
        req,
        "RPTTYPE",
        obj.prrpttyp
      );

      obj.prrpttypdsc = rpttyp && rpttyp.prgedesc ? rpttyp.prgedesc : "";
    }

    if (!_.isEmpty(obj.prrptsts)) {
      let rptsts = await common.retrieveSpecificGenCodes(
        req,
        "RPTSTS",
        obj.prrptsts
      );
      obj.prrptstsdsc = rptsts && rptsts.prgedesc ? rptsts.prgedesc : "";
    }

    if (!_.isEmpty(obj.prrptusr)) {
      let rptusr = await psusrprf.findOne({
        where: {
          psusrunm: obj.prrptusr,
        },
        raw: true,
      });
      if (rptusr) obj.prrptusrdsc = rptusr.psusrnam;
      else obj.prrptusrdsc = obj.prrptusr;
    }

    obj.prrptgdt = await common.convertDate(obj.prrptgdt);
    let newDate = new Date();
    newDate = await common.convertDate(newDate, "yyyy-MM-dd");
    let fileName = obj.prrpttyp + "-" + newDate + ".csv";
    obj.prrptnme2 = fileName;
    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(200, { total: count, data: newRows }, res);
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.download = async (req, res) => {
  let filename = req.query.filename ? req.query.filename : "";
  if (!filename || filename == "")
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  prrpthis
    .findOne({
      where: {
        prrptnme: filename,
      },
      raw: true,
    })
    .then(async (rpt) => {
      if (rpt) {
        let path = "";
        path = RPTPath;
        let report_type = await common.retrieveSpecificGenCodes(
          req,
          "RPTTYPE",
          rpt.prrpttyp
        );
        let newDate = new Date();
        newDate = await common.convertDate(newDate, "yyyy-MM-dd");
        let file = `${path}${filename}`;
        let fileName =
          report_type && !_.isEmpty(report_type.prgedesc)
            ? report_type.prgedesc + "-" + newDate + ".csv"
            : rpt.prrpttyp + "-" + newDate + ".csv";
        res.setHeader("Content-type", "text/csv");
        res.download(file, fileName);
      } else return returnError(req, 500, "NORECORDFOUND", res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

async function formatMonth(month, type) {
  return new Promise((resolve, reject) => {
    let month_string = "";
    switch (month) {
      case 0:
        if (type == "F") month_string = "January";
        else month_string = "Jan";
        break;
      case 1:
        if (type == "F") month_string = "February";
        else month_string = "Feb";
        break;
      case 2:
        if (type == "F") month_string = "March";
        else month_string = "Mar";
        break;
      case 3:
        if (type == "F") month_string = "April";
        else month_string = "Apr";
        break;
      case 4:
        month_string = "May";
        break;
      case 5:
        if (type == "F") month_string = "June";
        else month_string = "Jun";
        break;
      case 6:
        if (type == "F") month_string = "July";
        else month_string = "Jul";
        break;
      case 7:
        if (type == "F") month_string = "August";
        else month_string = "Aug";
        break;
      case 8:
        if (type == "F") month_string = "September";
        else month_string = "Sep";
        break;
      case 9:
        if (type == "F") month_string = "October";
        else month_string = "Oct";
        break;
      case 10:
        if (type == "F") month_string = "November";
        else month_string = "Nov";
        break;
      case 11:
        if (type == "F") month_string = "December";
        else month_string = "Dec";
        break;
      default:
        month_string = "";
        break;
    }
    return resolve(month_string);
  });
}

async function formatDateTime(value) {
  return new Promise((resolve, reject) => {
    try {
      let date = new Date(value);
      if (date && !isNaN(date.getTime())) {
        let day = date.getUTCDate().toString().padStart(2, "0");
        let month = (date.getUTCMonth() + 1).toString().padStart(2, "0"); // Months are zero-indexed
        let year = date.getUTCFullYear();
        return resolve(`${day}/${month}/${year}`);
      } else {
        return resolve("");
      }
    } catch (err) {
      return resolve(value);
    }
  });
}
