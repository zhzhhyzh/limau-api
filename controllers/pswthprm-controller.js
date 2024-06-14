// Import
const db = require("../models");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const _ = require("lodash");

// Table File
const pswthprm = db.pswthprm;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');

// Input Validation
const validateWthprmInput = require('../validation/pswthprm-validation.js');

exports.findOne = async (req, res) => {
   
    await pswthprm.findOne({
        // where: {
        //     id: 1
        // },
        raw: true, attributes: ['id','pswthamt', 'pswthaft', 'pswthngt']
    }).then(async priceCode => {
        if (priceCode) {
            return returnSuccess(200, priceCode, res);
        } else return returnError(req, 500, 'NORECORDFOUND', res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.update = async (req, res) => {
    try {
        //Validation
        const { errors, isValid } = validateWthprmInput(req.body, 'C');
        if (!isValid) return returnError(req, 400, errors, res);

        const startUpdate = await pswthprm.findOne({
            // where: {
            //     id: 1
            // },
            raw: true, attributes: { exclude: ['createdAt', 'updatedAt', 'mntuser', 'crtuser'] } // Exclude is important else it will keep showing up in Mnt log
        });

        if (startUpdate) {
            // if (isNaN(new Date(req.body.updatedAt)) || (new Date(startUpdate.updatedAt).getTime() !== new Date(req.body.updatedAt).getTime())) return returnError(req, 500, "RECORDOUTOFSYNC", res)

            const new_update = {
                pswthamt: req.body.pswthamt,
                pswthaft: req.body.pswthaft,
                pswthngt: req.body.pswthngt,
                mntuser: req.user.psusrunm
            };

            await pswthprm.update(new_update, {
                where: { id: startUpdate.id }
            });

            common.writeMntLog(
                'pswthprm',
                startUpdate,
                await pswthprm.findByPk(startUpdate.id, { raw: true }),
                startUpdate.id,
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
