// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");

// Table File
const psrwdcrp = db.psrwdcrp;
const psrwprdp = db.psrwprdp;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const connection = require("../common/db");


// Input Validation
const validatePsrwdcrpInput = require("../validation/psrwdcrp-validation");


exports.list = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let option = {};
  if (req.query.pscomsts) {
    option.pscomsts = req.query.pscomsts;
  }

  if (req.query.search && !_.isEmpty(req.query.search)) {
    option = {
      [Op.or]: [
        { psprdcde: { [Op.eq]: req.query.search } },
      ],
    };
  }



  const { count, rows } = await psrwdcrp.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    where: option,
    order: [["pspprsqn", "ASC"]],
    raw: true,
    attributes: [
      ["psprdcde", "id"],
      "psprdcde",
      "pspprsqn"
    ],
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (!_.isEmpty(obj.psprdcde)) {
      let productCode = await psrwprdp.findOne(
        {
          where: {
            psprdcde: obj.psprdcde
          }, raw: true, attributes: ["psprddsc"]
        }
      );
      obj.psprdcdedsc = productCode.psprddsc ? productCode.psprddsc : "";
    }

    newRows.push(obj);
  }



  if (count > 0)
    return returnSuccess(200, { total: count, data: newRows, extra: { file: "psrwdcrp", key: ["psprdcde"] } }, res);
  else return returnSuccess(200, { total: 0, data: [] }, res);
};

