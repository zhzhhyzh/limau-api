// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const psvchtag = db.psvchtag;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const connection = require("../common/db");

// Input Validation
const validateTaggingInput = require('../validation/psvchtag-validation');

exports.list = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let option = {
    };

    if (req.query.pstagsts && !_.isEmpty(req.query.pstagsts)) {
        option.pstagsts = req.query.pstagsts;
    }

    if (req.query.pspolnum && !_.isEmpty(req.query.pspolnum)) {
        option.pspolnum = req.query.pspolnum;
    }

    if (req.query.fromDate && !_.isEmpty('' + req.query.fromDate) && !_.isNaN(new Date(req.query.fromDate).getTime())) {
        let fromDate = new Date(req.query.fromDate);
        fromDate.setHours(0, 0, 0, 0);
        option.pstagstd = {
            [Op.gte]: fromDate
        }
    }

    if (req.query.toDate && !_.isEmpty(req.query.toDate) && !_.isNaN(new Date(req.query.toDate).getTime())) {
        let toDate = new Date(req.query.toDate);
        toDate.setHours(23, 59, 59, 999);
        toDate.pstagetd = {
            [Op.lte]: toDate
        }
    }

    if (req.query.pstagtyp && !_.isEmpty(req.query.pstagtyp)) {
        option.pstagtyp = req.query.pstagtyp;
    }

    const { count, rows } = await psvchtag.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        where: option,
        order: [['createdAt', 'ASC']],
        raw: true,
        attributes: ['id', 'pstagtyp', 'pspolnum', 'pstagsts', 'pstagdat']
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];
        if (!_.isEmpty(obj.pstagsts)) {
            let tagsts = await common.retrieveSpecificGenCodes(req, 'YESORNO', obj.pstagsts);
            obj.pstagstsdsc = tagsts.prgedesc ? tagsts.prgedesc : '';
        }

        if (!_.isEmpty(obj.pstagtyp)) {
            let tagtyp = await common.retrieveSpecificGenCodes(req, 'TAGTYPE', obj.pstagtyp);
            obj.pstagtypdsc = tagtyp.prgedesc ? tagtyp.prgedesc : '';
        }
        obj.pstagdat = await common.formatDate(obj.pstagdat, "-");

        newRows.push(obj);
    }

    if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'psvchtag', key: ['pspolnum', 'id'] } }, res);
    else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.findOne = async (req, res) => {
    if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    else {
        psvchtag.findOne({
            where: {
                id: req.query.id
            }
            , raw: true
        }).then(async vchtag => {
            if (vchtag) {
                if (!_.isEmpty(vchtag.pstagsts)) {
                    let tagsts = await common.retrieveSpecificGenCodes(req, 'YESORNO', vchtag.pstagsts);
                    vchtag.pstagstsdsc = tagsts.prgedesc ? tagsts.prgedesc : '';
                }

                if (!_.isEmpty(vchtag.pstagtyp)) {
                    let tagtyp = await common.retrieveSpecificGenCodes(req, 'TAGTYPE', vchtag.pstagtyp);
                    vchtag.pstagtypdsc = tagtyp.prgedesc ? tagtyp.prgedesc : '';
                }

                return returnSuccess(200, vchtag, res);
            } else return returnError(req, 500, "NORECORDFOUND", res);
        }).catch(err => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
}

exports.create = async (req, res) => {
    //Validation
    const { errors, isValid } = validateTaggingInput(req.body, 'A');
    if (!isValid) return returnError(req, 400, errors, res);

    if (!req.body.fromDate || _.isEmpty('' + req.body.fromDate))
        return returnError(req, 400, { fromDate: "FIELDISREQUIRED" }, res);

    let description = await common.retrieveSpecificGenCodes(req, "TAGTYPE", req.body.pstagtyp);
    if (!description || _.isEmpty(description.prgedesc)) return returnError(req, 400, { pstagtyp: "INVALIDDATAVALUE" }, res);

    let fromDate = new Date(req.body.fromDate);
    let today = new Date();
    today.setHours(0, 0, 0, 0);
    if (_.isNaN(fromDate.getTime()) || fromDate.getTime() < today.getTime())
        return returnError(req, 400, { fromDate: "INVALIDDATAVALUE" }, res);
    fromDate.setHours(0, 0, 0, 0);

    if (req.body.pstagtyp == 'AD') {
        let dupCheck = await psvchtag.findOne({
            where: {
                pspolnum: req.body.pspolnum,
                pstagdat: fromDate
            }, raw: true
        });
        if (dupCheck) return returnError(req, 500, "RECORDEXISTS", res);
        else {
            await psvchtag.create({
                psmbruid: req.user.psmbruid,
                pspolnum: req.body.pspolnum,
                pstagtyp: req.body.pstagtyp,
                pstagdat: fromDate,
                pstagrmk: req.body.pstagrmk,
                crtuser: req.user.psusrunm,
                mntuser: req.user.psusrunm
            }, { transaction: t }).then((data) => {
                let created = data.get({ plain: true });
                common.writeMntLog('psvchtag', null, null, created.pspolnum + '-' + created.id, "A", req.user.psusrunm, "", created.pspolnum + '-' + created.id);
                return returnSuccessMessage(req, 200, "RECORDCREATED", res);
            }).catch(err => {
                console.log("Adhoc Error Creation", err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        }
    } else {
        if (!req.body.toDate || _.isEmpty('' + req.body.toDate))
            return returnError(req, 400, { toDate: "FIELDISREQUIRED" }, res);

        let toDate = new Date(req.body.toDate);
        toDate.setHours(0, 0, 0, 0);

        let dayDiff = await common.getDaysDiff(fromDate, toDate);
        if (!dayDiff) dayDiff = 0;

        let today = new Date();
        today.setHours(0, 0, 0, 0);

        let errIdx = 0;
        let toCreate = [];
        for (var i = 0; i < dayDiff; i++) {
            fromDate.setDate(fromDate.getDate() + i);
            fromDate.setHours(0, 0, 0, 0);

            if (today > fromDate) {
                errIdx = i + 1;
                break;
            }

            let dupCheck = await psvchtag.findOne({
                where: {
                    pspolnum: req.body.pspolnum,
                    pstagdat: fromDate
                }, raw: true
            });
            if (dupCheck) {
                errIdx = i + 1;
                break;
            } else {
                toCreate.push({
                    psmbruid: req.user.psmbruid,
                    pspolnum: req.body.pspolnum,
                    pstagtyp: req.body.pstagtyp,
                    pstagdat: fromDate,
                    pstagrmk: req.body.pstagrmk,
                    crtuser: req.user.psusrunm,
                    mntuser: req.user.psusrunm
                });
            }
        }
        if (errIdx > 0) return returnError(req, 400, { fromDate: "INVALIDDATE&" + errIdx }, res);
        else {
            let mntLog = [];
            let errInd = false;
            const t = await connection.sequelize.transaction();

            for (var i = 0; i < dayDiff; i++) {
                await psvchtag.create(toCreate[i], { transaction: t }).then((data) => {
                    let created = data.get({ plain: true });
                    mntLog.push(
                        {
                            file: "psvchtag",
                            key: created.pspolnum + '-' + created.id,
                        }
                    );
                }).catch(err => {
                    console.log("Index: " + i + 1, err);
                    errInd = true;
                });
                if (errInd) break;
            }
            if (errInd) {
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            } else {
                await t.commit();
                // Write Maintenance
                for (var i = 0; i < mntLog.length; i++) {
                    let obj = mntLog[i];
                    common.writeMntLog(obj.file, null, null, obj.key, "A", req.user.psusrunm, "", obj.key);
                }
                return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
            }
        }
    }
}

exports.update = async (req, res) => {
    //Validation
    if (!req.body.id || _.isEmpty('' + req.body.id))
        return returnError(req, 500, "RECORDIDISREQUIRED", res);

    if (req.body.pstagrmk && !_.isEmpty(req.body.pstagrmk) && req.body.pstagrmk.length > 255) {
        return returnError(req, 400, { pstagrmk: "INVALIDVALUELENGTH&255" }, res);
    }

    let description = await common.retrieveSpecificGenCodes(req, "YESORNO", req.body.pstagsts);
    if (!description || _.isEmpty(description.prgedesc)) return returnError(req, 400, { pstagsts: "INVALIDDATAVALUE" }, res);

    psvchtag.findOne({
        where: {
            id: req.body.id
        }, raw: true
    }).then(vchtag => {
        if (!vchtag) return returnError(req, 500, "NORECORDFOUND", res);
        else {
            psvchtag.update({
                pstagrmk: req.body.pstagrmk,
                pstagsts: req.body.pstagsts
            }, {
                where: {
                    id: vchtag.id
                }
            }).then(async () => {
                common.writeMntLog('psvchtag', vchtag, await psvchtag.findByPk(vchtag.id, { raw: true }), vchtag.id, "C", req.user.psusrunm);
                return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
            }).catch(err => {
                console.log("Error", err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        }
    });
}

exports.delete = (req, res) => {
    if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    psvchtag.findOne({
        where: {
            id: req.body.id
        }, raw: true
    }).then(vchtag => {
        if (vchtag) {
            psvchtag.destroy({
                where: { id: vchtag.id }
            }).then(() => {
                common.writeMntLog('psvchtag', null, null, vchtag.pspolnum + '-' + vchtag.id, 'D', req.user.psusrunm, "", vchtag.pspolnum + '-' + vchtag.id);
                return returnSuccessMessage(req, 200, "RECORDDELETED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        } else return returnError(req, 500, "NORECORDFOUND", res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}