// Import
const db = require("../models");
const _ = require("lodash");
const bcrypt = require('bcryptjs');
const moment = require("moment");
const { v4: uuidv4 } = require('uuid');
const fs = require("fs");

// Table File
const pssyspar = db.pssyspar;
const pscommas = db.pscommas;

// Common Function
const Op = db.Sequelize.Op;
const sequelize = db.Sequelize;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const general = require("../common/general");
const connection = require("../common/db");
const genConfig = require("../constant/generalConfig");

// Input Validation
const validatePssysparInput = require('../validation/pssyspar-validation');

exports.findOne = async (req, res) => {
    pssyspar.findOne({
        raw: true,
        attributes: ['pscomnme', 'pslotime', 'psclmcnt', 'pslimcnt']
    }).then(async syspar => {
        if (syspar) {
            return returnSuccess(200, syspar, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.update = async (req, res) => {
    try {
        //Validation
        const { errors, isValid } = validatePssysparInput(req.body, 'C');
        if (!isValid) return returnError(req, 400, errors, res);

        const startUpdate = await pssyspar.findOne({

            raw: true, attributes: { exclude: ['createdAt', 'updatedAt', 'mntuser', 'crtuser'] } // Exclude is important else it will keep showing up in Mnt log
        });

        if (startUpdate) {
            // if (isNaN(new Date(req.body.updatedAt)) || (new Date(startUpdate.updatedAt).getTime() !== new Date(req.body.updatedAt).getTime())) return returnError(req, 500, "RECORDOUTOFSYNC", res)

            const new_update = {
                pslotime: req.body.pslotime,
                psclmcnt: req.body.psclmcnt,
                pslimcnt: req.body.pslimcnt,
                mntuser: req.user.psusrunm
            };

            await pssyspar.update(new_update, {
                where: { id: startUpdate.id }
            });

            common.writeMntLog(
                'pssyspar',
                startUpdate,
                await pssyspar.findByPk(startUpdate.id, { raw: true }),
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
