// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");

// Table File
const psmbrprf = db.psmbrprf;
const psmbrlmt = db.psmbrlmt;
const psusrprf = db.psusrprf;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const vehicle_common = require("../common/vehicle-common");

// Input Validation

// Constant

exports.list_requests = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let option = {};

    if (req.query.search && !_.isEmpty(req.query.search)) {
        let member_option = {
            [Op.or]: [
                { psmbrnme: { [Op.like]: '%' + req.query.psmbrnme + '%' } },
                { psmbreml: { [Op.like]: '%' + req.query.psmbreml + '%' } },
                { psmbrraw: { [Op.like]: '%' + req.query.psmbrraw + '%' } },
                { psmbrpid: { [Op.like]: '%' + req.query.psmbrpid + '%' } },
            ]
        }

        let members = await psmbrprf.findAll({
            where: member_option, raw: true, attributes: ['psmbruid']
        });
        let member_uid = [];
        for (var i = 0; i < members.length; i++) {
            member_uid.push(members[i].psmbruid)
        }
        if (member_uid.length > 0) option.psmbruid = member_uid;
    }

    if (req.query.psmbruid && !_.isEmpty(req.query.psmbruid))
        option.psmbruid = req.query.psmbruid;
    if (req.query.pslmtsts && !_.isEmpty(req.query.pslmtsts))
        option.pslmtsts = req.query.pslmtsts;

    if (req.query.from_date && !_.isEmpty(req.query.from_date)) {
        let from = new Date(req.query.from_date);
        from.setHours(0, 0, 0, 0);
        if (req.query.to_date && !_.isEmpty(req.query.to_date)) {
            let to = new Date(req.query.to_date);
            to.setHours(23, 59, 59, 999);
            option.pslmtdat = {
                [Op.and]: [
                    { [Op.gte]: from },
                    { [Op.lte]: to }
                ]
            }
        } else {
            option.pslmtdat = { [Op.gte]: from }
        }
    } else if (req.query.to_date && !_.isEmpty(req.query.to_date)) {
        let to = new Date(req.query.to_date);
        to.setHours(23, 59, 59, 999);
        option.pslmtdat = { [Op.lte]: to }
    }

    const { count, rows } = await psmbrlmt.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        where: option,
        order: [["id", "DESC"]],
        raw: true,
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];

        let member = await psmbrprf.findOne({
            where: {
                psmbruid: obj.psmbruid
            }, raw: true, attributes: ['psmbrnme', 'psmbreml', 'psmbrraw']
        });

        obj.psmbrnme = member.psmbrnme;
        obj.psmbreml = member.psmbreml;
        obj.psmbrphn = member.psmbrraw;

        let description = await common.retrieveSpecificGenCodes(req, 'APRV', obj.pslmtsts)
        if (!description || _.isEmpty(description.prgedesc)) obj.pslmtstsdsc = obj.pslmtsts;
        else obj.pslmtstsdsc = description.prgedesc

        if (obj.pslmtapv && !_.isEmpty(obj.pslmtapv)) {
            let approver = await psusrprf.findOne({
                where: {
                    psusrunm: obj.pslmtapv
                }, raw: true, attributes: ['psusrnam']
            });
            if (approver) obj.pslmtapvdsc = approver.psusrnam;
            else obj.pslmtapvdsc = obj.pslmtapv;
        }

        newRows.push(obj);
    }

    if (count > 0)
        return returnSuccess(
            200,
            {
                total: count,
                data: newRows,
                extra: { file: "psmbrlmt", key: ["pslmtref"] },
            },
            res
        );
    else return returnSuccess(200, { total: 0, data: [], extra: { file: "psmbrlmt", key: ["pslmtref"] } }, res);
}

