// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");

// Table File
const psmbrbac = db.psmbrbac;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");

// Input Validation
const validatePsmbrbacInput = require("../validation/psmbrbac-validation");

exports.list_account = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {
    psbacmid: req.user.psmbruid
  };

  const { count, rows } = await psmbrbac.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [["createdAt", "DESC"]],
    where: option,
    raw: true,
    attributes: [
      ["psbacuid", "id"],
      "psbacmid",
      "psbaccde",
      "psbacacn",
      "psbacnme",
      "psbacidn"
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    // Find Bank Information

    newRows.push(obj);
  }

  if (count > 0)
    return returnSuccess(
      200,
      {
        total: count,
        data: newRows,
        extra: { file: "psbaccde", key: ["psbacmid", "psbacuid"] },
      },
      res
    );
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.account_detail = async (req, res) => {
  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    await psmbrbac
      .findOne({
        where: {
          psbacuid: req.query.id,
        },
        raw: true,
      })
      .then(async (obj) => {
        if (obj) {
          // Find Bank Information
          return returnSuccess(200, obj, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.add_account = async (req, res) => {
  //Validation
  const { errors, isValid } = validatePsmbrbacInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);

  // Validate Bank Information

  psmbrbac
    .findOne({
      where: {
        psbacacn: req.body.psbacacn,
      },
      raw: true,
    })
    .then((obj) => {
      if (obj) return returnError(req, 400, { psbacacn: "RECORDEXISTS" }, res);
      else {
        const new_obj = {
          "psbacuid": uuidv4(),
          "psbacmid": req.user.psmbruid,
          "psbaccde": req.body.psbaccde,
          "psbacacn": req.body.psbacacn,
          "psbacnme": req.body.psbacnme,
          "psbacidn": req.body.psbacidn,
          "crtuser": req.user.psusrunm,
          "mntuser": req.user.psusrunm
        };

        psmbrbac
          .create(new_obj)
          .then((data) => {
            let created = data.get({ plain: true });
            common.writeMntLog(
              "psmbrbac",
              null,
              null,
              created.psbacmid + "-" + created.psbacuid,
              "A",
              req.user.psusrunm,
              "", created.psbacacn
            );
            return returnSuccessMessage(req, 200, "RECORDCREATED", res);
          })
          .catch((err) => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      }
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

exports.delete_account = (req, res) => {
  const psbacuid = req.body.id;
  if (!psbacuid)
    return returnError(req, 500, "RECORDIDISREQUIRED", res);
  psmbrbac
    .findOne({
      where: {
        psbacuid: psbacuid,
      },
      raw: true,
    })
    .then((obj) => {
      if (obj) {
        psmbrbac
          .destroy({
            where: { id: obj.id },
          })
          .then(() => {
            common.writeMntLog(
              "psmbrbac",
              null,
              null,
              obj.psbacmid + "-" + obj.psbacuid,
              "D",
              req.user.psusrunm,
              "",
              created.psbacacn
            );
            return returnSuccessMessage(req, 200, "RECORDDELETED", res);
          })
          .catch((err) => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      } else return returnError(req, 500, "NORECORDFOUND", res);
    })
    .catch((err) => {
      console.log(err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};
