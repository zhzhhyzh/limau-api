const db = require("../models");
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const createCsvWriter = require("csv-writer").createObjectCsvWriter;
const config = require("../constant/generalConfig");
const short = require("short-uuid");
const _ = require("lodash");
const fs = require("fs");
const fsP = require("fs/promises");
const db_query = require("../common/db").sequelize;
const sequelize = require("sequelize");
const rewards_common = require("../common/rewards-common");

// Input Validation
const validatePrrpttmpInput = require("../validation/prrpttmp-validation");

// Model
const psmbrprf = db.psmbrprf;
const psmbrtrx = db.psmbrtrx;
const prrpthis = db.prrpthis;
const psusrprf = db.psusrprf;
const pstrnscd = db.pstrnscd;
const pstiepar = db.pstiepar;
const psmbrodr = db.psmbrodr;
const prrpttmp = db.prrpttmp;
const psrwdpol = db.psrwdpol;
const psrwdtrx = db.psrwdtrx;
const psrwdacn = db.psrwdacn;
const psrwdmbr = db.psrwdmbr;
const psrwprdp = db.psrwprdp;
const psrwdpfl = db.psrwdpfl;
const psrwprcp = db.psrwprcp;
const psmbrprc = db.psmbrprc;
const pscmkrqt = db.pscmkrqt;
const psrwdtre = db.psrwdtre;
// Path Variable
const RPTPath = config.reportPath;

const puppeteer = require("puppeteer");
const { degrees, PDFDocument, rgb, StandardFonts } = require("pdf-lib");
const { report } = require("../routes/report");

