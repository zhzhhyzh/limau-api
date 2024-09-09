const express = require("express");
const router = express.Router();
const _ = require("lodash");
const db = require("../models");

// Models
const psnotmda = db.psnotmda;
const psmbrprf = db.psmbrprf;
const psnotipf = db.psnotipf;
const pspripar = db.pspripar;
const psusrprf = db.psusrprf;
const psnotsgp = db.psnotsgp;
const pscifmas = db.pscifmas;
const psvehpar = db.psvehpar;
const psnotgrp = db.psnotgrp;
const pstblmas = db.pstblmas;
const pschnpar = db.pschnpar;
const pstrnscd = db.pstrnscd;
const psrwprdp = db.psrwprdp;
const pscmkpar = db.pscmkpar;
const prawrkgp = db.prawrkgp;
const prwrkusr = db.prwrkusr;
const psafbpar = db.psafbpar;
const igcifmas = db.igcifmas;
const psrwdmbr = db.psrwdmbr;
const psrwdpol = db.psrwdpol;
const psrwdacn = db.psrwdacn;
const psrwprcp = db.psrwprcp;

const Op = db.Sequelize.Op;

// Common Functions
const returnSuccess = require("../common/success");
const common = require("../common/common");
const returnError = require("../common/error");
// -- Load Common Authentication -- //
const authenticateRoute = require("../common/authenticate");

// @route   GET api/ddl/actcde
// @desc    Action Code
// @access  Private
router.get("/general", async (req, res) => {
  let code = req.query.code;
  let direction = req.query.direction;
  if (!code)
    return returnError(req, 400, { code: "GENERALCODEISREQUIRED", res });
  let genCodes = await common.retrieveGenCodes(
    req,
    code,
    direction ? direction : ""
  );
  return returnSuccess(200, genCodes, res);
});

