// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require('uuid');

// Table File
const psmbrprf = db.psmbrprf;
const psmbrveh = db.psmbrveh;
const psvehpar = db.psvehpar;
const psmbrvsc = db.psmbrvsc;
const psmbrvmd = db.psmbrvmd;
const psmbrrqt = db.psmbrrqt;
const psveharc = db.psveharc;

// Common Function
const Op = db.Sequelize.Op;
const sequelize = db.Sequelize;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const general = require("../common/general");
const connection = require("../common/db");
const vehicle_common = require("../common/vehicle-common");

// Input Validation

// Constant
const i2goConfig = require("../constant/i2goConfig");

exports.create_partner = async (req, res) => {
    let type = req.body.type ? req.body.type : "";
    let customer_type = req.body.customer_type ? req.body.customer_type : "";
    let nationality = req.body.nationality ? req.body.nationality : "MALAYSIA";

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

    if (type != 'PH') { return returnError(req, 400, { type: "INVALIDDATAVALUE" }, res) }

    let errors = {};
    let err_ind = false;

    let body = {};
    let mem_reg = false;
    let mem_key = "";
    let cust_type = "";
    let userName = "";

    // Validate Input
    if (!req.body.idType || _.isEmpty(req.body.idType)) {
        errors.idType = "FIELDISREQUIRED";
        err_ind = true;
    } else if (req.body.idType != 'Passport' && req.body.idType != 'National ID' && req.body.idType != 'Other') {
        errors.idType = "INVALIDDATAVALUE";
        err_ind = true;
    }

    if (!req.body.fullName || _.isEmpty(req.body.fullName)) {
        errors.fullName = "FIELDISREQUIRED";
        err_ind = true;
    }

    // Duplicate Check 
    let duplicate_option = {}
    if (customer_type == 'CUST') duplicate_option.psmbridn = req.body.idNumber;
    else {
        if (!req.body.idNumber && _.isEmpty('' + req.body.idNumber)) {
            if (req.body.old_ssm && !_.isEmpty('' + req.body.old_ssm)) {
                req.body.idNumber = req.body.old_ssm;
                duplicate_option.psmbridn = req.body.old_ssm;
            } else {
                errors.idNumber = "FIELDISREQUIRED";
                err_ind = true;
                if (err_ind) return returnError(req, 400, errors, res);
            }
        } else {
            duplicate_option.psmbridn = req.body.idNumber;
        }
    }
    let existing_bp = await psmbrvmd.findOne({
        where: duplicate_option, raw: true
    });


    if (!existing_bp) {
        // Generate Unique User ID -- userName
        let next_sqn = await common.getNextRunning('BP')
        if (!next_sqn || _.isEmpty('' + next_sqn)) next_sqn = mbr_sqn;
        else next_sqn = "BP" + next_sqn;

        userName = next_sqn;
    } else {
        userName = existing_bp.psmbrunm
    }

    let update_old_ssm = true;
    if (customer_type == 'CUST') {
        body = {
            fullName: req.body.fullName,
            maritalStatus: "Single",
            phoneNumber: member.psmbrphn,
            phoneHome: member.psmbrphn,
            phoneMobile: member.psmbrphn,
            email: member.psmbreml,
            userName: userName,
            incrementEmail: true,
            skip_notifications: true
        }

        if (!req.body.idNumber || _.isEmpty(req.body.idNumber)) {
            errors.idNumber = "FIELDISREQUIRED";
            err_ind = true;
        }

        if (!req.body.dob || _.isEmpty(req.body.dob)) {
            errors.dob = "FIELDISREQUIRED";
            err_ind = true;
        }

        if (!req.body.gender || _.isEmpty(req.body.gender)) {
            errors.gender = "FIELDISREQUIRED";
            err_ind = true;
        }
        if (err_ind) return returnError(req, 400, errors, res);

        if (req.body.idType == 'Passport') cust_type = "INF";
        else cust_type = "IND";

        body.idNumber = req.body.idNumber;
        body.idType = req.body.idType;
        body.gender = req.body.gender;
        body.dob = req.body.dob;
        body.occupation = "Others";

        body.extraData = [
            {
                "key": "employment_status",
                "value": "Employed: Require Usage of Vehicle for occupational duties",
                "key_display": "Employment Status",
                "value_display": "Employed: Require Usage of Vehicle for occupational duties"
            }
        ];

        body.duplicateCheck = true;
        body.duplicateCheckFields = [
            "id_number"
        ]

        mem_key = req.body.idNumber;
    } else if (customer_type == 'CORP') {
        body = {
            fullName: req.body.fullName,
            phoneNumber: member.psmbrphn,
            phoneHome: member.psmbrphn,
            phoneMobile: member.psmbrphn,
            email: member.psmbreml,
            userName: userName,
            incrementEmail: true,
            skip_notifications: true
        }

        if (!req.body.idNumber || _.isEmpty('' + req.body.idNumber)) {
            if (req.body.old_ssm && !_.isEmpty('' + req.body.old_ssm)) {
                req.body.idNumber = req.body.old_ssm;
                update_old_ssm = false;
            } else {
                errors.idNumber = "FIELDISREQUIRED";
                err_ind = true;
                if (err_ind) return returnError(req, 400, errors, res);
            }
        }
        // else {
        //     if (req.body.old_ssm && !_.isEmpty('' + req.body.old_ssm)) {
        //         body.extraData = [{
        //             "key": "old_business_registration_no",
        //             "key_display": "Business Registration No (Old)",
        //             "value": req.body.old_ssm,
        //             "value_display": req.body.old_ssm
        //         }]
        //     }
        // }

        body.registrationCode = req.body.idNumber
        cust_type = "COR";
        // body.registrationCode = req.body.idNumber
        body.duplicateCheck = true;
        body.duplicateCheckFields = [
            "registration_code"
        ]

        mem_key = req.body.idNumber;
    } else return returnError(req, 400, { customer_type: "INVALIDDATAVALUE" }, res);

    // Create BP
    let error_msg = "";
    let create_bp_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_regUser.url;
    let resp = await common.postAPI(create_bp_url, body, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Create BP Error", err && err.response ? err.response : err);
        console.log("Create BP Error > More", err && err.response && err.response.data ? err.response.data : "");
        error_msg = err && err.response && err.response.data ? err.response.data : "";
        return "";
    });

    if (!resp || _.isEmpty(resp)) return returnError(req, 500, "", res, "I2GOERROR", error_msg);
    else {
        if (resp.message == "user Fetched!") {
            let upd_bp_body = {};
            let update_indicator = false;

            // Update Policy Holder
            if (resp.data.email != member.psmbreml) {
                upd_bp_body.email = member.psmbreml;
                update_indicator = true;
            }
            if (resp.data.phoneNumber != member.psmbrphn) {
                upd_bp_body.phoneNumber = member.psmbrphn;
                update_indicator = true;
            }
            if (resp.data.phoneHome != member.psmbrphn) {
                upd_bp_body.phoneHome = member.psmbrphn;
                update_indicator = true;
            }
            if (!resp.data.nationality || _.isEmpty(resp.data.nationality)) {
                update_indicator = true;
                upd_bp_body.nationality = nationality;
            }
            if (!resp.data.occupation || _.isEmpty(resp.data.occupation)) {
                update_indicator = true;
                upd_bp_body.occupation = occupation;
            }

            if (!resp.data.extraData || _.isEmpty('' + resp.data.extraData)) {
                update_indicator = true;

                let extraData = [{
                    "key": "employment_status",
                    "key_display": "Employment Status",
                    "value": "Employed: Require Usage of Vehicle for occupational duties",
                    "value_display": "Employed: Require Usage of Vehicle for occupational duties"
                }];

                upd_bp_body.extraData = extraData
            } else {
                // Check Employment Status Exist
                let employment_status = await getVehicle_field(resp.data.extraData, "employment_status");
                if (!employment_status || _.isEmpty(employment_status)) {
                    resp.data.extraData.push({
                        "key": "employment_status",
                        "key_display": "Employment Status",
                        "value": "Employed: Require Usage of Vehicle for occupational duties",
                        "value_display": "Employed: Require Usage of Vehicle for occupational duties"
                    })
                }

                if (!resp.data.registrationCode || _.isEmpty(resp.data.registrationCode)) {
                    // Check Old SSM Exist
                    let old_ssm = await getVehicle_field(resp.data.extraData, "old_business_registration_no");
                    if ((!old_ssm || _.isEmpty(old_ssm)) && (req.body.old_ssm && !_.isEmpty(req.body.old_ssm))) {
                        body.extraData = {
                            "key": "old_business_registration_no",
                            "key_display": "Business Registration No (Old)",
                            "value": req.body.old_ssm,
                            "value_display": req.body.old_ssm
                        }
                    }
                }
            }

            if (update_indicator) {
                // Update Policy Holder
                let patch_bp_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_patchUser.url;
                patch_bp_url = patch_bp_url.replace("{{user}}", resp.data.self.id);

                await common.postAPI(patch_bp_url, upd_bp_body, headers_i2go, req.user.psmbruid, "C", "A");
            }
        } else {
            // Call API to Update Occupation
            let patch_bp_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_patchUser.url;
            patch_bp_url = patch_bp_url.replace("{{user}}", resp.data.self.id);

            let extraData = [{
                "key": "employment_status",
                "key_display": "Employment Status",
                "value": "Employed: Require Usage of Vehicle for occupational duties",
                "value_display": "Employed: Require Usage of Vehicle for occupational duties"
            }];

            if (update_old_ssm && req.body.old_ssm && !_.isEmpty(req.body.old_ssm)) {
                extraData.push({
                    "key": "old_business_registration_no",
                    "key_display": "Business Registration No (Old)",
                    "value": req.body.old_ssm,
                    "value_display": req.body.old_ssm
                })
            }

            let patch_bp_body = {
                "nationality": nationality,
                "occupation": "Retiree",
                "extraData": extraData
            }

            if (customer_type == 'CORP') {
                patch_bp_body.category = "Company";
            }

            await common.postAPI(patch_bp_url, patch_bp_body, headers_i2go, req.user.psmbruid, "C", "A").catch(err => {
                console.log("Patch BP Error > More", err && err.response && err.response.data ? err.response.data : "");
                // error_msg = err && err.response && err.response.data ? err.response.data : "";
            })
        }

        if (!existing_bp) {
            // Create BP Record in Record File
            await psmbrvmd.create({
                psmbrpid: resp.data.self.id,
                psmbrunm: userName,
                psmbrpwd: resp.data.password,
                psmbrphn: mem_key,
                psmbrtyp: type,
                psmbrctp: cust_type
            });
        } else {
            // Check if Need to Update BP File
            if (existing_bp.psmbrpid != resp.data.self.id) {
                // Update BP ID
                await psmbrvmd.update({
                    psmbrpid: resp.data.self.id
                }, {
                    where: {
                        id: existing_bp.id
                    }
                });
            }
        }
        // if (resp.message == "User Fetched!") mem_reg = true;
        // else mem_reg = false;
        return returnSuccess(200, { user_id: resp.data.self.id, message: resp.message }, res);
    }
}