exports.view_request = async (req, res) => {
    let reference = req.query.reference ? req.query.reference : "";
    if (!reference || _.isEmpty(reference)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let application = await psmbrlmt.findOne({
        where: {
            pslmtref: reference
        }, raw: true
    });

    if (!application) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        // Get Member Information
        let member = await psmbrprf.findOne({
            where: {
                psmbruid: application.psmbruid
            }, raw: true, attributes: ['psmbrnme', 'psmbreml', 'psmbrraw', 'psmbrvhl', 'psmbrqol']
        });

        application.psmbrnme = member.psmbrnme;
        application.psmbreml = member.psmbreml;
        application.psmbrphn = member.psmbrraw;
        application.psmbrvhl = member.psmbrvhl;
        application.psmbrqol = member.psmbrqol;

        if (application.pslmtapv && !_.isEmpty(application.pslmtapv)) {
            let approver = await psusrprf.findOne({
                where: {
                    psusrunm: application.pslmtapv
                }, raw: true, attributes: ['psusrnam']
            });
            if (approver) application.pslmtapvdsc = approver.psusrnam;
            else application.pslmtapvdsc = application.pslmtapv;
        }

        if (application.pslmtsts && !_.isEmpty(application.pslmtsts)) {
            let description = await common.retrieveSpecificGenCodes(req, 'APRV', application.pslmtsts);
            if (description && !_.isEmpty(description.prgedesc)) application.pslmtstsdsc = description.prgedesc;
            else application.pslmtstsdsc = "";
        }

        // Get Member Policy & Quotation
        const headers_i2go = {
            "Content-Type": "application/json",
            Authorization: "i2go " + process.env.I2GO_SYSTEM_TOKEN
        };

        let partner_records = await vehicle_common.get_partner_records(headers_i2go, application.psmbruid, false, true, true, true, true, true).catch(err => {
            console.log("Error Counting Policy & Quotation", err);
            return "";
        });

        if (partner_records && !_.isEmpty(partner_records)) {
            if (partner_records.gap_count) application.gap = partner_records.gap_count;
            else application.gap = 0;
            if (partner_records.policy_count) application.policy = partner_records.policy_count;
            else application.policy = 0;
            if (partner_records.quotation_count) application.quotation_count = partner_records.quotation_count;
            else application.quotation_count = 0;
            if (partner_records.covernote_count) application.covernote = partner_records.covernote_count;
            else application.covernote = 0;

            application.vehicle_count = parseInt(application.policy) + parseInt(application.covernote);
            application.vehicles = partner_records.partner_records;
        } else {
            application.gap = 0;
            application.policy = 0;
            application.covernote = 0;
            application.quotation_count = 0;
            application.vehicle_count = 0;
            application.vehicles = [];
        }

        return returnSuccess(200, application, res);
    }
}

exports.limit_increase = async (req, res) => {
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });

    let reference = uuidv4();
    await psmbrlmt.create({
        psmbruid: member.psmbruid,
        pslmtref: reference
    }).then(async (resp) => {
        let created = resp.get({ plain: true });
        await common.writeMntLog('psmbrlmt', null, created, reference, "A", req.user.psmbruid, "Vehicle Limit Increase", reference);
        return returnSuccessMessage(req, 200, "REQUESTSUBMITTED", res);
    }).catch(err => {
        console.log("Error Writing Limit Increase Request", err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    })
}

exports.limit_approval = async (req, res) => {
    let errors = {};
    let err_ind = false;

    let action = req.body.action ? req.body.action : "";
    if (!action || _.isEmpty(action)) {
        err_ind = true;
        errors.action = "FIELDISREQUIRED";
    } else if (action != 'APV' && action != 'REJ') {
        err_ind = true;
        errors.action = "INVALIDDATAVALUE";
    }

    let limit = req.body.limit ? parseInt(req.body.limit) : 0;
    if (!limit || _.isEmpty('' + limit)) {
        err_ind = false;
        errors.limit = "FIELDISREQUIRED";
    } else if (limit <= 0) {
        err_ind = false;
        errors.limit = "INVALIDDATAVALUE";
    }

    let reference = req.body.reference ? req.body.reference : "";
    if (!reference || _.isEmpty('' + reference)) {
        err_ind = false;
        errors.reference = "INVALIDDATAVALUE";
    }

    if (err_ind) return returnError(req, 400, errors, res);

    let application = await psmbrlmt.findOne({
        where: {
            pslmtref: reference
        }, raw: true
    });
    if (!application) return returnError(req, 500, "NORECORDFOUND", res);

    let applicant_info = await psmbrprf.findOne({
        where: {
            psmbruid: application.psmbruid
        }, raw: true
    });

    if (!applicant_info) return returnError(req, 500, "MEMBERNOTFOUND", res);
    if (applicant_info.psmbrvhl < parseInt(limit)) return returnError(req, 400, { limit: "INVALIDDATAVALUE" }, res);
    else {
        await psmbrprf.update({
            psmbrvhl: limit
        }, {
            where: {
                id: applicant_info.id
            }
        });

        await psmbrlmt.update({
            pslmtsts: action,
            pslmtstd: new Date(),
            pslmtrmk: req.body.remarks ? req.body.remarks : "",
            pslmtapv: req.user.psusrunm,
            pslmtapd: new Date()
        }, {
            where: {
                id: applicant_info.id
            }
        });

        return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    }

}