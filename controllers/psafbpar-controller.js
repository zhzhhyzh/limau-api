// Import
const db = require("../models");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const _ = require("lodash");

// Table File
const psafbpar = db.psafbpar;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');

// Input Validation
const validateAfbparInput = require('../validation/psafbpar-validation');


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
                { psafbcde: { [Op.like]: '%' + req.query.search + '%' } },
                { psafbcde: req.query.search },
                { psafbdsc: { [Op.like]: '%' + req.query.search + '%' } },
                { psafbdsc: req.query.search }
            ]
        }
    }

    const { count, rows } = await psafbpar.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        where: option,
        order: [['psafbcde', 'ASC']],
        // order: [
            // [db.sequelize.literal('CAST(psstpscr AS SIGNED)'), 'ASC']
        // ],
        raw: true
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];
        // if (!_.isEmpty("" + obj.psstpcrr)) {
        //     obj.psstpcrr = await common.formatDecimal(obj.psstpcrr);

        // }
        // if (!_.isEmpty(obj.psafbcde)) {
        //     let description = await common.retrieveSpecificGenCodes(
        //       req,
        //       "AFBTYPE",
        //       obj.psafbcde
        //     );
        //     obj.psafbcdedsc =
        //       description.prgedesc && !_.isEmpty(description.prgedesc)
        //         ? description.prgedesc
        //         : "";
        //   }
        newRows.push(obj);
    }

    if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'psafbpar', key: ['psafbcde'] } }, res);
    else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.findOne = async (req, res) => {
    if (!req.query.id) return returnError(req, 400, 'RECORDISREQUIRED', res);
    else {
        psafbpar.findOne({
            where: {
                // psafbcde: req.query.id,
                id: req.query.id,
            }, raw: true
        }).then(async obj => {
            if (obj) {
                // if (!_.isEmpty(obj.psafbcde)) {
                //     let description = await common.retrieveSpecificGenCodes(
                //       req,
                //       "AFBTYPE",
                //       obj.psafbcde
                //     );
                //     obj.psafbcdedsc =
                //       description.prgedesc && !_.isEmpty(description.prgedesc)
                //         ? description.prgedesc
                //         : "";
                //   }
                // if (!_.isEmpty("" + obj.psstpcrr)) {
                //     obj.psstpcrr = await common.formatDecimal(obj.psstpcrr);

                // }

                return returnSuccess(200, obj, res);
            } else return returnError(req, 400, "NORECORDFOUND", res);
        }).catch(err => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
}

exports.create = async (req, res) => {
    //Validation
    const { errors, isValid } = validateAfbparInput(req.body, 'A');
    if (!isValid) return returnError(req, 400, errors, res);


    await psafbpar.findOne({
        where: {
            psafbcde: req.body.psafbcde,
        }, raw: true
    }).then(async found => {
        if (found) return returnError(req, 400, { psafbcde: "RECORDEXISTS" }, res);
        else {
            // let psstpcrr = parseFloat(req.body.psstpcrr);
            // let ddlErrors = {};
            // let code = await common.retrieveSpecificGenCodes(
            //    req,
            //    "AFBTYPE",
            //    req.body.psafbcde
            //  );
            //  if (!code || !code.prgedesc) {
            //    ddlErrors.psafbcde = "INVALIDDATAVALUE";
            //    err_ind = true;
            //  }
            const new_found = {
                psafbcde: req.body.psafbcde,
                psafbdsc: req.body.psafbdsc,
                psafblds: req.body.psafblds,
                psafbtyp: req.body.psafbtyp,
                crtuser: req.user.psusrunm
            }
            psafbpar.create(new_found).then(data => {
                let created = data.get({ plain: true });
                common.writeMntLog('psafbpar', null, null, created.psafbcde, 'A', req.user.psusrunm, "", created.psafbcde);
                return returnSuccessMessage(req, 200, "RECORDCREATED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        }
    });

}

exports.update = async (req, res) => {
    //Validation
    const { errors, isValid } = validateAfbparInput(req.body, 'C');
    if (!isValid) return returnError(req, 400, errors, res);

    const psafbcde = req.body.psafbcde;
    // const id = req.body.id;

    await psafbpar.findOne({
        where: {
            // id: id,
            psafbcde: psafbcde,
            // id: req.body.id,
        }, raw: true, attributes: { exclude: ['mntuser', 'createdAt'] }
    }).then(async found => {

        if (found) {
            // let ddlErrors = {};
            // let code = await common.retrieveSpecificGenCodes(
            //     req,
            //     "AFBTYPE",
            //     req.body.psafbcde
            //   );
            //   if (!code || !code.prgedesc) {
            //     ddlErrors.psafbcde = "INVALIDDATAVALUE";
            //     err_ind = true;
            //   }
            req.body.mntuser = req.user.psusrunm;

            const new_found = {
                psafbcde: req.body.psafbcde,
                psafbdsc: req.body.psafbdsc,
                psafblds: req.body.psafblds,
                psafbtyp: req.body.psafbtyp,
                mntuser: req.user.psusrunm
            }

            psafbpar.update(new_found,
                {
                    where: {
                        id: found.id
                    }, returning: true, plain: true
                }).then(async () => {
                    common.writeMntLog('psafbpar', found, await psafbpar.findByPk(found.id, { raw: true }), found.psafbcde, 'C', req.user.psusrunm);
                    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
                }).catch(err => {
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
        } else return returnError(req, 400, { psafbcde: "NORECORDFOUND" }, res);
    });
}

exports.delete = (req, res) => {
    const id = req.body.id;
    psafbpar.findOne({
        where: {
            id: id
        }, raw: true
    }).then(found => {
        if (found) {
            psafbpar.destroy({
                where: { id: found.id }
            }).then(() => {
                common.writeMntLog('psafbpar', null, null, found.psafbcde, 'D', req.user.psusrunm, "", found.psafbcde);
                return returnSuccessMessage(req, 200, "RECORDDELETED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        } else return returnError(req, 400, { id: "NORECORDFOUND" }, res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}