exports.create_vehicle = async (req, res) => {
    let errors = {};
    let err_ind = false;

    let type = req.body.type ? req.body.type : "";
    let customer_id = req.body.customer_id ? req.body.customer_id : "";
    let effective_date = req.body.effective_date ? req.body.effective_date : "";
    req.body.ncd_transfer = req.body.ncd_transfer ? "Y" : "N";
    let veh_description = req.body.veh_description ? req.body.veh_description : "";

    if (type != 'NEW' && type != "GAP") {
        let today = new Date();
        today.setHours(0, 0, 0, 0);
        if (!effective_date || _.isEmpty('' + effective_date)) {
            err_ind = true;
            errors.effective_date = "FIELDISREQUIRED"
        } else if (_.isNaN(new Date(effective_date).getTime())) {
            err_ind = true;
            errors.effective_date = "INVALIDDATAVALUE"
        }
        else if (today > new Date(effective_date).getTime()) {
            err_ind = true;
            errors.effective_date = "PASTDATE"
        }
    }

    if (!type || _.isEmpty(type)) {
        errors.type = "FIELDISREQUIRED";
        err_ind = true;
    }

    if (!customer_id || _.isEmpty(customer_id)) {
        if (type == 'NEW' || type == 'TRANSFER') {
            errors.customer_id = "FIELDISREQUIRED";
            err_ind = true;
        }
    }

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    let customer = await psmbrvmd.findOne({
        where: {
            psmbrpid: customer_id
        }, raw: true
    });
    if (!customer) return returnError(req, 400, { customer_id: "INVALIDDATAVALUE" }, res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    let error_msg = "";

    // Get i2go customer profile
    let get_bp_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_getUserById.url;
    get_bp_url = get_bp_url.replace("{{partnerID}}", customer_id);

    let customer_i2go = await common.getAPI(get_bp_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
        console.log("Get Customer Information Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
        return "";
    });
    if (!customer_i2go || _.isEmpty(customer_i2go)) return returnError(req, 500, "", res, "I2GOERROR", error_msg);
    //return returnError(req, 400, { customer_id: "INVALIDDATAVALUE" }, res);

    let body = {}
    let vehicle_name = "";
    let veh_style = "";
    let veh_chassis = "";
    let veh_engine = "";
    let veh_no = "";
    let veh_nvic = "";
    let recommended_sum_insured = 0;
    let vehicle_nickname = "";
    let vehicle_appname = "";
    let seat_capacity = "";
    let windscreen_sum_insured = "";
    let veh_make = req.body.veh_make ? req.body.veh_make : "";
    let veh_model = req.body.veh_model ? req.body.veh_model : "";
    let veh_variant = req.body.veh_variant ? req.body.veh_variant : "";
    let veh_year = req.body.veh_year ? req.body.veh_year : "";
    let windscreen_rec_sum_amount = 0;
    let veh_body_type = "";

    // Change to validate against NVIC & Policy Holder
    if (type == 'NEW') {
        // veh_chassis = req.body.veh_chassis;
        // veh_engine = req.body.veh_engine;
        // veh_no = req.body.veh_no ? req.body.veh_no : "";
        veh_nvic = req.body.veh_nvic ? req.body.veh_nvic : "";
        if (!veh_nvic || _.isEmpty(veh_nvic)) return returnError(req, 400, { veh_nvic: "FIELDISREQUIRED" }, res);

        // if (veh_chassis && !_.isEmpty(veh_chassis)) body.name = veh_chassis;
        // else 
        body.name = new Date().getTime();

        // Find Existing Vehicle
        let option = {
            psmbruid: req.user.psmbruid,
            psownuid: customer_id,
            psvehnvc: req.body.veh_nvic
        }

        // if (req.body.veh_chassis_no && !_.isEmpty(req.body.veh_chassis_no)) {
        // option.psvehchs = req.body.veh_chassis_no;
        // } else {
        // option.psvehmke = req.body.veh_make;
        // option.psvehmdl = req.body.veh_model;
        // option.psvehyer = req.body.veh_year;
        // }

        let exists = await psmbrveh.findOne({
            where: option, raw: true
        });

        if (exists) return returnError(req, 500, "RECORDEXISTS", res);
        //return returnSuccess(200, { vehicle_id: exists.psmbrvid }, res);

        vehicle_name = req.user.psmbruid + '-' + req.body.veh_make + '-' + req.body.veh_model + '-' + req.body.veh_year; //Self Format Unique Key
        vehicle_nickname = vehicle_name;
        vehicle_appname = uuidv4();
        if (req.body.sum_insured < 15000) return returnError(req, 400, { sum_insured: "INVALIDDATAVALUE" }, res);

        // Get Vehicle CC
        let veh_cc = "";
        let get_details_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_style.url;
        get_details_url = get_details_url.replace("{{nvic}}", req.body.veh_nvic);
        let veh_data = await common.getAPI(get_details_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Vehicle CC Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
            return "";
        });

        if (!veh_data || _.isEmpty(veh_data)) {
            err_ind = true;
            // errors.veh_nvic = "INVALIDDATAVALUE"
        } else {
            veh_cc = veh_data[0].extraData.cc;
            veh_body_type = veh_data[0].extraData.bodyTypeGroup;
            veh_style = veh_data[0].extraData.style;
            veh_style = await body_mapping(veh_style);
            seat_capacity = veh_data[0].extraData.seat;
            windscreen_rec_sum_amount = veh_data[0].extraData.windscreen;
        }
        if (err_ind) return returnError(req, 500, "", res, "I2GOERROR", error_msg);

        // if (err_ind) return returnError(req, 400, errors, res);

        // Format Input
        body = {
            "name": vehicle_name,
            "amount": 0,
            "number": "",
            "attributes": [
                {
                    "key": "reason",
                    "key_display": "Reason",
                    "value": "new_vehicle",
                    "value_display": "New Vehicle"
                },
                {
                    "key": "vehicle_registration_number",
                    "key_display": "Vehicle Registration Number",
                    "value": req.body.veh_no && !_.isEmpty(req.body.veh_no) ? req.body.veh_no.toUpperCase() : "",
                    "value_display": req.body.veh_no && !_.isEmpty(req.body.veh_no) ? req.body.veh_no.toUpperCase() : "NA"
                },
                {
                    "key": "type_of_use",
                    "key_display": "Type of use",
                    "value": req.body.veh_usage,
                    "value_display": req.body.veh_usage == "private_individual" ? "Individual" : "Company"
                },
                {
                    "key": "ism_nvic",
                    "key_display": "ISM NVIC",
                    "value": veh_nvic,
                    "value_display": veh_nvic
                },
                {
                    "key": "cubic_capacity",
                    "key_display": "Unit of Measure (Cubic Capacity)",
                    "value": veh_cc,
                    "value_display": veh_cc
                },
                {
                    "key": "engine_number",
                    "key_display": "Engine Number",
                    "value": req.body.veh_engine && !_.isEmpty(req.body.veh_engine) ? req.body.veh_engine : "",
                    "value_display": req.body.veh_engine && !_.isEmpty(req.body.veh_engine) ? req.body.veh_engine : ""
                },
                {
                    "key": "chassis_number",
                    "key_display": "Chassis Number",
                    "value": veh_chassis && !_.isEmpty(veh_chassis) ? veh_chassis : "",
                    "value_display": veh_chassis && !_.isEmpty(veh_chassis) ? veh_chassis : ""
                },
                {
                    "key": "make",
                    "key_display": "Make",
                    "value": req.body.veh_make,
                    "value_display": req.body.veh_make
                },
                {
                    "key": "model",
                    "key_display": "Model",
                    "value": req.body.veh_model,
                    "value_display": req.body.veh_model
                },
                {
                    "key": "variant",
                    "key_display": "Variant",
                    "value": req.body.veh_variant || "",
                    "value_display": req.body.veh_variant || ""
                },
                {
                    "key": "year_of_manufacture",
                    "key_display": "Year of Manufacture",
                    "value": req.body.veh_year,
                    "value_display": req.body.veh_year
                },
                {
                    "key": "model_description",
                    "key_display": "Model Description",
                    "value": veh_description ? veh_description : req.body.veh_variant,
                    "value_display": veh_description ? veh_description : req.body.veh_variant,
                },
                {
                    "key": "body_type",
                    "key_display": "Body Type",
                    "value": veh_body_type,
                    "value_display": veh_body_type
                },
                {
                    "key": "financed_by",
                    "key_display": "Financed By",
                    "value": req.body.financed_by ? req.body.financed_by : "CSH - CASH",
                    "value_display": req.body.financed_by ? req.body.financed_by : "CSH - CASH"
                },
                {
                    "key": "app_vehicle",
                    "key_display": "Application Vehicle ID",
                    "value": vehicle_appname,
                    "value_display": vehicle_appname
                },
                {
                    "key": "seat_capacity",
                    "key_display": "Seat Capacity",
                    "value": seat_capacity,
                    "value_display": seat_capacity,
                }
            ]
        }
    } else if (type == "RENEW") {
        if (req.body.sum_insured < 15000) {
            err_ind = true;
            errors.sum_insured = "INVALIDDATAVALUE";
        }

        if (!req.body.vehicle_id || _.isEmpty(req.body.vehicle_id)) {
            if (!req.body.veh_no || _.isEmpty(req.body.veh_no)) {
                err_ind = true;
                errors.veh_no = "FIELDISREQUIRED";
            } else {
                req.body.veh_no = req.body.veh_no.toUpperCase();
                veh_no = req.body.veh_no;
            }
        }
        if (err_ind) return returnError(req, 400, errors, res);
        // Find Exist
        let option = {
            psmbruid: req.user.psmbruid,
            psownuid: customer_id,
            psvehcpl: req.body.veh_no.toUpperCase()
        }

        let exists = await psmbrveh.findOne({
            where: option
        });
        if (exists && _.isEmpty(req.body.vehicle_id) && !_.isEmpty(req.body.veh_no)) return returnError(req, 500, "RECORDEXISTS", res);
        let newFlag = true;
        body = {};

        if (exists || !_.isEmpty(req.body.vehicle_id)) {
            // Get Latest Vehicle ID
            let veh_information = "";
            if (!exists) exists.psmbrvid = req.body.vehicle_id;

            let get_vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_detail.url;
            get_vehicle_url = get_vehicle_url.replace("{{vehicle}}", exists.psmbrvid);

            veh_information = await common.getAPI(get_vehicle_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
                console.log("Get Vehicle Information Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                // error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
                return "";
            });

            veh_make = await getVehicle_field(veh_information, "veh_make");
            veh_model = await getVehicle_field(veh_information, "veh_model");
            veh_year = await getVehicle_field(veh_information, "year_of_manufacture");
            veh_chassis = await getVehicle_field(veh_information, "chassis_number");
            veh_description = await getVehicle_field(veh_information, "model_description");
            windscreen_rec_sum_amount = await getVehicle_field(veh_information, "windscreen_sum_insured");

            vehicle_appname = await getVehicle_field(veh_information, "app_vehicle");
            vehicle_nickname = req.user.psmbruid + "-" + veh_make + "-" + veh_model + "-" + veh_year;

            if (veh_information && !_.isEmpty(veh_information)) {
                newFlag = false;
                body = {
                    name: veh_information.name,
                    amount: veh_information.amount,
                    number: "",
                    attributes: veh_information.attributes
                }
            }
        } else vehicle_appname = uuidv4();

        if (newFlag) {
            // 1. To Get Vehicle Information
            let veh_built_type = "";
            let veh_cc = "";
            veh_nvic = "";
            let veh_make = "";
            let veh_model = "";
            let veh_variant = "";
            let veh_year = "";

            // Check ISM for Vehicle Information
            let ism_info_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_search.url;
            let ism_info = await common.postAPI(ism_info_url, {
                veh_reg_no: req.body.veh_no
            }, headers_i2go, req.user.psmbruid, "C").catch(err => {
                console.log("Get Vehicle Details from ISM Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
                return "";
            });

            if (!ism_info || _.isEmpty(ism_info)) {
                return returnError(req, 500, "", res, "I2GOERROR", error_msg);
                // if (!veh_no || _.isEmpty(veh_no)) {
                //     err_ind = true;
                //     errors.veh_no = "INVALIDDATAVALUE";
                // }
            } else {
                veh_chassis = ism_info.data.chassisNo;
                veh_engine = ism_info.data.engineNo;
                veh_body_type = ism_info.data.bodyType;
                veh_built_type = ism_info.data.builtType;
                veh_cc = ism_info.data.cubicCapacity;
                veh_nvic = ism_info.data.nvic;
                veh_make = ism_info.data.vehMake;
                veh_model = ism_info.data.vehModel;
                veh_variant = ism_info.data.customVariant;
                veh_year = ism_info.data.yearOfMake;
                seat_capacity = ism_info.data.seat;
                vehicle_nickname = req.user.psmbruid + "-" + veh_make + "-" + veh_model + "-" + veh_year;
            }

            if ((req.body.veh_make && veh_make != req.body.veh_make) ||
                (req.body.veh_model && veh_model != req.body.veh_model) ||
                (req.body.veh_variant && veh_variant != req.body.veh_variant) ||
                (req.body.veh_year && veh_year != parseInt(req.body.veh_year)) ||
                (req.body.veh_nvic && veh_nvic != req.body.veh_nvic)) {

                let newVehicle = await retrieve_vehicle_info(req.body.veh_nvic, headers_i2go, req.user.psmbruid);

                veh_cc = newVehicle.veh_cc;
                veh_nvic = req.body.veh_nvic;
                veh_make = req.body.veh_make;
                veh_model = req.body.veh_model;
                veh_variant = req.body.veh_variant;
                veh_year = req.body.veh_year;
                seat_capacity = newVehicle.seat_capacity;
                veh_body_type = newVehicle.veh_body_type;
                veh_style = newVehicle.veh_style;

                vehicle_nickname = req.user.psmbruid + "-" + veh_make + "-" + veh_model + "-" + veh_year;
            }
            vehicle_name = veh_chassis;
            if (err_ind) return returnError(req, 400, errors, res);

            // 2. To Get Vehicle Style
            veh_style = "";
            let get_style_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_style.url;
            get_style_url = get_style_url.replace("{{nvic}}", veh_nvic);
            veh_style = await common.getAPI(get_style_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
                console.log("Get Vehicle Style Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
                return "";
            });

            if (!veh_style || _.isEmpty(veh_style)) {
                // err_ind = true;
                // errors.veh_no = "NORECORDFOUND";
                return returnError(req, 500, "", res, "I2GOERROR", error_msg);
            } else {
                veh_body_type = veh_style[0].extraData.bodyTypeGroup;
                windscreen_rec_sum_amount = veh_style[0].extraData.windscreen ? veh_style[0].extraData.windscreen : 0;
                veh_style = veh_style[0].extraData.style;
                veh_style = await body_mapping(veh_style);
            }
            if (err_ind) return returnError(req, 400, errors, res);

            body = {
                "name": veh_chassis,
                "amount": 0,
                "number": "",
                "attributes": [
                    {
                        "key": "reason",
                        "key_display": "Reason",
                        "value": "renewal",
                        "value_display": "Renewal",
                    },
                    {
                        "key": "vehicle_registration_number",
                        "key_display": "Vehicle Registration Number",
                        "value": req.body.veh_no && !_.isEmpty(req.body.veh_no) ? req.body.veh_no.toUpperCase() : "",
                        "value_display": req.body.veh_no && !_.isEmpty(req.body.veh_no) ? req.body.veh_no.toUpperCase() : "NA"
                    },
                    {
                        "key": "type_of_use",
                        "key_display": "Type of use",
                        "value": req.body.veh_usage,
                        "value_display": req.body.veh_usage == "private_individual" ? "Individual" : "Company"
                    },
                    {
                        "key": "ism_nvic",
                        "key_display": "ISM NVIC",
                        "value": veh_nvic,
                        "value_display": veh_nvic
                    },
                    {
                        "key": "cubic_capacity",
                        "key_display": "Unit of Measure (Cubic Capacity)",
                        "value": veh_cc,
                        "value_display": veh_cc
                    },
                    {
                        "key": "engine_number",
                        "key_display": "Engine Number",
                        "value": veh_engine,
                        "value_display": veh_engine
                    },
                    {
                        "key": "chassis_number",
                        "key_display": "Chassis Number",
                        "value": veh_chassis,
                        "value_display": veh_chassis
                    },
                    {
                        "key": "make",
                        "key_display": "Make",
                        "value": veh_make,
                        "value_display": veh_make
                    },
                    {
                        "key": "model",
                        "key_display": "Model",
                        "value": veh_model,
                        "value_display": veh_model
                    },
                    {
                        "key": "variant",
                        "key_display": "Variant",
                        "value": veh_variant || "",
                        "value_display": veh_variant || ""
                    },
                    {
                        "key": "year_of_manufacture",
                        "key_display": "Year of Manufacture",
                        "value": veh_year,
                        "value_display": veh_year
                    },
                    {
                        "key": "model_description",
                        "key_display": "Model Description",
                        "value": veh_description ? veh_description : veh_variant,
                        "value_display": veh_description ? veh_description : veh_variant,
                    },
                    {
                        "key": "body_type",
                        "key_display": "Body Type",
                        "value": veh_body_type,
                        "value_display": veh_body_type
                    },
                    {
                        "key": "local_import_indicator",
                        "key_display": "Local Import Indicator",
                        "value": veh_built_type,
                        "value_display": veh_built_type
                    },
                    {
                        "key": "financed_by",
                        "key_display": "Financed By",
                        "value": req.body.financed_by ? req.body.financed_by : "CASH",
                        "value_display": req.body.financed_by ? req.body.financed_by : "CASH"
                    },
                    {
                        "key": "app_vehicle",
                        "key_display": "Application Vehicle ID",
                        "value": vehicle_appname,
                        "value_display": vehicle_appname
                    },
                    {
                        "key": "seat_capacity",
                        "key_display": "Seat Capacity",
                        "value": seat_capacity,
                        "value_display": seat_capacity
                    },
                ]
            }
        }

        // Check Financier Information
        let body_financed_by = await getVehicle_field(body.attributes, 'financed_by', false);
        if (body_financed_by != req.body.financed_by) body.attributes = await updVehicle_field(body.attributes, 'financed_by', "Financed By", req.body.financed_by, req.body.financed_by);
    } else if (type == "TRANSFER") {
        if (!req.body.veh_no || _.isEmpty(req.body.veh_no)) return returnError(req, 400, { veh_no: "FIELDISREQUIRED" }, res);

        veh_no = req.body.veh_no.toUpperCase();

        // Find Exist
        let option = {
            psmbruid: req.user.psmbruid
        }
        if (req.body.veh_no && !_.isEmpty(req.body.veh_no)) {
            option.psvehcpl = req.body.veh_no;
        }

        let exists = await psmbrveh.findOne({
            where: option
        });
        if (exists) return returnError(req, 500, "RECORDEXISTS", res);

        // 1. To Get Vehicle Information
        veh_body_type = "";
        let veh_built_type = "";
        let veh_cc = "";
        veh_nvic = "";
        // Check ISM for Vehicle Information
        let ism_info_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_search.url;
        let ism_info = await common.postAPI(ism_info_url, {
            veh_reg_no: veh_no
        }, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Vehicle Details from ISM Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
            return "";
        });
        if (!ism_info || _.isEmpty(ism_info)) {
            return returnError(req, 500, "", res, "I2GOERROR", error_msg);
            // if (!veh_no || _.isEmpty(veh_no)) {
            //     err_ind = true;
            //     errors.veh_no = "INVALIDDATAVALUE";
            // }
        } else {
            veh_chassis = ism_info.data.chassisNo;
            veh_engine = ism_info.data.engineNo;
            veh_body_type = ism_info.data.bodyType;
            veh_built_type = ism_info.data.builtType;
            veh_cc = ism_info.data.cubicCapacity;
            veh_nvic = ism_info.data.nvic;
            veh_make = ism_info.data.vehMake;;
            veh_model = ism_info.data.vehModel;;
            veh_variant = ism_info.data.customVariant;;
            veh_year = ism_info.data.yearOfMake;;
            seat_capacity = ism_info.data.seat;;
        }

        if ((req.body.veh_make && veh_make != req.body.veh_make) ||
            (req.body.veh_model && veh_model != req.body.veh_model) ||
            (req.body.veh_variant && veh_variant != req.body.veh_variant) ||
            (req.body.veh_year && veh_year != req.body.veh_year) || (req.body.veh_nvic && veh_nvic != req.body.veh_nvic)) {
            let newVehicle = await retrieve_vehicle_info(req.body.veh_nvic, headers_i2go, req.user.psmbruid);

            veh_cc = newVehicle.veh_cc;
            veh_nvic = req.body.veh_nvic;
            veh_make = req.body.veh_make;
            veh_model = req.body.veh_model;
            veh_variant = req.body.veh_variant;
            veh_year = req.body.veh_year;
            seat_capacity = newVehicle.seat_capacity;
            veh_body_type = newVehicle.veh_body_type;
            // veh_style = newVehicle.veh_style;

            vehicle_nickname = req.user.psmbruid + "-" + veh_make + "-" + veh_model + "-" + veh_year;
        }

        vehicle_name = veh_chassis;
        if (err_ind) return returnError(req, 400, errors, res);

        // 2. To Get Vehicle Style
        veh_style = "";
        let get_style_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_style.url;
        get_style_url = get_style_url.replace("{{nvic}}", veh_nvic);
        veh_style = await common.getAPI(get_style_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Vehicle Style Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
            return "";
        });

        if (!veh_style || _.isEmpty(veh_style)) {
            return returnError(req, 500, "", res, "I2GOERROR", error_msg);
            // err_ind = true;
            // errors.veh_no = "NORECORDFOUND";
        } else {
            veh_body_type = veh_style[0].extraData.bodyTypeGroup;
            windscreen_rec_sum_amount = veh_style[0].extraData.windscreen ? veh_style[0].extraData.windscreen : 0;
            veh_style = veh_style[0].extraData.style;
            veh_style = await body_mapping(veh_style);
        }
        if (err_ind) return returnError(req, 400, errors, res);
        vehicle_appname = uuidv4();
        body = {
            "name": veh_chassis,
            "amount": 0,
            "number": "",
            "attributes": [
                {
                    "key": "reason",
                    "key_display": "Reason",
                    "value": "ownership_transfer",
                    "value_display": "Ownership Transfer",
                },
                {
                    "key": "vehicle_registration_number",
                    "key_display": "Vehicle Registration Number",
                    "value": req.body.veh_no && !_.isEmpty(req.body.veh_no) ? req.body.veh_no.toUpperCase() : "",
                    "value_display": req.body.veh_no && !_.isEmpty(req.body.veh_no) ? req.body.veh_no.toUpperCase() : "NA"
                },
                {
                    "key": "type_of_use",
                    "key_display": "Type of use",
                    "value": req.body.veh_usage,
                    "value_display": req.body.veh_usage == "private_individual" ? "Individual" : "Company"
                },
                {
                    "key": "ism_nvic",
                    "key_display": "ISM NVIC",
                    "value": veh_nvic,
                    "value_display": veh_nvic
                },
                {
                    "key": "cubic_capacity",
                    "key_display": "Unit of Measure (Cubic Capacity)",
                    "value": veh_cc,
                    "value_display": veh_cc
                },
                {
                    "key": "engine_number",
                    "key_display": "Engine Number",
                    "value": veh_engine,
                    "value_display": veh_engine
                },
                {
                    "key": "chassis_number",
                    "key_display": "Chassis Number",
                    "value": veh_chassis,
                    "value_display": veh_chassis
                },
                {
                    "key": "make",
                    "key_display": "Make",
                    "value": veh_make,
                    "value_display": veh_make
                },
                {
                    "key": "model",
                    "key_display": "Model",
                    "value": veh_model,
                    "value_display": veh_model
                },
                {
                    "key": "variant",
                    "key_display": "Variant",
                    "value": veh_variant || "",
                    "value_display": veh_variant || ""
                },
                {
                    "key": "year_of_manufacture",
                    "key_display": "Year of Manufacture",
                    "value": veh_year,
                    "value_display": veh_year
                },
                {
                    "key": "model_description",
                    "key_display": "Model Description",
                    "value": veh_description ? veh_description : veh_variant,
                    "value_display": veh_description ? veh_description : veh_variant,
                },
                {
                    "key": "body_type",
                    "key_display": "Body Type",
                    "value": veh_body_type,
                    "value_display": veh_body_type
                },
                {
                    "key": "local_import_indicator",
                    "key_display": "Local Import Indicator",
                    "value": veh_built_type,
                    "value_display": veh_built_type
                },
                {
                    "key": "financed_by",
                    "key_display": "Financed By",
                    "value": req.body.financed_by ? req.body.financed_by : "CASH",
                    "value_display": req.body.financed_by ? req.body.financed_by : "CASH"
                },
                {
                    "key": "app_vehicle",
                    "key_display": "Application Vehicle ID",
                    "value": vehicle_appname,
                    "value_display": vehicle_appname
                },
                {
                    "key": "seat_capacity",
                    "key_display": "Seat Capacity",
                    "value": seat_capacity,
                    "value_display": seat_capacity
                },
            ]
        }
    } else if (type == 'GAP') {
        if (!req.body.vehicle_id || _.isEmpty(req.body.vehicle_id)) {
            if (!req.body.veh_no || _.isEmpty(req.body.veh_no)) {
                err_ind = true;
                errors.veh_no = "FIELDISREQUIRED";
            } else {
                req.body.veh_no = req.body.veh_no.toUpperCase();
                veh_no = req.body.veh_no;
            }
        }
        // Validate GAP Plan
        let gap_coverage = req.body.gap_coverage ? req.body.gap_coverage : 0;
        if (!req.body.gap_coverage || _.isEmpty('' + req.body.gap_coverage)) {
            err_ind = true;
            errors.gap_coverage = "INVALIDDATAVALUE";
        }

        if (err_ind) return returnError(req, 400, errors, res);
        // Find Exist
        let option = {
            psmbruid: req.user.psmbruid,
            psownuid: customer_id,
            psvehcpl: req.body.veh_no.toUpperCase()
        }

        let exists = await psmbrveh.findOne({
            where: option
        });

        let create_vehicle = true;
        if (exists) {
            // get vehicle from i2go
            let i2go_vehicle = await vehicle_common.get_vehicle_information(headers_i2go, exists.psmbrvid, req.user.psmbruid);
            if (i2go_vehicle && !_.isEmpty(i2go_vehicle.attributes)) {
                create_vehicle = false;
                veh_chassis = await getVehicle_field(i2go_vehicle.attributes, "chassis_number");
                veh_engine = await getVehicle_field(i2go_vehicle.attributes, "engine_number");
                veh_no = await getVehicle_field(i2go_vehicle.attributes, "vehicle_registration_number");
                veh_nvic = await getVehicle_field(i2go_vehicle.attributes, "ism_nvic");
                veh_make = await getVehicle_field(i2go_vehicle.attributes, "make");
                veh_model = await getVehicle_field(i2go_vehicle.attributes, "model");
                veh_variant = await getVehicle_field(i2go_vehicle.attributes, "variant");
                veh_year = await getVehicle_field(i2go_vehicle.attributes, "year_of_manufacture");
                veh_description = await getVehicle_field(i2go_vehicle.attributes, "model_description");
                vehicle_appname = await getVehicle_field(i2go_vehicle.attributes, "app_vehicle");
                veh_body_type = await getVehicle_field(i2go_vehicle.attributes, "body_type");
                veh_built_type = await getVehicle_field(i2go_vehicle.attributes, "local_import_indicator");
                veh_cc = await getVehicle_field(i2go_vehicle.attributes, "cubic_capacity");
                seat_capacity = await getVehicle_field(i2go_vehicle.attributes, "seat_capacity");
                vehicle_sum_insured = await getVehicle_field(i2go_vehicle.attributes, "original_vehicle_selling_price");
                req.body.postcode = await getVehicle_field(i2go_vehicle.attributes, "vehicle_used_location_postcode");
            }
        } else {
            veh_chassis = req.body.veh_chassis ? req.body.veh_chassis : "";
            veh_engine = req.body.veh_engine ? req.body.veh_engine : "";
            veh_no = req.body.veh_no ? req.body.veh_no.toUpperCase() : "";
            veh_nvic = req.body.veh_nvic ? req.body.veh_nvic : "";
            veh_make = req.body.veh_make ? req.body.veh_make : "";
            veh_model = req.body.veh_model ? req.body.veh_model : "";
            veh_variant = req.body.veh_variant ? req.body.veh_variant : "";
            veh_year = req.body.veh_year ? req.body.veh_year : "";
            veh_description = req.body.veh_description ? req.body.veh_description : req.body.veh_variant;
            vehicle_appname = uuidv4();
            veh_sum_insured = req.body.veh_buying_price ? req.body.veh_buying_price : 0;

            let err_ind = false;
            let errors = {};
            if (!veh_chassis || _.isEmpty(veh_chassis)) {
                err_ind = true;
                errors.veh_chassis = "FIELDISREQUIRED"
            }
            if (!veh_engine || _.isEmpty(veh_engine)) {
                err_ind = true;
                errors.veh_engine = "FIELDISREQUIRED"
            }
            if (!veh_no || _.isEmpty(veh_no)) {
                err_ind = true;
                errors.veh_no = "FIELDISREQUIRED"
            }
            if (!veh_nvic || _.isEmpty(veh_nvic)) {
                err_ind = true;
                errors.veh_nvic = "FIELDISREQUIRED"
            }
            if (!veh_make || _.isEmpty(veh_make)) {
                err_ind = true;
                errors.veh_make = "FIELDISREQUIRED"
            }
            if (!veh_model || _.isEmpty(veh_model)) {
                err_ind = true;
                errors.veh_model = "FIELDISREQUIRED"
            }
            if (!veh_variant || _.isEmpty(veh_variant)) {
                err_ind = true;
                errors.veh_variant = "FIELDISREQUIRED"
            }
            if (!veh_year || _.isEmpty('' + veh_year)) {
                err_ind = true;
                errors.veh_year = "FIELDISREQUIRED"
            }
            if (!veh_sum_insured || _.isEmpty('' + veh_sum_insured) || veh_sum_insured == 0) {
                err_ind = true;
                errors.veh_sum_insured = "FIELDISREQUIRED"
            }

            if (err_ind) return returnError(req, 400, errors, res);

            // Check ISM for Vehicle Information
            let ism_info_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_search.url;
            let ism_info = await common.postAPI(ism_info_url, {
                veh_reg_no: veh_no
            }, headers_i2go, req.user.psmbruid, "C").catch(err => {
                console.log("Get Vehicle Details from ISM Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
                return "";
            });
            if (!ism_info || _.isEmpty(ism_info)) {
                return returnError(req, 500, "", res, "I2GOERROR", error_msg);
            } else {
                veh_body_type = ism_info.data.bodyType;
                veh_built_type = ism_info.data.builtType;
                veh_cc = ism_info.data.cubicCapacity;
                seat_capacity = ism_info.data.seat;
            }
            req.body.postcode = "-";
        }

        // Format Body
        body = {
            "name": veh_chassis,
            "amount": 0,
            "number": "",
            "attributes": [
                {
                    "key": "reason",
                    "key_display": "Reason",
                    "value": create_vehicle ? "new_vehicle" : "renewal",
                    "value_display": create_vehicle ? "New Vehicle" : "Renewal",
                },
                {
                    "key": "vehicle_registration_number",
                    "key_display": "Vehicle Registration Number",
                    "value": req.body.veh_no && !_.isEmpty(req.body.veh_no) ? req.body.veh_no.toUpperCase() : "",
                    "value_display": req.body.veh_no && !_.isEmpty(req.body.veh_no) ? req.body.veh_no.toUpperCase() : "NA"
                },
                {
                    "key": "type_of_use",
                    "key_display": "Type of use",
                    "value": req.body.veh_usage,
                    "value_display": req.body.veh_usage == "private_individual" ? "Individual" : "Company"
                },
                {
                    "key": "ism_nvic",
                    "key_display": "ISM NVIC",
                    "value": veh_nvic,
                    "value_display": veh_nvic
                },
                {
                    "key": "cubic_capacity",
                    "key_display": "Unit of Measure (Cubic Capacity)",
                    "value": veh_cc,
                    "value_display": veh_cc
                },
                {
                    "key": "engine_number",
                    "key_display": "Engine Number",
                    "value": veh_engine,
                    "value_display": veh_engine
                },
                {
                    "key": "chassis_number",
                    "key_display": "Chassis Number",
                    "value": veh_chassis,
                    "value_display": veh_chassis
                },
                {
                    "key": "make",
                    "key_display": "Make",
                    "value": veh_make,
                    "value_display": veh_make
                },
                {
                    "key": "model",
                    "key_display": "Model",
                    "value": veh_model,
                    "value_display": veh_model
                },
                {
                    "key": "variant",
                    "key_display": "Variant",
                    "value": veh_variant || "",
                    "value_display": veh_variant || ""
                },
                {
                    "key": "year_of_manufacture",
                    "key_display": "Year of Manufacture",
                    "value": veh_year,
                    "value_display": veh_year
                },
                {
                    "key": "model_description",
                    "key_display": "Model Description",
                    "value": veh_description ? veh_description : veh_variant,
                    "value_display": veh_description ? veh_description : veh_variant,
                },
                {
                    "key": "body_type",
                    "key_display": "Body Type",
                    "value": veh_body_type,
                    "value_display": veh_body_type
                },
                {
                    "key": "local_import_indicator",
                    "key_display": "Local Import Indicator",
                    "value": veh_built_type,
                    "value_display": veh_built_type
                },
                {
                    "key": "financed_by",
                    "key_display": "Financed By",
                    "value": "CASH",
                    "value_display": "CASH"
                },
                {
                    "key": "app_vehicle",
                    "key_display": "Application Vehicle ID",
                    "value": vehicle_appname,
                    "value_display": vehicle_appname
                },
                {
                    "key": "seat_capacity",
                    "key_display": "Seat Capacity",
                    "value": seat_capacity,
                    "value_display": seat_capacity
                },
                {
                    "key": "guaranteed_asset_protection",
                    "key_display": "Guaranteed Asset Protection (GAP)",
                    "value": true,
                    "value_display": "Yes"
                },
                {
                    "key": "gap_coverage",
                    "key_display": "Gap Coverage",
                    "value": gap_coverage,
                    "value_display": gap_coverage
                },
                {
                    "key": "original_vehicle_selling_price",
                    "key_display": "Original Vehicle Selling Price",
                    "value": vehicle_sum_insured,
                    "value_display": vehicle_sum_insured
                },

            ]
        }
        vehicle_nickname = req.user.psmbruid + "-" + veh_make + "-" + veh_model + "-" + veh_year;
        vehicle_name = veh_chassis;
    }
    else return returnError(req, 400, { type: "INVALIDDATAVALUE" }, res);

    // Validate Postal Code
    if (!req.body.postcode || _.isEmpty(req.body.postcode)) return returnError(req, 400, { postcode: "FIELDISREQUIRED" }, res);

    let postcode_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_choice_postCode.url;
    postcode_path = postcode_path.replace("{{postCode}}", req.body.postcode);

    let postcode_information = await common.getAPI(postcode_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
        console.log("Get Postcode Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        err_ind = true;
        return "";
    });

    if (_.isEmpty(postcode_information)) {
        err_ind = true;
        errors.postcode = "INVALIDDATAVALUE";
    }
    if (err_ind) return returnError(req, 400, errors, res);

    // NCD Related
    let ncd_information = "";
    if ((req.body.ncd_transfer == 'Y') || (veh_no && !_.isEmpty(veh_no) && veh_chassis && !_.isEmpty(veh_chassis))) {
        // Get NCD Information
        // let cust_id_number = customer_i2go.idNumber && !_.isEmpty(customer_i2go.idNumber) ? customer_i2go.idNumber : customer_i2go.registrationCode;
        // cust_id_number = cust_id_number.replace(/-/gi, '');

        let get_ncd_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_ncd_information.url;
        let get_ncd_body = {
            "ins_code": 450,
            "ref_no": "ENQ01",
            "doctype": "ENQ", // Static
            "pre_veh_no": req.body.ncd_transfer == "Y" ? req.body.prev_veh_no.toUpperCase() : veh_no, // From SJ
            // "id_no_1": cust_id_number, // From SJ
            "cover_type": "3",
            "veh_class": "02",
            "veh_used": "1",
            "cur_veh_no": veh_no && !_.isEmpty(veh_no) ? veh_no : "NA", // From SJ
            "cur_chassis_no": veh_chassis && !_.isEmpty('' + veh_chassis) ? veh_chassis : new Date().getTime()// From SJ
        }

        if (customer_i2go.idNumber && !_.isEmpty(customer_i2go.idNumber)) {
            cust_id_number = customer_i2go.idNumber;
            cust_id_number = cust_id_number.replace(/-/gi, '');
            get_ncd_body.id_no_1 = cust_id_number;
        } else {
            cust_type = "COR"
            cust_id_number = customer_i2go.registrationCode;
            get_ncd_body.id_no_1 = customer_i2go.registrationCode;
            // Get Old SSM if exist
            let old_ssm = await getVehicle_field(customer_i2go.extraData, "old_business_registration_no");
            if (old_ssm && !_.isEmpty(old_ssm))
                get_ncd_body.id_no_2 = old_ssm;
        }

        ncd_information = await common.postAPI(get_ncd_url, get_ncd_body, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Customer Information Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            if (err.data?.respCode == '008') return '008';
            else return "";
        })

        if (ncd_information && !_.isEmpty(ncd_information)) {
            if (ncd_information == '008') return returnError(req, 500, "FAILEDTOGETNCD", res);

            ncd_information = ncd_information.data;
            let ncd_effective_date = ncd_information.curNcdEffDt.substring(0, 2) + '/' + ncd_information.curNcdEffDt.substring(2, 4) + "/" + ncd_information.curNcdEffDt.substring(4, 8)
            let ncd_expiry_date = ncd_information.curNcdExpDt.substring(0, 2) + '/' + ncd_information.curNcdExpDt.substring(2, 4) + "/" + ncd_information.curNcdExpDt.substring(4, 8)
            let next_ncd_effective_date = ncd_information.nxtNcdEffDt.substring(0, 2) + '/' + ncd_information.nxtNcdEffDt.substring(2, 4) + "/" + ncd_information.nxtNcdEffDt.substring(4, 8)

            // Get NCD %
            let get_ncd_perc_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_ncd_percentage.url;
            get_ncd_perc_url = get_ncd_perc_url.replace("{{key}}", ncd_information.curNcdLevel > 5 ? 5 : ncd_information.curNcdLevel);
            let ncd_percentage = await common.getAPI(get_ncd_perc_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
                console.log("Get NCD Percentage Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });
            if (!ncd_percentage || ncd_percentage.length < 1) ncd_percentage = 0;
            else ncd_percentage = ncd_percentage[0].value;

            body.attributes = await updVehicle_field(body.attributes, 'ncd_prev_veh_no', "NCD Previous Vehicle Registration Number", req.body.ncd_transfer == "Y" ? req.body.prev_veh_no : veh_no, req.body.ncd_transfer == "Y" ? req.body.prev_veh_no : veh_no);
            body.attributes = await updVehicle_field(body.attributes, 'ncd_curr_veh_no', "NCD Current Vehicle Registration Number", veh_no, veh_no);
            body.attributes = await updVehicle_field(body.attributes, 'ncd_percentage', "No Claim Discount (NCD)", ncd_percentage, ncd_percentage);
            body.attributes = await updVehicle_field(body.attributes, 'ncd_vehicle_own_damage_claim', "NCD Vehicle Own Damage Claim", ncd_information.subResp['E003'] ? true : false, ncd_information.subResp['E003'] ? true : false);
            body.attributes = await updVehicle_field(body.attributes, 'ncd_theft_claim', "NCD Theft Claim", ncd_information.respCode == '094' ? true : false, ncd_information.respCode == '094' ? true : false);
            body.attributes = await updVehicle_field(body.attributes, 'next_ncd_effective_date', "Next NCD Effective Date", next_ncd_effective_date, next_ncd_effective_date);
            body.attributes = await updVehicle_field(body.attributes, 'next_ncd_level', "Next NCD Level", ncd_information.nxtNcdLevel, ncd_information.nxtNcdLevel);
            body.attributes = await updVehicle_field(body.attributes, 'curr_ncd_level', "Current NCD Level", ncd_information.curNcdLevel, ncd_information.curNcdLevel);
            body.attributes = await updVehicle_field(body.attributes, 'cur_ncd_eff_dt', "Current NCD Effective Date", ncd_effective_date, ncd_effective_date);
            body.attributes = await updVehicle_field(body.attributes, 'cur_ncd_exp_dt', "Current NCD Expiry Date", ncd_expiry_date, ncd_expiry_date);
            body.attributes = await updVehicle_field(body.attributes, 'ncd_windscreen_sum_insured', "NCD Windscreen Sum Insured", windscreen_sum_insured, windscreen_sum_insured);
            body.attributes = await updVehicle_field(body.attributes, 'ncd_windscreen_claim', "NCD Windscreen Claim", ncd_information.subResp['E004'] ? true : false, ncd_information.subResp['E004'] ? true : false);
            body.attributes = await updVehicle_field(body.attributes, 'claim_free_year', "Claim Free Year", ncd_information.nxtNcdLevel, ncd_information.nxtNcdLevel); //Incomplete
        }
    }

    if (req.body.ncd_transfer == 'Y') {
        if (!ncd_information || _.isEmpty(ncd_information)) return returnError(req, 500, "FAILEDTOTRANSFERNCD", res);

        body.attributes = await updVehicle_field(body.attributes, "has_previous_ncd", "Do you have NCD transfer?", true, "Yes");
        body.attributes = await updVehicle_field(body.attributes, "previous_vehicle_registration_number", "Previous Vehicle Registration Number", req.body.prev_veh_no.toUpperCase(), req.body.prev_veh_no.toUpperCase());
    } else {
        body.attributes = await updVehicle_field(body.attributes, "has_previous_ncd", "Do you have NCD transfer?", false, "No");
        body.attributes = await updVehicle_field(body.attributes, "previous_vehicle_registration_number", "Previous Vehicle Registration Number", "", "");
    }

    body.attributes = await updVehicle_field(body.attributes, "region", "Region", postcode_information[0].value.region, postcode_information[0].value.region);
    body.attributes = await updVehicle_field(body.attributes, "vehicle_used_location_postcode", "Vehicle Used Location Postcode", req.body.postcode, req.body.postcode);
    body.attributes = await updVehicle_field(body.attributes, "city", "City", postcode_information[0].value.city, postcode_information[0].value.city);
    body.attributes = await updVehicle_field(body.attributes, "state", "State", postcode_information[0].value.state, postcode_information[0].value.state);

    // Get Recommended Sum Insured
    let get_sum_insured_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_sum_insured.url;
    get_sum_insured_url = get_sum_insured_url.replace("{{nvic}}", veh_nvic);
    get_sum_insured_url = get_sum_insured_url.replace("{{postcode}}", req.body.postcode);

    recommended_sum_insured = await common.getAPI(get_sum_insured_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
        console.log("Get Sum Insured Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    recommended_sum_insured = recommended_sum_insured.sumInsured;
    body.attributes = await updVehicle_field(body.attributes, "sum_insured", "Sum Insured", parseFloat(recommended_sum_insured), recommended_sum_insured);
    body.attributes = await updVehicle_field(body.attributes, "sum_insured_adjusted", "Sum Insured Adjusted", parseFloat(req.body.sum_insured), req.body.sum_insured);

    // Format Additional Perils
    let additional_items = await additional_perils(headers_i2go, req.user.psusrunm).catch(err => {
        console.log("Create Vehicle Get Additional Perils Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });

    if (additional_items && !_.isEmpty(additional_items)) {
        // Add Additional Perils into Patch Body
        for (var i = 0; i < additional_items.length; i++) {
            let obj = additional_items[i];
            if (obj.key == 'special_perils' || obj.key == 'ice_bundled_benefits')
                body.attributes = await updVehicle_field(body.attributes, obj.key, obj.name, true, "Yes");
            else if (obj.key == 'windscreen') {
                let insured_amount =
                    windscreen_rec_sum_amount && windscreen_rec_sum_amount > 0 ? parseFloat(windscreen_rec_sum_amount) : parseFloat(obj.extra.min_windscreen_sum_insured);

                body.attributes = await updVehicle_field(body.attributes, obj.key, obj.name, true, "Yes");
                body.attributes = await updVehicle_field(body.attributes, "windscreen_sum_insured", "Windscreen Sum Insured", insured_amount, insured_amount);
                body.attributes = await updVehicle_field(body.attributes, "windscreen_claim", "Windscreen Claim", 0, "0.00");
                windscreen_sum_insured = insured_amount;
            }
        }
    }

    // Road Tax Related
    if (req.body.road_tax == "Y") {
        if (!req.body.road_tax_month || _.isEmpty(req.body.road_tax_month)) return returnError(req, 400, { road_tax_month: "FIELDISREQUIRED" }, res);

        if (req.body.road_tax_month == "6" || req.body.road_tax_month == 6) {
            body.attributes = await updVehicle_field(body.attributes, "road_tax_six_months", "Road Tax (6 months)", true, "Yes");
            body.attributes = await updVehicle_field(body.attributes, "road_tax_one_year", "Road Tax (1 year)", false, "No");
        } else if (req.body.road_tax_month == "12" || req.body.road_tax_month == 12) {
            body.attributes = await updVehicle_field(body.attributes, "road_tax_six_months", "Road Tax (6 months)", false, "No");
            body.attributes = await updVehicle_field(body.attributes, "road_tax_one_year", "Road Tax (1 year)", true, "Yes");
        } else return returnError(req, 400, { road_tax_month: "INVALIDDATAVALUE" }, res);

        let formatted_address = "";
        if (req.body.addr_line2 && !_.isEmpty(req.body.addr_line2))
            formatted_address =
                req.body.addr_line1 + " " + req.body.addr_line2 + " " +
                req.body.addr_state + " " + req.body.addr_city + " " + req.body.addr_country + " " + req.body.addr_postal_code;
        else formatted_address = req.body.addr_line1 + " " + req.body.addr_state + " " + req.body.addr_city + " " +
            req.body.addr_country + " " + req.body.addr_postal_code;

        body.attributes = await updVehicle_field(body.attributes, "road_tax_address", "Road Tax Address", {
            line1: req.body.addr_line1,
            line2: req.body.addr_line2,
            state: req.body.addr_state,
            city: req.body.addr_city,
            country: req.body.addr_country,
            postal_code: req.body.addr_postal_code
        }, formatted_address);
    } else {
        body.attributes = await updVehicle_field(body.attributes, "road_tax_six_months", "Road Tax (6 months)", false, "No");
        body.attributes = await updVehicle_field(body.attributes, "road_tax_one_year", "Road Tax (1 year)", false, "No");
    }

    // Check if Holder have Address
    if (customer_i2go.addresses.length < 1) {
        // Create Address for Policy Holder
        let create_address_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_addAddress.url;
        let body_create_address = {
            "businessPartner": process.env.I2GO_BASE_URL + "/api/v3/business-partner-service/business-partners/" + req.body.customer_id + "/",
            "types": [
                "ADDRR"
            ],
            "details": {
                "line1": "NA",
                "building": "",
                "city": postcode_information[0].value.city,
                "postalCode": req.body.postcode,
                "state": postcode_information[0].value.state,
                "country": "Malaysia"
            }
        }
        await common.postAPI(create_address_url, body_create_address, headers_i2go, req.user.psmbruid, "C");
    }

    // Safety Features Related
    await updVehicle_field(body.attributes, "parked_location", "Parked Location", "Locked Compund", "Locked Compund");
    await updVehicle_field(body.attributes, "authorized_driver", "Authorized Driver", "Private Car - All Drivers", "Private Car - All Drivers");
    await updVehicle_field(body.attributes, "safety_features", "Safety Features", "None", "None");
    await updVehicle_field(body.attributes, "anti_theft_features", "Anti-Theft Features", "Mech Others", "Mech Others");

    // Create Vehicle
    let create_vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_add.url;
    let create_vehicle = await common.postAPI(create_vehicle_url, body, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Create Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return false;
    });
    if (!create_vehicle) return returnError(req, 500, "UNEXPECTEDERROR", res);
    else {
        let policy_startDate = type == 'NEW' || type == 'GAP' ? new Date() : new Date(effective_date);
        // let policy_startDate = new Date();
        let start_dateYYYY = policy_startDate.getFullYear();
        let start_dateMM = policy_startDate.getMonth() + 1;
        let start_dateDD = policy_startDate.getDate();
        policy_startDate = start_dateYYYY + "-" + _.padStart(start_dateMM, 2, '0') + "-" + _.padStart(start_dateDD, 2, '0');

        // Create incomplete order
        let product_id = "";
        let product_plan_id = "";
        if (type == 'GAP') {
            product_id = process.env.I2GO_BASE_URL + "/api/v3/product-service/products/" + i2goConfig.i2go_key.product_id + "/";
            product_plan_id = process.env.I2GO_BASE_URL + "/api/v3/product-service/plans/" + i2goConfig.i2go_key.product_plan_id + "/";
        } else {
            product_id = process.env.I2GO_BASE_URL + "/api/v3/product-service/products/" + i2goConfig.i2go_key.gap_product_id + "/";
            product_plan_id = process.env.I2GO_BASE_URL + "/api/v3/product-service/plans/" + i2goConfig.i2go_key.gap_product_plan_id + "/";
        }
        const body_incomplete = {
            "product": process.env.I2GO_BASE_URL + "/api/v3/product-service/products/" + product_id + "/",
            "productPlan": process.env.I2GO_BASE_URL + "/api/v3/product-service/plans/" + product_plan_id + "/",
            "holder": process.env.I2GO_BASE_URL + "/api/v3/business-partner-service/business-partners/" + req.body.customer_id + "/",
            "policyTerm": "Yearly",
            "paymentScheme": "Monthly",
            "recurrenceScheme": "Monthly",
            "progress": 20,
            "startDate": policy_startDate, //type == 'NEW' ? new Date() : new Date(effective_date),
            "headers": [
                {
                    "key": "channel",
                    "key_display": "Channel",
                    "value": "direct",
                    "value_display": "Direct"
                }
            ],
            "items": [
                create_vehicle.self.id
            ],
            "attributes": [
                {
                    "key": "auto_debit",
                    "value": false,
                    "key_display": "Auto Debit",
                    "value_display": "No"
                }
            ]
        }

        let order = await common.postAPI(
            process.env.I2GO_BASE_URL + i2goConfig.i2go_incomplete_add.url,
            body_incomplete, headers_i2go, req.user.psusrunm, "C").catch(async err => {
                console.log("Create Incomplete Order Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });

        if (!order || _.isEmpty(order)) return returnError(req, 500, "UNEXPECTEDERROR", res);
        let order_id = order.self.id;
        let version_id = order.policyVersion.id;

        // Get Purchase Type ID
        let purchaser_type_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
        purchaser_type_url = purchaser_type_url.replace("{{RELATION}}", "PURCH");

        let purchaser_type_id = await common.getAPI(purchaser_type_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
            console.log("Get Purchaser Type ID Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        purchaser_type_id = purchaser_type_id[0];
        if (purchaser_type_id && !_.isEmpty(purchaser_type_id)) {
            // Create Purchaser Information
            let relation_body = {
                "policyVersion": version_id,
                "businessPartner": req.body.customer_id,
                "linkedBusinessPartner": req.user.psmbrpid,
                "relationshipType": purchaser_type_id.self.id
            }
            let purchaser_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_add_relation.url;
            await common.postAPI(purchaser_url, relation_body, headers_i2go, req.user.psmbruid, "C").catch(err => {
                console.log("Create Relation Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            });
        }

        // Check if have previous vehicle
        let prev_vehicle = await psmbrveh.findOne({
            where: {
                psmbruid: req.user.psmbruid,
                psvehfav: "Y"
            }, raw: true, attributes: ['psvehfav']
        });

        // Default isFav
        let isFav = "N";
        if (type != 'GAP' && !prev_vehicle) isFav = "Y"

        // Create psmbrveh Records
        await psmbrveh.create({
            psvehnme: vehicle_appname,
            psownuid: customer_id,
            psmbriid: order_id,
            psmbruid: req.user.psmbruid,
            pspsruid: req.user.psmbrpid,
            psmbrvid: create_vehicle.self.id,
            psvehchs: veh_chassis,
            psvehcpl: veh_no && !_.isEmpty(veh_no) ? veh_no : "NA",
            psvehfav: isFav,
            psvehact: "Y",
            psvehbtp: veh_style,
            psvehclr: "BLK",
            psvehnnm: vehicle_nickname,
            psvehmke: veh_make,
            psvehmdl: veh_model,
            psvehvar: veh_variant,
            psvehyer: veh_year,
            psvehnvc: veh_nvic
        }).then(() => {
            return returnSuccess(200, { order_id: order_id }, res);
        }).catch(err => {
            console.log("Create Vehicle Error (psmbrveh)", err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
}

exports.add_gap = async (req, res) => {
    let order_id = req.body.order_id ? req.body.order_id : "";
    let gap = req.body.gap ? req.body.gap : "N";
    let gap_coverage = req.body.gap_coverage ? parseInt(req.body.gap_coverage) : 0;
    let ice = req.body.ice ? req.body.ice : "N";
    let sp = req.body.sp ? req.body.sp : "N";
    let ws = req.body.windscreen ? req.body.windscreen : "N";


    // let veh_selling_price = req.body.veh_selling_price ? req.body.veh_selling_price : "";

    if (!order_id || _.isEmpty(order_id)) {
        return returnError(req, 400, { order_id: "FIELDISREQUIRED" }, res);
    }
    if (gap && gap == 'Y') {
        if (!gap_coverage || _.isEmpty('' + gap_coverage)) return returnError(req, 400, { gap_coverage: "FIELDISREQUIRED" }, res);
        // if (!veh_selling_price || _.isEmpty('' + veh_selling_price)) return returnError(req, 400, { veh_selling_price: "FIELDISREQUIRED" }, res);
    }

    // Find Member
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

    // Find Quotation
    let order = await get_quoted_amount(order_id, headers_i2go, req.user.psmbruid);
    if (!order || _.isEmpty(order)) return returnError(req, 500, "NORECORDFOUND", res);

    // Find Vehicle
    let vehicle = await psmbrveh.findOne({
        where: {
            psmbriid: order_id
        }, raw: true
    });

    if (!vehicle) return returnError(req, 400, { order_id: "INVALIDDATAVALUE" }, res);

    let error_msg = "";

    // Get Vehicle Information (i2go)
    let get_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
    get_vehicle_path = get_vehicle_path.replace("{{vehicle}}", vehicle.psmbrvid);
    let vehicle_i2go = await common.getAPI(get_vehicle_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
        console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
        return "";
    });
    if (!vehicle_i2go || _.isEmpty(vehicle_i2go)) {
        console.log("i2go item Not Found")
        if (error_msg != "") return returnError(req, 500, "", res, "I2GOERROR", error_msg);
        else
            return returnError(req, 500, "NORECORDFOUND", res);
    }
    let gap_include = await getVehicle_field(vehicle_i2go.attributes, "guaranteed_asset_protection", false);
    if (gap == 'Y') gap = true;
    else gap = false;

    if ((!gap_include || _.isEmpty(gap_include)) || gap_include != gap) {
        let vehicle_sum_insured = await getVehicle_field(vehicle_i2go.attributes, "sum_insured_adjusted");
        vehicle_sum_insured = parseFloat(vehicle_sum_insured);
        if (_.isNaN(vehicle_sum_insured)) vehicle_sum_insured = 0;

        vehicle_i2go.attributes = await updVehicle_field(vehicle_i2go.attributes, "guaranteed_asset_protection", "Guaranteed Asset Protection (GAP)", gap, gap ? "Yes" : "No");
        vehicle_i2go.attributes = await updVehicle_field(vehicle_i2go.attributes, "gap_coverage", "Gap Coverage", gap_coverage, gap_coverage);
        vehicle_i2go.attributes = await updVehicle_field(vehicle_i2go.attributes, "original_vehicle_selling_price", "Original Vehicle Selling Price", vehicle_sum_insured, vehicle_sum_insured);
    }

    // Format Patch Vehicle Path
    let patch_vehicle_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
    patch_vehicle_path = patch_vehicle_path.replace("{{vehicle}}", vehicle.psmbrvid);

    // Trigger Patch Vehicle
    await common.postAPI(patch_vehicle_path, { attributes: vehicle_i2go.attributes }, headers_i2go, req.user.psmbruid, "C", "A").catch(err => {
        console.log("Patch Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
        return returnError(req, 500, "", res, "I2GOERROR", error_msg);
        // return returnError(req, 500, "UNEXPECTEDERROR", res);
    });

    if (order.status == 'Incomplete') {
        // Trigger Patch Rate API
        let rate_path =
            process.env.I2GO_BASE_URL + i2goConfig.i2go_incomplete_rate.url;
        rate_path = rate_path.replace("{{incompleteOrderID}}", order_id);
        await common
            .postAPI(
                rate_path,
                {
                    checkBusinessRules: true,
                    createNewVersion: false,
                    endorsementNote: false,
                    isMta: false,
                    saveToDb: true,
                    step: 0,
                },
                headers_i2go,
                "C",
                req.user.psmbruid,
                "U"
            )
            .catch((err) => {
                // console.log("Rate incomplete order error", err);
                console.log(
                    "Rate incomplete order error",
                    err && err.response
                        ? err.response.data
                            ? err.response.data
                            : err.response
                        : err
                );
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
    }

    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
}

exports.gap_eligibility = async (req, res) => {
    let vehicle_id = req.query.vehicle_id ? req.query.vehicle_id : "";
    // let purchase_date = req.query.purchase_date ? req.query.purchase_date : "";
    let veh_year = req.query.veh_year ? req.query.veh_year : "";

    // Find Member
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

    let get_gap_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_gap_eligibility.url;
    if (vehicle_id && !_.isEmpty(vehicle_id)) {
        // Get Vehicle
        let get_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
        get_vehicle_path = get_vehicle_path.replace("{{vehicle}}", vehicle_id);
        let vehicle_i2go = await common.getAPI(get_vehicle_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
            console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!vehicle_i2go || _.isEmpty(vehicle_i2go)) {
            console.log("i2go item Not Found")
            return returnError(req, 500, "NORECORDFOUND", res);
        }

        // Get Fields
        veh_year = await getVehicle_field(vehicle_i2go.attributes, "year_of_manufacture", false);
        get_gap_url = get_gap_url.replace("{{manufacturerYear}}", veh_year);
    } else {
        // if (!purchase_date && _.isEmpty('' + purchase_date))
        //     return returnError(req, 400, { purchase_date: "FIELDISREQUIRED" }, res);
        if (!veh_year && _.isEmpty('' + veh_year))
            return returnError(req, 400, { veh_year: "FIELDISREQUIRED" }, res);

        // get_gap_url = get_gap_url.replace("{{purchaseDate}}", purchase_date);
        get_gap_url = get_gap_url.replace("{{manufacturerYear}}", veh_year);
    }

    let gap_eligibility = await common.getAPI(get_gap_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
        console.log("Get Gap Eligibility Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (!gap_eligibility || _.isEmpty(gap_eligibility)) return returnSuccess(200, { eligible: false, coverage: [] }, res);
    else return returnSuccess(200, { eligible: gap_eligibility.eligible, coverage: gap_eligibility.gapCoverage }, res);
}

exports.veh_sum_insured = async (req, res) => {
    let vehicle_id = req.query.vehicle_id ? req.query.vehicle_id : "";
    let veh_nvic = req.query.veh_nvic ? req.query.veh_nvic : "";
    let postcode = req.query.postcode ? req.query.postcode : "";

    // Find Member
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

    let get_sum_insured_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_sum_insured.url;
    if (vehicle_id && !_.isEmpty(vehicle_id)) {
        // Get Vehicle
        let get_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
        get_vehicle_path = get_vehicle_path.replace("{{vehicle}}", vehicle_id);
        let vehicle_i2go = await common.getAPI(get_vehicle_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
            console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!vehicle_i2go || _.isEmpty(vehicle_i2go)) {
            console.log("i2go item Not Found")
            return returnError(req, 500, "NORECORDFOUND", res);
        }

        // Get Fields
        veh_nvic = await getVehicle_field(vehicle_i2go.attributes, "ism_nvic", false);
        postcode = await getVehicle_field(vehicle_i2go.attributes, "vehicle_used_location_postcode", false);
        get_sum_insured_url = get_sum_insured_url.replace("{{nvic}}", veh_nvic);
        get_sum_insured_url = get_sum_insured_url.replace("{{postcode}}", postcode);
    } else {
        if (!veh_nvic && _.isEmpty('' + veh_nvic))
            return returnError(req, 400, { veh_nvic: "FIELDISREQUIRED" }, res);
        if (!postcode && _.isEmpty('' + postcode))
            return returnError(req, 400, { postcode: "FIELDISREQUIRED" }, res);

        get_sum_insured_url = get_sum_insured_url.replace("{{nvic}}", veh_nvic);
        get_sum_insured_url = get_sum_insured_url.replace("{{postcode}}", postcode);
    }

    let sum_insured = await common.getAPI(get_sum_insured_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
        console.log("Get Sum Insured Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (!sum_insured || _.isEmpty(sum_insured)) return returnError(req, 500, "UNEXPECTEDERROR", res);
    else return returnSuccess(200, {
        sum_insured: sum_insured.sumInsured,
        minimum: sum_insured.minSumInsured,
        maximum: sum_insured.maxSumInsured,
        sum_insured_desc: await common.formatDecimal(sum_insured.sumInsured).catch(err => { return sum_insured.sumInsured }),
        minimum_desc: await common.formatDecimal(sum_insured.minSumInsured).catch(err => { return sum_insured.minSumInsured }),
        maximum_desc: await common.formatDecimal(sum_insured.maxSumInsured).catch(err => { return sum_insured.maxSumInsured }),
    }, res);
}

exports.windscreen_sum_insured = async (req, res) => {
    let vehicle_id = req.query.vehicle_id ? req.query.vehicle_id : "";
    let veh_nvic = req.query.veh_nvic ? req.query.veh_nvic : "";

    // Find Member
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

    let get_windscreen_sum_insured_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_ws_sum_insured.url;
    if (vehicle_id && !_.isEmpty(vehicle_id)) {
        // Get Vehicle
        let get_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
        get_vehicle_path = get_vehicle_path.replace("{{vehicle}}", vehicle_id);
        let vehicle_i2go = await common.getAPI(get_vehicle_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
            console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!vehicle_i2go || _.isEmpty(vehicle_i2go)) {
            console.log("i2go item Not Found")
            return returnError(req, 500, "NORECORDFOUND", res);
        }

        // Get Fields
        veh_nvic = await getVehicle_field(vehicle_i2go.attributes, "ism_nvic", false);
        get_windscreen_sum_insured_url = get_windscreen_sum_insured_url.replace("{{nvic}}", veh_nvic);
    } else {
        if (!veh_nvic && _.isEmpty('' + veh_nvic))
            return returnError(req, 400, { veh_nvic: "FIELDISREQUIRED" }, res);

        get_windscreen_sum_insured_url = get_windscreen_sum_insured_url.replace("{{nvic}}", veh_nvic);
    }

    let sum_insured = await common.getAPI(get_windscreen_sum_insured_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
        console.log("Get Sum Insured Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });

    if (!sum_insured || sum_insured.length < 1 || !sum_insured[0].extraData)
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    else if (!sum_insured[0].extraData.windscreen || _.isEmpty('' + sum_insured[0].extraData.windscreen)) {
        return returnSuccess(200, {
            windscreen_sum_insured: 0,
            windscreen_sum_insured_desc: "0.00",
        }, res);

    } else return returnSuccess(200, {
        windscreen_sum_insured: sum_insured[0].extraData.windscreen,
        windscreen_sum_insured_desc: await common.formatDecimal(sum_insured[0].extraData.windscreen).catch(err => { return sum_insured[0].extraData.windscreen }),
    }, res);
}

exports.veh_nvic = async (req, res) => {
    let veh_make = req.query.veh_make ? req.query.veh_make : "";
    let veh_model = req.query.veh_model ? req.query.veh_model : "";
    let veh_year = req.query.veh_year ? req.query.veh_year : "";
    let veh_variant = req.query.veh_variant ? req.query.veh_variant : "";

    // Find Member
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

    let get_nvic_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_information.url;
    get_nvic_url = get_nvic_url.replace("{{make}}", veh_make);
    get_nvic_url = get_nvic_url.replace("{{model}}", veh_model);
    get_nvic_url = get_nvic_url.replace("{{year}}", veh_year);
    let veh_nvic = await common.getAPI(get_nvic_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Get Vehicle NVIC Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (veh_nvic && veh_nvic.length > 0) return returnSuccess(200, { nvic: veh_nvic[0].nvic }, res);
    else return returnSuccess(200, { nvic: "" }, res);
}

exports.financed_by = async (req, res) => {
    let bank_name = req.query.bank_name ? req.query.bank_name : "";

    // Find Member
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

    let get_financed_by_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_financed_by.url;
    get_financed_by_url = get_financed_by_url.replace("{{bank_name}}", bank_name);

    let financed_by = await common.getAPI(get_financed_by_url, {}, headers_i2go, req.user.psmbruid, "C", false).catch(err => {
        console.log("Get Financed By Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return [];
    });
    return returnSuccess(200, financed_by, res);
}

exports.nationality = async (req, res) => {
    let nationality = req.query.nationality ? req.query.nationality : "";

    // Find Member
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

    let get_nationality_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_nationality.url;
    get_nationality_url = get_nationality_url.replace("{{nationality}}", nationality);

    let nationalities = await common.getAPI(get_nationality_url, {}, headers_i2go, req.user.psmbruid, "C", false).catch(err => {
        console.log("Get Financed By Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return [];
    });
    return returnSuccess(200, nationalities, res);
}

exports.get_effective_date = async (req, res) => {
    // Find Member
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

    let veh_no = req.query.veh_no ? req.query.veh_no : "";
    let idNumber = req.query.idNumber ? req.query.idNumber : "";
    let type = req.query.type ? req.query.type : "";
    let prev_veh_no = req.query.prev_veh_no ? req.query.prev_veh_no : "";

    let err_ind = false;
    let errors = {};
    if (!veh_no || _.isEmpty(veh_no)) {
        err_ind = true;
        errors.veh_no = "FIELDISREQUIRED"
    }

    if (!idNumber || _.isEmpty(idNumber)) {
        err_ind = true;
        errors.idNumber = "FIELDISREQUIRED"
    }

    if (!type || _.isEmpty(type)) {
        err_ind = true;
        errors.type = "FIELDISREQUIRED"
    } else if (type != 'RENEW' && type != 'TRANSFER') {
        err_ind = true;
        errors.type = "INVALIDATAVALUE"
    } else {
        if (type == 'TRANSFER' && (!prev_veh_no || _.isEmpty(prev_veh_no))) {
            err_ind = true;
            errors.prev_veh_no = "FIELDISREQUIRED"
        }
    }

    if (err_ind) return returnError(req, 400, errors, res);

    // Get from ISM through i2go
    await common.postAPI(
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_search.url,
        { veh_reg_no: veh_no },
        headers_i2go, req.user.psmbruid, "C").then(async (resp) => {
            let get_ncd_body = {
                "ins_code": 450,
                "ref_no": "ENQ01",
                "doctype": "ENQ",
                "pre_veh_no": type == 'RENEW' ? veh_no : prev_veh_no,
                "id_no_1": idNumber,
                "cover_type": "3",
                "veh_class": "02",
                "veh_used": "1",
                "cur_veh_no": veh_no,
                "cur_chassis_no": resp.data.chassisNo
            }

            let err_message = "";
            let get_ncd_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_ncd_information.url;
            let ncd_information = await common.postAPI(get_ncd_url, get_ncd_body, headers_i2go, req.user.psmbruid, "C").catch(err => {
                console.log("Get Customer Information Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                if (err.data?.respCode == '008') return '008';
                else {
                    err_message = err && err.response ? err.response.data ? err.response.data : err.response : err;
                    err_message = JSON.stringify(err_message);
                    return "";
                }
            });

            if (ncd_information && ncd_information != '008') {
                ncd_information = ncd_information.data;

                // Get NCD %
                let get_ncd_perc_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_ncd_percentage.url;
                get_ncd_perc_url = get_ncd_perc_url.replace("{{key}}", ncd_information.curNcdLevel > 5 ? 5 : ncd_information.curNcdLevel);
                let ncd_percentage = await common.getAPI(get_ncd_perc_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
                    console.log("Get NCD Percentage Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return "";
                });
                if (!ncd_percentage || ncd_percentage.length < 1) ncd_percentage = 0;
                else ncd_percentage = ncd_percentage[0].value;

                // Format Date
                let ncd_next_effective_date =
                    ncd_information.nxtNcdEffDt.substring(4, 8) + "/" +
                    ncd_information.nxtNcdEffDt.substring(2, 4) + "/" +
                    ncd_information.nxtNcdEffDt.substring(0, 2)

                return returnSuccess(200, {
                    next_effective_date: ncd_next_effective_date,
                    ncd_percentage: ncd_percentage
                }, res);
            } else if (ncd_information && ncd_information == '008') {
                return returnError(req, 500, "VEHICLEIDNOTMATCH", res);
            } else {
                if (err_message && !_.isEmpty(err_message)) return returnError(req, 500, "", res, "I2GOERROR", err_message);
                else return returnError(req, 500, "UNEXPECTEDERROR", res);
            }
        }).catch(err => {
            console.log("Search Vehicle (ISM) Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            let err_message = err && err.response ? err.response.data ? err.response.data : err.response : err;
            err_message = JSON.stringify(err_message);
            return returnError(req, 500, "", res, "I2GOERROR", err_message);
            // return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
}

exports.check_add_eligibility = async (req, res) => {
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

    // Get Existing Orders
    // let get_order_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_vehicles.url;
    // get_order_url = get_order_url.replace("{{user}}", member.psmbrpid);
    // let orders = await common.getAPI(get_order_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
    //     console.log("Get Customer Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
    //     error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
    //     return "";
    // });
    // if (!customer_i2go || _.isEmpty(customer_i2go)) return returnError(req, 500, "", res, "I2GOERROR", error_msg);

    let vehicles = await psmbrveh.findAll({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (vehicles.length > 3) return returnSuccess(220, { allow: false, vehicle: vehicles.length }, res);
    else return returnSuccess(200, { allow: true, vehicle: vehicles.length }, res);
}

exports.check_quotation_limit = async (req, res) => {
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    let count = await vehicle_common.get_vehicle_quotation_count(headers_i2go, req.user.psmbruid);
    return returnSuccess(200, {
        current: count.quotationCount,
        limit: member.psmbrqol,
        proceed: parseInt(count.quotationCount) >= parseInt(member.psmbrqol) ? false : true
    }, res);
}

async function vehicle_mapping(veh_attr) {
    return new Promise((resolve, reject) => {
        try {
            let vehicle = {}
            for (var i = 0; i < veh_attr.length; i++) {
                let attr = veh_attr[i];

                switch (attr.key) {
                    case "reason":
                        vehicle.purpose = attr.value;
                        break;
                    case "vehicle_registration_number":
                        vehicle.veh_no = attr.value;
                        break;
                    case "type_of_use":
                        vehicle.veh_usage = attr.value;
                        break;
                    case "ism_nvic":
                        vehicle.veh_nvic = attr.value;
                        break;
                    case "cubic_capacity":
                        vehicle.veh_cc = attr.value;
                        break;
                    case "engine_number":
                        vehicle.veh_engine_no = attr.value;
                        break;
                    case "chassis_number":
                        vehicle.veh_chassis_no = attr.value;
                        break;
                    case "make":
                        vehicle.veh_make = attr.value;
                        vehicle.veh_make_dsc = attr.value_display;
                        break;
                    case "model":
                        vehicle.veh_model = attr.value;
                        vehicle.veh_model_dsc = attr.value_display;
                        break;
                    case "variant":
                        vehicle.veh_variant = attr.value;
                        break;
                    case "year_of_manufacture":
                        vehicle.veh_year = attr.value;
                        break;
                    case "model_description":
                        vehicle.model_description = attr.value_display;
                        break;
                    case "body_type":
                        vehicle.veh_bdy_type = attr.value;
                        vehicle.veh_bdy_type_dsc = attr.value_display;
                        break;
                    case "region":
                        vehicle.veh_region = attr.value;
                        vehicle.veh_region_dsc = attr.value_display;
                    default:
                        break;
                }
            }
            return resolve(vehicle);
        } catch (err) {
            return reject(err);
        }
    })
}

async function get_quoted_amount(incomplete_order, headers_i2go, caller) {
    return new Promise(async (resolve, reject) => {
        // Get Incomplete Order
        let incomplete_url = process.env.I2GO_BASE_URL + i2goConfig.i2go_quotation_detail.url;
        incomplete_url = incomplete_url.replace("{{incompleteOrderID}}", incomplete_order);
        let incompleteOrder = await common.getAPI(incomplete_url, {}, headers_i2go, caller, "C").catch(err => {
            console.log("Get Incomplete Order Error", err);
            return "";
        });
        if (incompleteOrder && !_.isEmpty(incompleteOrder)) return resolve(incompleteOrder && incompleteOrder.totalPayableAmount ? incompleteOrder.totalPayableAmount : "0.00");
        else return resolve(false);
    });
}

async function additional_perils(headers_i2go, caller, gapInd, allInd) {
    return new Promise(async (resolve, reject) => {
        let additional_perils = await common.getAPI(process.env.I2GO_BASE_URL + i2goConfig.i2go_choice_addPerils.url, {}, headers_i2go, caller, "C", true).catch(err => {
            console.log("Get Additional Perils Error", err);
            return "";
        });
        if (!additional_perils || _.isEmpty(additional_perils)) return resolve("");
        else {
            // Format Additional Perils
            let newRows = [];
            for (var i = 0; i < additional_perils.length; i++) {
                let obj = additional_perils[i];
                obj.value = obj.value.replaceAll("'", '"');
                let obj_value = JSON.parse(obj.value);

                if (allInd) {
                    if (obj.key == "guaranteed_asset_protection") {
                        obj_value.extraData.gap_coverage = {
                            key: "gap_coverage",
                            name: "Gap Coverage",
                            tooltip: 'Gap Coverage',
                            data: obj_value.extraData.gap_coverage
                        }

                        newRows.push({
                            key: obj.key,
                            name: obj_value.name,
                            tooltip: obj_value.toolTip,
                            extra: obj_value.extraData
                        });
                    } else if (obj.key == "windscreen") {
                        obj_value.extraData.windscreen_sum_insured = {
                            key: "windscreen_sum_insured",
                            name: "Windscreen Sum Insured",
                            tooltip: "Windscreen Sum Insured",
                            extra: ""
                        }
                        obj_value.extraData.windscreen_claim = {
                            key: "windscreen_claim",
                            name: "Windscreen Claim",
                            tooltip: "Windscreen Claim",
                            extra: ""
                        }
                        newRows.push({
                            key: obj.key,
                            name: obj_value.name,
                            tooltip: obj_value.toolTip,
                            extra: obj_value.extraData
                        });
                    } else {
                        newRows.push({
                            key: obj.key,
                            name: obj_value.name,
                            tooltip: obj_value.toolTip,
                            extra: obj_value.extraData
                        });
                    }
                } else {
                    if (gapInd == "Y") {
                        if (obj.key == "guaranteed_asset_protection") {
                            newRows.push({
                                key: obj.key,
                                name: obj_value.name,
                                tooltip: obj_value.toolTip,
                                extra: obj_value.extraData
                            });
                        }
                    } else {
                        if (obj.key != "guaranteed_asset_protection") {
                            newRows.push({
                                key: obj.key,
                                name: obj_value.name,
                                tooltip: obj_value.toolTip,
                                extra: obj_value.extraData
                            });
                        }
                    }
                }

            }
            return resolve(gapInd == "Y" ? newRows[0] : newRows);
        }
    })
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

async function updVehicle_field(veh_attr, field, display_field, value, display_value) {
    return new Promise((resolve, reject) => {
        let found = false;
        for (var i = 0; i < veh_attr.length; i++) {
            let attr = veh_attr[i];
            if (attr.key == field) {
                found = true;
                attr.value = value;
                attr.value_display = display_value;
            }
            if (found) break;
        }
        if (!found) {
            veh_attr.push({
                key: field,
                key_display: display_field,
                value: value,
                value_display: display_value
            });
        }
        return resolve(veh_attr);
    })
}

async function body_mapping(type) {
    return new Promise((resolve, reject) => {
        let body_type = "";
        switch (type) {
            case "2D HATCHBACK":
            case "3D HATCHBACK":
            case "4D HATCHBACK":
                body_type = "HTB";
                break;
            case "4D SEDAN":
                body_type = "SDN";
                break;
            case "2D WAGON":
            case "4D WAGON":
            case "5D WAGON":
            case "2D SOFTTOP":
            case "4D SOFTTOP":
                body_type = "WGN";
                break;
            case "2D COUPE":
            case "4D COUPE":
                body_type = "CPE";
                break;
            case "4D VAN":
            case "3D WINDOW VAN":
            case "LUTON VAN":
            case "BOX VAN":
            case "PANEL VAN":
            case "SEMI PANEL VAN":
            case "WINDOW VAN":
            case "3D VAN":
            case "VAN":
                body_type = "VAN";
                break;
            case "2D CABRIOLET":
            case "2D CONVERTIBLE":
            case "2D ROADSTER":
                body_type = "CBR";
                break;
            case "C/CHAS":
            case "STEEL TIPPER":
            case "STEEL WITH ALUMINIUM ROOF":
            case "ALUMINIUM WITH ALUMINIUM ROOF":
            case "WOOD TRAY":
            case "STEEL TRAY":
                body_type = "CHS";
                break;
            case "OTHERS":
                body_type = "OTH";
                break;
            default:
                break;
        }
        return resolve(body_type);
    });
}

async function format_date_ncd(value) {
    return new Promise((resolve, reject) => {
        try {
            let dd = value.substring(0, 2);
            let mm = value.substring(2, 4);
            let yyyy = value.substring(4, 8);

            return resolve(dd + "/" + mm + "/" + yyyy);
        } catch (err) {
            return reject(err);
        }
    })
}

async function format_decimalToFixed(value) {
    return new Promise((resolve, reject) => {
        try {
            if (value) return resolve(value.toFixed(2));
            else return resolve(value);
        } catch (error) {
            return resolve(value);
        }
    })
}

async function retrieve_vehicle_info(nvic, headers_i2go, member_id) {
    return new Promise(async (resolve, reject) => {
        let newVehicle = {};
        // Get Vehicle CC
        let get_details_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_style.url;
        get_details_url = get_details_url.replace("{{nvic}}", nvic);
        let veh_data = await common.getAPI(get_details_url, {}, headers_i2go, member_id, "C").catch(err => {
            console.log("Get Vehicle CC Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
            return "";
        });

        if (!veh_data || _.isEmpty(veh_data)) {
            //err_ind = true;
            return reject("NORECORDFOUND");
            // errors.veh_nvic = "INVALIDDATAVALUE"
        } else {
            newVehicle.veh_cc = veh_data[0].extraData.cc;
            newVehicle.veh_body_type = veh_data[0].extraData.bodyTypeGroup;
            newVehicle.veh_style = veh_data[0].extraData.style;
            newVehicle.veh_style = await body_mapping(newVehicle.veh_style);
            newVehicle.seat_capacity = veh_data[0].extraData.seat;
            newVehicle.veh_built_type = veh_data[0].extraData.seat;
        }

        return resolve(newVehicle)
    })
}