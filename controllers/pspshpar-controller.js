// Import
const db = require("../models/index.js");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const _ = require("lodash");

// Table File
const pspshpar = db.pspshpar;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error.js');
const returnSuccess = require('../common/success.js');
const returnSuccessMessage = require('../common/successMessage.js');
const common = require('../common/common.js');

// Input Validation
const validatePshparInput = require('../validation/pspshpar-validation.js');

exports.findOne = async (req, res) => {
    await pspshpar.findOne({
        raw: true, attributes: ['id', 'psactaps', 'psactape', 'psatyaps', 'psatyape']
    }).then(async pshpar => {
        if (pshpar) {
            return returnSuccess(200, pshpar, res);
        } else return returnError(req, 500, 'NORECORDFOUND', res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.maintain = async (req, res) => {
    await pspshpar.findOne({
        raw: true, attributes: ['id', 'psactaps', 'psactape', 'psatyaps', 'psatyape']
    }).then(async pshpar => {
        if (pshpar) {
            //Validation
            const { errors, isValid } = validatePshparInput(req.body, 'C');
            if (!isValid) return returnError(req, 400, errors, res);

            const new_update = {
                psactaps: req.body.psactaps,
                psactape: req.body.psactape,
                psatyaps: req.body.psatyaps,
                psatyape: req.body.psatyape,
                mntuser: req.user.psusrunm
            };

            await pspshpar.update(new_update, {
                where: { id: pshpar.id }
            }).then(async () => {
                common.writeMntLog(
                    'pspshpar',
                    pshpar,
                    await pspshpar.findByPk(pshpar.id, { raw: true }),
                    pshpar.id,
                    'C',
                    req.user.psusrunm
                );
                return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        } else {
            //Validation
            const { errors, isValid } = validatePshparInput(req.body, 'A');
            if (!isValid) return returnError(req, 400, errors, res);

            const new_create = {
                psactaps: req.body.psactaps,
                psactape: req.body.psactape,
                psatyaps: req.body.psatyaps,
                psatyape: req.body.psatyape,
                crtuser: req.user.psusrunm,
                mntuser: req.user.psusrunm
            };

            await pspshpar.create(new_create).then((data) => {
                let created = data.get({ plain: true });
                common.writeMntLog(
                    "pspshpar",
                    null,
                    null,
                    created.id,
                    "A",
                    req.user.psusrunm,
                    "",
                    created.id
                );
                return returnSuccessMessage(req, 200, "RECORDCREATED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });;
        }
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};
