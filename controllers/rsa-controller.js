// Import
const db = require("../models");
const _ = require("lodash");

// Table File
const psmbrprf = db.psmbrprf;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');

// Constant
const i2goConfig = require("../constant/i2goConfig");

// Input Validation

exports.request = async (req, res) => {
    let version_id = req.body.version_id ? req.body.version_id : "";
    let type = req.body.type ? req.body.type : "";
    let photos = req.body.photos ? req.body.photos : [];

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    // Get Policy Information
    let policy_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
    policy_url = policy_url.replace("{{versionID}}", version_id);

    let policy = await common.getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
        console.log("Get Policy Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (!policy) return returnError(req, 500, "NORECORDFOUND", res);

    // Get Policy Holder Information
    let holder_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_getUserById.url;
    holder_url = holder_url.replace("{{partnerID}}", policy.policy.holder.id);
    let holder = await common.getAPI(holder_url, {}, headers_i2go, req.user.psusrunm, "C", true).catch(err => {
        console.log("Get Policy Holder Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });

    // Get Item Information
    let vehicle_url = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
    vehicle_url = vehicle_url.replace('{{vehicle}}', policy.items[0].id);

    await common.getAPI(vehicle_url, {}, headers_i2go, req.user.psusrunm, 'C', true).then(async (resp) => {
        if (resp) {
            let policy_number = policy.policy.number;
            let policy_id = policy.policy.self.id;
            let status = policy.policy.status;

            resp = resp.attributes;
            let psvchcpl = await getVehicle_field(resp, "vehicle_registration_number");
            let psvchmke = await getVehicle_field(resp, "make");
            let psvchmdl = await getVehicle_field(resp, "model");
            let psvchcyr = await getVehicle_field(resp, "year_of_manufacture");

            // Check Status if Active
            if (status != 'Active') return returnError(req, 500, "POLICYNOTACTIVE", res);
            else {
                // Trigger RSA
                let url = "http://localhost:5010/api/pstrxmas/app_rsa";
                await common.postAPI(url, {
                    pstrxiss: type,
                    user: {
                        pscifnme: member.psmbrnme,
                        psextuid: member.psmbruid,
                        pscifphn: member.psmbrphn,
                        pscifeml: member.psmbreml,
                        id_number: holder && holder.idNumber ? holder.idNumber : "",
                        pstrxcph: member.psmbrphn,
                        pstrxcpn: member.psmbrnme
                    },
                    vehicle: {
                        psvchcpl: psvchcpl,
                        psvchmke: psvchmke,
                        psvchmdl: psvchmdl,
                        psvchcyr: psvchcyr,
                    },
                    pstrxlon: req.body.longitude,
                    pstrxlat: req.body.latitude,
                    pstrxpid: policy_id,
                    pstrxpnm: policy_number,
                    other_destination: req.body.other_destination,
                    workshop_id: req.body.workshop_id,
                    photos: photos
                }, { "api-key": "e97dd6d8-6d83-42d2-b714-bd2335157c03" }, req.user.psmbruid, "C").then((resp) => {
                    return returnSuccess(200, { ticket_no: resp.message.ticket_no }, res);
                });
            }
        } else return returnError(req, 500, "NORECORDFOUND", res);
    }).catch(err => {
        console.log("Get Vehicle Details Error", err);
        return returnError(req, err.response.status, "", res, "GOASSISTERROR", err.response.data.message);
    });
}

exports.status = async (req, res) => {
    let ticket_no = req.body.ticket_no ? req.body.ticket_no : "";

    // Trigger GoAssist to Check Ticket Status
    let url = "http://localhost:5010/api/pstrxmas/app_status";
    await common.postAPI(url, {
        ticket_no: ticket_no,
    }, { "api-key": "e97dd6d8-6d83-42d2-b714-bd2335157c03" }, req.user.psmbruid, "C").then((resp) => {
        return returnSuccess(200, resp.message, res);
    });
}

exports.rsa_type = async (req, res) => {
    // Trigger GoAssist to Check Ticket Status
    let url = "http://localhost:5010/api/ddl/rsa_type";
    await common.getAPI(url, {}, { "api-key": "e97dd6d8-6d83-42d2-b714-bd2335157c03" }, req.user.psmbruid, "C").then((resp) => {
        // Format Response
        let newRows = [];
        for (var i = 0; i < resp.message.length; i++) {
            let obj = resp.message[i];
            newRows.push({
                key: obj.prgecode,
                value: obj.prgedesc
            });
        }
        return returnSuccess(200, newRows, res);
    });
}

exports.workshops = async (req, res) => {
    // Trigger GoAssist to Check Ticket Status
    let url = "http://localhost:5010/api/ddl/workshops";
    await common.getAPI(url, {}, { "api-key": "e97dd6d8-6d83-42d2-b714-bd2335157c03" }, req.user.psmbruid, "C").then((resp) => {
        // Format Response
        let newRows = [];
        for (var i = 0; i < resp.message.length; i++) {
            let obj = resp.message[i];
            newRows.push({
                key: obj.pswrsuid,
                value: obj.pswrsnme
            });
        }
        return returnSuccess(200, newRows, res);
    });
}

exports.cancel = async (req, res) => {

}

exports.current_rsa = async (req, res) => {

}

exports.history = async (req, res) => {

}

exports.trigger_sos = async (req, res) => {
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    // Trigger RSA
    let url = "http://localhost:5010/api/pstrxmas/app_sos";
    await common.postAPI(url, {
        pstrxiss: "SOS",
        user: {
            pscifnme: member.psmbrnme,
            psextuid: member.psmbruid,
            pscifphn: member.psmbrphn,
            pscifeml: member.psmbreml,
            pstrxcph: member.psmbrphn,
            pstrxcpn: member.psmbrnme
        },
        pstrxlon: req.body.longitude,
        pstrxlat: req.body.latitude
    }, { "api-key": "e97dd6d8-6d83-42d2-b714-bd2335157c03" }, req.user.psmbruid, "C").then((resp) => {
        return returnSuccess(200, { ticket_no: resp.message.ticket_no }, res);
    });
}

async function getVehicle_field(veh_attr, field, desc_ind) {
    return new Promise((resolve, reject) => {
        let found = false;
        let found_value = "";

        for (var i = 0; i < veh_attr.length; i++) {
            let attr = veh_attr[i];
            if (attr.key == field) {
                found = true;
                found_value = desc_ind ? attr.key : attr.value;
            }
            if (found) break;
        }
        return resolve(found_value);
    })
}