// @route   POST api/ddl/psmbrprf
// @desc    Courier
// @access  Private
router.get("/psmbrprf", authenticateRoute, async (req, res) => {
  let option = {};
  if (req.query.search && !_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        { psmbruid: req.query.search },
        { psmbruid: { [Op.like]: "%" + req.query.search + "%" } },
        { psmbrnam: req.query.search },
        { psmbrnam: { [Op.like]: "%" + req.query.search + "%" } },
        { psmbrphn: req.query.search },
        { psmbrphn: { [Op.like]: "%" + req.query.search + "%" } },
      ],
    };
  }
  psmbrprf
    .findAll({
      where: option,
      raw: true,
      attributes: ["psmbruid", "psmbrnam", "psmbrphn"],
    })
    .then((mbr) => {
      if (mbr) return returnSuccess(200, { data: mbr }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});

// @route   POST api/ddl/psusrprf
// @desc    User List
// @access  Private
router.get("/psusrprf", authenticateRoute, async (req, res) => {
  let option = {};
  if (req.query.search && !_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        { psusrunm: req.query.search },
        { psusrunm: { [Op.like]: "%" + req.query.search + "%" } },
        { psusrnam: req.query.search },
        { psusrnam: { [Op.like]: "%" + req.query.search + "%" } },
      ],
    };
  }

  option.psusrtyp = "ADM";
  psusrprf
    .findAll({
      where: option,
      raw: true,
      attributes: ["psusrunm", "psusrnam", "psusreml","psusrphn"],
    })
    .then((mbr) => {
      if (mbr) return returnSuccess(200, { data: mbr }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});

// @route   POST api/ddl/psnotgrp
// @desc    Notification Group
// @access  Private
router.get("/psnotgrp", authenticateRoute, async (req, res) => {
  let option = {};
  if (req.query.search && !_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        { psngpcde: req.query.search },
        { psngpcde: { [Op.like]: "%" + req.query.search + "%" } },
        { psngpdsc: req.query.search },
        { psngpdsc: { [Op.like]: "%" + req.query.search + "%" } },
      ],
      // psusrtyp: "ADM"
    };
  }

  psnotgrp
    .findAll({
      where: option,
      raw: true,
      attributes: ["psngpcde", "psngpdsc"],
    })
    .then((notgrp) => {
      if (notgrp) return returnSuccess(200, { data: notgrp }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
});

// @route   POST api/ddl/month
// @desc    Get Month
// @access  Public
router.get("/month", async (req, res) => {
  let data = [];
  for (var i = 0; i < 12; i++) {
    data.push({
      id: i + 1,
      description: await formatMonth(i),
    });
  }
  return returnSuccess(200, { data: data }, res);
});

// @route   POST api/ddl/year
// @desc    Get Year
// @access  Public
router.get("/year", async (req, res) => {
  let first_member = await psmbrprf.findAll({
    raw: true,
    order: [["createdAt", "asc"]],
    limit: 1,
  });
  let data = [];
  if (first_member.length > 0) {
    let oldest = new Date(first_member[0].createdAt);
    let first_year = parseInt(oldest.getFullYear());
    let current_year = new Date().getFullYear();
    let year_diff = current_year - first_year;
    if (year_diff > 0) {
      for (var i = 0; i <= year_diff; i++) {
        data.push({
          id: first_year + i,
          description: first_year + i,
        });
      }
    } else {
      data.push({
        id: first_year,
        description: first_year,
      });
    }
  } else {
    data.push({
      id: new Date().getFullYear(),
      description: new Date().getFullYear(),
    });
  }
  return returnSuccess(200, { data: data }, res);
});

// @route   GET api/ddl/pspripar
// @desc    Plan
// @access  Private
router.get("/pspripar", authenticateRoute, async (req, res) => {
  let option = {};
  if (req.query.search && !_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        { pspricde: req.query.search },
        { pspricde: { [Op.like]: "%" + req.query.search + "%" } },
        { pspridsc: req.query.search },
        { pspridsc: { [Op.like]: "%" + req.query.search + "%" } },
      ],
    };
  }
  pspripar
    .findAll({
      where: option,
      raw: true,
      attributes: ["pspricde", "pspridsc", "psprilds"],
    })
    .then((pripar) => {
      if (pripar) return returnSuccess(200, { data: pripar }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});

// @route   POST api/ddl/pricingplan
// @desc    Pricing Plan
// @access  Private
router.get("/pricingplan", async (req, res) => {
  await pspripar
    .findAll({
      raw: true,
      attributes: ["pspricde", "pspridsc"],
      order: [["pspricde", "ASC"]],
    })
    .then((pripar) => {
      if (pripar) return returnSuccess(200, { data: pripar }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});

// @route   POST api/ddl/metadata
// @desc    Metadata
// @access  Private
router.get("/metadata", async (req, res) => {
  // let fields = require("../constant/fieldNames");
  // if (req.query.search && !_.isEmpty('' + req.query.search)) fields = await match(fields, req.query.search);
  // return returnSuccess(200, { data: fields }, res);
  let group = req.query.group ? req.query.group : "";
  let field = req.query.field ? req.query.field : "";
  let type = req.query.type ? req.query.type : "";

  let metadata = [];
  let option = {};
  // if (group && group != "") {
  //     if (field && field != "") {
  //         option = {
  //             [Op.or]: [
  //                 { psmdafld: { [Op.eq]: field } },
  //                 { psmdafld: { [Op.like]: '%' + field + '%' } },
  //                 { psmdadsp: { [Op.eq]: field } },
  //                 { psmdadsp: { [Op.like]: '%' + field + '%' } },
  //                 { psmdadsc: { [Op.eq]: field } },
  //                 { psmdadsc: { [Op.like]: '%' + field + '%' } },
  //             ]
  //         }
  //     }
  //     option.psmdagrp = group;
  // } else if (field && field != "") {
  //     option = {
  //         [Op.or]: [
  //             { psmdafld: { [Op.eq]: field } },
  //             { psmdafld: { [Op.like]: '%' + field + '%' } },
  //             { psmdadsp: { [Op.eq]: field } },
  //             { psmdadsp: { [Op.like]: '%' + field + '%' } },
  //             { psmdadsc: { [Op.eq]: field } },
  //             { psmdadsc: { [Op.like]: '%' + field + '%' } },
  //         ]
  //     }
  // } else option = {};

  if (type && !_.isEmpty(type) && type == "1") {
    option = {
      psmdasrc: {
        [Op.in]: ["LIMAU", "i2go", "DMV"],
      },
    };
  } else if (type && !_.isEmpty(type) && type == "2") {
    option = {
      psmdafle: {
        [Op.in]: [
          "igpolmas",
          "igcifmas",
          "igquomas",
          "igvehmas",
          "igtrnmas",
          "igpolver",
          "psmbrprf",
        ],
      },
    };
  } else {
    if (group && group != "") {
      if (field && field != "") {
        option = {
          [Op.or]: [
            { psmdafld: { [Op.eq]: field } },
            { psmdafld: { [Op.like]: "%" + field + "%" } },
            { psmdadsp: { [Op.eq]: field } },
            { psmdadsp: { [Op.like]: "%" + field + "%" } },
            { psmdadsc: { [Op.eq]: field } },
            { psmdadsc: { [Op.like]: "%" + field + "%" } },
          ],
        };
      }
      option.psmdagrp = group;
    } else if (field && field != "") {
      option = {
        [Op.or]: [
          { psmdafld: { [Op.eq]: field } },
          { psmdafld: { [Op.like]: "%" + field + "%" } },
          { psmdadsp: { [Op.eq]: field } },
          { psmdadsp: { [Op.like]: "%" + field + "%" } },
          { psmdadsc: { [Op.eq]: field } },
          { psmdadsc: { [Op.like]: "%" + field + "%" } },
        ],
      };
    } else option = {};
  }

  option.psmdasts = "Y";
  metadata = await psnotmda.findAll({
    where: option,
    raw: true,
    order: [["psmdafld", "ASC"]],
  });

  return returnSuccess(200, metadata, res);
});

// @route   POST api/ddl/segment
// @desc    Segment
// @access  Private
router.get("/segment", async (req, res) => {
  let option = {};
  if (req.query.search && !_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        { pssegcde: { [Op.eq]: req.query.search } },
        { pssegcde: { [Op.like]: "%" + req.query.search + "%" } },
        { pssegdsc: { [Op.eq]: req.query.search } },
        { pssegdsc: { [Op.like]: "%" + req.query.search + "%" } },
      ],
    };
  }
  option.pssegsts = "Y";
  let segment = await psnotsgp.findAll({
    where: option,
    raw: true,
    order: [["pssegcde", "ASC"]],
  });

  return returnSuccess(200, segment, res);
});

// @route   POST api/ddl/customerlist
// @desc    Customer List
// @access  Private
router.get("/customerlist", async (req, res) => {
  await igcifmas
    .findAll({
      raw: true,
      attributes: ["igcfuuid", "igcfname", "igcfemal", "igcfphno"],
      order: [["igcfuuid", "ASC"]],
    })
    .then((cifmas) => {
      if (cifmas) return returnSuccess(200, { data: cifmas }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});

// @route   POST api/ddl/vehicle_color
// @desc    Vehicle Color List
// @access  Private
router.get("/vehicle_color", async (req, res) => {
  let type = req.query.type ? req.query.type : "";
  if (!type || _.isEmpty(type)) return returnSuccess(200, { data: [] }, res);

  let colors = await psvehpar.findAll({
    where: {
      psbdytyp: type,
    },
    raw: true,
  });
  if (colors) {
    let newRows = [];
    for (var i = 0; i < colors.length; i++) {
      let color_codes = colors[i].psclrcde.split(",");
      let obj = colors[i];

      let color_code = await common.retrieveSpecificGenCodes(
        req,
        "BDYCLR",
        obj.psbdyclr
      );
      if (color_code && !_.isEmpty(color_code.prgedesc)) {
        newRows.push({
          color: obj.psbdyclr,
          colordsc: color_code.prgedesc,
          color_codes: color_codes,
        });
      }
    }
    return returnSuccess(200, { data: newRows }, res);
  } else return returnSuccess(200, { data: [] }, res);
});

// @route   POST api/ddl/fileNames
// @desc    Files
// @access  Public
router.get("/fileNames", authenticateRoute, async (req, res) => {
  let name = req.query.file ? req.query.file : "";

  let option = {};
  if (name && name != "")
    option = {
      [Op.or]: [
        { pstblnme: { [Op.like]: "%" + name + "%" } },
        { pstblnme: { [Op.eq]: name } },
        { pstbldsc: { [Op.like]: "%" + name + "%" } },
        { pstbldsc: { [Op.eq]: name } },
      ],
    };

  let result = await pstblmas.findAll({
    where: option,
    raw: true,
    attributes: ["pstblnam", "pstbldsc", "pstbllds"],
  });
  if (result) return returnSuccess(200, result, res);
  else return returnSuccess(200, [], res);
});

// @route   GET api/ddl/fieldNames
// @desc    Field names
// @access  Private
router.get("/fieldNames", authenticateRoute, async (req, res) => {
  let fields = require("../constant/fieldNames");
  if (req.query.search && !_.isEmpty("" + req.query.search))
    fields = await match(fields, req.query.search);

  // Format
  let keys = Object.keys(fields);
  let newData = [];
  for (var i = 0; i < keys.length; i++) {
    let key = keys[i];
    newData.push({
      field: key,
      description: fields[key],
    });
  }

  newData = newData.sort((a, b) => {
    return a.field.localeCompare(b.field);
  });
  for (var i = 0; i < newData.length; i++) {
    newData[i].id = i + 1;
  }

  return returnSuccess(200, newData, res);
});

// @route   GET api/ddl/psrwprdp
// @desc   Reward Product
// @access  Private
router.get("/psrwprdp", authenticateRoute, async (req, res) => {
  let option = {};
  if (req.query.psprdcid) {
    option.psprdcid = req.query.psprdcid;
  }

  await psrwprdp
    .findAll({
      where: option,
      raw: true,
      attributes: ["psprdcde", "psprddsc"],
      order: [["psprdcde", "ASC"]],
    })
    .then((rwprdp) => {
      if (rwprdp) return returnSuccess(200, { data: rwprdp }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});
// @route   GET api/ddl/psrwprcp
// @desc   Reward Promo Code
// @access  Private
router.get("/psrwprcp", authenticateRoute, async (req, res) => {
  let option = {};

  await psrwprcp
    .findAll({
      where: option,
      raw: true,
      attributes: ["psprccde", "psprcdsc"],
      order: [["psprccde", "ASC"]],
    })
    .then((data) => {
      if (data) return returnSuccess(200, { data }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});

// @route   GET api/ddl/channelSender
// @desc    Channel Sender
// @access  Private
router.get("/channelSender", authenticateRoute, async (req, res) => {
  await pschnpar
    .findAll({
      //where : option,
      raw: true,
      attributes: ["pschncde", "pschnsnd"],
      order: [["pschncde", "ASC"]],
    })
    .then((chnpar) => {
      if (chnpar) return returnSuccess(200, { data: chnpar }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});

// @route   GET api/ddl/psrwdmbr
// @desc   Reward Member + Policy + Product
// @access  Private
router.get("/psrwdmbr", authenticateRoute, async (req, res) => {
  let members = await psrwdmbr.findAll({ raw: true })
  .catch((err) => {
    console.log(err);
    return returnError(req, 400, "UNEXPECTEDERROR", res);
  });
  let rows = [];
  for (var i = 0; i < members.length; i++) {
    let obj = {};
    let member = members[i];
    let policies = await psrwdpol.findAll({
      where: { psrwmuid: member.psrwmuid },
    });
    obj.psrwmuid = member.psrwmuid;
    obj.psrwmbnm = member.psrwmbnm;
    obj.psrwdpol = policies
    
    rows.push(obj)
      }
  return returnSuccess(200, { data: rows }, res);
});

async function formatMonth(month) {
  return new Promise((resolve, reject) => {
    let month_string = "";
    switch (month) {
      case 0:
        month_string = "January (1)";
        break;
      case 1:
        month_string = "February (2)";
        break;
      case 2:
        month_string = "March (3)";
        break;
      case 3:
        month_string = "April (4)";
        break;
      case 4:
        month_string = "May (5)";
        break;
      case 5:
        month_string = "June (6)";
        break;
      case 6:
        month_string = "July (7)";
        break;
      case 7:
        month_string = "August (8)";
        break;
      case 8:
        month_string = "September (9)";
        break;
      case 9:
        month_string = "October (10)";
        break;
      case 10:
        month_string = "November (11)";
        break;
      case 11:
        month_string = "December (12)";
        break;
      default:
        month_string = "";
        break;
    }
    return resolve(month_string);
  });
}

async function match(obj, val) {
  return new Promise((resolve, reject) => {
    let matched = {};

    Object.keys(obj).forEach((key) => {
      obj[key].toString().toLowerCase().indexOf(val) >= 0 ||
      key.toString().toLowerCase().indexOf(val) >= 0
        ? (matched[key] = obj[key])
        : "";
    });

    return resolve(matched);
  });
}

// @route   POST api/ddl/pstrnscd
// @desc    User List
// @access  Private
router.get("/pstrnscd", authenticateRoute, async (req, res) => {
  let option = {};
  let code = req.query.code;
  if (code) option.pstrntyp = code;
  // if (!code) return returnError(req, 400, { code: 'Type Code is Required', res });
  pstrnscd
    .findAll({
      where: option,
      raw: true,
      attributes: ["pstrnscd", "pstrndsc", "pstrndcr"],
    })
    .then((mbr) => {
      if (mbr) return returnSuccess(200, { data: mbr }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});

// @route   POST api/ddl/pstrnscd
// @desc    User List
// @access  Private
router.get("/psafbpar", authenticateRoute, async (req, res) => {
  psafbpar
    .findAll({
      raw: true,
      attributes: ["psafbcde", "psafbdsc", "psafblds"],
    })
    .then((mbr) => {
      if (mbr) return returnSuccess(200, { data: mbr }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});
// @route   POST api/ddl/pscmkpar
// @desc    Checker Maker Parameter
// @access  Private
router.get("/pscmkpar", authenticateRoute, async (req, res) => {
  let option = {};
  let usergroup = await prwrkusr.findOne({
    where: { prwrkusr: req.user.psusrunm },
    raw: true,
    attributes: ["prwrkcde"],
  });
  if (usergroup) option.pscmkgrp = usergroup.prwrkcde;
  else return returnSuccess(200, { data: [] }, res);
  pscmkpar
    .findAll({
      where: option,
      raw: true,
      attributes: ["pscmkcde", "pscmkdsc"],
    })
    .then((mbr) => {
      if (mbr) return returnSuccess(200, { data: mbr }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});

// @route   GET api/ddl/workgroup
// @desc    Workgroup
// @access  Private
router.get("/workgroup", async (req, res) => {
  prawrkgp
    .findAll({ raw: true, attributes: ["prwrkcde", "prwrkdsc"] })
    .then((workgroups) => {
      if (workgroups)
        return returnSuccess(
          200,
          { total: workgroups.length, data: workgroups },
          res
        );
      else return returnSuccess(200, [], res);
    });
});

// @route   POST api/ddl/psnotipf
// @desc    Notification Template
// @access  Private
router.get("/psnotipf", authenticateRoute, async (req, res) => {
  psnotipf
    .findAll({
      where: { psnotist: "Y" },
      raw: true,
      attributes: ["psnotcde", "psnotdsc"],
    })
    .then((notipf) => {
      if (notipf) return returnSuccess(200, { data: notipf }, res);
      else return returnSuccess(200, { data: [] }, res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 400, "UNEXPECTEDERROR", res);
    });
});
module.exports = router;
