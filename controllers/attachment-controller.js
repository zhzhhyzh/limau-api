// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");

// Table File
const psrwprcp = db.psrwprcp;
const psafbpar = db.psafbpar;
const psmbrveh = db.psmbrveh;
const psmbrprc = db.psmbrprc;
const psrwprel = db.psrwprel;
const psmbrprf = db.psmbrprf;

// const psrwvchr = db.psrwvchr;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');

// Input Validation

// Constant
const i2goConfig = require('../constant/i2goConfig');

exports.list_attachment = async (req, res) => {
    let version_id = req.query.version_id ? req.query.version_id : "";
    if (!version_id || _.isEmpty(version_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    let get_attachment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_attachment_list.url;
    get_attachment_url = get_attachment_url.replace("{{policyVersionID}}", version_id);

    let attachments = await common.getAPI(get_attachment_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
        console.log("Get Attachment Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });

    let newRows = [];
    for (var i = 0; i < attachments.length; i++) {
        let obj = attachments[i];
        newRows.push({
            title: obj.title,
            name: obj.name,
            attachment:
                obj.publicAttachment && !_.isEmpty(obj.publicAttachment) ? obj.publicAttachment
                    : obj.privateAttachment && !_.isEmpty(obj.privateAttachment) ? obj.privateAttachment : ""
        })
    }
    return returnSuccess(200, newRows, res);
}