exports.findOne = async (req, res) => {
  if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  else {
    psrwdcrp
      .findOne({
        where: {
          psprdcde: req.query.id,
        },
        raw: true,
      })
      .then(async (web) => {
        if (web) {
          foundId = web.psprdcde;

          if (!_.isEmpty(foundId)) {
            let productCode = await psrwprdp.findOne(
              {
                where: {
                  psprdcde: foundId
                }, raw: true, attributes: ["psprddsc"]
              }
            );
            web.psprdcdedsc = productCode.psprddsc ? productCode.psprddsc : "";
          }

          return returnSuccess(200, web, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
      })
      .catch((err) => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }
};

exports.create = async (req, res) => {

  //Validation
  const { errors, isValid } = validatePsrwdcrpInput(req.body, "A");
  if (!isValid) return returnError(req, 400, errors, res);


  const getValidProd = await psrwprdp.findOne({
    where: {
      psprdcde: req.body.psprdcde
    }, raw: true, attributes: ["psprdcde"]
  });

  if (!getValidProd) {
    return returnError(req, 400, { psprdcde: "INVALIDDATAVALUE" }, res);
  }
  const t = await connection.sequelize.transaction();
  await psrwdcrp.findOne({
    where: {
      psprdcde: req.body.psprdcde,
    },
    raw: true
  }).then(async (found) => {
    if (found) return returnError(req, 400, { psprdcde: "RECORDEXISTED" }, res);

    const { count, rows } = await psrwdcrp.findAndCountAll({
      offset: 0,
      where: {
        pspprsqn: {
          [Op.gte]: req.body.pspprsqn
        }
      }, raw: true, attributes: { exclude: ['mntuser', 'createdAt'] }, order: [['pspprsqn', 'ASC']],
    });


    let sequenceCount = req.body.pspprsqn + 1;

    const new_reward = {

      psprdcde: req.body.psprdcde,
      pspprsqn: req.body.pspprsqn,

      crtuser: req.user.psusrunm,
      mntuser: req.user.psusrunm,
    };
    let updateRows = [];
    for (var i = 0; i < count; i++) {
      let obj = rows[i];
      obj.pspprsqn = sequenceCount;
      sequenceCount += 1;
      updateRows.push(obj);

    }

    psrwdcrp
      .create(new_reward)
      .then((data) => {
        let created = data.get({ plain: true });
        common.writeMntLog(
          "psrwdcrp",
          null,
          null,
          created.psprdcde,
          "A",
          req.user.psusrunm,
          "Product Credits Priority",
          created.psprdcde,

        );

        for (var i = 0; i < count; i++) {
          var obj = updateRows[i];
          psrwdcrp.update(updateRows[i], { where: { id: updateRows[i].id }, returning: true, plain: true }).then(async () => {
            common.writeMntLog('psrwdcrp', obj, await psrwdcrp.findByPk(obj.id, { raw: true }), obj.psprdcde, 'C', req.user.psusrunm);

          })
        }
        t.commit();
        return returnSuccessMessage(req, 200, "RECORDCREATED", res);
      })
      .catch(async (err) => {
        console.log(err);
        await t.rollback();
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  }).catch(async (err) => {
    console.log(err);
    await t.rollback();
    return returnError(req, 500, "UNEXPECTEDERROR", res);
  });



};

exports.update = async (req, res) => {
  // if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  // //Validation
  const { errors, isValid } = validatePsrwdcrpInput(req.body, "C");
  if (!isValid) return returnError(req, 400, errors, res);
  const getValidProd = await psrwprdp.findOne({
    where: {
      psprdcde: req.body.psprdcde
    }, raw: true, attributes: ["psprdcde"]
  });

  if (!getValidProd) {
    return returnError(req, 400, { psprdcde: "INVALIDDATAVALUE" }, res);
  }
  const t = await connection.sequelize.transaction();

  await psrwdcrp
    .findOne({
      where: {
        psprdcde: req.body.psprdcde,
      },
      raw: true,
      attributes: { exclude: ["mntuser", "updatedAt", "createdAt"] },
    }).then(async (found) => {
      if (found) {
        // if (isNaN(new Date(req.body.updatedAt)) || (new Date(found.updatedAt).getTime() !== new Date(req.body.updatedAt).getTime())) return returnError(req, 500, "RECORDOUTOFSYNC", res)

        if (found.pspprsqn > req.body.pspprsqn) {
          const { count, rows } = await psrwdcrp.findAndCountAll({
            offset: 0,
            where: {
              pspprsqn: {
                [Op.gte]: req.body.pspprsqn
              },
              psprdcde: { [Op.ne]: req.body.psprdcde }
            }, raw: true, attributes: { exclude: ['mntuser', 'createdAt'] }, order: [['pspprsqn', 'ASC']],
          });

          let sequenceCount = req.body.pspprsqn + 1;

          let updateRows = [];
          for (var i = 0; i < count; i++) {
            let obj = rows[i];
            obj.pspprsqn = sequenceCount;
            sequenceCount += 1;
            updateRows.push(obj);

          }

          const new_reward = {
            pspprsqn: req.body.pspprsqn,
            mntuser: req.user.psusrunm,
          }

          psrwdcrp.update(new_reward, {
            where: {
              id: found.id,
            },
            returning: true,
            plain: true,
          }).then(async () => {
            common.writeMntLog('psrwdcrp', found, await psrwdcrp.findByPk(found.id, { raw: true }), found.psprdcde, 'C', req.user.psusrunm);



            for (var i = 0; i < count; i++) {
              var obj = updateRows[i];

              psrwdcrp.update(updateRows[i], { where: { id: updateRows[i].id }, returning: true, plain: true }).then(async () => {
                common.writeMntLog('psrwdcrp', obj, await psrwdcrp.findByPk(obj.id, { raw: true }), obj.psprdcde, 'C', req.user.psusrunm);

              })
            }

            t.commit();
            return returnSuccessMessage(req, 200, "RECORDCREATED", res);

          }).catch(async (err) => {
            console.log(err);
            await t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });

        } else {

          await psrwdcrp.findAndCountAll({

            offset: 0,
            where: {
              pspprsqn: {
                [Op.lte]: req.body.pspprsqn
              },
              psprdcde: { [Op.ne]: req.body.psprdcde }
            }, raw: true, attributes: { exclude: ['mntuser', 'createdAt'] }, order: [['pspprsqn', 'DESC']],
          }).then(async (foundlist) => {
            const countL = foundlist.count;
            const rowsL = foundlist.rows;

            let sequenceCountL = req.body.pspprsqn - 1;
            let updateRowsL = [];
            for (var i = 0; i < countL; i++) {
              let obj = rowsL[i];
              obj.pspprsqn = sequenceCountL;
              sequenceCountL -= 1;
              updateRowsL.push(obj);

            }

            const new_reward = {
              pspprsqn: req.body.pspprsqn,
              mntuser: req.user.psusrunm,
            }

            psrwdcrp.update(new_reward, {
              where: {
                id: found.id,
              },
              returning: true,
              plain: true,
            }).then(async () => {
              common.writeMntLog('psrwdcrp', found, await psrwdcrp.findByPk(found.id, { raw: true }), found.psprdcde, 'C', req.user.psusrunm);


              for (var i = 0; i < countL; i++) {
                var obj = updateRowsL[i];

                psrwdcrp.update(updateRowsL[i], { where: { id: updateRowsL[i].id }, returning: true, plain: true }).then(async () => {
                  common.writeMntLog('psrwdcrp', obj, await psrwdcrp.findByPk(obj.id, { raw: true }), obj.psprdcde, 'C', req.user.psusrunm);

                })

              }
              t.commit();
              return returnSuccessMessage(req, 200, "RECORDCREATED", res);

            }).catch(async (err) => {
              console.log(err);
              await t.rollback();
              return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
          })


        }



      } else return returnError(req, 400, { psprdcde: "NORECORDFOUND" }, res);
    }).catch(async (err) => {
      console.log(err);
      await t.rollback();
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}






exports.delete = async (req, res) => {
  if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  const t = await connection.sequelize.transaction();


  psrwdcrp
    .findOne({
      where: {
        psprdcde: req.body.id,
      },
      raw: true, attributes: { exclude: ['mntuser', 'createdAt'] }
    })
    .then(async (web) => {
      if (web) {
        const { count, rows } = await psrwdcrp.findAndCountAll({
          offset: 0,
          where: {
            pspprsqn: {
              [Op.gt]: web.pspprsqn
            },
            psprdcde: { [Op.ne]: web.psprdcde }
          }, raw: true, attributes: { exclude: ['mntuser', 'createdAt'] }, order: [['pspprsqn', 'ASC']],
        });

        console.log(rows)
        let sequenceCount = web.pspprsqn;
        let updateRows = [];
        for (var i = 0; i < count; i++) {
          let obj = rows[i];
          obj.pspprsqn = sequenceCount;
          sequenceCount += 1;
          updateRows.push(obj);

        }

        for (var i = 0; i < count; i++) {
          var obj = updateRows[i];

          psrwdcrp.update(updateRows[i], { where: { id: updateRows[i].id }, returning: true, plain: true }).then(async () => {
            common.writeMntLog('psrwdcrp', obj, await psrwdcrp.findByPk(obj.id, { raw: true }), obj.psprdcde, 'C', req.user.psusrunm);

          })
        }


        psrwdcrp
          .destroy({
            where: { id: web.id },
          })
          .then(() => {
            common.writeMntLog(
              "psrwdcrp",
              null,
              null,
              web.psprdcde,
              "D",
              req.user.psusrunm,
              "Product Credits Priority",
              web.psprdcde,
            );
            t.commit();
            return returnSuccessMessage(req, 200, "RECORDDELETED", res);
          })
          .catch((err) => {
            console.log(err);
            t.rollback();
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });
      } else return returnError(req, 500, "NORECORDFOUND", res);
    })
    .catch((err) => {
      console.log(err);
      t.rollback();
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};
