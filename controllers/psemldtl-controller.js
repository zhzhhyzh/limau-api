// Import
const db = require("../models");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const _ = require("lodash");

// Table File
const psemldtl = db.psemldtl;
const prrpthis = db.prrpthis;
const psmbrprf = db.psmbrprf;
const psdocmas = db.psdocmas;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");

// Input Validation
const validatePsemldtlInput = require("../validation/psemldtl-validation");

exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  if (!_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        // Dont need this one
        // { pspricde: { [Op.like]: '%' + req.query.search + '%' } },
        // { pspricde: req.query.search },
        { psemladr: { [Op.like]: "%" + req.query.search + "%" } },
        { psemladr: req.query.search },
      ],
    };
  }

  if (req.query.psemlsts) option.psemlsts = req.query.psemlsts;
  if (req.query.from && !_.isEmpty("" + req.query.from)) {
    let fromDate = new Date(req.query.from);
    fromDate.setHours(0, 0, 0, 0);
    if (!_.isNaN(fromDate.getTime())) {
      if (req.query.to && !_.isEmpty("" + req.query.to)) {
        let toDate = new Date(req.query.to);
        toDate.setHours(23, 59, 59, 999);
        if (!_.isNaN(toDate.getTime())) {
          option.psemlstd = {
            [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }],
          };
        } else {
          option.psemlstd = {
            [Op.gte]: fromDate,
          };
        }
      } else {
        option.psemlstd = {
          [Op.gte]: fromDate,
        };
      }
    }
  } else if (req.query.to && !_.isEmpty("" + req.query.to)) {
    let toDate = new Date(req.query.to);
    toDate.setHours(23, 59, 59, 999);
    if (!_.isNaN(toDate.getTime())) {
      option.psemlstd = {
        [Op.lte]: toDate,
      };
    }
  }
  const { count, rows } = await psemldtl.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [["psemladr", "ASC"]],
    where: option,
    raw: true,
    attributes: [
      ["psemladr", "id"],
      "psemladr",
      "psemlsts",
      "psemlstd",
      "psemlamb",
      "psemlmbn",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];
    if (!_.isEmpty(obj.psemlsts)) {
      let description = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.psemlsts
      );
      obj.psemlstsdsc = description.prgedesc ? description.prgedesc : "";
    }
    if (!_.isEmpty(obj.psemlamb)) {
      let description = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.psemlamb
      );
      obj.psemlambdsc = description.prgedesc ? description.prgedesc : "";
    }

    // if(!_.isEmpty(obj.psemlstd)){
    obj.psemlstd = await common.formatDate(obj.psemlstd, "-");
    // }
    newRows.push(obj);
  }

  // if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'psitmpar', key: ['pspricde'] } }, res);
  // This is children File, Children file is 2 key. Pricing Plan Code + Pricing Plan Item Code
  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "psitmpar", key: ["pspricde", "psitmcde"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.findOne = async (req, res) => {
  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    await psemldtl
      .findOne({
        where: {
          psemladr: req.query.id,
        },
        raw: true,
      })
      .then(async (email) => {
        if (email) {
          if (!_.isEmpty(email.psemlsts)) {
            let description = await common.retrieveSpecificGenCodes(
              req,
              "YESORNO",
              email.psemlsts
            );
            email.psemlstsdsc = description.prgedesc
              ? description.prgedesc
              : "";
          }
          if (!_.isEmpty(email.psemlamb)) {
            let description = await common.retrieveSpecificGenCodes(
              req,
              "YESORNO",
              email.psemlamb
            );
            email.psemlambdsc = description.prgedesc
              ? description.prgedesc
              : "";
          }

          return returnSuccess(200, email, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.create = async (req, res) => {
  try {
    // Validation
    const { errors, isValid } = validatePsemldtlInput(req.body, "A");
    if (!isValid) return returnError(req, 400, errors, res);

    // Validate General Code
    // let description = await common.retrieveSpecificGenCodes(
    //   req,
    //   "YESORNO",
    //   req.body.psemlsts
    // );
    // if (!description || _.isEmpty(description.prgedesc)) {
    //   return returnError(req, 400, { psemlsts: "INVALIDDATAVALUE" }, res);
    // }
    // description = await common.retrieveSpecificGenCodes(
    //   req,
    //   "YESORNO",
    //   req.body.psemlamb
    // );
    // if (!description || _.isEmpty(description.prgedesc)) {
    //   return returnError(req, 400, { psemlamb: "INVALIDDATAVALUE" }, res);
    // }

    const eml = await psemldtl.findOne({
      where: { psemladr: req.body.psemladr },
      raw: true,
      attributes: ["psemladr"],
    });

    if (eml) {
      return returnError(req, 400, { psemladr: "RECORDEXISTS" }, res);
    }

    let member = await psmbrprf.findOne({
      where: { psmbreml: req.body.psemladr },
      raw: true,
      attributes: ["psmbrnme"],
    });
    // Create new plan
    const newItem = {
      psemladr: req.body.psemladr,
      psemlsts: "Y",
      psemlstd: new Date(),
      psemlamb: member ? "Y" : "N",
      psemlmbn: member ? member.psmbrnme : "",
      crtuser: req.user.psusrunm,
      mntuser: req.user.psusrunm,
    };

    await psemldtl.create(newItem);
    common.writeMntLog(
      "psemldtl",
      null,
      null,
      newItem.psemladr,
      "A",
      req.user.psusrunm,
      "Email Leads Detail",
      newItem.psemladr
    );
    return returnSuccessMessage(req, 200, "RECORDCREATED", res);
  } catch (err) {
    console.log(err);
    return returnError(req, 500, "UNEXPECTEDERROR", res);
  }
};

exports.update = async (req, res) => {
  try {
    //Validation
    const { errors, isValid } = validatePsemldtlInput(req.body, "C");
    if (!isValid) return returnError(req, 400, errors, res);

    const id = req.body.id;
    if (!id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    // let description = await common.retrieveSpecificGenCodes(
    //   req,
    //   "YESORNO",
    //   req.body.psemlsts
    // );
    // if (!description || _.isEmpty(description.prgedesc)) {
    //   return returnError(req, 400, { psemlsts: "INVALIDDATAVALUE" }, res);
    // }
    // description = await common.retrieveSpecificGenCodes(
    //   req,
    //   "YESORNO",
    //   req.body.psemlamb
    // );
    // if (!description || _.isEmpty(description.prgedesc)) {
    //   return returnError(req, 400, { psemlamb: "INVALIDDATAVALUE" }, res);
    // }

    await psemldtl
      .findOne({
        where: {
          psemladr: id,
        },
        raw: true,
        attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
      })
      .then((eml) => {
        if (eml) {
          const new_data = {
            psemlsts: req.body.psemlsts,
            psemlstd:
              req.body.psemlsts === eml.psemlsts ? eml.psemlstd : new Date(),
            // psemlamb: req.body.psemlamb,
            // psemlmbn: req.body.psemlmbn,
            mntuser: req.user.psusrunm,
          };

          psemldtl
            .update(new_data, {
              where: {
                id: eml.id,
              },
              returning: true,
              plain: true,
            })
            .then(async () => {
              common.writeMntLog(
                "psemldtl",
                eml,
                await psemldtl.findByPk(eml.id, { raw: true }),
                eml.psemladr,
                "C",
                req.user.psusrunm,
                "Email Leads Detail",
                eml.psemladr
              );
              return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
            })
            .catch((err) => {
              return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        } else return returnError(req, 500, "NORECORDFOUND", res);
      });
  } catch (err) {
    console.log(err);
    return returnError(req, 500, "UNEXPECTEDERROR", res);
  }
};

exports.generateReport = async (req, res) => {
  let type = req.body.type ? req.body.type : "L";
  // let rpt_type = req.body.prrpttyp ? req.body.prrpttyp : "";
  // if (!rpt_type || _.isEmpty(rpt_type)) return returnError(req, 500, "REPORTTYPEISREQUIRED", res);

  let format = "CSV";

  let from = req.body.from;
  let to = req.body.to;
  let psemlsts = req.body.psemlsts;
  let search = req.body.search;
  // let year = req.body.year ? req.body.year : new Date().getFullYear();
  // let month = req.body.month;

  if (_.isEmpty(type))
    return returnError(req, 500, "REPORTTYPEISREQUIRED", res);

  let rows = [];
  let start_date = new Date();
  let end_date = new Date();
  if (type == "R") {
    if (from && !_.isEmpty("" + from)) {
      start_date = new Date(from);
      start_date.setHours(0, 0, 0, 0);

      if (to && !_.isEmpty("" + to)) {
        end_date = new Date(to);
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

  let option = {};
  if (start_date && !_.isNaN(start_date.getTime())) {
    if (end_date && !_.isNaN(end_date.getTime())) {
      option.psemlstd = {
        [Op.and]: [{ [Op.gte]: start_date }, { [Op.lte]: end_date }],
      };
    } else {
      option.psemlstd = { [Op.gte]: start_date };
    }
  } else {
    if (end_date && !_.isNaN(end_date.getTime())) {
      option.psemlstd = {
        [Op.lte]: end_date,
      };
    } else {
      let today = new Date();
      today.setHours(23, 59, 59, 999);
      option.psemlstd = {
        [Op.lte]: today,
      };
      // return returnError(req, 500, "DATERANGEISREQUIRED", res);
    }
  }

  if (search)
    option.psemladr = {
      [Op.like]: "%" + req.body.search + "%",
    };

  if (psemlsts) option.psemlsts = psemlsts;

  rows = await psemldtl.findAll({
    where: option,
    attributes: ["psemladr", "psemlsts", "psemlstd", "psemlamb", "psemlmbn"],
    raw: true,
    order: [["psemlstd", "asc"]],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (!_.isEmpty(obj.psemlsts)) {
      let description = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.psemlsts
      );
      obj.psemlstsdsc = description.prgedesc ? description.prgedesc : "";
    }
    if (!_.isEmpty(obj.psemlamb)) {
      let description = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.psemlamb
      );
      obj.psemlambdsc = description.prgedesc ? description.prgedesc : "";
    }
    // if (!_.isEmpty(obj.psemlstd)) {
    //   obj.psemlstd = await common.formatDate(obj.psemlstd,"-")
    // }

    let newObj = {};
    newObj.psemladr = obj.psemladr;
    newObj.psemlstsdsc = obj.psemlstsdsc;
    newObj.psemlstd = await common.formatDate(obj.psemlstd, "-");
    newObj.psemlamb = obj.psemlamb;
    newObj.psemlnme = obj.psemlnme ? obj.psemlnme : "";

    newRows.push(newObj);
  }

  // Write to Excel
  let header = [];

  header = [
    { id: "psemladr", title: "Email Address" },
    { id: "psemlstsdsc", title: "Status" },
    { id: "psemlstd", title: "Status Date" },
    { id: "psemlamb", title: "Apps Member" },
    { id: "psemlnme", title: "Name" },
  ];

  let filename = "";
  // if (!start_date || _.isNaN(start_date.getTime())) start_date = new Date();
  // if (!end_date || _.isNaN(end_date.getTime())) end_date = new Date();

  let dd_start = "";
  let mm_start = "";
  let yy_start = "";
  let dd_end = "";
  let mm_end = "";
  let yy_end = "";
  if (type === "R") {
    if(!req.body.from) start_date = new Date(rows[0].psemlstd)
    if(!req.body.to) end_date = new Date()
    dd_start = start_date.getDate();
    mm_start = start_date.getMonth() + 1;
    yy_start = start_date.getFullYear().toString().substring(-2);
    dd_end = end_date.getDate();
    mm_end = end_date.getMonth() + 1;
    yy_end = end_date.getFullYear().toString().substring(-2);
    // let month_desc = await formatMonth(parseInt(month) - 1, "S");

    filename =
      "Email Leads Listing" +
      "-" +
      yy_start +
      _.padStart(mm_start, "2", "0") +
      _.padStart(dd_start, "2", "0") +
      "-" +
      yy_end +
      _.padStart(mm_end, "2", "0") +
      _.padStart(dd_end, "2", "0");
  } else {
    filename = "Email Leads Listing";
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
      prrpttyp: "EMLDTL",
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
  else if (type == "R") {

    if((req.body.from && req.body.to)||req.body.from)
    date =
      _.padStart(dd_start, "2", "0") +
      "/" +
      _.padStart(mm_start, "2", "0") +
      "/" +
      yy_start +
      " - " +
      _.padStart(dd_end, "2", "0") +
      "/" +
      _.padStart(mm_end, "2", "0") +
      "/" +
      yy_end +
      "\n";
        else {
          start_date = new Date(rows[0].psemlstd)
          dd_start = start_date.getDate();
          mm_start = start_date.getMonth() + 1;
          yy_start = start_date.getFullYear().toString().substring(-2);
          date =
          _.padStart(dd_start, "2", "0") +
          "/" +
          _.padStart(mm_start, "2", "0") +
          "/" +
          yy_start +
          " - " +
          _.padStart(dd_end, "2", "0") +
          "/" +
          _.padStart(mm_end, "2", "0") +
          "/" +
          yy_end +
          "\n";
        }
  }
  date += "Status: ";
  if (req.body.status === "Y") date += "Subscribed";
  else if (req.body.status === "N") date += "Unsubscribed";
  else date += "All";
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

  await common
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

  return returnSuccess(200, { filename }, res);
  // } return returnSuccessMessage(req, 200, "REQUESTSUBMITTED", res);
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
