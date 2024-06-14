// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const pspripar = db.pspripar;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");

// Input Validation
const validatePRIPARInput = require("../validation/pspripar-validation");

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
        { pspricde: { [Op.like]: "%" + req.query.search + "%" } },
        { pspricde: req.query.search },
        { pspridsc: { [Op.like]: "%" + req.query.search + "%" } },
        { pspridsc: req.query.search },
        { psprilds: { [Op.like]: "%" + req.query.search + "%" } },
        { psprilds: req.query.search },
      ],
    };
  }

  if (!_.isEmpty(req.query.psprists)) {
    option.psprists = req.query.psprists;
  }

  if (req.query.psprists && !_.isEmpty(req.query.psprists))
    option.psprists = req.query.psprists;
  if (req.query.psprityp && !_.isEmpty(req.query.psprityp))
    option.psprityp = req.query.psprityp;

  const { count, rows } = await pspripar.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [["pspricde", "ASC"]],
    where: option,
    raw: true,
    attributes: [
      ["pspricde", "id"],
      "pspricde",
      "pspridsc",
      "psprityp",
      "pspripmt",
      "psprists",
      "pspritya",
      "pspriamt",
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];
    if (!_.isEmpty("" + obj.pspriamt)) {
      obj.pspriamt = await common.formatDecimal(obj.pspriamt);
    }
    if (!_.isEmpty("" + obj.pspripmt)) {
      obj.pspripmt = await common.formatDecimal(obj.pspripmt);
    }
    if (!_.isEmpty(obj.psprists)) {
      let prists = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        obj.psprists
      );
      obj.pspristsdsc = prists.prgedesc ? prists.prgedesc : "";
    }

    if (!_.isEmpty(obj.psprityp)) {
      let description = await common.retrieveSpecificGenCodes(
        req,
        "PLNTYPE",
        obj.psprityp
      );
      obj.pspritypdsc = description.prgedesc ? description.prgedesc : "";
    }

    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "pspripar", key: ["pspricde"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.findOne = async (req, res) => {
  const id = req.query.id;
  if (!id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    await pspripar
      .findOne({
        where: {
          pspricde: id,
        },
        raw: true,
      })
      .then(async (pripar) => {
        if (pripar) {
          if (!_.isEmpty(pripar.psprists)) {
            let description = await common.retrieveSpecificGenCodes(
              req,
              "YESORNO",
              pripar.psprists
            );
            pripar.pspristsdsc = description.prgedesc
              ? description.prgedesc
              : "";
          }
          if (!_.isEmpty(pripar.psprityp)) {
            let description = await common.retrieveSpecificGenCodes(
              req,
              "YESORNO",
              pripar.psprityp
            );
            pripar.pspritypdsc = description.prgedesc
              ? description.prgedesc
              : "";
          }

          if (!_.isEmpty("" + pripar.pspriamt)) {
            pripar.pspriamt = await common.formatDecimal(pripar.pspriamt);
          }
          if (!_.isEmpty("" + pripar.pspripmt)) {
            pripar.pspripmt = await common.formatDecimal(pripar.pspripmt);
          }
          return returnSuccess(200, pripar, res);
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
    const { errors, isValid } = validatePRIPARInput(req.body, "A");
    if (!isValid) return returnError(req, 400, errors, res);

    // Validate Code
    let description = await common.retrieveSpecificGenCodes(
      req,
      "PLNTYPE",
      req.body.psprityp
    );

    if (!description || _.isEmpty(description.prgedesc)) {
      return returnError(req, 400, { psprityp: "INVALIDDATAVALUE" }, res);
    }

    // Check if planning code exists
    const plancode = await pspripar.findOne({
      where: { pspricde: req.body.pspricde },
      raw: true,
      attributes: ["pspricde"],
    });

    if (plancode) {
      return returnError(req, 400, { pspricde: "RECORDEXISTS" }, res);
    }

    // Create new plan
    const new_plan = {
      pspricde: req.body.pspricde,
      pspridsc: req.body.pspridsc,
      psprilds: req.body.psprilds,
      pspriamt: req.body.pspriamt,
      pspripmt: req.body.pspripmt,
      psprityp: req.body.psprityp,
      pspritya: req.body.pspritya,
      crtuser: req.user.psusrunm,
      mntuser: req.user.psusrunm,
    };

    await pspripar.create(new_plan);
    common.writeMntLog(
      "pspripar",
      null,
      null,
      new_plan.pspricde,
      "A",
      req.user.psusrunm,
      "",
      new_plan.pspricde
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
    const { errors, isValid } = validatePRIPARInput(req.body, "C");
    if (!isValid) return returnError(req, 400, errors, res);

    const pspricde = req.body.id;
    // Validate General Code
    let description = await common.retrieveSpecificGenCodes(
      req,
      "YESORNO",
      req.body.psprists
    );
    if (!description || _.isEmpty(description.prgedesc)) {
      return returnError(req, 400, { psprists: "INVALIDDATAVALUE" }, res);
    }

    description = await common.retrieveSpecificGenCodes(
      req,
      "PLNTYPE",
      req.body.psprityp
    );
    if (!description || _.isEmpty(description.prgedesc)) {
      return returnError(req, 400, { psprityp: "INVALIDDATAVALUE" }, res);
    }

    const pripar = await pspripar.findOne({
      where: { pspricde: pspricde },
      raw: true,
      attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
    });

    if (pripar) {
      const new_pripar = {
        pspridsc: req.body.pspridsc,
        psprilds: req.body.psprilds,
        pspriamt: req.body.pspriamt,
        psprists: req.body.psprists,
        pspripmt: req.body.pspripmt,
        psprityp: req.body.psprityp,
        pspritya: req.body.pspritya,
        mntuser: req.user.psusrunm,
      };

      await pspripar.update(new_pripar, {
        where: { id: pripar.id },
      });

      common.writeMntLog(
        "pspripar",
        pripar,
        await pspripar.findByPk(pripar.id, { raw: true }),
        pspricde,
        "C",
        req.user.psusrunm
      );
      return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    } else {
      return returnError(req, 500, "NORECORDFOUND", res);
    }
  } catch (err) {
    console.log(err);
    return returnError(req, 500, "UNEXPECTEDERROR", res);
  }
};

exports.delete = async (req, res) => {
  const pspricde = req.body.id;
  if (!pspricde) {
    return returnError(req, 500, "RECORDISREQUIRED", res);
  }
  pspripar
    .findOne({
      where: {
        pspricde: pspricde,
      },
      raw: true,
    })
    .then((pripar) => {
      if (pripar) {
        pspripar
          .destroy({
            where: { id: pripar.id },
          })
          .then(() => {
            common.writeMntLog(
              "pspripar",
              null,
              null,
              pripar.pspricde,
              "D",
              req.user.psusrunm,
              "",
              pripar.pspricde,
            );
            return returnSuccessMessage(req, 200, "RECORDDELETED", res);
          })
          .catch((err) => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      } else {
        return returnError(req, 500, "NORECORDFOUND", res);
      }
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};
