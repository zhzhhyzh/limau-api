// Import
const db = require("../models");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const _ = require("lodash");

// Table File
const psitmpar = db.psitmpar;
const pspripar = db.pspripar;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');

// Input Validation
const validatePsitmparInput = require('../validation/psitmpar-validation');

exports.list = async (req, res) => {
    if (!req.query.pspricde || _.isEmpty('' + req.query.pspricde)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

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
                { psitmcde: { [Op.like]: '%' + req.query.search + '%' } },
                { psitmcde: req.query.search },
                // Add these instead
                { psitmdsc: { [Op.like]: '%' + req.query.search + '%' } },
                { psitmdsc: req.query.search },
                { psitmlds: { [Op.like]: '%' + req.query.search + '%' } },
                { psitmlds: req.query.search }
            ]
        }
    }

    option.pspricde = req.query.pspricde;

    const { count, rows } = await psitmpar.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        order: [['pspricde', 'ASC']],
        where: option,
        // raw: true, attributes: [['pspricde', 'id'], 'pspricde', 'psitmcde', 'psitmsqn', 'psitmdsc', 'psitmlds', 'psitmrmk', 'psitmlrm', 'psitmsts']
        raw: true, attributes: ['id', 'pspricde', 'psitmcde', 'psitmsqn', 'psitmdsc', 'psitmlds', 'psitmrmk', 'psitmlrm', 'psitmsts']
        // No need to map pspricde to id, just make it simple by use back original id field as main key to get record.
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];
        if (!_.isEmpty(obj.psitmsts)) {
            let description = await common.retrieveSpecificGenCodes(req, 'YESORNO', obj.psitmsts);
            obj.prgtymandsc = description.prgedesc ? description.prgedesc : '';
        }
        newRows.push(obj);
    }

    // if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'psitmpar', key: ['pspricde'] } }, res);
    // This is children File, Children file is 2 key. Pricing Plan Code + Pricing Plan Item Code
    if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'psitmpar', key: ['pspricde', 'psitmcde'] } }, res);
    else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.findOne = async (req, res) => {
    if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    else {
        await psitmpar.findOne({
            where: {
                // pspricde: req.body.id
                // GET API use req.query not req.body
                id: req.query.id
            }, raw: true
        }).then(async priceCode => {
            if (priceCode) {
                if (!_.isEmpty(priceCode.psitmsts)) {
                    let description = await common.retrieveSpecificGenCodes(req, 'YESORNO', priceCode.psitmsts);
                    priceCode.prgtymandsc = description.prgedesc ? description.prgedesc : '';
                }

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
        const { errors, isValid } = validatePsitmparInput(req.body, 'A');
        if (!isValid) return returnError(req, 400, errors, res);

        // Validate General Code - Genre
        let description = await common.retrieveSpecificGenCodes(req,
            'YESORNO', req.body.psitmsts
        );
        if (!description || _.isEmpty(description.prgedesc)) {
            return returnError(
                req,
                400,
                { psprists: "INVALIDDATAVALUE" },
                res);
        }

        //generate psitmsqn sequence
        let sequence = await psitmpar.findAll({
            where: {
                psitmcde: {
                    [Op.like]: '%' + req.query.search + '%'
                }
            },
            order: [['psitmcde', 'desc']], limit: 1, raw: true
        });
        if (sequence) {
            sequence = parseInt(sequence) + 1;
        } else { sequence = 1 };


        // Check if planning code exists
        const itemCode = await pspripar.findOne({
            where: { pspricde: req.body.pspricde },
            raw: true,
            attributes: ['pspricde']
        });

        if (!itemCode) {
            return returnError(req, 400, { pspricde: "NORECORDFOUND" }, res);
        }

        // Create new plan
        const newItem = {
            pspricde: req.body.pspricde,
            psitmsqn: sequence,
            psitmcde: req.body.psitmcde,
            psitmdsc: req.body.psitmdsc,
            psitmlds: req.body.psitmlds,
            psitmrmk: req.body.psitmrmk,
            psitmlrm: req.body.psitmlrm,
            psitmsts: req.body.psitmsts,
            crtuser: req.user.psusrunm,
            mntuser: req.user.psusrunm // this one is needed
        };

        await psitmpar.create(newItem);
        // common.writeMntLog('psitmpar', null, null, newItem.pspricde, 'A', req.user.psusrunm);
        common.writeMntLog('psitmpar', null, null, newItem.pspricde + '-' + newItem.psitmcde, 'A', req.user.psusrunm, "", newItem.pspricde + '-' + newItem.psitmcde);
        return returnSuccessMessage(req, 200, "RECORDCREATED", res);
    } catch (err) {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    }
};

exports.update = async (req, res) => {
    try {
        //Validation
        const { errors, isValid } = validatePsitmparInput(req.body, 'C');
        if (!isValid) return returnError(req, 400, errors, res);

        const id = req.body.id;

        // Temporary Remove
        // Maintain the sequence
        // let sequence = await psitmpar.findAll({
        //     where: {
        //         psitmcde: {
        //             [Op.like]: '%' + req.query.search + '%'
        //         }
        //     },
        //     order: [['psitmcde', 'desc']], limit: 1, raw: true
        // });
        // if (sequence) {
        //     sequence = sequence
        // } else { return returnError(req, 500, 'NORECORDFOUND', res) };


        // Validate General Code - Genre
        let description = await common.retrieveSpecificGenCodes(req, 'YESORNO', req.body.psitmsts);
        if (!description || _.isEmpty(description.prgedesc)) {
            return returnError(
                req,
                400,
                { psprists: "INVALIDDATAVALUE" },
                res
            );
        }

        const startUpdate = await psitmpar.findOne({
            where: { id: id },
            raw: true, attributes: { exclude: ['createdAt', 'updatedAt', 'mntuser', 'crtuser'] } // Exclude is important else it will keep showing up in Mnt log
        });

        // Please Rename "startUpdate". follow standard
        if (startUpdate) {
            const new_update = {
                // KEYS cant be edit !
                // pspricde: req.body.id, 
                // psitmsqn: sequence,
                // psitmcde: req.body.psitmcde,
                psitmdsc: req.body.psitmdsc,
                psitmlds: req.body.psitmlds,
                psitmrmk: req.body.psitmrmk,
                psitmlrm: req.body.psitmlrm,
                psitmsts: req.body.psitmsts,
                mntuser: req.user.psusrunm
            };

            await psitmpar.update(new_update, {
                where: { id: startUpdate.id }
            });

            common.writeMntLog(
                'psitmpar',
                startUpdate,
                await psitmpar.findByPk(startUpdate.id, { raw: true }),
                startUpdate.pspricde + '-' + startUpdate.psitmcde,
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
    psitmpar.findOne({
        where: {
            id: id
        }, raw: true
    }).then(startDelete => {
        // Please Rename "startUpdate". follow standard
        if (startDelete) {
            psitmpar.destroy({
                where: { id: startDelete.id }
            }).then(() => {
                common.writeMntLog('psitmpar', null, null, startDelete.pspricde + '-' + startDelete.psitmcde, 'D', req.user.psusrunm, "", startDelete.pspricde + '-' + startDelete.psitmcde);
                return returnSuccessMessage(req, 200, { message: "RECORDDELETED" }, res);
            }).catch(err => {
                console.log(err);
                // return returnError(req, 500, { message: "UNEXPECTEDERROR" }, res);
                return returnError(req, 500, "UNEXPECTEDERROR", res); // Popup error dont need object, just need error code
            });
        } else {
            // return returnError(req, 500, { message: "NORECORDFOUND" }, res);
            return returnError(req, 500, "NORECORDFOUND", res);
        }
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
        // return returnError(req, 500, { message: "UNEXPECTEDERROR" }, res);
    });
}