exports.generate = async (req, res) => {
  let type = req.body.type ? req.body.type : "L";
  let rpt_type = req.body.prrpttyp ? req.body.prrpttyp : "";
  if (!rpt_type || _.isEmpty(rpt_type))
    return returnError(req, 500, "REPORTTYPEISREQUIRED", res);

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
  if (type == "M") {
    if (!month || month <= 0 || isNaN(month))
      return returnError(req, 500, "INVALIDMONTH", res);
    if (!year || year < 1900 || isNaN(year))
      return returnError(req, 500, "INVALIDYEAR", res);

    start_date.setDate(1);
    start_date.setHours(0, 0, 0, 0);
    start_date.setMonth(month - 1);
    start_date.setFullYear(year);

    end_date.setFullYear(year);
    end_date.setMonth(month);
    end_date.setDate(0);
  } else if (type == "Y") {
    if (!year || year < 1900 || isNaN(year))
      return returnError(req, 500, "INVALIDYEAR", res);

    start_date.setDate(1);
    start_date.setMonth(0);
    start_date.setFullYear(year);
    start_date.setHours(0, 0, 0, 0);

    end_date.setDate(0);
    end_date.setMonth(0);
    end_date.setFullYear(year + 1);
    end_date.setHours(23, 59, 59, 999);
  } else if (type == "R") {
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
  } else if (type == "L") {
    start_date = false;
    end_date = new Date();
    end_date.setHours(23, 59, 59, 999);
  }

  if (rpt_type == "ERN" || rpt_type == "RDP") {
    let option = {
      pstrxsts: "C",
    };
    if (rpt_type == "ERN") option.pstrxcde = ["20"]; // Earning Transaction Code
    else option.pstrxcde = ["50"]; // Redemption Transaction Code

    if (start_date && !_.isNaN(start_date.getTime())) {
      if (end_date && !_.isNaN(end_date.getTime())) {
        option.pstrxdat = {
          [Op.and]: [{ [Op.gte]: start_date }, { [Op.lte]: end_date }],
        };
      } else {
        option.pstrxdat = { [Op.gte]: start_date };
      }
    } else {
      if (end_date && !_.isNaN(end_date.getTime())) {
        option.pstrxdat = {
          [Op.lte]: end_date,
        };
      } else {
        let today = new Date();
        today.setHours(23, 59, 59, 999);
        option.pstrxdat = {
          [Op.lte]: today,
        };
        // return returnError(req, 500, "DATERANGEISREQUIRED", res);
      }
    }

    rows = await psmbrtrx.findAll({
      where: option,
      raw: true,
      order: [["createdAt", "asc"]],
    });
  } else if (rpt_type == "ODR") {
    let option = {
      // psodrsts: "C"
    };

    if (start_date && !_.isNaN(start_date.getTime())) {
      if (end_date && !_.isNaN(end_date.getTime())) {
        option.createdAt = {
          [Op.and]: [{ [Op.gte]: start_date }, { [Op.lte]: end_date }],
        };
      } else {
        option.createdAt = { [Op.gte]: start_date };
      }
    } else {
      if (end_date && !_.isNaN(end_date.getTime())) {
        option.createdAt = {
          [Op.lte]: end_date,
        };
      } else {
        let today = new Date();
        today.setHours(23, 59, 59, 999);
        option.createdAt = {
          [Op.lte]: today,
        };
      }
    }

    rows = await psmbrodr.findAll({
      where: option,
      raw: true,
      order: [["createdAt", "asc"]],
    });
  } else if (rpt_type == "RWD0001" || rpt_type == "RWD0002") {
    let option = [];
    if (rpt_type == "RWD0001") {
      option = {
        pstrxtcd: "10",
      };
    } else {
      option = {
        pstrxtcd: "50",
      };
    }

    if (from) {
      if (to) {
        option.createdAt = {
          [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
        };
      } else {
        let to = new Date();
        to.setHours(23, 59, 59, 999);
        option.createdAt = {
          [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
        };
      }
    } else {
      return returnError(req, 400, { from: "From Date is Required" }, res);
    }

    rows = await psrwdtrx.findAll({
      where: option,
      raw: true,
      order: [["createdAt", "asc"]],
      attributes: [
        "psrwpoid",
        "pstrxtcd",
        "pstrxdat",
        "pstrxamt",
        "createdAt",
        "psrwaccn",
      ],
    });

    if (!from) {
      from = false;
    } else {
      from = await formatDateTime(from);
    }

    if (!to) {
      to = await formatDateTime(new Date());
    } else {
      to = await formatDateTime(to);
    }

    //by using rows, go rewards trnasaction table find related transaction
  } else {
    let option = {};
    if (start_date && !_.isNaN(start_date.getTime())) {
      if (end_date && !_.isNaN(end_date.getTime())) {
        option.createdAt = {
          [Op.and]: [{ [Op.gte]: start_date }, { [Op.lte]: end_date }],
        };
      } else {
        option.createdAt = { [Op.gte]: start_date };
      }
    } else {
      if (end_date && !_.isNaN(end_date.getTime())) {
        option.createdAt = {
          [Op.lte]: end_date,
        };
      } else {
        let today = new Date();
        today.setHours(23, 59, 59, 999);
        option.createdAt = {
          [Op.lte]: today,
        };
        // return returnError(req, 500, "DATERANGEISREQUIRED", res);
      }
    }
    rows = await psmbrprf.findAll({
      where: option,
      attributes: [
        "psmbruid",
        "psmbrnam",
        "psmbrphn",
        "psmbreml",
        "psmbracs",
        "psmbrpts",
        "createdAt",
        "psmbrtyp",
      ],
      raw: true,
      order: [["createdAt", "asc"]],
    });
  }

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (rpt_type == "ERN" || rpt_type == "RDP") {
      // Get Transaction Code
      let trxcode = await pstrnscd.findOne({
        where: {
          pstrnscd: obj.pstrxcde,
        },
        raw: true,
      });
      if (trxcode) {
        obj.pstrxcdedsc =
          req.headers &&
          req.headers["locale"] &&
          !_.isEmpty(req.headers["locale"]) &&
          req.headers["locale"].toLowerCase() == "zh"
            ? trxcode.pstrnlds
            : trxcode.pstrndsc;
      } else obj.pstrxcdedsc = obj.pstrxcde;

      // Get Member Name
      let member = await psmbrprf.findOne({
        where: {
          psmbruid: obj.psmbruid,
        },
        raw: true,
      });
      if (member) obj.psmbruiddsc = member.psmbrnam;
      else obj.psmbruiddsc = obj.psmbruid;

      // Get Member Tier
      let tier = await pstiepar.findOne({
        where: {
          pstiecde: obj.pstrxter,
        },
        raw: true,
      });
      if (tier)
        obj.pstrxterdsc =
          req.headers &&
          req.headers["locale"] &&
          !_.isEmpty(req.headers["locale"]) &&
          req.headers["locale"].toLowerCase() == "zh"
            ? tier.pstields
            : tier.pstiedsc;
      else obj.pstrxterdsc = obj.pstrxter;

      // Format Date
      obj.pstrxdat = await common.formatDateTime(obj.pstrxdat, "12");
    } else if (rpt_type == "ODR") {
      // Get Member Name
      let member = await psmbrprf.findOne({
        where: {
          psmbruid: obj.psmbruid,
        },
        raw: true,
        attributes: ["psmbrnam"],
      });
      obj.psmbruiddsc = member && member.psmbrnam ? member.psmbrnam : "";

      // Get Tier Description
      let tier = await pstiepar.findOne({
        where: {
          pstiecde: obj.psodrtie,
        },
        raw: true,
        attributes: ["pstiedsc"],
      });
      obj.pstrxterdsc = tier && tier.pstiedsc ? tier.pstiedsc : "";

      // Get Order Status
      let status = await common.retrieveSpecificGenCodes(
        null,
        "ODRSTS",
        obj.psodrsts
      );
      if (status && !_.isEmpty(status.prgedesc))
        obj.psodrstsdsc = status.prgedesc;

      obj.psodramt = await common.format_number(obj.psodramt);
      obj.psodroa1 = await common.format_number(obj.psodroa1);
      obj.psodroa2 = await common.format_number(obj.psodroa2);
      obj.psodroa3 = await common.format_number(obj.psodroa3);
      obj.psodrds1 = await common.format_number(obj.psodrds1);
      obj.createdAt = await common.formatDateTime(obj.createdAt, "12");
      obj.createdAt = "'" + obj.createdAt;
    } else if (rpt_type == "RWD0001" || rpt_type == "RWD0002") {
      const ddd = await psrwdacn.findOne({
        where: {
          psrwaccn: obj.psrwaccn,
        },
        raw: true,
        attributes: ["psrwaprd"],
      });

      const eee = await psrwprdp.findOne({
        where: {
          psprdcde: ddd.psrwaprd,
        },
        raw: true,
        attributes: ["psprddsc"],
      });

      const ccc = await pstrnscd.findOne({
        where: {
          pstrnscd: obj.pstrxtcd,
        },
        raw: true,
        attributes: ["pstrndsc"],
      });

      const aaa = await psrwdpol.findOne({
        where: {
          psrwpoid: obj.psrwpoid,
        },
        raw: true,
        attributes: ["psrwmuid", "psrwaveh", "psrwpnum"],
      });

      const bbb = await psrwdmbr.findOne({
        where: {
          psrwmuid: aaa.psrwmuid,
        },
        raw: true,
        attributes: ["psrwmbnm"],
      });

      obj.psrwmbnm = bbb.psrwmbnm;
      obj.psrwmuid = aaa.psrwmuid;
      obj.psrwaveh = aaa.psrwaveh;
      obj.psrwpnum = aaa.psrwpnum;
      obj.pstrxamt = await common.format_number(obj.pstrxamt);
      // console.log("obj.pstrxdat>>>>>>>>",obj.pstrxdat)
      obj.pstrxdat = await formatDateTime(obj.pstrxdat);
      // console.log("obj.pstrxdat222>>>>>>>>",obj.pstrxdat)
      obj.prddsccbn = ddd.psrwaprd + "-" + eee.psprddsc;
      obj.trnscdcbn = obj.pstrxtcd + "-" + ccc.pstrndsc;
    } else {
      let tier = await pstiepar.findOne({
        where: {
          pstiecde: obj.psmbrtyp,
        },
        raw: true,
      });
      if (tier)
        obj.psmbrtypdsc =
          req.headers &&
          req.headers["locale"] &&
          !_.isEmpty(req.headers["locale"]) &&
          req.headers["locale"].toLowerCase() == "zh"
            ? tier.pstields
            : tier.pstiedsc;
      else obj.psmbrtypdsc = obj.pstrxter;
      obj.psmbrphn = "" + obj.psmbrphn;

      obj.psmbracs = await common.format_number(obj.psmbracs);
      obj.psmbrpts = parseInt(obj.psmbrpts);
      obj.createdAt = await common.formatDateTime(obj.createdAt);
      obj.createdAt = "'" + obj.createdAt;

      // reformat
      let newObj = {};
      newObj.psmbruid = obj.psmbruid;
      newObj.psmbrnam = obj.psmbrnam;
      newObj.psmbrtypdsc = obj.psmbrtypdsc;
      newObj.psmbrphn = obj.psmbrphn;
      newObj.psmbreml = obj.psmbreml;
      newObj.psmbracs = obj.psmbracs;
      newObj.psmbrpts = obj.psmbrpts;
      newObj.createdAt = obj.createdAt;

      obj = newObj;
    }

    newRows.push(obj);
  }

  // Write to Excel
  let header = [];

  if (rpt_type == "ERN" || rpt_type == "RDP") {
    header = [
      { id: "psmbruid", title: "Card Number" },
      { id: "psmbruiddsc", title: "Member Name" },
      { id: "pstrxterdsc", title: "Member Tier" },
      { id: "psordref", title: "Order Reference Number" },
      { id: "pstrxdat", title: "Transaction Date" },
      { id: "pstrxcdedsc", title: "Transaction Type" },
      { id: "pstrxamt", title: "Transaction Amount" },
    ];
  } else if (rpt_type == "ODR") {
    header = [
      { id: "psmbruid", title: "Card Number" },
      { id: "psmbruiddsc", title: "Member Name" },
      { id: "pstrxterdsc", title: "Member Tier" },
      { id: "psextref", title: "Receipt Number" },
      { id: "psodramt", title: "Gross Amount" },
      { id: "psodroa1", title: "Net Amount" },
      { id: "psodroa2", title: "Tax Amount" },
      { id: "psodroa3", title: "Rounding Amount" },
      { id: "psodrds1", title: "Voucher Amount" },
      { id: "psodrstsdsc", title: "Order Status" },
      { id: "createdAt", title: "Order     Date" },
    ];
  } else if (rpt_type == "RWD0001" || rpt_type == "RWD0002") {
    header = [
      { id: "prddsccbn", title: "Reward Product" },
      { id: "pstrxdat", title: "Posting Date" },
      { id: "psrwmbnm", title: "Name" },
      { id: "psrwpnum", title: "Policy No" },
      { id: "psrwaveh", title: "Vehicle Registration No." },
      { id: "trnscdcbn", title: "Transaction Code" },
      { id: "pstrxamt", title: "Transaction Amount" },
    ];
  } else {
    header = [
      { id: "psmbruid", title: "Card Number" },
      { id: "psmbrnam", title: "Member Name" },
      { id: "psmbrtypdsc", title: "Member Tier" },
      { id: "psmbrphn", title: "Member Phone Number" },
      { id: "psmbreml", title: "Member Email Address" },
      { id: "psmbracs", title: "Member Accumulated Spending (RM)" },
      { id: "psmbrpts", title: "Member Points" },
      { id: "createdAt", title: "Date Joined" },
    ];
  }

  let report_type = "";
  let filename = "";

  if (rpt_type == "RWD0001" || rpt_type == "RWD0002") {
    report_type = await common.retrieveSpecificGenCodes(
      null,
      "RWDRPTS",
      rpt_type
    );
    filename = "" + report_type.prgedesc;
    var title = "";
    const currentDate = new Date();
    if (rpt_type == "RWD0001") {
      if (from) {
        title = "REWARD EARNING TRANSACTION REPORT AS " + from + " to " + to;
      } else {
        title = "REWARD EARNING TRANSACTION REPORT AS " + to;
      }
    } else {
      if (from) {
        title = "REWARD REDEMPTION TRANSACTION REPORT AS " + from + " to " + to;
      } else {
        title = "REWARD REDEMPTION TRANSACTION REPORT AS " + to;
      }
    }
    const formattedDate = `${currentDate
      .getDate()
      .toString()
      .padStart(2, "0")}/${(currentDate.getMonth() + 1)
      .toString()
      .padStart(2, "0")}/${currentDate.getFullYear()}`;
    var datePrinted = `Date Generated: ${formattedDate}`;
  } else {
    report_type = await common.retrieveSpecificGenCodes(
      null,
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

    if (type == "M") filename = "" + report_type.prgedesc + "-" + month_desc;
    else if (type == "Y") filename = "" + report_type.prgedesc + "-" + year;
    else if (type == "R")
      filename =
        "" +
        report_type.prgedesc +
        "-" +
        yy_start +
        _.padStart(mm_start, "2", "0") +
        _.padStart(dd_start, "2", "0") +
        "-" +
        yy_end +
        _.padStart(mm_end, "2", "0") +
        _.padStart(dd_end, "2", "0");
    else filename = "" + report_type.prgedesc;
  }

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
      prrpttyp: rpt_type,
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
      req.body.htmlCode,
      rpt_type == "RWD0001" || rpt_type == "RWD0002" ? title : "",
      rpt_type == "RWD0001" || rpt_type == "RWD0002" ? datePrinted : ""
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
      if (obj.prrpttyp == "RWD0001" || obj.prrpttyp == "RWD0002") {
        rpttyp = await common.retrieveSpecificGenCodes(
          req,
          "RWDRPTS",
          obj.prrpttyp
        );
      } else {
        rpttyp = await common.retrieveSpecificGenCodes(
          req,
          "RPTTYPE",
          obj.prrpttyp
        );
      }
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

exports.listReward = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};

  if (!_.isEmpty(req.query.from)) {
    let from = new Date(req.query.from);
    from.setHours(0, 0, 0, 0);
    if (!_.isEmpty(req.query.to)) {
      let to = new Date(req.query.to);
      to.setHours(23, 59, 59, 999);
      option.prrptgdt = {
        [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
      };
    } else {
      option.prrptgdt = {
        [Op.gte]: from,
      };
    }
  }

  if (!_.isEmpty(req.query.to) && _.isEmpty(req.query.from)) {
    let to = new Date(req.query.to);
    to.setHours(23, 59, 59, 999);
    option.prrptgdt = {
      [Op.lte]: to,
    };
  }

  if (req.query.prrpttyp && !_.isEmpty(req.query.prrpttyp))
    option.prrpttyp = req.query.prrpttyp;
  else {
    option.prrpttyp = {
      [Op.or]: [
        "RWD0001",
        "RWD0002",
        "MBR",
        "TRX",
        "UC",
        "DC",
        "SC",
        "ADJ",
        "FC",
        "PROMO",
        "MBRPROMO",
        "MBRSTA",
      ],
    };
  }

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
      let rpttyp = await common.retrieveSpecificGenCodes(
        req,
        "RWDRPTS",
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

exports.generateRewardReport = async (req, res) => {
  let type = "L";
  if (req.body.from || req.body.to) type = "R";
  let rpt_type = req.body.prrpttyp ? req.body.prrpttyp : "";
  if (!rpt_type || _.isEmpty(rpt_type))
    return returnError(req, 500, "REPORTTYPEISREQUIRED", res);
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
  if (type == "L") {
    start_date = false;
    end_date = new Date();
    end_date.setHours(23, 59, 59, 999);
  }

  if (rpt_type == "RWD0001" || rpt_type == "RWD0002") {
    let option = [];
    if (rpt_type == "RWD0001") {
      option = {
        pstrxtcd: "10",
      };
    } else {
      option = {
        pstrxtcd: "50",
      };
    }

    if (from) {
      if (to) {
        option.createdAt = {
          [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
        };
      } else {
        let to = new Date();
        to.setHours(23, 59, 59, 999);
        option.createdAt = {
          [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
        };
      }
    } else {
      return returnError(req, 400, { from: "From Date is Required" }, res);
    }

    rows = await psrwdtrx.findAll({
      where: option,
      raw: true,
      order: [["pstrxdat", "asc"]],
      attributes: [
        "psrwpoid",
        "pstrxtcd",
        "pstrxdat",
        "pstrxamt",
        "createdAt",
        "psrwaccn",
      ],
    });

    if (!from) {
      from = false;
    } else {
      from = await formatDateTime(from);
    }

    if (!to) {
      to = await formatDateTime(new Date());
    } else {
      to = await formatDateTime(to);
    }

    //by using rows, go rewards trnasaction table find related transaction
  } else if (rpt_type == "MBR") {
    let members = await psrwdmbr.findAll({ raw: true, order: ["psrwmuid"] });

    for (var i = 0; i < members.length; i++) {
      let member = members[i];
      let accounts = await psrwdacn.findAll({
        where: { psrwasts: "A", psrwmuid: member.psrwmuid },
        order: ["psrwpoid"],
        raw: true,
      });
      let totalCashable = 0;
      let totalNonCashable = 0;
      for (var j = 0; j < accounts.length; j++) {
        let policy = {};
        let account = accounts[j];

        let obj = {};
        obj.psrwmuid = member.psrwmuid;
        obj.psrwmbnm = member.psrwmbnm;
        obj.psrwpoid = account.psrwpoid;

        if (account.psrwpoid) {
          policy = await psrwdpol.findOne({
            where: { psrwpoid: account.psrwpoid },
            raw: true,
          });
          obj.createdAt = await formatDate(policy.createdAt);
          if (policy && policy.psrwhoid) {
            let policyHolder = await psrwdmbr.findOne({
              where: { psrwmuid: policy.psrwhoid },
              raw: true,
            });
            if (policyHolder && policyHolder.psrwmbnm)
              obj.psrwhoiddsc = policyHolder.psrwmbnm;
            else obj.psrwhoiddsc = "";
          } else {
            obj.psrwhoiddsc = "";
          }
          if (policy && policy.psrwduid) {
            let driver = await psrwdmbr.findOne({
              where: { psrwmuid: policy.psrwduid },
              raw: true,
            });
            if (driver && driver.psrwmbnm) obj.psrwduiddsc = driver.psrwmbnm;
            else obj.psrwduiddsc = "";
          } else {
            obj.psrwduiddsc = "";
          }
        }

        obj.psrwmphn = String(member.psrwmphn);
        if (policy && policy.psrwaveh) {
          obj.psrwaveh = policy.psrwaveh;
        }

        if (account.psrwaprd) {
          let product = await psrwprdp.findOne({
            where: { psprdcde: account.psrwaprd },
            raw: true,
          });
          if (product && product.psprddsc) obj.psrwaprddsc = product.psprddsc;

          if (product) {
            obj.cashableEndBal =
              product.psprdcid === "Y" ? account.psrwacbl : "0.00";
            obj.nonCashableEndBal =
              product.psprdcid === "N" ? account.psrwacbl : "0.00";
          }
        }

        if (policy && policy.psrwpefd) {
          obj.psrwpefd = policy.psrwpefd;
        } else {
          obj.psrwpefd = "";
        }
        totalCashable += parseFloat(obj.cashableEndBal);
        totalNonCashable += parseFloat(obj.nonCashableEndBal);

        rows.push(obj);
      }

      rows.push({
        psrwaprddsc: "Total Reward",
        cashableEndBal: totalCashable,
        nonCashableEndBal: totalNonCashable,
      });
      //
      rows.push({});
    }
  } else if (rpt_type == "TRX") {
    let members = await psrwdmbr.findAll({ raw: true, order: ["psrwmuid"] });

    for (var i = 0; i < members.length; i++) {
      let member = members[i];
      let accounts = await psrwdacn.findAll({
        where: { psrwmuid: member.psrwmuid },
        order: ["psrwpoid"],
        raw: true,
      });
      // let totalCashable = 0
      // let totalNonCashable = 0
      for (var j = 0; j < accounts.length; j++) {
        let policy = {};
        let account = accounts[j];
        let option = {};
        if (type != "L") {
          option.pstrxdat = {
            [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
          };
        }
        let transactions = await psrwdtrx.findAll({
          where: { psrwaccn: account.psrwaccn, ...option },
          raw: true,
        });
        for (var k = 0; k < transactions.length; k++) {
          let transaction = transactions[k];
          let obj = {};
          obj.psrwmuid = member.psrwmuid;
          obj.psrwmbnm = member.psrwmbnm;
          obj.psrwpoid = account.psrwpoid;

          if (account.psrwpoid) {
            policy = await psrwdpol.findOne({
              where: { psrwpsts: "A", psrwpoid: account.psrwpoid },
              raw: true,
            });
            if (policy.createdAt) {
              obj.createdAt = await formatDate(policy.createdAt);
            } else obj.createdAt = "";

            if (policy && policy.psrwhoid) {
              let policyHolder = await psrwdmbr.findOne({
                where: { psrwmuid: policy.psrwhoid },
                raw: true,
              });
              if (policyHolder && policyHolder.psrwmbnm)
                obj.psrwhoiddsc = policyHolder.psrwmbnm;
              else obj.psrwhoiddsc = "";
            } else {
              obj.psrwhoiddsc = "";
            }
            if (policy && policy.psrwduid) {
              let driver = await psrwdmbr.findOne({
                where: { psrwmuid: policy.psrwduid },
                raw: true,
              });
              if (driver && driver.psrwmbnm) obj.psrwduiddsc = driver.psrwmbnm;
              else obj.psrwduiddsc = "";
            } else {
              obj.psrwduiddsc = "";
            }
          }
          obj.psrwmphn = String(member.psrwmphn);
          if (policy && policy.psrwaveh) {
            obj.psrwaveh = policy.psrwaveh;
          }

          if (account.psrwaprd) {
            let product = await psrwprdp.findOne({
              where: { psprdcde: account.psrwaprd },
              raw: true,
            });
            if (product && product.psprddsc) obj.psrwaprddsc = product.psprddsc;

            if (product && product.psprdcid) {
              obj.cashableEndBal =
                product.psprdcid === "Y" ? transaction.pstrxerb : "0.00";
              obj.nonCashableEndBal =
                product.psprdcid === "N" ? transaction.pstrxerb : "0.00";
            }
          }

          if (transaction.createdAt) {
            obj.transCreatedAt = await formatDate(transaction.createdAt);
          } else obj.transCreatedAt = "";
          if (transaction.pstrxdat) {
            obj.pstrxdat = await formatDate(transaction.pstrxdat);
          } else obj.pstrxdat = "";

          obj.pstrxurb = transaction.pstrxurb;

          obj.pstrxstd = await formatDate(transaction.pstrxstd);
          if (transaction.pstrxexp) {
            obj.pstrxexp = await formatDate(transaction.pstrxexp);
          } else obj.pstrxexp = "";
          if (transaction.pstrxtcd) {
            let option = {};

            let tranCode = await pstrnscd.findOne({
              where: { pstrnscd: transaction.pstrxtcd },
            });
            if (tranCode && tranCode.pstrndsc) {
              obj.pstrxtcd = transaction.pstrxtcd + " - " + tranCode.pstrndsc;
            } else {
              obj.pstrxtcd = transaction.pstrxtcd;
            }
            if (tranCode && tranCode.pstrndcr) {
              obj.pstrndcr = tranCode.pstrndcr;
            }
          }

          obj.pstrxamt = transaction.pstrxamt;

          rows.push(obj);
        }

        rows.push({});
      }
    }
  } else if (rpt_type == "UC") {
    let members = await psrwdmbr.findAll({ raw: true, order: ["psrwmuid"] });
    for (var i = 0; i < members.length; i++) {
      let member = members[i];
      let policies = await psrwdpol.findAll({
        where: { psrwmuid: member.psrwmuid },
        raw: true,
      });
      for (var j = 0; j < policies.length; j++) {
        let policy = policies[j];
        let acc = await psrwdacn.findOne({
          where: { psrwpoid: policy.psrwpoid, psrwaprd: "UC" },
          raw: true,
        });
        let option = {};
        if (type != "L") {
          option.pspflpdt = {
            [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
          };
        }
        let pfls = await psrwdpfl.findAll({
          where: { psrwaccn: acc.psrwaccn, ...option },
          raw: true,
        });
        pfls.sort(compare);
        for (var k = 0; k < pfls.length; k++) {
          let pfl = pfls[i];
          let obj = {};
          obj.psrwmuid = member.psrwmuid;
          obj.psrwmbnm = member.psrwmbnm;
          obj.psrwpoid = policy.psrwpoid;
          obj.createdAt = await common.formatDate(policy.createdAt, "-");
          if (policy && policy.psrwhoid) {
            let policyHolder = await psrwdmbr.findOne({
              where: { psrwmuid: policy.psrwhoid },
              raw: true,
            });
            if (policyHolder && policyHolder.psrwmbnm)
              obj.psrwhoiddsc = policyHolder.psrwmbnm;
            else obj.psrwhoiddsc = "";
          } else {
            obj.psrwhoiddsc = "";
          }
          if (policy && policy.psrwaveh) {
            obj.psrwaveh = policy.psrwaveh;
          } else {
            obj.psrwaveh = "";
          }
          if (policy && policy.psrwduid) {
            let driver = await psrwdmbr.findOne({
              where: { psrwmuid: policy.psrwduid },
              raw: true,
            });
            if (driver && driver.psrwmbnm) obj.psrwduiddsc = driver.psrwmbnm;
            else obj.psrwduiddsc = "";
          } else {
            obj.psrwduiddsc = "";
          }
          obj.psrwmphn = policy.psrwmphn;
          obj.pspflpdt = await formatDate(pfl.pspflpdt);
          obj.pspflpdy = pfl.pspflpdy;
          obj.pspfladp = pfl.pspfladp;
          obj.pspfludy = pfl.pspfludy;
          obj.pspflldy = pfl.pspflldy;
          obj.pspflala = pfl.pspflala;
          obj.pspfladc = pfl.pspfladc;
          obj.pspflaln = pfl.pspflaln;
          obj.pspflpmt = pfl.pspflpmt;
          obj.pspflppd = pfl.pspflppd;
          obj.pspflapa = pfl.pspflapa;
          obj.pspfllen = pfl.pspfllen;
          rows.push(obj);
        }
        rows.push({});
      }
    }
  } else if (rpt_type == "DC") {
    let members = await psrwdmbr.findAll({ raw: true, order: ["psrwmuid"] });
    for (var i = 0; i < members.length; i++) {
      let member = members[i];
      let policies = await psrwdpol.findAll({
        where: { psrwmuid: member.psrwmuid },
        raw: true,
      });
      for (var j = 0; j < policies.length; j++) {
        let policy = policies[j];
        let acc = await psrwdacn.findOne({
          where: { psrwpoid: policy.psrwpoid, psrwaprd: "DC" },
          raw: true,
        });
        let option = {};
        if (type != "L") {
          option.pspflpdt = {
            [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
          };
        }
        let pfls = await psrwdpfl.findAll({
          where: { psrwaccn: acc.psrwaccn, ...option },
          raw: true,
        });
        pfls.sort(compare);
        for (var k = 0; k < pfls.length; k++) {
          let pfl = pfls[i];
          let obj = {};
          obj.psrwmuid = member.psrwmuid;
          obj.psrwmbnm = member.psrwmbnm;
          obj.psrwpoid = policy.psrwpoid;
          obj.createdAt = await common.formatDate(policy.createdAt, "-");
          if (policy && policy.psrwhoid) {
            let policyHolder = await psrwdmbr.findOne({
              where: { psrwmuid: policy.psrwhoid },
              raw: true,
            });
            if (policyHolder && policyHolder.psrwmbnm)
              obj.psrwhoiddsc = policyHolder.psrwmbnm;
            else obj.psrwhoiddsc = "";
          } else {
            obj.psrwhoiddsc = "";
          }
          if (policy && policy.psrwaveh) {
            obj.psrwaveh = policy.psrwaveh;
          } else {
            obj.psrwaveh = "";
          }
          if (policy && policy.psrwduid) {
            let driver = await psrwdmbr.findOne({
              where: { psrwmuid: policy.psrwduid },
              raw: true,
            });
            if (driver && driver.psrwmbnm) obj.psrwduiddsc = driver.psrwmbnm;
            else obj.psrwduiddsc = "";
          } else {
            obj.psrwduiddsc = "";
          }
          obj.psrwmphn = policy.psrwmphn;
          obj.pspflpdt = await formatDate(pfl.pspflpdt);
          obj.pspflpdy = pfl.pspflpdy;
          obj.pspfladp = pfl.pspfladp;
          obj.pspfludy = pfl.pspfludy;
          obj.pspflldy = pfl.pspflldy;
          obj.pspflala = pfl.pspflala;
          obj.pspfladc = pfl.pspfladc;
          obj.pspflaln = pfl.pspflaln;
          obj.pspflpmt = pfl.pspflpmt;
          obj.pspflppd = pfl.pspflppd;
          obj.pspflapa = pfl.pspflapa;
          obj.pspfllen = pfl.pspfllen;
          obj.pspfldsc = pfl.pspfldsc;
          obj.pspflasc = pfl.pspflasc;
          obj.pspfldsr = pfl.pspfldsr;
          obj.pspfldse = pfl.pspfldse;
          rows.push(obj);
        }
        rows.push({});
      }
    }
  } else if (rpt_type == "SC") {
    let members = await psrwdmbr.findAll({ raw: true, order: ["psrwmuid"] });
    for (var i = 0; i < members.length; i++) {
      let member = members[i];
      let policies = await psrwdpol.findAll({
        where: { psrwmuid: member.psrwmuid },
        raw: true,
      });
      for (var j = 0; j < policies.length; j++) {
        let policy = policies[j];
        let acc = await psrwdacn.findOne({
          where: { psrwpoid: policy.psrwpoid, psrwaprd: "SC" },
          raw: true,
        });
        let option = {};
        if (type != "L") {
          option.pspflpdt = {
            [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
          };
        }
        let pfls = await psrwdpfl.findAll({
          where: { psrwaccn: acc.psrwaccn, ...option },
          raw: true,
        });
        pfls.sort(compare);
        for (var k = 0; k < pfls.length; k++) {
          let pfl = pfls[i];
          let obj = {};
          obj.psrwmuid = member.psrwmuid;
          obj.psrwmbnm = member.psrwmbnm;
          obj.psrwpoid = policy.psrwpoid;
          obj.createdAt = await common.formatDate(policy.createdAt, "-");
          if (policy && policy.psrwhoid) {
            let policyHolder = await psrwdmbr.findOne({
              where: { psrwmuid: policy.psrwhoid },
              raw: true,
            });
            if (policyHolder && policyHolder.psrwmbnm)
              obj.psrwhoiddsc = policyHolder.psrwmbnm;
            else obj.psrwhoiddsc = "";
          } else {
            obj.psrwhoiddsc = "";
          }
          if (policy && policy.psrwaveh) {
            obj.psrwaveh = policy.psrwaveh;
          } else {
            obj.psrwaveh = "";
          }
          if (policy && policy.psrwduid) {
            let driver = await psrwdmbr.findOne({
              where: { psrwmuid: policy.psrwduid },
              raw: true,
            });
            if (driver && driver.psrwmbnm) obj.psrwduiddsc = driver.psrwmbnm;
            else obj.psrwduiddsc = "";
          } else {
            obj.psrwduiddsc = "";
          }
          obj.psrwmphn = policy.psrwmphn;
          obj.pspflpdt = await formatDate(pfl.pspflpdt);
          obj.pspflpdy = pfl.pspflpdy;
          obj.pspfladp = pfl.pspfladp;
          obj.pspfludy = pfl.pspfludy;
          obj.pspflldy = pfl.pspflldy;
          obj.pspflala = pfl.pspflala;
          obj.pspfladc = pfl.pspfladc;
          obj.pspflaln = pfl.pspflaln;
          obj.pspflpmt = pfl.pspflpmt;
          obj.pspflppd = pfl.pspflppd;
          obj.pspflapa = pfl.pspflapa;
          obj.pspflast = pfl.pspflast;
          obj.pspflacs = pfl.pspflacs;
          obj.pspflste = pfl.pspflste;
          rows.push(obj);
        }
        rows.push({});
      }
    }
  } else if (rpt_type == "ADJ") {
    let members = await psrwdmbr.findAll({ raw: true, order: ["psrwmuid"] });

    for (var i = 0; i < members.length; i++) {
      let member = members[i];
      let accounts = await psrwdacn.findAll({
        where: { psrwmuid: member.psrwmuid },
        order: ["psrwpoid"],
        raw: true,
      });
      // let totalCashable = 0
      // let totalNonCashable = 0
      for (var j = 0; j < accounts.length; j++) {
        let policy = {};
        let account = accounts[j];
        let option = {};
        if (type != "L") {
          option.pstrxdat = {
            [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
          };
        }

        let tranCodeArr = [];
        let tranCodes = await pstrnscd.findAll({where:{pstrntyp:"ADJ"},raw:true})
        for(let i = 0;i<tranCodes.length;i++){
          tranCodeArr.push(tranCodes[i].pstrnscd)
        }

        let transactions = await psrwdtrx.findAll({
          where: {
            psrwaccn: account.psrwaccn,
            pstrxtcd: tranCodeArr,
            ...option,
          },
          raw: true,
        });
        for (var k = 0; k < transactions.length; k++) {
          let transaction = transactions[k];
          let obj = {};
          obj.psrwmuid = member.psrwmuid;
          obj.psrwmbnm = member.psrwmbnm;
          obj.psrwpoid = account.psrwpoid;

          if (account.psrwpoid) {
            policy = await psrwdpol.findOne({
              where: { psrwpsts: "A", psrwpoid: account.psrwpoid },
              raw: true,
            });
            if (policy.createdAt) {
              obj.createdAt = await formatDate(policy.createdAt);
            } else obj.createdAt = "";

            if (policy && policy.psrwhoid) {
              let policyHolder = await psrwdmbr.findOne({
                where: { psrwmuid: policy.psrwhoid },
                raw: true,
              });
              if (policyHolder && policyHolder.psrwmbnm)
                obj.psrwhoiddsc = policyHolder.psrwmbnm;
              else obj.psrwhoiddsc = "";
            } else {
              obj.psrwhoiddsc = "";
            }
            if (policy && policy.psrwduid) {
              let driver = await psrwdmbr.findOne({
                where: { psrwmuid: policy.psrwduid },
                raw: true,
              });
              if (driver && driver.psrwmbnm) obj.psrwduiddsc = driver.psrwmbnm;
              else obj.psrwduiddsc = "";
            } else {
              obj.psrwduiddsc = "";
            }
          }

          if (transaction.pstrxtcd) {
            let tranCode = await pstrnscd.findOne({
              where: { pstrnscd: transaction.pstrxtcd },
              raw: true,
            });
            if (tranCode) {
              obj.pstrndcr = tranCode.pstrndcr;
              let description = await common.retrieveSpecificGenCodes(
                req,
                "DRCRCDE",
                obj.pstrndcr
              );
              if (description && !_.isEmpty(description.prgedesc))
                obj.pstrndcrdsc = description.prgedesc;
              else obj.pstrndcrdsc = obj.pstrndcr;
            } else {
              obj.pstrndcr = "";
              obj.pstrndcrdsc = "";
            }
          }
          // obj.psrwmphn = String(member.psrwmphn);
          if (policy && policy.psrwaveh) {
            obj.psrwaveh = policy.psrwaveh;
          }

          if (account.psrwaprd) {
            obj.psrwaprd = account.psrwaprd
            let product = await psrwprdp.findOne({
              where: { psprdcde: account.psrwaprd },
              raw: true,
            });
            if (product && product.psprddsc) obj.psrwaprddsc = product.psprddsc;

            // if (product && product.psprdcid) {
            //   obj.cashableEndBal =
            //     product.psprdcid === "Y" ? transaction.pstrxerb : "0.00";
            //   obj.nonCashableEndBal =
            //     product.psprdcid === "N" ? transaction.pstrxerb : "0.00";
            // }
          }

          if (transaction.transCreatedAt) {
            obj.transCreatedAt = await formatDate(transaction.createdAt);
          } else obj.transCreatedAt = "";
          if (transaction.pstrxdat) {
            obj.pstrxdat = await formatDate(transaction.pstrxdat);
          } else obj.pstrxdat = "";

          // obj.pstrxurb = transaction.pstrxurb;

          // obj.pstrxstd = await formatDate(transaction.pstrxstd);
          // if (transaction.pstrxexp) {
          //   obj.pstrxexp = await formatDate(transaction.pstrxexp);
          // } else obj.pstrxexp = "";
          if (transaction.pstrxtcd) {
            let option = {};

            let tranCode = await pstrnscd.findOne({
              where: { pstrnscd: transaction.pstrxtcd },
            });
            if (tranCode && tranCode.pstrndsc) {
              obj.pstrxtcd = transaction.pstrxtcd + " - " + tranCode.pstrndsc;
            } else {
              obj.pstrxtcd = transaction.pstrxtcd;
            }
            if (tranCode && tranCode.pstrndcr) {
              obj.pstrndcr = tranCode.pstrndcr;
            }
          }

          obj.pstrxamt = transaction.pstrxamt;

          let cmkrqt = await pscmkrqt.findOne({
            where: {
              psrqtkey: {
                [Op.like]: "%" + 'pstrxref\\":\\"' + transaction.pstrxref + "%",
              },
            },
            raw: true,
          });
          if (cmkrqt) {
            obj.psrqtckr = cmkrqt.psrqtckr;
            obj.psrqtmkr = cmkrqt.psrqtmkr;
          } else {
            obj.psrqtckr = "";
            obj.psrqtmkr = "";
          }

          rows.push(obj);
        }
      }
      rows.push({});
    }
  } else if (rpt_type == "FC") {
    let members = await psrwdmbr.findAll({ raw: true, order: ["psrwmuid"] });
    for (var i = 0; i < members.length; i++) {
      let member = members[i];
      let member_id = member.psrwmuid;
      let psrwmbnm = member.psrwmbnm;

      let year_start = req.body.year_start;
      let month_start = req.body.month_start;
      let year_end = req.body.year_end;
      let month_end = req.body.month_end;

      for (var j = year_start; j <= year_end; j++) {
        let start = new Date();
        start.setDate(1);
        if (j === start) start.setMonth(month_start);
        else start.setMonth(0);
        // Get Months for the Year
        start.setHours(0, 0, 0, 0);
        start.setFullYear(j);

        let end = new Date();
        if (j === year_end) end.setMonth(month_end);
        else end.setMonth(11);

        end.setDate(end.getDate() - 1);
        end.setHours(23, 59, 59, 999);

        for (var k = start.getMonth(); k < end.getMonth() + 1; k++) {
          let temp_start = new Date(start);
          temp_start.setDate(1);
          temp_start.setMonth(k);

          let temp_end = new Date(temp_start);
          temp_end.setMonth(temp_end.getMonth() + 1);
          temp_end.setDate(temp_end.getDate() - 1);

          let {
            total_fc,
            fc_active,
            fc_inactive,
            referrer_earned,
            referee_earned,
          } = await rewards_common.fc_profiling(
            member_id,
            temp_start,
            temp_end
          );

          let transOption = {}
          transOption.pstrxdat = {
            [Op.and]: [{ [Op.gte]: temp_start }, { [Op.lte]: temp_end }],
          };
          transOption.psrwmuid = member.psrwmuid
          transOption.psrwpoid = {[Op.or] : ['',null]}
          transOption.pstrxsts = "C"
          let transactions = await psrwdtrx.findAll({where:transOption,raw:true,order:[['pstrxdat','DESC']]})
          
          transOption.pstrxsts = {[Op.not]:'C'}

          let expTransactions = await psrwdtrx.findAll({where:transOption,raw:true})
          let trxRefs = []
          for(var w = 0 ;w<expTransactions.length;w++){
            trxRefs.push(expTransactions[w].pstrxref)
          }
          
          let expTransOption = {}
          expTransOption.pstrxref = trxRefs
          
          let expTransSum = await psrwdtre.sum('pstrxcbl',{where:expTransOption,raw:true})
          
        
          transOption.psrwmuid = member.psrwmuid
          transOption.psrwpoid = {[Op.or] : ['',null]}
          transOption.pstrxsts = "C"
          
          let adjustment = 0
       
          for (var z = 0;z<transactions.length;z++){
            let transaction = transactions[z]
            let tranCode = await pstrnscd.findOne({where:{pstrnscd:transaction.pstrxtcd},raw:true})
            if(tranCode.pstrntyp==="ADJ") adjustment+=transaction.pstrxamt
          }

          let earned = 0
          for (var z = 0;z<transactions.length;z++){
            let transaction = transactions[z]
            let tranCode = await pstrnscd.findOne({where:{pstrnscd:transaction.pstrxtcd},raw:true})
            if(tranCode.pstrndcr==="CR") earned+=transaction.pstrxamt
            else if(tranCode.pstrndcr==="DR") earned-=transaction.pstrxamt
          }


          rows.push({
            earned,
            adjustment,
            expiredCredit: expTransSum,
            pstrxurb : transactions.length>0? transactions[0].pstrxurb : 0,
            pstrxerb: transactions.length>0?transactions[0].pstrxerb:0,
            year: j,
            psrwmuid: member_id,
            psrwmbnm: psrwmbnm,
            psrwmphn: String(member.psrwmphn),
            month: await getMonthDescription(k),
            total_fc,
            fc_active,
            fc_inactive,
            referrer_earned,
            referee_earned,
          });
        }
      }
    }
  } else if (rpt_type == "MBRPROMO") {
    let obj = {};
    let members = await psrwdmbr.findAll({ raw: true, order: ["psrwmuid"] });
    for (var i = 0; i < members.length; i++) {
      let member = members[i];

      let option = {};
      if (type != "L") {
        if (from && to) {
          option.psprcrdt = {
            [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
          };
        } else if (from) {
          option.psprcrdt = {
            [Op.and]: [{ [Op.gte]: from }],
          };
        } else if (to) {
          let start = new Date();
          start.setDate(1);
          start.setMonth(0);
          option.psprcrdt = {
            [Op.and]: [{ [Op.lte]: to }],
          };
        }
      }

      option.psmbruid = member.psrwmuid;
      if (req.body.psprccde) option.psprccde = req.body.psprccde;
      option.psprcrst = "CMP";

      let mbrprcs = await psmbrprc.findAll({
        where: option,
        raw: true,
      });

      for (var k = 0; k < mbrprcs.length; k++) {
        let mbrprc = mbrprcs[k];
        let obj = {}
        obj.psrwmuid = member.psrwmuid;
        obj.psrwmbnm = member.psrwmbnm;
        obj.psprcrdt = await formatDate(mbrprc.psprcrdt);
        obj.psprcram = mbrprc.psprcram;
        rows.push(obj);
      }
    }
  } else if (rpt_type == "PROMO") {
    let option = {};
    if (type != "L") {
      if (from && to) {
        option.psprcefd = {
          [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: to }],
        };
      } else if (from) {
        option.psprcefd = {
          [Op.and]: [{ [Op.gte]: from }, { [Op.lte]: new Date() }],
        };
      } else if (to) {
        let start = new Date();
        start.setDate(1);
        start.setMonth(0);
        option.psprcefd = {
          [Op.and]: [{ [Op.gte]: start }, { [Op.lte]: to }],
        };
      }
    } else {
      let start = new Date();
      start.setDate(1);
      start.setMonth(0);
      option.psprcefd = {
        [Op.and]: [{ [Op.gte]: start }, { [Op.lte]: new Date() }],
      };
    }

    if (req.body.psprccde) option.psprccde = req.body.psprccde;

    let promos = await psrwprcp.findAll({
      option,
      raw: true,
      order: ["psprccde"],
    });
    for (var i = 0; i < promos.length; i++) {
      let promo = promos[i];
      let obj = {};
      obj.psprccde = promo.psprccde;
      obj.psprcdsc = promo.psprcdsc;
      obj.psprcrlc = promo.psprcrlc;
      let utilisation = await psmbrprc.sum("psprcram", {
        where: { psprccde: promo.psprccde, psprcrst: "CMP" },
      });

      obj.utilisation = utilisation ? utilisation : 0;
      obj.psprcefd = await formatDate(promo.psprcefd);
      obj.psprcexp = promo.psprcexp? await formatDate(promo.psprcexp): "";

      rows.push(obj);
    }
  } else if (rpt_type == "MBRSTA") {
    let option = {};
    if (req.body.psrwpoid) option.psrwpoid = req.body.psrwpoid;
    if (req.body.psrwaprd) {
      let option2 = {};
      option2.psrwaprd = req.body.psrwaprd;
      if (req.body.psrwpoid) option2.psrwpoid = req.body.psrwpoid;
      option2.psrwmuid = req.body.psrwmuid;
      let account = await psrwdacn.findOne({ where: option2, raw: true });
      option.psrwaccn = account.psrwaccn;
    }
    option.psrwmuid = req.body.psrwmuid
    let transactions = await psrwdtrx.findAll({ where: option, raw: true });

    for (var i = 0; i < transactions.length; i++) {
      let transaction = transactions[i];
      let obj = {};

      obj.pstrxdat = await common.formatDate(transaction.pstrxdat,"-");
      let tranCode = await pstrnscd.findOne({
        where: { pstrnscd: transaction.pstrxtcd },
        raw: true,
      });
      obj.pstrxtcd = transaction.pstrxtcd+ tranCode.pstrndscs ;
      if (tranCode.pstrnaf1 === "BAL") {
        obj.earned = ""
        if(tranCode.pstrndcr==="DR") obj.earned+="-"
        obj.earned = transaction.pstrxamt;
      } else {
        obj.unearned = ""
        if(tranCode.pstrndcr==="DR") obj.unearned+="-"
        obj.unearned = transaction.pstrxamt;
      }
      obj.pstrxerb = transaction.pstrxerb;
      obj.pstrxurb = transaction.pstrxurb;
      obj.pstrxutz = transaction.pstrxutz;
      rows.push(obj)
    }
  }

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (rpt_type == "RWD0001" || rpt_type == "RWD0002") {
      if (obj.psrwaccn && !_.isEmpty(obj.psrwaccn)) {
        const ddd = await psrwdacn.findOne({
          where: {
            psrwaccn: obj.psrwaccn,
          },
          raw: true,
          attributes: ["psrwaprd"],
        });
      }

      if (obj.acj && !_.isEmpty(obj.acj)) {
        const eee = await psrwprdp.findOne({
          where: {
            psprdcde: ddd.psrwaprd,
          },
          raw: true,
          attributes: ["psprddsc"],
        });
        obj.prddsccbn = ddd.psrwaprd + "-" + eee.psprddsc;
      }

      if (obj.acj && !_.isEmpty(obj.acj)) {
        const ccc = await pstrnscd.findOne({
          where: {
            pstrnscd: obj.pstrxtcd,
          },
          raw: true,
          attributes: ["pstrndsc"],
        });
        obj.trnscdcbn = obj.pstrxtcd + "-" + ccc.pstrndsc;
      }

      if (obj.acj && !_.isEmpty(obj.acj)) {
        const aaa = await psrwdpol.findOne({
          where: {
            psrwpoid: obj.psrwpoid,
          },
          raw: true,
          attributes: ["psrwmuid", "psrwaveh", "psrwpnum"],
        });
        obj.psrwmuid = aaa.psrwmuid;
        obj.psrwaveh = aaa.psrwaveh;
        obj.psrwpnum = aaa.psrwpnum;
      }

      if (obj.acj && !_.isEmpty(obj.acj)) {
        const bbb = await psrwdmbr.findOne({
          where: {
            psrwmuid: aaa.psrwmuid,
          },
          raw: true,
          attributes: ["psrwmbnm"],
        });

        obj.psrwmbnm = bbb.psrwmbnm;
      }

      obj.pstrxamt = await common.format_number(obj.pstrxamt);
      // console.log("obj.pstrxdat>>>>>>>>",obj.pstrxdat)
      obj.pstrxdat = await formatDateTime(obj.pstrxdat);
      // console.log("obj.pstrxdat222>>>>>>>>",obj.pstrxdat)
    } else if (rpt_type == "TRX") {
    } else if (rpt_type === "MBR") {
    }

    newRows.push(obj);
  }

  // Write to Excel
  let header = [];

  if (rpt_type == "RWD0001" || rpt_type == "RWD0002") {
    header = [
      { id: "prddsccbn", title: "Reward Product" },
      { id: "pstrxdat", title: "Posting Date" },
      { id: "psrwmbnm", title: "Name" },
      { id: "psrwpnum", title: "Policy No" },
      { id: "psrwaveh", title: "Vehicle Registration No." },
      { id: "trnscdcbn", title: "Transaction Code" },
      { id: "pstrxamt", title: "Transaction Amount" },
    ];
  } else if (rpt_type == "MBR") {
    header = [
      { id: "psrwmuid", title: "Membership ID" },
      { id: "psrwmbnm", title: "Purchaser Name" },
      { id: "psrwpoid", title: "Policy No." },
      { id: "createdAt", title: "Policy Issued Date" },
      { id: "psrwhoiddsc", title: "Insured Name" },
      { id: "psrwduiddsc", title: "Main Driver Name" },
      { id: "psrwmphn", title: "Contact Details" },
      { id: "psrwaveh", title: "Vehicle Number" },
      { id: "psrwaprddsc", title: "Type of Reward" },
      { id: "psrwpefd", title: "Effective Date" },
      { id: "cashableEndBal", title: "End Balance Cashable" },
      { id: "nonCashableEndBal", title: "End Non-cashable" },
    ];
  } else if (rpt_type == "TRX") {
    header = [
      { id: "psrwmuid", title: "Membership ID" },
      { id: "psrwmbnm", title: "Member Name" },
      { id: "psrwpoid", title: "Policy No." },
      { id: "createdAt", title: "Policy Issued Date" },
      { id: "psrwhoiddsc", title: "Insured Name" },
      { id: "psrwduiddsc", title: "Main Driver Name" },
      { id: "psrwmphn", title: "Contact Details" },
      { id: "psrwaveh", title: "Vehicle Number" },
      { id: "psrwaprddsc", title: "Type of Reward" },
      { id: "transCreatedAt", title: "Transaction Date" },
      { id: "pstrxdat", title: "Effective Date" },
      { id: "pstrxexp", title: "Expire Date" },
      { id: "pstrxtcd", title: "Transaction Code" },
      { id: "pstrndcr", title: "DR/CR" },
      { id: "pstrxamt", title: "Trans Amount" },
      { id: "cashableEndBal", title: "Cashable End Bal" },
      { id: "nonCashableEndBal", title: "Non-Cashable End Bal" },
      { id: "pstrxurb", title: "Non-Cashable Unearned" },
    ];
  } else if (rpt_type == "UC") {
    header = [
      { id: "psrwmuid", title: "Membership ID" },
      { id: "psrwmbnm", title: "Member Name" },
      { id: "psrwpoid", title: "Policy No." },
      { id: "createdAt", title: "Policy Issued Date" },
      { id: "psrwhoiddsc", title: "Insured Name" },
      { id: "psrwduiddsc", title: "Main Driver Name" },
      { id: "psrwmphn", title: "Contact Details" },
      { id: "psrwaveh", title: "Vehicle Number" },
      { id: "pspflpdt", title: "Profiling Date" },
      { id: "pspflpdy", title: "Days Paid" },
      { id: "pspfladp", title: "Average Paid" },
      { id: "pspfludy", title: "Days Used" },
      { id: "pspflldy", title: "UC Days" },
      { id: "pspflala", title: "AVG UC" },
      { id: "pspfladc", title: "Admin Disc %" },
      { id: "pspflaln", title: "AVG Net UC" },
      { id: "pspflpmt", title: "OD Premium" },
      { id: "pspflppd", title: "OD Paid" },
      { id: "pspflapa", title: "AVG Paid" },
      { id: "pspfllen", title: "UC Earned" },
    ];
  } else if (rpt_type == "DC") {
    header = [
      { id: "psrwmuid", title: "Membership ID" },
      { id: "psrwmbnm", title: "Member Name" },
      { id: "psrwpoid", title: "Policy No." },
      { id: "createdAt", title: "Policy Issued Date" },
      { id: "psrwhoiddsc", title: "Insured Name" },
      { id: "psrwduiddsc", title: "Main Driver Name" },
      { id: "psrwmphn", title: "Contact Details" },
      { id: "psrwaveh", title: "Vehicle Number" },
      { id: "pspflpdt", title: "Profiling Date" },
      { id: "pspflpdy", title: "Days Paid" },
      { id: "pspfladp", title: "Average Paid" },
      { id: "pspfludy", title: "Days Used" },
      { id: "pspflldy", title: "UC Days" },
      { id: "pspflala", title: "AVG UC" },
      { id: "pspfladc", title: "Admin Disc %" },
      { id: "pspflaln", title: "AVG Net UC" },
      { id: "pspflpmt", title: "OD Premium" },
      { id: "pspflppd", title: "OD Paid" },
      { id: "pspflapa", title: "AVG Paid" },
      { id: "pspfllen", title: "UC Earned" },
      { id: "pspfldsc", title: "DC Score" },
      { id: "pspflasc", title: "AVG Score" },
      { id: "pspfldsr", title: "DC %" },
      { id: "pspfldse", title: "DC Earned" },
    ];
  } else if (rpt_type == "SC") {
    header = [
      { id: "psrwmuid", title: "Membership ID" },
      { id: "psrwmbnm", title: "Member Name" },
      { id: "psrwpoid", title: "Policy No." },
      { id: "createdAt", title: "Policy Issued Date" },
      { id: "psrwhoiddsc", title: "Insured Name" },
      { id: "psrwduiddsc", title: "Main Driver Name" },
      { id: "psrwmphn", title: "Contact Details" },
      { id: "psrwaveh", title: "Vehicle Number" },
      { id: "pspflpdt", title: "Profiling Date" },
      { id: "pspflpdy", title: "Days Paid" },
      { id: "pspfladp", title: "Average Paid" },
      { id: "pspfludy", title: "Days Used" },
      { id: "pspflldy", title: "UC Days" },
      { id: "pspflala", title: "AVG UC" },
      { id: "pspfladc", title: "Admin Disc %" },
      { id: "pspflaln", title: "AVG Net UC" },
      { id: "pspflpmt", title: "OD Premium" },
      { id: "pspflppd", title: "OD Paid" },
      { id: "pspflapa", title: "AVG Paid" },
      { id: "pspflast", title: "Walking Steps" },
      { id: "pspflacs", title: "AVG Steps" },
      { id: "pspflste", title: "SC Earning" },
    ];
  } else if (rpt_type == "ADJ") {
    header = [
      { id: "pstrxdat", title: "Transaction Date" },
      { id: "pstrxtcd", title: "Transaction Code" },
      { id: "psrwmuid", title: "Member ID" },
      { id: "psrwmbnm", title: "Member Name" },
      { id: "psrwduiddsc", title: "Main Driver Name" },
      { id: "psrwpoid", title: "Policy No" },
      { id: "psrwaveh", title: "Veh No" },
      { id: "psrwaprd", title: "Reward Type" },
      { id: "pstrxamt", title: "Adjusted Amount" },
      { id: "pstrndcrdsc", title: "DR / CR" },
      { id: "psrqtmkr", title: "Submitted By" },
      { id: "psrqtckr", title: "Approved By" },
    ];
  } else if (rpt_type == "FC") {
    header = [
      { id: "psrwmuid", title: "Membership ID" },
      { id: "psrwmbnm", title: "Member Name" },
      { id: "fc_active", title: "Friend Credit Activate" },
      { id: "fc_inactive", title: "Friend Credit Pending Response" },
      { id: "pstrxurb", title: "Unearned Running" },
      { id: "pstrxerb", title: "Earned Running" },
      { id: "expiredCredit", title: "Expired Credit" },
      { id: "referrer_earned", title: "Total Friend Credit Referrer Amount" },
      { id: "referee_earned", title: "Total Friend Credit Referee Amount" },      { id: "fc_inactive", title: "Friend Credit Pending Response" },
      { id: "adjustment", title: "Friend Credit Manual Adjustment" },
      { id: "earned", title: "Total Friend Credit Earned" },
    ];
  } else if (rpt_type == "MBRPROMO") {
    header = [
      { id: "psrwmuid", title: "Membership ID" },
      { id: "psrwmbnm", title: "Member Name" },
      { id: "psprcrdt", title: "Redemption Date" },
      { id: "psprcram", title: "Discount Value" },
    ];
  } else if (rpt_type == "PROMO") {
    header = [
      { id: "psprccde", title: "Promo Code" },
      { id: "psprcdsc", title: "Promo Description" },
      { id: "psprcrlc", title: "Total" },
      { id: "utilisation", title: "Utilisation" },
      { id: "psprcefd", title: "Promote Period" },
      { id: "psprcexp", title: "Campaign Ends" },
    ];
  } else if (rpt_type == "MBRSTA") {
    header = [
      { id: "pstrxdat", title: "Date" },
      { id: "pstrxtcd", title: "Transaction Code" },
      { id: "earned", title: "Earned Transaction Amount" },
      { id: "pstrxerb", title: "Earned Running Balance" },
      { id: "unearned", title: "Unearned Transaction Amount" },
      { id: "pstrxurb", title: "Unearned Running Balance" },
      { id: "pstrxrmk", title: "Remarks" },
    ];
  }

  let report_type = "";
  let filename = "";

  if (rpt_type == "RWD0001" || rpt_type == "RWD0002") {
    report_type = await common.retrieveSpecificGenCodes(
      null,
      "RWDRPTS",
      rpt_type
    );
    filename = "" + report_type.prgedesc;
    var title = "";
    const currentDate = new Date();
    if (rpt_type == "RWD0001") {
      if (from) {
        title = "REWARD EARNING TRANSACTION REPORT AS " + from + " to " + to;
      } else {
        title = "REWARD EARNING TRANSACTION REPORT AS " + to;
      }
    } else {
      if (from) {
        title = "REWARD REDEMPTION TRANSACTION REPORT AS " + from + " to " + to;
      } else {
        title = "REWARD REDEMPTION TRANSACTION REPORT AS " + to;
      }
    }
    const formattedDate = `${currentDate
      .getDate()
      .toString()
      .padStart(2, "0")}/${(currentDate.getMonth() + 1)
      .toString()
      .padStart(2, "0")}/${currentDate.getFullYear()}`;
    var datePrinted = `Date Generated: ${formattedDate}`;
  } else if (
    rpt_type == "MBR" ||
    rpt_type == "TRX" ||
    rpt_type == "UC" ||
    rpt_type == "DC" ||
    rpt_type == "SC" ||
    rpt_type == "ADJ" ||
    rpt_type == "FC" ||
    rpt_type == "PROMO" 
  ) {
    report_type = await common.retrieveSpecificGenCodes(
      null,
      "RWDRPTS",
      rpt_type
    );
    filename = "" + report_type.prgedesc;
    var title = "";
    const currentDate = new Date();

    var datePrinted = "Report: " + report_type.prgedesc;

    if (from) {
      datePrinted += " From " + (await common.formatDate(from, "/"));
    }
    if (to) {
      datePrinted += " To " + (await common.formatDate(to, "/"));
    }
    const formattedDate = await formatDateTime2(currentDate);
    title = `Date Printed: ${formattedDate}`;
  } else if (rpt_type == "MBRSTA") {
    // let member = await psrwdmbr.findOne({
    //   where: { psrwmuid: req.body.psrwmuid },
    //   raw: true,
    //   order: ["psrwmuid"],
    // });

    let policy = await psrwdpol.findOne({
      where: { psrwpoid: req.body.psrwpoid },
      raw: true,
      attributes: ["psrwaveh"],
    });

    report_type = await common.retrieveSpecificGenCodes(
      null,
      "RWDRPTS",
      rpt_type
    );
    filename = "" + report_type.prgedesc;
    var title = "";
    const currentDate = new Date();
    const formattedDate = await formatDateTime2(currentDate);

    var datePrinted = `Date Printed: ${formattedDate}`;
    title = `Member ID: ${req.body.psrwmuid}`;
    if (req.body.psrwpoid)
      datePrinted +=
        "\nPolicy No.:" + req.body.psrwpoid + " Vehicle No.:" + policy.psrwaveh;
    if (req.body.psrwaprd)
      datePrinted += "\nProduct Code:" + req.body.psrwaprd;

    if (from) {
      title += "\nFrom Date:" + (await common.formatDate(from, "/"));
    }
    if (to) {
      title += " To Date:" + (await common.formatDate(to, "/"));
    }
  } else if (rpt_type==="MBRPROMO"){
    report_type = await common.retrieveSpecificGenCodes(
      null,
      "RWDRPTS",
      rpt_type
    );
    filename = "" + report_type.prgedesc;
    var title = "";
    const currentDate = new Date();

    var datePrinted = "Report: " + report_type.prgedesc;

    if (from) {
      datePrinted += " From " + (await common.formatDate(from, "/"));
    }
    if (to) {
      datePrinted += " To " + (await common.formatDate(to, "/"));
    }

    const promoCode = await psrwprcp.findOne({where:{psprccde:req.body.psprccde},raw:true})

    const formattedDate = await formatDateTime2(currentDate);
    title = `Date Printed: ${formattedDate}\nPromo Code:${promoCode.psprcdsc}`;
  }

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
      prrpttyp: rpt_type,
      prrptgdt: new Date(),
      prrptsts: "P",
      prrptusr: req.user.psusrunm,
    })
    .then((data) => {
      rpthis = data.get({ plain: true });
    });

  let date = "";

  // common.writeReport(req, header, newRows, rpthis, filename, type, date, format, req.body.htmlCode, rpt_type == "RWD0001" || rpt_type == "RWD0002" ? title : "", rpt_type == "RWD0001" || rpt_type == "RWD0002" ? datePrinted : "").catch(err => {
  //     console.log(err);
  // });
  let path = "";
  path = RPTPath + filename;
  // if (format == "CSV") {
  const csvWriter = createCsvWriter({
    path: path,
    header: header,
    alwaysQuote: true,
  });
  if (title != "" && datePrinted != "") {
    csvWriter
      .writeRecords(newRows)
      .then(async () => {
        appendStartDefined(req, filename, date, type, title, datePrinted);
        // Update to Report Table
        await prrpthis.update(
          {
            prrptsts: "C",
          },
          {
            where: {
              id: rpthis.id,
            },
          }
        );
      })
      .catch(async (err) => {
        console.log("RPTHIS", err);
        // Update to Report Table
        await prrpthis.update(
          {
            prrptsts: "E",
          },
          {
            where: {
              id: rpthis.id,
            },
          }
        );
      });
  } else {
    csvWriter
      .writeRecords(data)
      .then(async () => {
        appendStartDefined(req, filename, date, type);
        // Update to Report Table
        await prrpthis.update(
          {
            prrptsts: "C",
          },
          {
            where: {
              id: rpthis.id,
            },
          }
        );
      })
      .catch(async (err) => {
        console.log("RPTHIS", err);
        // Update to Report Table
        await prrpthis.update(
          {
            prrptsts: "E",
          },
          {
            where: {
              id: rpthis.id,
            },
          }
        );
      });
  }

  // }

  return returnSuccessMessage(req, 200, "REQUESTSUBMITTED", res);
};

// exports.generatePdfTemplate = async (req, res) => {
//     //Validation
//     const { errors, isValid } = validatePrrpttmpInput(req.body, 'A');
//     if (!isValid) return returnError(req, 400, errors, res);

//     prrpttmp.findOne({
//         where: {
//             prrptcde: req.body.prrptcde,
//         }, raw: true
//     }).then(data => {
//         if (data) return returnError(req, 400, { prrptcde: "RECORDEXISTS" }, res);

//         const new_rpttmp = {
//             prrptcde: req.body.prrptcde,
//             prrptttl: req.body.prrptttl,
//             prrptscd: req.body.prrptscd,
//             crtuser: req.user.psusrunm,
//             mntuser: req.user.psusrunm
//         }

//         prrpttmp.create(new_rpttmp).then(data => {
//             let created = data.get({ plain: true });
//             common.writeMntLog('prrpttmp', null, null, created.prrptcde , 'A', req.user.psusrunm);
//             return returnSuccessMessage(req, 200, "RECORDCREATED", res);
//         }).catch(err => {
//             console.log(err);
//             return returnError(req, 500, "UNEXPECTEDERROR", res);
//         });
//     }).catch(err => {
//         console.log(err);
//         return returnError(req, 500, "UNEXPECTEDERROR", res);
//     });
// }
// exports.test = async (req,res)=>{
//     // Create a browser instance
//     const browser = await puppeteer.launch();

//     // Create a new page
//     const page = await browser.newPage();

//     // Website URL to export as pdf
//     const website_url = 'data:text/html;charset=utf-8,%0A%20%20%20%20%20%20%20%20%3Cdiv%20style=%22display:flex;flex-direction:row;justify-content:space-between%22%3E%0A%20%20%20%20%20%20%20%20%3Ch1%20style=%22font-size:10;margin-left:200;%22%3Etest%3C/h1%3E%0A%20%20%20%20%20%20%20%20%3Ch1%20style=%22font-size:30;margin-right:100;%22;%3EDate%3C/h1%3E%0A%20%20%20%20%20%20%20%20%3C/div%3E%0A%20%20%20%20%20%20%20%20%3Cdiv%3E%0A%20%20%20%20%20%20%20%20%3Ctable%20border=1%3E%3Ctr%3E%3Cth%3ECard%20Number%3C/th%3E%3Cth%3ECard%20Number%3C/th%3E%3C/tr%3E%3C/table%3E%0A%20%20%20%20%20%20%20%20%3C/div%3E%0A%20%20%20%20%20%20%20%20';

//     // Open URL in current page
//     await page.goto(website_url, { waitUntil: 'networkidle0' });

//     //To reflect CSS used for screens instead of print
//     await page.emulateMediaType('screen');

//   // Downlaod the PDF
//     const pdf = await page.pdf({
//       path: 'result.pdf',
//       margin: { top: '100px', right: '50px', bottom: '100px', left: '50px' },
//       printBackground: true,
//       format: 'A4',
//     });

//     // Close the browser instance
//     await browser.close();

//     return returnSuccessMessage(req,200,"DONE",res)

// }

// exports.tryEditing = async(req,res) =>{
//     // const url = 'https://pdf-lib.js.org/assets/with_update_sections.pdf'
//     // const existingPdfBytes = await fetch(url).then(res => res.arrayBuffer())
//     // const pdfDoc = await PDFDocument.load(existingPdfBytes)

//     const pdfData = await fsP.readFile(RPTPath+'result.pdf');
//     const pdfDoc = await PDFDocument.load(pdfData)
//     const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica)

//     const pages = pdfDoc.getPages()
//     const firstPage = pages[0]
//     console.log("length",pages.length)
//     const { width, height } = firstPage.getSize()
// //     const page = pdfDoc.addPage()
// // page.drawText('You can create PDFs!')

//     // console.log("EHGITH",height)
//     firstPage.drawText('This text was added with JavaScript!', {
//       x: 0,
//       y: height/2,
//       size: 100,
//       font: helveticaFont,
//       color: rgb(0.95, 0.1, 0.1),
//     //   rotate: degrees(-45    ),
//     })

//     const pdfBytes = await pdfDoc.save()
//     fs.writeFile(RPTPath+'result.pdf',pdfBytes,function (err) {
//         if (err) throw err;
//         console.log('Write pdf error: ',err)
//       })
//     // res.download(pdfBytes, "test.pdf");
//     // console.log(pdfBytes)
//     return returnSuccessMessage(req,200,"SUCCESS",res)
// }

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
async function formatDate(value) {
  return new Promise(async (resolve, reject) => {
    try {
      let date = new Date(value);
      if (date && !isNaN(date.getTime()))
        return resolve(
          _.padStart(
            _.padStart(date.getDate(), 2, "0") +
              "-" +
              (await formatMonth(date.getMonth())) +
              "-" +
              date.getFullYear(),
            2,
            "0"
          )
        );
      else return resolve("");
    } catch (err) {
      return resolve(value);
    }
  });
}
async function formatDateTime2(value) {
  return new Promise(async (resolve, reject) => {
    try {
      let date = new Date(value);
      if (date && !isNaN(date.getTime())) {
        return resolve(
          (await common.formatDate(date, "/")) +
            " " +
            date.toTimeString().split(" ")[0]
        );
      } else return resolve("");
    } catch (err) {
      return resolve(value);
    }
  });
}

async function appendStartDefined(
  req,
  filename,
  date,
  type,
  title = "",
  datePrinted = ""
) {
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
        var report_type;
        if (rpt.prrpttyp != "RWD0001" || rpt.prrpttyp != "RWD0002") {
          report_type = await common.retrieveSpecificGenCodes(
            req,
            "RPTTYPE",
            rpt.prrpttyp
          );
        } else {
          report_type = title;
        }

        let file = `${path}${filename}`;
        var line = [];
        var secondLine = "";

        line.push(datePrinted + "\n" + title + "\n\n");

        fs.readFile(file, "utf8", (err, data) => {
          if (err) throw err;
          data = "\n" + data;
          const newData = data.replace(/^/, line + secondLine);
          fs.writeFile(file, newData, function (err) {
            if (err) throw err;
          });
        });
      } else throw err;
    })
    .catch((err) => {
      console.log(err);
      throw err;
    });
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
  });
}
