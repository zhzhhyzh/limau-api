// Import
const db = require("../models");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const _ = require("lodash");

// Table File
const psrwdstp = db.psrwdstp;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');

// Input Validation
const validateRwdstpInput = require('../validation/psrwdstp-validation');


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
                { psstpscr: { [Op.like]: '%' + req.query.search + '%' } },
                { psstpscr: req.query.search },
                { psstpdsc: { [Op.like]: '%' + req.query.search + '%' } },
                { psstpdsc: req.query.search }
            ]
        }
    }

    const { count, rows } = await psrwdstp.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        where: option,
        // order: [['psstpscr', 'ASC']],
        order: [
            [db.sequelize.literal('CAST(psstpscr AS SIGNED)'), 'ASC']
        ],
        raw: true
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];
        // if (!_.isEmpty("" + obj.psstpcrr)) {
        //     obj.psstpcrr = await common.formatDecimal(obj.psstpcrr);

        // }
        
        newRows.push(obj);
    }

    if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'psrwdstp', key: ['psstpscr'] } }, res);
    else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.findOne = async (req, res) => {
    if (!req.query.id) return returnError(req, 400, 'RECORDISREQUIRED', res);
    else {
        psrwdstp.findOne({
            where: {
                // psstpscr: req.query.id,
                id: req.query.id,
            }, raw: true
        }).then(async obj => {
            if (obj) {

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
    const { errors, isValid } = validateRwdstpInput(req.body, 'A');
    if (!isValid) return returnError(req, 400, errors, res);


    await psrwdstp.findOne({
        where: {
            psstpscr: req.body.psstpscr,
        }, raw: true
    }).then(found => {
        if (found) return returnError(req, 400, { psstpscr: "RECORDEXISTS" }, res);
        else {
            // let psstpcrr = parseFloat(req.body.psstpcrr);

            const new_found = {
                psstpscr: req.body.psstpscr,
                // psprdccr: req.body.psprdccr,
                psstpdsc: req.body.psstpdsc,
                psstplds: req.body.psstplds,
                psstpcrr: req.body.psstpcrr,
                crtuser: req.user.psusrunm
            }
console.log("Test");
            psrwdstp.create(new_found).then(data => {
                let created = data.get({ plain: true });
                common.writeMntLog('psrwdstp', null, null, created.psstpscr, 'A', req.user.psusrunm, "", created.psstpscr);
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
    const { errors, isValid } = validateRwdstpInput(req.body, 'C');
    if (!isValid) return returnError(req, 400, errors, res);

    const psstpscr = req.body.psstpscr;
    // const id = req.body.id;

    await psrwdstp.findOne({
        where: {
            // id: id,
            psstpscr: psstpscr,
            // id: req.body.id,
        }, raw: true, attributes: { exclude: ['mntuser', 'createdAt'] }
    }).then(found => {

        if (found) {
            // if (isNaN(new Date(req.body.updatedAt)) || (new Date(found.updatedAt).getTime() !== new Date(req.body.updatedAt).getTime())) return returnError(req, 500, "RECORDOUTOFSYNC", res)

            req.body.mntuser = req.user.psusrunm;

            const new_found = {
                // psstpscr: req.body.psstpscr,
                psstpdsc: req.body.psstpdsc,
                psstplds: req.body.psstplds,
                psstpcrr: req.body.psstpcrr,
                mntuser: req.user.psusrunm
            }

            psrwdstp.update(new_found,
                {
                    where: {
                        id: found.id
                    }, returning: true, plain: true
                }).then(async () => {
                    common.writeMntLog('psrwdstp', found, await psrwdstp.findByPk(found.id, { raw: true }), found.psstpscr, 'C', req.user.psusrunm);
                    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
                }).catch(err => {
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
        } else return returnError(req, 400, { psstpscr: "NORECORDFOUND" }, res);
    });
}

exports.delete = (req, res) => {
    const id = req.body.id;
    psrwdstp.findOne({
        where: {
            id: id
        }, raw: true
    }).then(found => {
        if (found) {
            psrwdstp.destroy({
                where: { id: found.id }
            }).then(() => {
                common.writeMntLog('psrwdstp', null, null, found.psstpscr, 'D', req.user.psusrunm, "", found.psstpscr);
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
