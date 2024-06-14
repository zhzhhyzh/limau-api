// Import
const db = require("../models");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const _ = require("lodash");

// Table File
const pswtcmap = db.pswtcmap;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');

// Input Validation
const validateWtcmapInput = require('../validation/pswtcmap-validation');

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

                { pswthcde: { [Op.like]: '%' + req.query.search + '%' } },
                { pswthcde: req.query.search },

            ]
        }
    }


    const { count, rows } = await pswtcmap.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        order: [['pswthcde', 'ASC']],
        where: option,
        raw: true, attributes: [['pswthcde', 'id'], 'pswthcde', 'psdescen', 'psdescmy', 'psdesccn', 'pswthocd']
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];

        newRows.push(obj);
    }

    // if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'pswtcmap', key: ['pspricde'] } }, res);
    // This is children File, Children file is 2 key. Pricing Plan Code + Pricing Plan Item Code
    if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'pswtcmap', key: ['pswthcde'] } }, res);
    else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.findOne = async (req, res) => {
    if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    else {
        await pswtcmap.findOne({
            where: {
                pswthcde: req.query.id
            }, raw: true
        }).then(async priceCode => {
            if (priceCode) {
                return returnSuccess(200, priceCode, res);
            } else return returnError(req, 500, 'NORECORDFOUND', res);
        }).catch(err => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
}

exports.create = async (req, res) => {
    try {
        // Validation
        const { errors, isValid } = validateWtcmapInput(req.body, 'A');
        if (!isValid) return returnError(req, 400, errors, res);


        await pswtcmap.findOne({
            where: {
                pswthcde: req.body.pswthcde,
            }, raw: true
        }).then(async found => {
            if (found) return returnError(req, 400, { pswthcde: "RECORDEXISTS" }, res);
            const hihi = await pswtcmap.findOne({
                where: {
                    pswthocd: req.body.pswthocd,
                }, raw: true
            })
            if (hihi) { return returnError(req, 400, { pswthocd: "RECORDEXISTS" }, res); }

            const newItem = {

                pswthcde: req.body.pswthcde,
                psdescen: req.body.psdescen,
                psdescmy: req.body.psdescmy,
                psdesccn: req.body.psdesccn,
                pswthocd: req.body.pswthocd,
                crtuser: req.user.psusrunm,
                mntuser: req.user.psusrunm // this one is needed
            };

            await pswtcmap.create(newItem);
            // common.writeMntLog('pswtcmap', null, null, newItem.pspricde, 'A', req.user.psusrunm);
            common.writeMntLog('pswtcmap', null, null, newItem.pswthcde, 'A', req.user.psusrunm, "", newItem.pswthcde);
            return returnSuccessMessage(req, 200, "RECORDCREATED", res);
        }).catch(err => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        })
    } catch (err) {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    }
};

exports.update = async (req, res) => {
    try {
        //Validation
        const { errors, isValid } = validateWtcmapInput(req.body, 'C');
        if (!isValid) return returnError(req, 400, errors, res);

        const id = req.body.pswthcde;

        const startUpdate = await pswtcmap.findOne({
            where: { pswthcde: id },
            raw: true, attributes: { exclude: [ 'mntuser', 'crtuser'] }
        });

        // Please Rename "startUpdate". follow standard
        if (startUpdate) {
            if (isNaN(new Date(req.body.updatedAt)) || (new Date(startUpdate.updatedAt).getTime() !== new Date(req.body.updatedAt).getTime())) return returnError(req, 500, "RECORDOUTOFSYNC", res)

            const new_update = {
                // pswthcde: req.body.pswthcde,
                psdescen: req.body.psdescen,
                psdescmy: req.body.psdescmy,
                psdesccn: req.body.psdesccn,
                // pswthocd: req.body.pswthocd,
                mntuser: req.user.psusrunm
            };

            await pswtcmap.update(new_update, {
                where: { id: startUpdate.id }
            });

            common.writeMntLog(
                'pswtcmap',
                startUpdate,
                await pswtcmap.findByPk(startUpdate.id, { raw: true }),
                startUpdate.pswthcde,
                'C',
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
    const id = req.body.id;
    if (!id || _.isEmpty('' + id)) {
        // return returnError(req, 400, { pspricde: "RECORDISREQUIRED" }, res);
        return returnError(req, 500, "RECORDISREQUIRED", res); // Use 500 because its a popup
    }
    pswtcmap.findOne({
        where: {
            pswthcde: id
        }, raw: true
    }).then(startDelete => {
        // Please Rename "startUpdate". follow standard
        if (startDelete) {
            pswtcmap.destroy({
                where: { id: startDelete.id }
            }).then(() => {
                common.writeMntLog('pswtcmap', null, null, startDelete.pswthcde, 'D', req.user.psusrunm, "", startDelete.pswthcde);
                return returnSuccessMessage(req, 200, { message: "RECORDDELETED" }, res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res); // Popup error dont need object, just need error code
            });
        } else {
            return returnError(req, 500, "NORECORDFOUND", res);
        }
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}
