// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require('uuid');

// Table File
const psmbrprf = db.psmbrprf;
const psusrprf = db.psusrprf;
const psmbrveh = db.psmbrveh;
const psvehpar = db.psvehpar;
const psmbrvsc = db.psmbrvsc;
const psmbrvmd = db.psmbrvmd;
const psmbrrqt = db.psmbrrqt;
const psrwdmbr = db.psrwdmbr;
const psmbrprc = db.psmbrprc;
const psrwdrdp = db.psrwdrdp;
const psmbrcrb = db.psmbrcrb;
const psmbrcrd = db.psmbrcrd;
const psrwdtrx = db.psrwdtrx;
const psmbrppt = db.psmbrppt;

// Common Function
const Op = db.Sequelize.Op;
const sequelize = db.Sequelize;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const general = require("../common/general");
const connection = require("../common/db");
const rewards_common = require("../common/rewards-common");
const vehicle_common = require("../common/vehicle-common");

// Input Validation
const validatePsmbrvehInput = require('../validation/psmbrveh-validation');

// Constant
const i2goConfig = require("../constant/i2goConfig");

exports.list = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    // Trigger i2go to get Vehicle List
    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    const { count, rows } = await psmbrveh.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        where: {
            [Op.or]: [
                { psmbruid: req.user.psmbruid },
                { pspsruid: req.user.psmbrpid },
                { psmdruid: req.user.psmbrpid }
            ]
        }, raw: true
    });

    if (count < 1) return returnSuccess(200, [], res);
    else {
        let newRows = [];
        for (var i = 0; i < rows.length; i++) {
            let obj = rows[i];

            // Get Vehicle from i2go
            let vehicle_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_detail.url;
            vehicle_path = vehicle_path.replace("{{vehicle}}", obj.psmbrvid);

            let vehicle_information = await common.getAPI(vehicle_path, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
                console.log("Get Vehicle Information Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });
            if (vehicle_information && !_.isEmpty(vehicle_information)) {
                // Get Vehicle Information
                let vehicle = await vehicle_mapping(vehicle_information.attributes).catch(err => {
                    console.log("Vehicle Mapping Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return "";
                });
                if (vehicle && !_.isEmpty(vehicle)) {
                    // Format Vehicle
                    obj.id = obj.psmbrvid;
                    obj.vehicle_id = obj.psmbrvid;
                    obj.model_description = vehicle.veh_make_dsc + " " + vehicle.veh_model_dsc;

                    obj.createdAt = vehicle_information.createdAt;
                    if (!obj.psvehcpl || _.isEmpty(obj.psvehcpl)) obj.psvehcpl = vehicle.veh_no;

                    // Get Vehicle Image
                    let veh_img = await psvehpar.findOne({
                        where: {
                            psbdytyp: obj.psvehbtp,
                            psbdyclr: obj.psvehclr
                        }, raw: true
                    });
                    if (!veh_img) {
                        veh_img = await psvehpar.findOne({
                            where: {
                                psbdytyp: obj.psvehbtp,
                                psbdyclr: "WHT"
                            }, raw: true
                        });
                    }

                    if (veh_img) {
                        obj.image = veh_img.psdocfnm;
                        obj.color_codes = veh_img.psclrcde.split(",");
                    }
                    else {
                        obj.image = "";
                        obj.color = "WHT";
                        obj.color_codes = "#F3F5F6", "#FBFBFB"
                    }

                    // Format Order
                    if (obj.psvehrat == "Y" && !_.isEmpty(obj.psmbriid)) {
                        // Get order information from i2go
                        let order_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
                        order_path = order_path.replace("{{incompleteOrderID}}", obj.psmbriid);

                        let order_information = await common.getAPI(order_path, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
                            console.log("Get Order Information Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                            return "";
                        });
                        if (order_information) {
                            // Format Policy / Quotation Information
                            obj.startDate = order_information.startDate;
                            obj.progress = order_information.progress;

                            if (order_information.progress == 20) {
                                obj.status = "P"
                            } else if (order_information.progress == 80) {
                                obj.status = "R";
                                obj.totalPayableAmount = order_information.totalPayableAmount;
                                obj.order_id = order_information.self.id;
                            } else if (order_information.progress == 100) {
                                obj.status = "C";
                                obj.endDate = order_information.endDate;
                            } else {
                                obj.status = "E"
                            }
                        }
                    } else {
                        obj.status = "P";
                        obj.progress = "20";
                    }

                    newRows.push(obj);
                }
            }
        }

        if (newRows.length > 0) return returnSuccess(200, { total: count, data: newRows }, res);
        else return returnSuccess(200, { total: 0, data: [] }, res);
    }

    // Old Codes
    // let url = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_list.url;
    // url = url.replace('{{user}}', req.user.psmbrpid);
    // await common.getAPI(url, {}, headers_i2go, req.user.psusrunm, 'C').then(async (resp) => {
    //     if (resp) {
    //         let vehicles = [];
    //         let process_err = false;
    //         for (var i = 0; i < resp.length; i++) {
    //             let obj = resp[i];

    //             for (var j = 0; j < obj.items.length; j++) {
    //                 await vehicle_mapping(obj.items[j].attributes).then(async (vehicle) => {
    //                     vehicle.id = obj.items[j].self.id;
    //                     vehicle.createdAt = obj.items[j].createdAt;
    //                     // vehicle.status = obj.items[j].status;
    //                     vehicle.progress = obj.items[j].progress;

    //                     if (vehicle.progress == 20) {
    //                         vehicle.status = "P"
    //                     } else if (vehicle.progress == 80) {
    //                         vehicle.status = "R"
    //                     } else if (vehicle.progress == 100) {
    //                         vehicle.status = "C"
    //                     } else vehicle.status = "E"

    //                     // Check Default Vehicle
    //                     let veh = await psmbrveh.findOne({
    //                         where: {
    //                             psmbruid: req.user.psmbruid,
    //                             psmbrpid: req.user.psmbrpid,
    //                             psmbrvid: vehicle.id
    //                         }, raw: true
    //                     });
    //                     if (veh) {
    //                         vehicle.psvehfav = veh.psvehfav;
    //                         vehicle.psvehact = veh.psvehact;
    //                         vehicle.color = veh.psvehclr;
    //                         vehicle.status = veh.psvehsts;

    //                         if (vehicle.status == "R") vehicle.order_id = veh.psmbriid;
    //                         else vehicle.order_id = "";

    //                         // Get Vehicle Image
    //                         let veh_img = await psvehpar.findOne({
    //                             where: {
    //                                 psbdytyp: veh.psvehbtp,
    //                                 psbdyclr: veh.psvehclr
    //                             }, raw: true
    //                         });
    //                         if (!veh_img) {
    //                             veh_img = await psvehpar.findOne({
    //                                 where: {
    //                                     psbdytyp: veh.psvehbtp,
    //                                     psbdyclr: "WHT"
    //                                 }, raw: true
    //                             });

    //                             vehicle.color_codes = veh_img.psclrcde.split(",");
    //                         }
    //                         if (veh_img)
    //                             vehicle.image = veh_img.psdocfnm;
    //                         else vehicle.image = "";

    //                         // Get Vehicle Quotation
    //                         if (veh.psvehrat == "Y") {
    //                             let inc_order = await get_quoted_amount(veh.psmbriid, headers_i2go, req.user.psusrunm);
    //                             if (inc_order) vehicle.quoted_amount = inc_order;
    //                             else vehicle.quoted_amount = "0.00";
    //                         } else vehicle.quoted_amount = "0.00";
    //                     }
    //                     else {
    //                         vehicle.psvehfav = "N";
    //                         vehicle.image = "";
    //                         vehicle.color = "WHT";
    //                         vehicle.color_codes = "#F3F5F6", "#FBFBFB"
    //                     }

    //                     vehicles.push(vehicle);
    //                 }).catch(err => {
    //                     console.log("Mapping Error for Item [" + (j + 1) + "]", err);
    //                     process_err = true;
    //                 });
    //                 if (process_err) break;
    //             }
    //             if (process_err) break;
    //         }

    //         if (vehicles.length > 0) {
    //             // Sorting
    //             vehicles = vehicles.sort((a, b) => {
    //                 // Sort by Fav Indicator Descending Order (Y > N)
    //                 if (a.psvehfav < b.psvehfav) return 1;
    //                 if (a.psvehfav > b.psvehfav) return -1;
    //                 // Sort by Date Descending Order (for N records)
    //                 if (a.createdAt < b.createdAt) return 1;
    //                 if (a.createdAt > b.createdAt) return -1;
    //                 return 0;
    //             });

    //             return returnSuccess(200, vehicles, res);
    //         }
    //         else return returnSuccess(200, [], res);
    //     } else return returnSuccess(200, [], res);
    // }).catch(err => {
    //     console.log("Get Incomplete Orders (Vehicle) Error", err);
    //     return returnSuccess(200, [], res);
    // });
}

exports.list_quot = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    // Trigger i2go to get Vehicle List
    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    let url = process.env.I2GO_BASE_URL + i2goConfig.i2go_quotation_list.url;
    await common.getAPI(url, {}, headers_i2go, req.user.psusrunm, 'C').then(async (resp) => {
        if (resp) {
            let vehicles = [];
            let process_err = false;
            for (var i = 0; i < resp.length; i++) {
                let obj = resp[i];

                for (var j = 0; j < obj.items.length; j++) {
                    await vehicle_mapping(obj.items[j].attributes).then(async (vehicle) => {
                        vehicle.id = obj.items[j].self.id;
                        vehicle.createdAt = obj.items[j].createdAt;
                        vehicle.status = "R"

                        // Check Default Vehicle
                        let veh = await psmbrveh.findOne({
                            where: {
                                [Op.or]: [
                                    { psmbruid: req.user.psmbruid },
                                    { pspsruid: req.user.psmbrpid },
                                    { psmdruid: req.user.psmbrpid }
                                ],
                                psmbrvid: vehicle.id
                            }, raw: true
                        });
                        if (veh) {
                            vehicle.psvehfav = veh.psvehfav;
                            vehicle.psvehact = veh.psvehact;
                            vehicle.color = veh.psvehclr;
                            vehicle.order_id = veh.psmbriid;

                            // Get Vehicle Image
                            let veh_img = await psvehpar.findOne({
                                where: {
                                    psbdytyp: veh.psvehbtp,
                                    psbdyclr: veh.psvehclr
                                }, raw: true
                            });
                            if (!veh_img) {
                                veh_img = await psvehpar.findOne({
                                    where: {
                                        psbdytyp: veh.psvehbtp,
                                        psbdyclr: "WHT"
                                    }, raw: true
                                });

                                vehicle.color_codes = veh_img.psclrcde.split(",");
                            }
                            if (veh_img)
                                vehicle.image = veh_img.psdocfnm;
                            else vehicle.image = "";

                            // Get Vehicle Quotation
                            if (veh.psvehrat == "Y") {
                                let inc_order = await get_quoted_amount(veh.psmbriid, headers_i2go, req.user.psmbruid);
                                if (inc_order) vehicle.quoted_amount = inc_order;
                                else vehicle.quoted_amount = "0.00";
                            } else vehicle.quoted_amount = "0.00";
                        }
                        else {
                            vehicle.psvehfav = "N";
                            vehicle.image = "";
                            vehicle.color = "WHT";
                            vehicle.color_codes = "#F3F5F6", "#FBFBFB"
                        }

                        vehicles.push(vehicle);
                    }).catch(err => {
                        console.log("Mapping Error for Item [" + (j + 1) + "]", err);
                        process_err = true;
                    });
                    if (process_err) break;
                }
                if (process_err) break;
            }

            if (vehicles.length > 0) {
                // Sorting
                vehicles = vehicles.sort((a, b) => {
                    // Sort by Fav Indicator Descending Order (Y > N)
                    if (a.psvehfav < b.psvehfav) return 1;
                    if (a.psvehfav > b.psvehfav) return -1;
                    // Sort by Date Descending Order (for N records)
                    if (a.createdAt < b.createdAt) return 1;
                    if (a.createdAt > b.createdAt) return -1;
                    return 0;
                });

                return returnSuccess(200, vehicles, res);
            }
            else return returnSuccess(200, [], res);
        } else return returnSuccess(200, [], res);
    }).catch(err => {
        console.log("Get Incomplete Orders (Vehicle) Error", err);
        return returnSuccess(200, [], res);
    });
}

exports.list_current_vehicles = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    if (!req.query.psmbruid) return returnError(req, 500, "RECORDIDISREQUIRED", res)

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.query.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    // Trigger i2go to get Vehicle List
    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    const { count, rows } = await psmbrveh.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        where: {
            [Op.or]: [
                { psmbruid: member.psmbruid },
                { pspsruid: member.psmbrpid },
                { psmdruid: member.psmbrpid }
            ]
        }, raw: true
    });

    if (count < 1) return returnSuccess(200, [], res);
    else {
        let newRows = [];
        for (var i = 0; i < rows.length; i++) {
            let obj = rows[i];

            // Get Vehicle from i2go
            let vehicle_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_detail.url;
            vehicle_path = vehicle_path.replace("{{vehicle}}", obj.psmbrvid);

            let vehicle_information = await common.getAPI(vehicle_path, {}, headers_i2go, member.psmbruid, "C").catch(err => {
                console.log("Get Vehicle Information Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });
            if (vehicle_information && !_.isEmpty(vehicle_information)) {
                // Get Vehicle Information
                let vehicle = await vehicle_mapping(vehicle_information.attributes).catch(err => {
                    console.log("Vehicle Mapping Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return "";
                });
                if (vehicle && !_.isEmpty(vehicle)) {
                    // Format Vehicle
                    obj.id = obj.psmbrvid;
                    obj.vehicle_id = obj.psmbrvid;
                    obj.model_description = vehicle.veh_make_dsc + " " + vehicle.veh_model_dsc;

                    obj.createdAt = vehicle_information.createdAt;
                    if (!obj.psvehcpl || _.isEmpty(obj.psvehcpl)) obj.psvehcpl = vehicle.veh_no;

                    // Get Vehicle Image
                    let veh_img = await psvehpar.findOne({
                        where: {
                            psbdytyp: obj.psvehbtp,
                            psbdyclr: obj.psvehclr
                        }, raw: true
                    });
                    if (!veh_img) {
                        veh_img = await psvehpar.findOne({
                            where: {
                                psbdytyp: obj.psvehbtp,
                                psbdyclr: "WHT"
                            }, raw: true
                        });
                    }

                    if (veh_img) {
                        obj.image = veh_img.psdocfnm;
                        obj.color_codes = veh_img.psclrcde.split(",");
                    }
                    else {
                        obj.image = "";
                        obj.color = "WHT";
                        obj.color_codes = "#F3F5F6", "#FBFBFB"
                    }

                    // Format Order
                    if (obj.psvehrat == "Y" && !_.isEmpty(obj.psmbriid)) {
                        // Get order information from i2go
                        let order_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
                        order_path = order_path.replace("{{incompleteOrderID}}", obj.psmbriid);

                        let order_information = await common.getAPI(order_path, {}, headers_i2go, member.psmbruid, "C").catch(err => {
                            console.log("Get Order Information Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                            return "";
                        });
                        if (order_information) {
                            // Format Policy / Quotation Information
                            obj.startDate = order_information.startDate;
                            obj.progress = order_information.progress;

                            if (order_information.progress == 20) {
                                obj.status = "P"
                            } else if (order_information.progress == 80) {
                                obj.status = "R";
                                obj.totalPayableAmount = order_information.totalPayableAmount;
                                obj.order_id = order_information.self.id;
                            } else if (order_information.progress == 100) {
                                obj.status = "C";
                                obj.endDate = order_information.endDate;
                            } else {
                                obj.status = "E"
                            }
                        }
                    } else {
                        obj.status = "P";
                        obj.progress = "20";
                    }

                    newRows.push(obj);
                }
            }
        }

        if (newRows.length > 0) return returnSuccess(200, { total: count, data: newRows }, res);
        else return returnSuccess(200, { total: 0, data: [] }, res);
    }

    // Old Codes
    // let url = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_list.url;
    // url = url.replace('{{user}}', req.user.psmbrpid);
    // await common.getAPI(url, {}, headers_i2go, req.user.psusrunm, 'C').then(async (resp) => {
    //     if (resp) {
    //         let vehicles = [];
    //         let process_err = false;
    //         for (var i = 0; i < resp.length; i++) {
    //             let obj = resp[i];

    //             for (var j = 0; j < obj.items.length; j++) {
    //                 await vehicle_mapping(obj.items[j].attributes).then(async (vehicle) => {
    //                     vehicle.id = obj.items[j].self.id;
    //                     vehicle.createdAt = obj.items[j].createdAt;
    //                     // vehicle.status = obj.items[j].status;
    //                     vehicle.progress = obj.items[j].progress;

    //                     if (vehicle.progress == 20) {
    //                         vehicle.status = "P"
    //                     } else if (vehicle.progress == 80) {
    //                         vehicle.status = "R"
    //                     } else if (vehicle.progress == 100) {
    //                         vehicle.status = "C"
    //                     } else vehicle.status = "E"

    //                     // Check Default Vehicle
    //                     let veh = await psmbrveh.findOne({
    //                         where: {
    //                             psmbruid: req.user.psmbruid,
    //                             psmbrpid: req.user.psmbrpid,
    //                             psmbrvid: vehicle.id
    //                         }, raw: true
    //                     });
    //                     if (veh) {
    //                         vehicle.psvehfav = veh.psvehfav;
    //                         vehicle.psvehact = veh.psvehact;
    //                         vehicle.color = veh.psvehclr;
    //                         vehicle.status = veh.psvehsts;

    //                         if (vehicle.status == "R") vehicle.order_id = veh.psmbriid;
    //                         else vehicle.order_id = "";

    //                         // Get Vehicle Image
    //                         let veh_img = await psvehpar.findOne({
    //                             where: {
    //                                 psbdytyp: veh.psvehbtp,
    //                                 psbdyclr: veh.psvehclr
    //                             }, raw: true
    //                         });
    //                         if (!veh_img) {
    //                             veh_img = await psvehpar.findOne({
    //                                 where: {
    //                                     psbdytyp: veh.psvehbtp,
    //                                     psbdyclr: "WHT"
    //                                 }, raw: true
    //                             });

    //                             vehicle.color_codes = veh_img.psclrcde.split(",");
    //                         }
    //                         if (veh_img)
    //                             vehicle.image = veh_img.psdocfnm;
    //                         else vehicle.image = "";

    //                         // Get Vehicle Quotation
    //                         if (veh.psvehrat == "Y") {
    //                             let inc_order = await get_quoted_amount(veh.psmbriid, headers_i2go, req.user.psusrunm);
    //                             if (inc_order) vehicle.quoted_amount = inc_order;
    //                             else vehicle.quoted_amount = "0.00";
    //                         } else vehicle.quoted_amount = "0.00";
    //                     }
    //                     else {
    //                         vehicle.psvehfav = "N";
    //                         vehicle.image = "";
    //                         vehicle.color = "WHT";
    //                         vehicle.color_codes = "#F3F5F6", "#FBFBFB"
    //                     }

    //                     vehicles.push(vehicle);
    //                 }).catch(err => {
    //                     console.log("Mapping Error for Item [" + (j + 1) + "]", err);
    //                     process_err = true;
    //                 });
    //                 if (process_err) break;
    //             }
    //             if (process_err) break;
    //         }

    //         if (vehicles.length > 0) {
    //             // Sorting
    //             vehicles = vehicles.sort((a, b) => {
    //                 // Sort by Fav Indicator Descending Order (Y > N)
    //                 if (a.psvehfav < b.psvehfav) return 1;
    //                 if (a.psvehfav > b.psvehfav) return -1;
    //                 // Sort by Date Descending Order (for N records)
    //                 if (a.createdAt < b.createdAt) return 1;
    //                 if (a.createdAt > b.createdAt) return -1;
    //                 return 0;
    //             });

    //             return returnSuccess(200, vehicles, res);
    //         }
    //         else return returnSuccess(200, [], res);
    //     } else return returnSuccess(200, [], res);
    // }).catch(err => {
    //     console.log("Get Incomplete Orders (Vehicle) Error", err);
    //     return returnSuccess(200, [], res);
    // });
}

exports.findOne = async (req, res) => {
    if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    else {
        let member = await psmbrprf.findOne({
            where: {
                psmbruid: req.user.psmbruid
            }, raw: true
        });
        if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

        // Trigger i2go to get Vehicle Detail
        const headers_i2go = {
            "Content-Type": 'application/json',
            "Authorization": 'i2go-id ' + member.psmbrptk
        }

        let veh = await psmbrveh.findOne({
            where: {
                psmbrvid: req.query.id,
                [Op.or]: [
                    { psmbruid: req.user.psmbruid },
                    { pspsruid: req.user.psmbrpid },
                    { psmdruid: req.user.psmbrpid }
                ]
            }, raw: true
        });
        if (!veh) {
            console.log("psmbrveh Not Found");
            return returnError(req, 500, "NORECORDFOUND", res);
        }

        let url = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
        url = url.replace('{{vehicle}}', req.query.id);
        await common.getAPI(url, {}, headers_i2go, req.user.psusrunm, 'C', true).then(async (resp) => {
            if (resp) {
                let vehicle = await vehicle_mapping(resp.attributes);
                vehicle.vehicle_id = veh.psmbrvid;
                vehicle.model_description = vehicle.veh_make_dsc + " " + vehicle.veh_model_dsc;

                // Get Car Creator, Purchaser, Main Driver
                let creator = await psmbrprf.findOne({
                    where: {
                        psmbruid: veh.psmbruid
                    }, raw: true, attributes: ['psmbrnme']
                });
                if (creator) vehicle.creator = creator.psmbrnme;
                else vehicle.creator = "";

                if (veh.pspsruid && !_.isEmpty(veh.pspsruid)) {
                    let purchaser = await psmbrprf.findOne({
                        where: {
                            psmbrpid: veh.pspsruid
                        }, raw: true, attributes: ['psmbrnme']
                    });
                    if (purchaser) vehicle.purchaser = purchaser.psmbrnme;
                    else vehicle.purchaser = "";
                } else vehicle.purchaser = "";

                if (veh.pspsruid && !_.isEmpty(veh.pspsruid)) {
                    let main_driver = await psmbrprf.findOne({
                        where: {
                            psmdruid: veh.pspsruid
                        }, raw: true, attributes: ['psmbrnme']
                    });
                    if (main_driver) vehicle.main_driver = main_driver.psmbrnme;
                    else vehicle.main_driver = "";
                } else vehicle.main_driver = "";

                // Format Order
                if (veh.psvehrat == "Y" && !_.isEmpty(veh.psmbriid)) {
                    // Get order information from i2go
                    let order_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
                    order_path = order_path.replace("{{incompleteOrderID}}", veh.psmbriid);

                    let order_information = await common.getAPI(order_path, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
                        console.log("Get Order Information Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                        return "";
                    });
                    if (order_information) {
                        // Format Policy / Quotation Information
                        // vehicle.startDate = order_information.startDate;
                        vehicle.progress = order_information.progress;

                        if (order_information.progress == 20) {
                            vehicle.status = "P";
                            vehicle.order_id = "";
                        } else if (order_information.progress == 80) {
                            vehicle.status = "R";
                            // Get Quoted Amount
                            vehicle.totalPayableAmount = order_information.totalPayableAmount;
                            vehicle.order_id = order_information.self.id;
                        } else if (order_information.progress == 100) {
                            vehicle.status = "C";
                            vehicle.order_id = order_information.self.id;
                            vehicle.startDate = order_information.startDate;
                            vehicle.endDate = order_information.endDate;
                            vehicle.policyNumber = order_information.policy.number && !_.isEmpty(order_information.policy.number) ? order_information.policy.number : "";
                        } else {
                            vehicle.status = "E";
                            vehicle.order_id = order_information.self.id;
                        }

                        if (order_information.progress == 100) {
                            // Get Policy Version
                            // let version_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
                            // version_url = version_url.replace("{{versionID}}", order_information.policyVersion);
                            // version_url = version_url.replace("/?expand=policy", "");

                            // let version = await common.getAPI(version_url, {}, headers_i2go, "C", req.user.psmbruid).catch(err => {
                            //     console.log("Get Policy Version Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                            //     return "";
                            // });
                            // if (version && !_.isEmpty(version)) {
                            // }

                            // Format Premiums
                            vehicle.premiums = order_information.paymentScheme == "Yearly" ?
                                order_information.pricingBreakdown.premiums.yearly.basicPremium : order_information.pricingBreakdown.premiums.monthly.basicPremium;
                            vehicle.premiums = await format_decimalToFixed(vehicle.premiums);

                            vehicle.third_party = order_information.paymentScheme == "Yearly" ?
                                order_information.pricingBreakdown.premiums.yearly.grossTp : order_information.pricingBreakdown.premiums.monthly.grossTp;
                            vehicle.third_party = await format_decimalToFixed(vehicle.third_party);

                            vehicle.odft = order_information.paymentScheme == "Yearly" ?
                                order_information.pricingBreakdown.premiums.yearly.grossOdft : order_information.pricingBreakdown.premiums.monthly.grossOdft
                            vehicle.odft = await format_decimalToFixed(vehicle.odft);

                            // Format Benefits
                            let gap = await getVehicle_field(resp.attributes, "guaranteed_asset_protection")
                            let gap_coverage = await getVehicle_field(resp.attributes, "gap_coverage");
                            let windscreen = await getVehicle_field(resp.attributes, "windscreen");
                            let windscreen_sum_insured = await getVehicle_field(resp.attributes, "windscreen_sum_insured");
                            let windscreen_claim = await getVehicle_field(resp.attributes, "windscreen_claim");
                            let llp = await getVehicle_field(resp.attributes, "llp");
                            let special_perils = await getVehicle_field(resp.attributes, "special_perils");
                            let ice = await getVehicle_field(resp.attributes, "ice_bundled_benefits");
                            let motorist_personal_accident = await getVehicle_field(resp.attributes, "motorist_personal_accident");
                            let rsa_unlimited = await getVehicle_field(resp.attributes, "roadside_assistance_unlimited");
                            let srnc_commotion = await getVehicle_field(resp.attributes, "strikes_riots_and_civil_commotion");
                            let sm_roadTax = await getVehicle_field(resp.attributes, "road_tax_six_months");
                            let oy_roadTax = await getVehicle_field(resp.attributes, "road_tax_one_year");
                            let sum_insured = await getVehicle_field(resp.attributes, "adjusted_sum_insured");
                            let year_of_manufacture = await getVehicle_field(resp.attributes, "year_of_manufacture");

                            vehicle.sum_insured = sum_insured;
                            vehicle.m_year = year_of_manufacture;

                            vehicle.benefits = {
                                guaranteed_asset_protection: gap == true ? "Y" : "N",
                                gap_coverage: gap == true ? gap_coverage : "0.00",
                                windscreen: windscreen == true ? "Y" : "N",
                                windscreen_sum_insured: windscreen == true ? windscreen_sum_insured : "0.00",
                                windscreen_claim: windscreen == true ? windscreen_claim : "0.00",
                                llp: llp == true ? "Y" : "N",
                                special_perils: special_perils == true ? "Y" : "N",
                                ice_bundled_benefits: ice == true ? "Y" : "N",
                                motorist_personal_accident: motorist_personal_accident == true ? "Y" : "N",
                                roadside_assistance_unlimited: rsa_unlimited == true ? "Y" : "N",
                                strikes_riots_and_civil_commotion: srnc_commotion == true ? "Y" : "N",
                                road_tax: sm_roadTax == true || oy_roadTax == true ? "Y" : "N",
                                road_tax_month: sm_roadTax == true || oy_roadTax == true ? oy_roadTax == true ? "12" : "6" : "0"
                            }

                            if (sm_roadTax || oy_roadTax) {
                                // Format Address
                                let road_tax_address = await getVehicle_field(resp.attributes, "road_tax_address");
                                if (!road_tax_address || _.isEmpty(road_tax_address)) {
                                    vehicle.benefits.road_tax_address = {
                                        line1: "",
                                        line2: "",
                                        state: "",
                                        city: "",
                                        country: "",
                                        postal_code: ""
                                    }
                                } else
                                    vehicle.benefits.road_tax_address = road_tax_address;
                            }
                        } else {
                            let sum_insured = await getVehicle_field(resp.attributes, "adjusted_sum_insured");
                            vehicle.premium = "0.00";
                            vehicle.insuredDate = "";
                            vehicle.expiryDate = "";
                            vehicle.sumInsured = sum_insured;
                            vehicle.third_party = "0.00";
                            vehicle.other_coverage = "0.00";
                        }
                    }
                } else {
                    // Format Vehicle Status
                    vehicle.status = "P";
                    vehicle.progress = "20";

                    // Format Order
                    vehicle.order_id = "";
                    vehicle.premium = "0.00";
                    vehicle.insuredDate = "";
                    vehicle.expiryDate = "";
                    vehicle.sumInsured = "0.00";
                    vehicle.third_party = "0.00";
                    vehicle.other_coverage = "0.00";
                    vehicle.sum_insured = "0.00";

                    // Format Benefits
                    vehicle.benefits = {
                        guaranteed_asset_protection: "N",
                        gap_coverage: "0.00",
                        windscreen: "N",
                        windscreen_sum_insured: "0.00",
                        windscreen_claim: "0.00",
                        llp: "N",
                        special_perils: "N",
                        ice_bundled_benefits: "N",
                        motorist_personal_accident: "N",
                        roadside_assistance_unlimited: "N",
                        strikes_riots_and_civil_commotion: "N",
                        road_tax_six_months: "N",
                        road_tax_one_year: "N",
                        road_tax_address: {
                            line1: "",
                            line2: "",
                            state: "",
                            city: "",
                            country: "",
                            postal_code: ""
                        }
                    }

                }

                vehicle.id = resp.self.id;
                vehicle.createdAt = resp.createdAt;

                vehicle.favourite = veh.psvehfav;
                vehicle.color = veh.psvehclr;
                vehicle.active = veh.psvehact;
                vehicle.veh_style = veh.psvehbtp;

                // Get Vehicle Image
                let veh_img = await psvehpar.findOne({
                    where: {
                        psbdytyp: veh.psvehbtp,
                        psbdyclr: veh.psvehclr
                    }, raw: true
                });
                if (!veh_img) {
                    veh_img = await psvehpar.findOne({
                        where: {
                            psbdytyp: veh.psvehbtp,
                            psbdyclr: "WHT"
                        }, raw: true
                    });
                }
                if (veh_img) {
                    vehicle.image = veh_img.psdocfnm;
                    vehicle.color_codes = veh_img.psclrcde.split(",");
                }
                else vehicle.image = "";

                return returnSuccess(200, vehicle, res);
            } else return returnError(req, 500, "NORECORDFOUND", res);
        }).catch(err => {
            console.log("Get Vehicle Details Error", err);
            return returnError(req, 500, "NORECORDFOUND", res);
        });
    }
}

exports.findQuotation = async (req, res) => {
    let order_id = req.query.order_id ? req.query.order_id : "";
    if (!order_id || _.isEmpty(order_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    // Trigger i2go to get Vehicle Detail
    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk
    }

    let quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
    quotation_url = quotation_url.replace("{{incompleteOrderID}}", order_id);
    let quotation = await common.getAPI(quotation_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Main Driver API error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (!quotation || _.isEmpty(quotation)) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        // Format Benefits
        let gap = await getVehicle_field(quotation.items[0].attributes, "guaranteed_asset_protection")
        let gap_coverage = await getVehicle_field(quotation.items[0].attributes, "gap_coverage");
        let windscreen = await getVehicle_field(quotation.items[0].attributes, "windscreen");
        let windscreen_sum_insured = await getVehicle_field(quotation.items[0].attributes, "windscreen_sum_insured");
        let windscreen_claim = await getVehicle_field(quotation.items[0].attributes, "windscreen_claim");
        let llp = await getVehicle_field(quotation.items[0].attributes, "llp");
        let special_perils = await getVehicle_field(quotation.items[0].attributes, "special_perils");
        let ice = await getVehicle_field(quotation.items[0].attributes, "ice_bundled_benefits");
        let motorist_personal_accident = await getVehicle_field(quotation.items[0].attributes, "motorist_personal_accident");
        let rsa_unlimited = await getVehicle_field(quotation.items[0].attributes, "roadside_assistance_unlimited");
        let srnc_commotion = await getVehicle_field(quotation.items[0].attributes, "strikes_riots_and_civil_commotion");
        let sm_roadTax = await getVehicle_field(quotation.items[0].attributes, "road_tax_six_months");
        let oy_roadTax = await getVehicle_field(quotation.items[0].attributes, "road_tax_one_year");

        let benefits = {
            guaranteed_asset_protection: gap == true ? "Y" : "N",
            gap_coverage: gap == true ? await format_decimalToFixed(gap_coverage) : "0.00",
            windscreen: windscreen == true ? "Y" : "N",
            windscreen_sum_insured: windscreen == true ? await format_decimalToFixed(windscreen_sum_insured) : "0.00",
            windscreen_claim: windscreen == true ? await format_decimalToFixed(windscreen_claim) : "0.00",
            llp: llp == true ? "Y" : "N",
            special_perils: special_perils == true ? "Y" : "N",
            ice_bundled_benefits: ice == true ? "Y" : "N",
            motorist_personal_accident: motorist_personal_accident == true ? "Y" : "N",
            roadside_assistance_unlimited: rsa_unlimited == true ? "Y" : "N",
            strikes_riots_and_civil_commotion: srnc_commotion == true ? "Y" : "N",
            road_tax: sm_roadTax == true || oy_roadTax == true ? "Y" : "N",
            road_tax_month: sm_roadTax == true || oy_roadTax == true ? oy_roadTax == true ? "12" : "6" : "0"
        }

        let yearlyBenefits = quotation.pricingBreakdown.premiums.yearly.benefits;
        Object.keys(yearlyBenefits).forEach(async (key) => {
            yearlyBenefits[key] = await format_decimalToFixed(yearlyBenefits[key]);
        });

        let monthlyBenefits = quotation.pricingBreakdown.premiums.monthly.benefits;
        Object.keys(monthlyBenefits).forEach(async (key) => {
            monthlyBenefits[key] = await format_decimalToFixed(monthlyBenefits[key]);
        });

        let quot_obj = {
            vehicle_id: quotation.items[0].self.id,
            veh_reason: await getVehicle_field(quotation.items[0].attributes, "reason"),
            veh_no: await getVehicle_field(quotation.items[0].attributes, "vehicle_registration_number"),
            veh_make: await getVehicle_field(quotation.items[0].attributes, "make"),
            veh_model: await getVehicle_field(quotation.items[0].attributes, "model"),
            veh_year: await getVehicle_field(quotation.items[0].attributes, "year_of_manufacture"),
            veh_variant: await getVehicle_field(quotation.items[0].attributes, "variant"),
            model_description: await getVehicle_field(quotation.items[0].attributes, "model_description"),
            veh_bdy_type_dsc: await getVehicle_field(quotation.items[0].attributes, "body_type"),
            sum_insured: await getVehicle_field(quotation.items[0].attributes, "sum_insured"),
            number: quotation.number,
            status: quotation.status,
            totalPayableAmount: quotation.totalPayableAmount,
            pricingBreakdown: {
                yearly: {
                    basic: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.basicOdft),
                    thirdParty: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.basicTp),
                    roadTax: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.roadTax),
                    roadTaxSC: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.serviceCharge),
                    grossPayment: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.gross),
                    sst: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.salesServiceTax),
                    sstFactor: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.salesServiceTaxFactor),
                    ncd: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.ncdBenefit),
                    ncdFactor: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.ncdFactor),
                    stampDuty: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.stampDuty),
                    total: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.totalPayable),
                    payable: await format_decimalToFixed(quotation.pricingBreakdown.premiums.yearly.payable),
                    benefits: yearlyBenefits,
                },
                monthly: {
                    basic: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.basicOdft),
                    thirdParty: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.basicTp),
                    roadTax: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.roadTax),
                    roadTaxSC: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.serviceCharge),
                    grossPayment: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.gross),
                    sst: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.salesServiceTax),
                    sstFactor: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.salesServiceTaxFactor),
                    ncd: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.ncdBenefit),
                    ncdFactor: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.ncdFactor),
                    stampDuty: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.stampDuty),
                    total: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.totalPayable),
                    benefits: monthlyBenefits,
                    firstMonth: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.firstMonth),
                    subMonth: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.subsequentMonth),
                    payable: await format_decimalToFixed(quotation.pricingBreakdown.premiums.monthly.payable),
                }
            },
            benefits: benefits,
            createdAt: quotation.createdAt
        }

        if (sm_roadTax || oy_roadTax) {
            // Format Road Tax Address
            let road_tax_address = await getVehicle_field(quotation.items[0].attributes, "road_tax_address");
            if (!road_tax_address || _.isEmpty(road_tax_address)) {
                quot_obj.benefits.road_tax_address = {
                    line1: "",
                    line2: "",
                    state: "",
                    city: "",
                    country: "",
                    postal_code: ""
                }
            } else quot_obj.benefits.road_tax_address = road_tax_address;
        } else {
            quot_obj.benefits.road_tax_address = {
                line1: "",
                line2: "",
                state: "",
                city: "",
                country: "",
                postal_code: ""
            }
        };

        return returnSuccess(200, quot_obj, res);
    }
}

exports.update_color = async (req, res) => {
    let vehicle_id = req.body.veh_id ? req.body.veh_id : "";
    if (!vehicle_id || _.isEmpty('' + vehicle_id)) {
        vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";
    }

    if (!vehicle_id || _.isEmpty('' + vehicle_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    // Validation
    const veh_clr = req.body.veh_clr ? req.body.veh_clr : "";
    if (!veh_clr || _.isEmpty(veh_clr)) return returnError(req, 400, { veh_clr: "FIELDISREQUIRED" }, res);

    await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    }).then(async mbr => {
        if (mbr) {
            // Find Vehicle
            let vehicle = await psmbrveh.findOne({
                where: {
                    psvehnme: vehicle_id,
                }, raw: true
            });
            if (vehicle) {
                // Check Body Color Codes
                let color = await psvehpar.findOne({
                    where: {
                        psbdytyp: vehicle.psvehbtp,
                        psbdyclr: veh_clr
                    }, raw: true
                });
                if (!color) return returnError(req, 400, { veh_clr: "INVALIDDATAVALUE" }, res);

                await psmbrveh.update({
                    psvehclr: req.body.veh_clr
                }, {
                    where: {
                        id: vehicle.id
                    }
                }).catch(err => {
                    console.log("Update Vehicle Color Error", err);
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
                return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
            } else return returnError(req, 500, "NORECORDFOUND", res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
    });
}

exports.update_fav = async (req, res) => {
    let version_id = req.body.version_id ? req.body.version_id : "";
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

    // Get Policy Number
    let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, true, false, req.user.psmbruid);

    if (policy_information && !_.isEmpty(policy_information)) {
        // Check vehicle Car Plate
        let vehicle = "";
        if (policy_information.vehicle) vehicle = policy_information.vehicle;
        let vehicle_body = vehicle.attributes;
        let veh_no = await getVehicle_field(vehicle_body, "vehicle_registration_number");
        if (veh_no != "NA" && !_.isEmpty(veh_no)) {
            let option = {};
            let turn_off = false;
            if (member.psmbrfav == version_id) {
                turn_off = true;
                option.psmbrfav = "";
            }
            else option.psmbrfav = version_id;

            await psmbrprf.update(option, {
                where: {
                    id: member.id
                }
            });

            await vehicle_common.deactivate_tag(member.psmbrdid);
            if (!turn_off) await vehicle_common.activate_tag(member.psmbrdid, policy_information.policy.number);

            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
        } else return returnError(req, 500, "POLICYNOTACTIVATEDYET", res);
    } else return returnError(req, 500, "NORECORDFOUND", res);
}

exports.delete = (req, res) => {
    // if (!req.body.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    // psmbrprf.findOne({
    //     where: {
    //         psmbruid: req.body.id
    //     }
    //     , raw: true
    // }).then(async mbr => {
    //     if (mbr) {
    //         // Find User
    //         let user = await psusrprf.findOne({
    //             where: {
    //                 psusrunm: mbr.psmbrphn
    //             }, raw: true
    //         });

    //         psmbrprf.destroy({
    //             where: { id: mbr.id }
    //         }).then(async () => {
    //             common.writeMntLog('psmbrprf', null, null, mbr.psmbruid, 'D', req.user.psusrunm);
    //             if (user) {
    //                 await psusrprf.destryo({
    //                     where: {
    //                         id: user.id
    //                     }
    //                 });
    //                 common.writeMntLog('psusrprf', null, null, user.psusrunm, 'D', req.user.psusrunm);
    //             }
    //             return returnSuccessMessage(req, 200, "RECORDDELETED", res);
    //         }).catch(err => {
    //             console.log(err);
    //             return returnError(req, 500, "UNEXPECTEDERROR", res);
    //         });
    //     } else return returnError(req, 500, "NORECORDFOUND", res);
    // }).catch(err => {
    //     console.log(err);
    //     return returnError(req, 500, "UNEXPECTEDERROR", res);
    // });
}

exports.create_step1 = async (req, res) => {
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    //Validation
    let error_ind = false;
    let errors = {};

    if (!req.body.veh_no || _.isEmpty(req.body.veh_no)) {
        req.body.veh_no = "NA";
    }

    if (!req.body.veh_usage || _.isEmpty(req.body.veh_usage)) {
        error_ind = true;
        errors.veh_usage = "FIELDISREQUIRED"
    }

    if (!req.body.veh_nvic || _.isEmpty(req.body.veh_nvic)) {
        error_ind = true;
        errors.veh_nvic = "FIELDISREQUIRED"
    }

    if (!req.body.veh_cc || _.isEmpty(req.body.veh_cc)) {
        error_ind = true;
        errors.veh_cc = "FIELDISREQUIRED"
    }

    if (!req.body.veh_engine_no || _.isEmpty(req.body.veh_engine_no)) {
        error_ind = true;
        errors.veh_engine_no = "FIELDISREQUIRED"
    }

    if (!req.body.veh_chasis_no || _.isEmpty(req.body.veh_chasis_no)) {
        error_ind = true;
        errors.veh_chasis_no = "FIELDISREQUIRED"
    }

    if (!req.body.veh_make || _.isEmpty(req.body.veh_make)) {
        error_ind = true;
        errors.veh_make = "FIELDISREQUIRED"
    }

    if (!req.body.veh_model || _.isEmpty(req.body.veh_model)) {
        error_ind = true;
        errors.veh_model = "FIELDISREQUIRED"
    }

    if (!req.body.veh_variant || _.isEmpty(req.body.veh_variant)) {
        error_ind = true;
        errors.veh_variant = "FIELDISREQUIRED"
    }

    if (!req.body.veh_year || _.isEmpty(req.body.veh_year)) {
        error_ind = true;
        errors.veh_year = "FIELDISREQUIRED"
    }

    if (req.body.ncd_transfer && req.body.ncd_transfer == "Y") {
        if (!req.body.prev_veh_no || _.isEmpty(req.body.prev_veh_no)) {
            error_ind = true;
            errors.prev_veh_no = "FIELDISREQUIRED"
        }
        // if (!req.body.pre_veh_ins || _.isEmpty(req.body.prev_veh_ins)) {
        //     error_ind = true;
        //     errors.prev_veh_ins = "FIELDISREQUIRED"
        // }
    }

    if (error_ind) return returnError(req, 400, errors, res);

    // 1. Trigger to check Vehicle Existence
    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    // let exist = await common.postAPI(process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url, { veh_reg_no: req.body.veh_no }, headers_i2go, req.user.psusrunm, "C");
    // console.log("Exists", exist);
    let exist = await psmbrveh.findOne({
        where: {
            psvehchn: req.body.veh_chasis_no
        }, raw: true
    });
    if (exist) return returnError(req, 400, { veh_no: "RECORDEXISTS" }, res);
    else {
        // 2. Format Creation Body to i2go
        const body_create = {
            "name": req.body.veh_chasis_no,
            "amount": 0,
            "number": "",
            "attributes": [
                {
                    "key": "reason",
                    "key_display": "Reason",
                    "value": "New",
                    "value_display": "New"
                },
                {
                    "key": "vehicle_registration_number",
                    "key_display": "Vehicle Registration Number",
                    "value": req.body.veh_no,
                    "value_display": req.body.veh_no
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
                    "value": req.body.veh_nvic,
                    "value_display": req.body.veh_nvic
                },
                {
                    "key": "cubic_capacity",
                    "key_display": "Unit of Measure (Cubic Capacity)",
                    "value": req.body.veh_cc,
                    "value_display": req.body.veh_cc
                },
                {
                    "key": "engine_number",
                    "key_display": "Engine Number",
                    "value": req.body.veh_engine_no,
                    "value_display": req.body.veh_engine_no
                },
                {
                    "key": "chassis_number",
                    "key_display": "Chassis Number",
                    "value": req.body.veh_chasis_no,
                    "value_display": req.body.veh_chasis_no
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
                    "value": req.body.veh_make + " " + req.body.veh_model + " " + req.body.veh_year,
                    "value_display": req.body.veh_make + " " + req.body.veh_model + " " + req.body.veh_year,
                },
                {
                    "key": "body_type",
                    "key_display": "Body Type",
                    "value": req.body.veh_bdy_type,
                    "value_display": req.body.veh_bdy_type
                },
                {
                    "key": "has_previous_ncd",
                    "key_display": "Do you have NCD transfer?",
                    "value": req.body.ncd_transfer == "Y" ? true : false,
                    "value_display": req.body.ncd_transfer == "Y" ? "YES" : "N",
                }
            ]
        }

        if (req.body.ncd_transfer == "Y") {
            body_create.attributes.push({
                "key": "previous_vehicle_registration_number",
                "value": req.body.prev_veh_no,
                "key_display": "Previous Vehicle Registration Number",
                "value_display": req.body.prev_veh_no
            })
        }

        // 3. Trigger Creation to i2go
        await common.postAPI(process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_add.url, body_create, headers_i2go, req.user.psusrunm, "C").then(async (resp) => {
            let vehicle_id = resp.self.id;

            const t = await connection.sequelize.transaction();
            // 4. Create Local Vehicle
            const exist_veh = await psmbrveh.findOne({
                where: {
                    psmbruid: req.user.psmbruid,
                    psmbrpid: req.user.psmbrpid
                }, raw: true
            });

            // 5. Create incomplete order
            const body_incomplete = {
                "product": process.env.I2GO_BASE_URL + "/api/v3/product-service/products/" + i2goConfig.i2go_key.product_id + "/",
                "productPlan": process.env.I2GO_BASE_URL + "/api/v3/product-service/plans/" + i2goConfig.i2go_key.product_plan_id + "/",
                "holder": process.env.I2GO_BASE_URL + "/api/v3/business-partner-service/business-partners/" + req.user.psmbrpid + "/",
                "policyTerm": "Yearly",
                "paymentScheme": "Yearly",
                "recurrenceScheme": "Yearly",
                "progress": 20,
                "items": [
                    vehicle_id
                ]
            }

            await common.postAPI(process.env.I2GO_BASE_URL + i2goConfig.i2go_incomplete_add.url, body_incomplete, headers_i2go, req.user.psusrunm, "C").then(async (resp2) => {
                // 6. Check User Information
                let bp_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_getUser.url;
                bp_path = bp_path.replace("{{user}}", req.user.psmbrpid);
                let bp = await common.getAPI(bp_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
                    // console.log("Get Customer Information Error", err);
                    console.log("Get Customer Information Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return "";
                });

                await psmbrveh.create({
                    psmbruid: req.user.psmbruid,
                    psmbrpid: req.user.psmbrpid,
                    psvehchn: req.body.veh_chasis_no,
                    psmbrvid: vehicle_id,
                    psmbriid: resp2.self.id,
                    psvehvrf: bp && bp != "" ? "Y" : "N",
                    psvehfav: exist_veh ? "N" : "Y",
                    psvehrat: "N"
                }, { transaction: t }).catch(async err => {
                    console.log("Create Local Vehicle Error", err)
                    await t.rollback();
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });

                await t.commit();

                let id_type = "";
                let id_number = "";
                if (bp != "") {
                    id_type = bp.idType;
                    id_number = bp.idNumber;
                }

                return returnSuccess(200, { vehicle_id: vehicle_id, customer: { id_type, id_number, prompt_info: id_type == "" || id_number == "" ? true : false } }, res);
            }).catch(async err => {
                // console.log("Create Incomplete Order Error", err && err.response ? err.response : err);
                console.log("Create Incomplete Order Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
                // throw err;
            });
        }).catch(err => {
            // console.log("Trigger i2go Error", err.response.data);
            console.log("Trigger i2go Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
}

exports.create_step2 = async (req, res) => {
    let vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";
    if (!vehicle_id || _.isEmpty(vehicle_id)) return returnError(req, 400, { vehicle_id: "FIELDISREQUIRED" }, res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbruid: req.user.psmbruid,
            psmbrvid: vehicle_id
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        // Get Vehicle Information (i2go)
        let get_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
        get_vehicle_path = get_vehicle_path.replace("{{vehicle}}", vehicle_id);
        let vehicle_i2go = await common.getAPI(get_vehicle_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
            // console.log("Get Vehicle Error", res);
            console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!vehicle_i2go) return returnError(req, 500, "NORECORDFOUND", res);

        if (vehicle.psvehvrf != "Y") {
            // 1. Update Personal Information
            let id_type = req.body.id_type ? req.body.id_type : "";
            let id_number = req.body.id_number ? req.body.id_number : "";

            // Validate Inputs
            if (!id_type || _.isEmpty(id_type)) return returnError(req, 400, { id_type: "FIELDISREQUIRED" }, res);
            if (!id_number || _.isEmpty(id_number)) return returnError(req, 400, { id_number: "FIELDISREQUIRED" }, res);

            // Get Business Partner
            let get_bp_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_getUser.url;
            // get_bp_path = get_bp_path.replace("{{user}}", req.user.psmbrpid);
            let bp_i2go = await common.getAPI(get_bp_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
                // console.log("Get BP Error", err);
                console.log("Get BP Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });
            if (!bp_i2go) return returnError(req, 500, "NORECORDFOUND", res);

            let body_patch_bp = bp_i2go.attributes;
            body_patch_bp.push({
                idType: id_type
            });
            body_patch_bp.push({
                idNumber: id_number
            });

            // 2. Call Patch Business Partner
            let bp_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_patchUser.url;
            bp_path = bp_path.replace("{{user}}", req.user.psmbrpid);
            let err_ind = false;
            await common.postAPI(path, body_patch_bp, headers_i2go, req.user.psusrunm, "C", "A").then(async () => {
                await psmbrveh.update({
                    psvehvrf: "Y"
                }, {
                    where: {
                        id: vehicle.id
                    }
                })
            }).catch(err => {
                // console.log("Update Business Partner Error", err);
                console.log("Update Business Partner Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                err_ind = true;
            });
            if (err_ind) return returnError(req, 500, "UNEXPECTEDERROR", res);
        }

        // 3. Update Vehicle Postcode Information
        let postcode_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_choice_postCode.url;
        postcode_path = postcode_path.replace("{{postCode}}", req.body.postcode);

        let error_ind = false;
        let postcode_information = await common.getAPI(postcode_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
            // console.log("Get Postcode Error", err);
            console.log("Get Postcode Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            error_ind = true;
            return "";
        });
        if (error_ind || postcode_information.length < 1) return returnError(req, 400, { postcode: "INVALIDDATAVALUE" }, res);
        else {
            // 4. Patch Vehicle Information
            let patch_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_upd.url;
            patch_vehicle_path = patch_vehicle_path.replace("{{vehicle}}", vehicle_id);
            let error_ind = false;
            let body_patch_vehicle = vehicle_i2go.attributes;
            body_patch_vehicle.push({
                "key": "region",
                "key_display": "Region",
                "value": postcode_information[0].value.region,
                "value_display": postcode_information[0].value.region
            });
            body_patch_vehicle.push({
                "key": "vehicle_used_location_postcode",
                "key_display": "Vehicle Used Location Postcode",
                "value": req.body.postcode,
                "value_display": req.body.postcode
            });
            body_patch_vehicle.push({
                "key": "city",
                "key_display": "City",
                "value": postcode_information[0].value.city,
                "value_display": postcode_information[0].value.city
            });
            body_patch_vehicle.push({
                "key": "state",
                "key_display": "State",
                "value": postcode_information[0].value.state,
                "value_display": postcode_information[0].value.state
            });

            // Format Additional Perils
            let additional_items = await additional_perils(headers_i2go, req.user.psusrunm).catch(err => {
                // console.log("Patch Vehicle Get Additional Perils Error", err);
                console.log("Patch Vehicle Get Additional Perils Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });
            if (additional_items && !_.isEmpty(additional_items)) {
                // Add Additional Perils into Patch Body
                for (var i = 0; i < additional_items.length; i++) {
                    let obj = additional_items[i];
                    if (obj.key != "windscreen") {
                        body_patch_vehicle.push({
                            "key": obj.key,
                            "key_display": obj.name,
                            "value": true,
                            "value_display": "Yes"
                        });
                    } else {
                        body_patch_vehicle.push({
                            "key": obj.key,
                            "key_display": obj.name,
                            "value": true,
                            "value_display": "Yes"
                        });

                        body_patch_vehicle.push({
                            "key": "windscreen_sum_insured",
                            "key_display": "windscreen_sum_insured",
                            "value": "1",
                            "value_display": "1"
                        });

                        body_patch_vehicle.push({
                            "key": "windscreen_claim",
                            "key_display": "Windscreen Claim",
                            "value": "1",
                            "value_display": "1"
                        });
                    }
                }
            }

            await common.postAPI(patch_vehicle_path, { attributes: body_patch_vehicle }, headers_i2go, req.user.psusrunm, "C", "A").catch(err => {
                // console.log("Patch Vehicle Error", err);
                console.log("Patch Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                error_ind = true;
            });
            if (error_ind) return returnError(req, 400, { postcode: "INVALIDDATAVALUE" }, res);
            else return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
        }
    }
}

exports.create_step3 = async (req, res) => {
    let vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";
    if (!vehicle_id || _.isEmpty(vehicle_id)) return returnError(req, 400, { vehicle_id: "FIELDISREQUIRED" }, res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbruid: req.user.psmbruid,
            psmbrvid: vehicle_id
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        // Rate Incomplete Order
        let rate_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_incomplete_rate.url;
        rate_path = rate_path.replace("{{incompleteOrderID}}", vehicle.psmbriid);
        await common.postAPI(rate_path, {
            "checkBusinessRules": false,
            "createNewVersion": false,
            "endorsementNote": false,
            "isMta": false,
            "saveToDb": true,
            "step": 0
        }, headers_i2go, "C", req.user.psmbruid, "U").then(async (resp) => {
            // Update Member Vehicle File
            await psmbrveh.update({
                psvehrat: "Y",
                psvehsts: "R",
                psvehstd: new Date()
            }, {
                where: {
                    id: vehicle.id
                }
            });

            return returnSuccess(200, { order_id: vehicle.psmbriid }, res);
        }).catch(err => {
            // console.log("Rate incomplete order error", err);
            console.log("Rate incomplete order error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
}

exports.get_vehicle_info = async (req, res) => {
    let veh_make = req.query.veh_make ? req.query.veh_make : "";
    let veh_model = req.query.veh_model ? req.query.veh_model : "";
    let veh_year = req.query.veh_year ? req.query.veh_year : "";

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    let get_info_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_information.url;
    get_info_url = get_info_url.replace("{{make}}", veh_make);
    get_info_url = get_info_url.replace("{{model}}", veh_model);
    get_info_url = get_info_url.replace("{{year}}", veh_year);

    let information = await common.getAPI(get_info_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Rate incomplete order error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (!information || _.isEmpty(information)) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        // Get Sum Insured


        return returnSuccess(200, {
            veh_make: information[0].make,
            veh_model: information[0].carSeries,
            veh_variant: information[0].carVariant,
            veh_year: information[0].yearOfMake,
            veh_body_type: information[0].carType,
            veh_nvic: information[0].nvic,
            veh_cc: information[0].extraData.cc,
            veh_style: await body_mapping(information[0].extraData.style),
        })
    }
}

exports.renew_vehicle = async (req, res) => {
    let vehicleId = req.body.vehicle_id ? req.body.vehicle_id : "";
    if (!vehicleId || _.isEmpty(vehicleId)) return returnError(req, 400, { vehicle_id: "FIELDISREQUIRED" }, res);

    // Get Vehicle
    let vehicle = await psmbrveh.findOne({
        where: {
            psmbrvid: vehicleId
        }, raw: true
    });
    if (!vehicle) return returnError(req, 400, { vehicle_id: "NORECORDFOUND" }, res);
    else {
        // Get Vehicle from i2go
        let vehicle_i2go_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_detail.url;
        vehicle_i2go_url = vehicle_i2go_url.replace("{{vehicle}}", vehicleId);
        let vehicle_i2go = await common.getAPI(vehicle_i2go_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Create Incomplete Order Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });

        if (vehicle_i2go && !_.isEmpty(vehicle_i2go)) {
            // Create new Incomplete Order
            // Patch Vehicle to Renewal
            let vehicle_i2go_patch_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;


        }
    }
}

exports.add_gap = async (req, res) => {
    let vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";
    if (!vehicle_id || _.isEmpty(vehicle_id)) return returnError(req, 400, { vehicle_id: "FIELDISREQUIRED" }, res);
    let gap_coverage = req.body.gap_coverage ? req.body.gap_coverage : "";
    if (!gap_coverage || _.isEmpty(gap_coverage)) return returnError(req, 400, { gap_coverage: "FIELDISREQUIRED" }, res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbruid: req.user.psmbruid,
            psmbrvid: vehicle_id
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        // Find Vehicle Information
        let vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_detail.url;
        vehicle_url = vehicle_url.replace("{{vehicle}}", vehicle_id);
        let vehicle = await common.getAPI(vehicle_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            // console.log("Get Vehicle Error", err);
            console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
        else {
            // Update Vehicle Information
            vehicle.attributes.push({
                "key": "guaranteed_asset_protection",
                "key_display": "Guaranteed Asset Protection (GAP)",
                "value": true,
                "value_display": "Yes"
            });
            vehicle.attributes.push({
                "key": "gap_coverage",
                "key_display": "Gap Coverage",
                "value": req.body.gap_coverage,
                "value_display": req.body.gap_coverage
            });

            let update_veh_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
            update_veh_url = update_veh_url.replace("{{vehicle}}", vehicle_id);
            await common.postAPI(update_veh_url, { attributes: vehicle.attributes }, headers_i2go, req.user.psmbruid, "C", "A").then(() => {
                return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
            }).catch(err => {
                console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return returnError(req, 500, "UNEXPECTEDERROR", err);
            })
        }
    }
}

exports.pay_later = async (req, res) => {
    let order_id = req.body.order_id ? req.body.order_id : "";
    if (!order_id || _.isEmpty(order_id)) return returnError(req, 400, { order_id: "FIELDISREQUIRED" }, res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbruid: req.user.psmbruid,
            psmbriid: order_id
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        // Get Incomplete Order
        let incomplete_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
        incomplete_url = incomplete_url.replace('{{incompleteOrderID}}', order_id);
        let quotation = await common.getAPI(incomplete_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Quotation error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!quotation || _.isEmpty(quotation)) return returnError(req, 500, "NORECORDFOUND", res);
        else {
            let today = new Date();
            let today_formatted = today.getFullYear() + "-" + _.padStart(today.getMonth() + 1, 2, '0') + "-" + _.padStart(today.getDate(), 2, '0');

            let body_paylater = {
                "incompleteOrder": incomplete_url,
                "paymentDate": today_formatted,
                "startDate": today_formatted,
                "paymentOption": "Others",
                "addTask": false,
                "sendEmail": false
            }

            await common.postAPI(
                process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_pay_later.url,
                body_paylater,
                headers_i2go,
                req.user.psmbruid, "C").then(async (resp) => {
                    // Find Policy
                    let policy = "";
                    if (resp && resp.links) {
                        for (var i = 0; i < resp.links.length; i++) {
                            let obj = resp.links[i];
                            if (obj.rel == "policies") {
                                // Get Policy
                                await common.getAPI(obj.href, {}, headers_i2go, req.user.psmbruid, "C").then(resp2 => {
                                    if (resp2) policy = resp2.self.id;
                                    else policy = "";
                                }).catch(err => {
                                    console.log("Get Policy error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                                    policy = "";
                                });
                                break;
                            }
                        }
                    }
                    if (policy) {
                        // Update Policy Number in Member Vehicle
                        await psmbrveh.update({
                            psvehpol: policy
                        }, {
                            where: {
                                id: vehicle.id
                            }
                        }).catch(err => {
                            console.log("Update Member Vehicle Error", err);
                        });

                        return returnSuccess(200, { policy_id: policy }, res);
                    }
                    else return returnSuccessMessage(req, 200, "POLICYACTIVATED", res);
                }).catch(err => {
                    console.log("Pay Later error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                })
        }
    }
}

exports.add_maindriver = async (req, res) => {
    let vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";
    if (!vehicle_id || _.isEmpty(vehicle_id)) return returnError(req, 400, { vehicle_id: "FIELDISREQUIRED" }, res);

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbruid: req.user.psmbruid,
            psmbrvid: vehicle_id
        }, raw: true
    });
    if (!vehicle || _.isEmpty(vehicle.psvehpol)) {
        console.log("psmbrveh not found");
        return returnError(req, 500, "NORECORDFOUND", res);
    }

    let name = req.body.fullName ? req.body.fullName : "";
    let phone = req.body.phone ? req.body.phone : "";
    let driverInd = req.body.driver_ind ? req.body.driver_ind : "N";

    if (driverInd == "Y") {
        let err_ind = false;
        let errors = {};
        if (!name || _.isEmpty(name)) {
            err_ind = true;
            errors.name = "FIELDISREQUIRED"
        }

        if (!phone || _.isEmpty(phone)) {
            err_ind = true;
            errors.phone = "FIELDISREQUIRED"
        }
        if (err_ind) return returnError(req, 400, errors, res);
    }

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    // Get Policy Information
    let policy_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_detail.url;
    policy_url = policy_url.replace("{{policyID}}", vehicle.psvehpol);
    let policy = await common.getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Get Policy error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (policy && !_.isEmpty(policy)) {
        // Add Main Driver 
        let md_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_regUser.url;
        let body_md = {};
        if (driverInd == 'Y') {
            body_md = {
                "fullName": name,
                // "email": "soowailie.csc@gmail.com",
                "phoneNumber": phone,
                "gender": "Male",
                "maritalStatus": "Single",
                "dob": "1990-01-01",
                "duplicateCheck": true,
                "duplicateCheckFields": [
                    "phone_number"
                ],
                "incrementEmail": false
            }

            let main_driver = await common.postAPI(md_url, body_md, headers_i2go, req.user.psmbruid, "C").catch(err => {
                console.log("Main Driver API error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });
            if (!main_driver || _.isEmpty(main_driver)) return returnError(req, 500, "UNEXPECTEDERROR", res);
            else {
                if (main_driver.message == "User Fetched!") {
                    // Assign to Other Limau User
                    let md = await psmbrprf.findOne({
                        where: {
                            psmbrpid: main_driver.data.self.id
                        }, raw: true
                    });

                    if (md) {
                        if (md.psmbrsts != "A") return returnError(req, 500, "INVALIDUSER", res);
                        // Check if Have Previously Pending request
                        let previous = await psmbrrqt.findOne({
                            where: {
                                psmbruid: md.psmbruid,
                                psrqttyp: "AD",
                                psrqtmbr: req.user.psmbruid,
                                psrqtkey: vehicle_id
                            }, raw: true
                        });
                        let resend = false;
                        if (previous && previous.psrqtaut == "PEN") resend = true;
                        await common.writeRequestToMember(req.user.psmbruid, md, {
                            type: "AD",
                            remark: "",
                            key: vehicle_id,
                            ref: resend ? previous.psnotref : ""
                        }, md.psmbrpln, resend).catch(err => {
                            console.log("Write Request Error", err);
                            return returnError(req, 500, err, res);
                        });
                        return returnSuccess(200, "REQUESTSENT", res);
                    } else {
                        console.log("Main Driver Not Found????");
                        return returnError(req, 500, "UNEXPECTEDERROR", res);
                    }
                } else {
                    // New User - Write to Main Driver Temporary File
                    await psmbrvmd.create({
                        psmbrpid: main_driver.data.self.id,
                        psmbrpwd: main_driver.data.password,
                        psmbrphn: phone
                    }).then(async () => {
                        // Connect BP to Policy
                        let body_relation = {
                            "policyVersion": policy.versions[0].id,
                            "linkTo": main_driver.data.self.id
                        }

                        await common.postAPI(
                            process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_add.url,
                            body_relation, headers_i2go,
                            req.user.psmbruid, "C").catch(err => {
                                console.log("Create Relationship error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                                return returnError(req, 500, "UNEXPECTEDERROR", res);
                            })

                        // Format Vehicle File Main Driver & Purchaser
                        let mbrveh_option = {
                            psmdruid: main_driver.data.self.id
                        }
                        // Get Policy Relation ID - Purchaser
                        let relation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
                        relation_url = relation_url.replace("{{RELATION}}", "PURCH");
                        let relation = await common.getAPI(relation_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
                            console.log("Get Relationship ID error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                            return "";
                        });

                        if (relation && !_.isEmpty(relation)) {
                            // Patch Purchaser Relation into the Policy
                            body_relation = {
                                "policyVersion": policy.versions[0].id,
                                "businessPartner": req.user.psmbrpid,
                                "linkedBusinessPartner": req.user.psmbrpid,
                                "relationshipType": relation[0].self.id
                            }

                            await common.postAPI(
                                process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_add_relation.url,
                                body_relation, headers_i2go, req.user.psmbruid, "C").catch(err => {
                                    console.log("Create Relationship (Purchaser) error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                                });

                            mbrveh_option.pspsruid = req.user.psmbrpid;
                        }

                        await psmbrveh.update({
                            mbrveh_option
                        }, {
                            where: {
                                id: vehicle.id
                            }
                        });

                        return returnSuccessMessage(req, 200, "RECORDUPDATED", res);

                    }).catch(err => {
                        console.log("Create MD Temp Error", err);
                        return returnError(req, 500, "UNEXPECTEDERROR", res);
                    });
                }
            }
        } else {
            // Connect BP to Policy
            let body_relation = {
                "policyVersion": policy.versions[0].id,
                "linkTo": member.psmbrpid
            }

            await common.postAPI(
                process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_add.url,
                body_relation, headers_i2go,
                req.user.psmbruid, "C").catch(err => {
                    console.log("Create Relationship error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });

            // Check if Require to Create Damoov Account
            if (member && _.isEmpty(member.psmbrdid)) {
                // Create Damoov Account for that psmbrdid
                let psmbrdid = await common.createDamoovAccount(member);
                if (psmbrdid && !_.isEmpty(psmbrdid)) {
                    psmbrprf.update({
                        psmbrdid: psmbrdid
                    }, {
                        where: {
                            id: member.id
                        }
                    })
                }
            }

            // Update Main Driver of the Vehicle
            await psmbrveh.update({
                psmdruid: member.psmbrpid
            }, {
                where: {
                    id: vehicle.id
                }
            });

            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
        }
    } else return returnError(req, 500, "NORECORDFOUND", res);
}

exports.add_maindriver_only = async (req, res) => {
    let vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";
    if (!vehicle_id || _.isEmpty(vehicle_id)) return returnError(req, 400, { vehicle_id: "FIELDISREQUIRED" }, res);

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbruid: req.user.psmbruid,
            psmbrvid: vehicle_id
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
    else if (_.isEmpty(vehicle.psvehpol)) return returnError(req, 500, "POLICYNOTFOUND", res);

    let name = req.body.fullName ? req.body.fullName : "";
    let phone = req.body.phone ? req.body.phone : "";

    let err_ind = false;
    let errors = {};
    if (!name || _.isEmpty(name)) {
        err_ind = true;
        errors.name = "FIELDISREQUIRED"
    }

    if (!phone || _.isEmpty(phone)) {
        err_ind = true;
        errors.phone = "FIELDISREQUIRED"
    }
    if (err_ind) return returnError(req, 400, errors, res);


    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    // Get Policy Information
    let policy_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_detail.url;
    policy_url = policy_url.replace("{{policyID}}", vehicle.psvehpol);
    let policy = await common.getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Get Policy error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (policy && !_.isEmpty(policy)) {
        // Add Main Driver 
        let md_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_regUser.url;
        let body_md = {
            "fullName": name,
            // "email": "soowailie.csc@gmail.com",
            "phoneNumber": phone,
            "gender": "Male",
            "maritalStatus": "Single",
            "dob": "1990-01-01",
            "duplicateCheck": true,
            "duplicateCheckFields": [
                "phone_number"
            ],
            "incrementEmail": false
        }
        let main_driver = await common.postAPI(md_url, body_md, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Main Driver API error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!main_driver || _.isEmpty(main_driver)) return returnError(req, 500, "UNEXPECTEDERROR", res);
        else {
            if (main_driver.message == "User Fetched!") {
                // Existing User
                if (main_driver.data.self.id == member.psmbrpid) {
                    // Assign to Self
                    // Connect BP to Policy
                    let body_relation = {
                        "policyVersion": policy.versions[0].id,
                        "linkTo": req.user.psmbrpid
                    }

                    await common.postAPI(
                        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_add.url,
                        body_relation, headers_i2go,
                        req.user.psmbruid, "C").catch(err => {
                            console.log("Create Relationship error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                        })

                    // Check if Require to Create Damoov Account
                    if (member && _.isEmpty(member.psmbrdid)) {
                        // Create Damoov Account for that psmbrdid
                        let psmbrdid = await common.createDamoovAccount(member);
                        if (psmbrdid && !_.isEmpty(psmbrdid)) {
                            psmbrprf.update({
                                psmbrdid: psmbrdid
                            }, {
                                where: {
                                    id: member.id
                                }
                            })
                        }
                    }
                    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
                } else if (main_driver.data.self.id == member.psmdruid) {
                    return returnError(req, 500, "EXISTINGMD", res);
                } else {
                    // Assign to Other Limau User
                    let md = await psmbrprf.findOne({
                        where: {
                            psmbrpid: main_driver.data.self.id
                        }, raw: true
                    });

                    if (md) {
                        if (md.psmbrsts != "A") return returnError(req, 500, "INVALIDUSER", res);

                        // Check if Have Previously Pending request
                        let previous = await psmbrrqt.findOne({
                            where: {
                                psmbruid: md.psmbruid,
                                psrqttyp: "AD",
                                psrqtmbr: req.user.psmbruid,
                                psrqtkey: vehicle_id
                            }, raw: true
                        });
                        let resend = false;
                        if (previous && previous.psrqtaut == "PEN") resend = true;

                        await common.writeRequestToMember(req.user.psmbruid, md, {
                            type: "AD",
                            remark: "",
                            key: vehicle_id,
                            ref: resend ? previous.psnotref : "",
                            veh_no: vehicle.psvehcpl && !_.isEmpty(vehicle.psvehcpl) ? vehicle.psvehcpl : vehicle.psvehchn
                        }, md.psmbrpln, resend, req.user.psmbruid).then(() => {
                            return returnSuccess(200, "REQUESTSENT", res);
                        }).catch(err => {
                            console.log("Write Request Error", err);
                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                        });
                    } else {
                        console.log("Main Driver Not Found????");
                        return returnError(req, 500, "UNEXPECTEDERROR", res);
                    }
                    // return returnError(req, 500, "METHODUNAVAILABLE", res);
                }
            } else {
                // New User - Write to Main Driver Temporary File
                await psmbrvmd.create({
                    psmbrpid: main_driver.data.self.id,
                    psmbrpwd: main_driver.data.password,
                    psmbrphn: phone
                }).then(async () => {
                    // Connect BP to Policy
                    let body_relation = {
                        "policyVersion": policy.versions[0].id,
                        "linkTo": main_driver.data.self.id
                    }

                    await common.postAPI(
                        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_add.url,
                        body_relation, headers_i2go,
                        req.user.psmbruid, "C").catch(err => {
                            console.log("Create Relationship error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                        })

                    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);

                }).catch(err => {
                    console.log("Create MD Temp Error", err);
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
            }
        }

    } else return returnError(req, 500, "POLICYNOTFOUND", res);
}

exports.list_drivers = async (req, res) => {
    let vehicle_id = req.query.vehicle_id ? req.query.vehicle_id : "";
    if (!vehicle_id || _.isEmpty(vehicle_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbrvid: vehicle_id
        }, raw: true
    });
    if (!vehicle) return returnSuccess(200, [], res);
    else {
        let member = await psmbrprf.findOne({
            where: {
                psmbruid: req.user.psmbruid
            }, raw: true
        });
        if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

        const headers_i2go = {
            "Content-Type": 'application/json',
            "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
        }

        // Check Vehicle Incomplete Order
        let order_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
        order_url = order_url.replace("{{incompleteOrderID}}", vehicle.psmbriid);
        let order = await common.getAPI(order_url, {}, headers_i2go, req.user.pmsbruid, "C").catch(err => {
            console.log("Get Order Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });

        let drivers = [];
        if (order && !_.isEmpty(order)) {
            // Find Relation ID
            let md_type_id_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
            md_type_id_url = md_type_id_url.replace("{{RELATION}}", "MAINDRV");

            let md_type_id = await common.getAPI(md_type_id_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
                console.log("Get MD Relation ID error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });

            if (md_type_id && md_type_id != "") {
                md_type_id = md_type_id[0];

                // Get Main Drivers
                let md_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_list.url;
                md_url = md_url.replace("{{versionID}}", order.policyVersion.id);
                md_url = md_url.replace("{{relationID}}", md_type_id.self.id);

                let md = await common.getAPI(md_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
                    console.log("Get MD Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return "";
                });
                if (md && md != "") {
                    md = md[0];
                    drivers.push({
                        name: md.linkedBusinessPartner.fullName,
                        id: md.self.id,
                        phone_number: md.linkedBusinessPartner.phoneMobile,
                        main_driver: "Y"
                    });
                }
            }

            let ad_type_id_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
            ad_type_id_url = ad_type_id_url.replace("{{RELATION}}", "ADDRV");

            let ad_type_id = await common.getAPI(ad_type_id_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
                console.log("Get AD Relation ID error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            })
            if (ad_type_id && ad_type_id != "") {
                ad_type_id = ad_type_id[0];

                // Get Additional Drivers
                let ad_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_list.url;
                ad_url = ad_url.replace("{{versionID}}", order.policyVersion.id);
                ad_url = ad_url.replace("{{relationID}}", ad_type_id.self.id);

                let ad = await common.getAPI(ad_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
                    console.log("Get AD Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return "";
                });
                if (ad && ad != "") {
                    for (var i = 0; i < ad.length; i++) {
                        drivers.push({
                            name: ad[i].linkedBusinessPartner.fullName,
                            id: ad[i].self.id,
                            phone_number: ad[i].linkedBusinessPartner.phoneMobile,
                            main_driver: "N"
                        });
                    }
                }
            }
            return returnSuccess(200, drivers, res);
        } else return returnSuccess(200, [], res);
    }
}

exports.change_driver = async (req, res) => {
    let vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";
    if (!vehicle_id || _.isEmpty(vehicle_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    let driver_id = req.body.driver_id ? req.body.driver_id : "";
    if (!driver_id || _.isEmpty(driver_id)) return returnError(req, 400, { driver_id: "FIELDISREQUIRED" }, res);

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbrvid: vehicle_id
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
    else if (vehicle && _.isEmpty(vehicle.psvehpol)) return returnError(req, 500, "POLICYNOTFOUND", res);
    else if (vehicle && vehicle.psmdruid == req.user.psmbrpid) return returnError(req, 500, "ASSIGNUNAVAILABLE", res);
    else {
        let member = await psmbrprf.findOne({
            where: {
                psmbruid: req.user.psmbruid
            }, raw: true
        });
        if (!member) {
            console.log("Member Not Found");
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        }
        const headers_i2go = {
            "Content-Type": 'application/json',
            "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
        }

        // Get Policy Information
        let policy_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_detail.url;
        policy_url = policy_url.replace("{{policyID}}", vehicle.psvehpol);
        let policy = await common.getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Policy error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });

        if (!policy || policy == "") return returnError(req, 500, "POLICYNOTFOUND", res);

        // Get Policy Relation ID - Purchaser
        let relation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
        relation_url = relation_url.replace("{{RELATION}}", "MAINDRV");
        let relation = await common.getAPI(relation_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Relationship ID error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });

        let patch_driver_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_upd.url;
        patch_driver_url = patch_driver_url.replace("{{policyPartnerRelationID}}", policy.versions[0].id);

        if (relation && !_.isEmpty(relation)) {
            // Patch Main Driver Relation
            let body_relation = {
                "relationshipType": relation[0].self.id
            }

            await common.postAPI(
                patch_driver_url,
                body_relation, headers_i2go, req.user.psmbruid, "C", "A").catch(err => {
                    console.log("Patch Relationship (Main Driver) error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });

            await psmbrveh.update({
                psmdruid: driver_id
            }, {
                where: {
                    id: vehicle.id
                }
            });
        }

        relation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
        relation_url = relation_url.replace("{{RELATION}}", "ADDRV");
        relation = await common.getAPI(relation_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Relationship ID error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });

        if (relation && !_.isEmpty(relation)) {
            let body_relation = {
                relationshipType: relation[0].self.id
            };

            await common.postAPI(
                process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_upd.url,
                body_relation, headers_i2go, req.user.psmbruid, "C", "A").catch(err => {
                    console.log("Patch Relationship (Additional Driver) error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
        }
        return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    }
}

exports.remove_driver = async (req, res) => {
    let vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";
    if (!vehicle_id || _.isEmpty(vehicle_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    let driver_id = req.body.driver_id ? req.body.driver_id : "";
    if (!driver_id || _.isEmpty(driver_id)) return returnError(req, 400, { driver_id: "FIELDISREQUIRED" }, res);

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbrvid: vehicle_id
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
    else if (vehicle && (vehicle.psmdruid == req.user.psmbrpid)) return returnError(req, 500, "MDCANTREMOVE", res);
    else {
        let member = await psmbrprf.findOne({
            where: {
                psmbruid: req.user.psmbruid
            }, raw: true
        });
        if (!member) {
            console.log("Member Not Found");
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        }
        const headers_i2go = {
            "Content-Type": 'application/json',
            "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
        }

        // Get Policy Information
        // let policy_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_detail.url;
        // policy_url = policy_url.replace("{{policyID}}", vehicle.psvehpol);
        // let policy = await common.getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        //     console.log("Get Policy error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        //     return "";
        // });

        // if (!policy || policy == "") return returnError(req, 500, "POLICYNOTFOUND", res);
        let remove_driver_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_del.url;
        remove_driver_url.replace("{{policyPartnerRelationID}}", driver_id)
        await common.postAPI(
            remove_driver_url,
            {}, headers_i2go,
            req.user.psmbruid, "C", "D").catch(err => {
                console.log("Create Relationship error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });

        return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    }
}

exports.get_additional = async (req, res) => {
    let gap_ind = req.query.gap_ind ? req.query.gap_ind : false;
    let all_ind = req.query.all_ind ? req.query.all_ind : false;

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    let additional = await additional_perils(headers_i2go, req.user.psusrunm, gap_ind, all_ind).catch(err => {
        // console.log("Get Additional Perils (Request) Error", err);
        console.log("Get Additional Perils (Request) Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (additional && !_.isEmpty(additional)) return returnSuccess(200, additional, res);
    else return returnSuccess(200, [], res);
}

exports.search_vehicle = async (req, res) => {
    let veh_no = req.body.veh_no ? req.body.veh_no : "";
    let validate_ncd = req.body.validate_ncd ? req.body.validate_ncd : "N";
    let version_id = req.body.version_id ? req.body.version_id : "";
    let old_car_reg = req.body.old_car_reg ? req.body.old_car_reg : "";

    if (!veh_no || _.isEmpty(veh_no)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }
    let validate_ncd_response = {};
    if (validate_ncd == 'Y') {
        // Search Policy
        let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, true, false, req.user.psmbruid).catch(err => {
            return "";
        });

        if (policy_information) {
            // To Get Policy Holder ID Number
            let policy_holder_id = policy_information && policy_information.policy.holder.id;
            if (!policy_holder_id || _.isEmpty('' + policy_holder_id)) validate_ncd_response = {};
            else {
                let bp_information = await vehicle_common.get_bp_information(headers_i2go, policy_holder_id, req.user.psmbruid, true).catch(err => {
                    return "";
                });
                if (!bp_information || _.isEmpty('' + bp_information)) validate_ncd_response = {};
                else {
                    let cust_id_number = bp_information.idNumber;

                    // To Get Vehicle Car Plate Number & Chassis Number
                    let veh_no = await vehicle_common.getVehicle_field(policy_information.vehicle.attributes, "vehicle_registration_number");
                    if (!veh_no || _.isEmpty('' + veh_no)) validate_ncd_response = {};
                    let veh_chassis = await vehicle_common.getVehicle_field(policy_information.vehicle.attributes, "chassis_number");

                    // Search ISM for NCD Information
                    let get_ncd_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_ncd_information.url;
                    let get_ncd_body = {
                        "ins_code": 450,
                        "ref_no": "ENQ01",
                        "doctype": "ENQ", // Static
                        "pre_veh_no": old_car_reg ? old_car_reg : veh_no, // From SJ
                        "id_no_1": cust_id_number, // From SJ
                        "cover_type": "3",
                        "veh_class": "02",
                        "veh_used": "1",
                        "cur_veh_no": veh_no && !_.isEmpty(veh_no) ? veh_no : "NA", // From SJ
                        "cur_chassis_no": veh_chassis && !_.isEmpty('' + veh_chassis) ? veh_chassis : new Date().getTime()// From SJ
                    }
                    let ncd_information = await common.postAPI(get_ncd_url, get_ncd_body, headers_i2go, req.user.psmbruid, "C").catch(err => {
                        console.log("Get Customer Information Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                        if (err.data?.respCode == '008') return '008';
                        else {
                            err_message = err && err.response ? err.response.data ? err.response.data : err.response : err;
                            err_message = JSON.stringify(err_message);
                            validate_ncd_response = {};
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

                        let today = new Date();
                        today.setHours(0, 0, 0, 0);
                        let date = new Date(ncd_next_effective_date);
                        date.setHours(0, 0, 0, 0);
                        let ncd_valid = today >= date ? "Y" : "N";

                        validate_ncd_response = {
                            next_effective_date: ncd_next_effective_date,
                            ncd_percentage: ncd_percentage,
                            ncd_validity: ncd_valid
                        }
                    } else validate_ncd_response = {};
                }
            }
        } else validate_ncd_response = {};
    }

    // Find Existing Limau Vehicle
    let vehicle = await psmbrveh.findOne({
        where: {
            psmbruid: req.user.psmbruid,
            psvehcpl: veh_no
        }, raw: true
    });
    if (vehicle) {
        // Get Vehicle Details from i2go
        let vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_detail.url;
        vehicle_url = vehicle_url.replace("{{vehicle}}", vehicle.psmbrvid);

        await common.getAPI(vehicle_url, {}, headers_i2go, req.user.psmbruid, "C").then(async resp => {
            let resp_formatted = await vehicle_mapping(resp.attributes);
            if (resp_formatted.veh_nvic && !_.isEmpty(resp_formatted.veh_nvic)) {
                if (resp_formatted.veh_nvic.indexOf("|") > -1) {
                    resp_formatted.veh_nvic = resp_formatted.veh_nvic.split("|")[0];
                }
            }
            if (resp_formatted && !_.isEmpty(resp_formatted)) {
                return returnSuccess(200, {
                    "veh_nvic": resp_formatted.veh_nvic,
                    "veh_no": resp_formatted.veh_no,
                    "veh_make": resp_formatted.veh_make,
                    "veh_model": resp_formatted.veh_model,
                    "veh_year": resp_formatted.veh_year,
                    "veh_cc": resp_formatted.veh_cc,
                    "veh_engine_no": resp_formatted.veh_engine_no,
                    "veh_chasis_no": resp_formatted.veh_chasis_no,
                    "veh_bdy_type": resp_formatted.veh_bdy_type,
                    "veh_description": resp_formatted.veh_make + " " + resp_formatted.veh_model,
                    validate_ncd_response
                }, res);
            } else {
                console.log("resp_formatted", resp_formatted);
                return returnError(req, 500, "NORECORDFOUND", res);
            }
        }).catch(err => {
            console.log("Search Vehicle (i2go) Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        })
    } else {
        // Get from ISM through i2go
        await common.postAPI(
            process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_search.url,
            { veh_reg_no: veh_no },
            headers_i2go, req.user.psmbruid, "C").then(async (resp) => {
                if (resp.data.nvic.indexOf("|") > -1) {
                    resp.data.nvic = resp.data.nvic.split("|")[0];
                }

                // Format Resp
                return returnSuccess(200, {
                    "veh_nvic": resp.data.nvic,
                    "veh_no": resp.data.vehRegNo,
                    "veh_make": resp.data.vehMake,
                    "veh_model": resp.data.vehModel,
                    "veh_year": resp.data.yearOfMake,
                    "veh_cc": resp.data.cubicCapacity,
                    "veh_engine_no": resp.data.engineNo,
                    "veh_chasis_no": resp.data.chassisNo,
                    "veh_bdy_type": resp.data.bodyType,
                    "veh_variant": resp.data.customVariant,
                    validate_ncd_response
                }, res);
            }).catch(err => {
                console.log("Search Vehicle (ISM) Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            })
    }
}

exports.tracking = async (req, res) => {
    let psmbrvid = req.body.vehicle_id ? req.body.vehicle_id : "";
    if (!psmbrvid || _.isEmpty(psmbrvid)) return returnError(req, 400, { vehicle_id: "FIELDISREQUIRED" }, res);

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbruid: req.user.psmbruid,
            psmbrvid: psmbrvid,
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);

    if (vehicle.psvehact == "Y") {
        await psmbrvsc.create({
            psmbrvid: psmbrvid,
            psvscfrd: new Date()
        }).then(async () => {
            await psmbrveh.update({
                psvehact: "N"
            }, {
                where: {
                    id: vehicle.id
                }
            });
            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
        });
    } else {
        let prev_off = await psmbrvsc.findOne({
            where: {
                psmbrvid: psmbrvid
            }, raw: true
        });
        if (prev_off) {
            await psmbrvsc.update({
                psvsctrd: new Date()
            }, {
                where: {
                    id: prev_off.id
                }
            }).then(async () => {
                await psmbrveh.update({
                    psvehact: "Y"
                }, {
                    where: {
                        id: vehicle.id
                    }
                });
                return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
            })
        } else {
            await psmbrveh.update({
                psvehact: "Y"
            }, {
                where: {
                    id: vehicle.id
                }
            });
            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
        }
    }
}

exports.car_ddl = async (req, res) => {
    let make = req.query.make ? req.query.make : "";
    let model = req.query.model ? req.query.model : "";
    let year = req.query.year ? req.query.year : "";

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    let ddl_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_makemodel.url;
    if (make && !_.isEmpty(make)) {
        ddl_url = ddl_url + "?make=" + make;

        if (model && !_.isEmpty(model)) {
            ddl_url = ddl_url + "&family=" + model;

            if (year && !_.isEmpty('' + year)) {
                ddl_url = ddl_url + "&year=" + year;
            }
        }
    }

    let ddl = await common.getAPI(ddl_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Get Car Make Model DDL Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return { makeList: [] };
    });

    return returnSuccess(200, ddl, res);
}

exports.state_ddl = async (req, res) => {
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

    let state = req.query.state ? req.query.state : "";

    let state_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_states.url;
    state_url = state_url.replace("{{STATE}}", state);

    let states = await common.getAPI(state_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
        console.log("Get Car Make Model DDL Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return [];
    });

    return returnSuccess(200, states, res);
}

exports.country_ddl = async (req, res) => {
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

    let country = req.query.country ? req.query.country : "MY";
    let countries = [];
    if (country == "MY") countries.push({
        key: "MY",
        value: "Malaysia"
    })

    return returnSuccess(200, countries, res);
}

exports.postcode = async (req, res) => {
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

    // Validate Postal Code
    let postcode_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_choice_postCode.url;
    postcode_path = postcode_path.replace("{{postCode}}", req.query.postcode);

    let postcode_information = await common.getAPI(postcode_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
        console.log("Get Postcode Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        err_ind = true;
        return "";
    });
    if (postcode_information.length > 0) {
        postcode_information = postcode_information[0];

        return returnSuccess(200, {
            postcode: postcode_information.key,
            city: postcode_information.value.city,
            state: postcode_information.value.state,
            location: postcode_information.value.location,
            region: postcode_information.value.region,
            country: "MY"
        }, res);
    } else {
        return returnError(req, 400, { postcode: "INVALIDDATAVALUE" }, res);
    }
}

exports.car_variant = async (req, res) => {
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    let make = req.query.make ? req.query.make : "";
    let model = req.query.model ? req.query.model : "";
    let year = req.query.year ? req.query.year : "";

    let err_ind = false;
    let errors = {};
    if (!make || _.isEmpty(make)) {
        err_ind = true;
        errors.make = "FIELDISREQUIRED"
    }
    if (!model || _.isEmpty(model)) {
        err_ind = true;
        errors.model = "FIELDISREQUIRED"
    }
    if (!year || _.isEmpty(year)) {
        err_ind = true;
        errors.year = "FIELDISREQUIRED"
    }
    if (err_ind) return returnError(req, 400, errors, res);

    let ddl_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_variant.url;
    ddl_url = ddl_url.replace("{{make}}", make);
    ddl_url = ddl_url.replace("{{model}}", model);
    ddl_url = ddl_url.replace("{{year}}", year);

    let variants = await common.getAPI(ddl_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Get Car Variant DDL Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (_.isEmpty(variants)) return returnSuccess(200, [], res);
    else {
        let newRows = [];
        for (var i = 0; i < variants.length; i++) {
            let obj = variants[i];
            newRows.push({
                make: obj.make,
                model: obj.carSeries,
                variant: obj.variantCustom,
                nvic: obj.nvic,
                // cc: obj.cc,
            })
        }

        return returnSuccess(200, newRows, res);
    }

}

exports.sum_insured = async (req, res) => {
    let nvic = req.query.nvic ? req.query.nvic : "";
    let postCode = req.query.postCode ? req.query.postCode : "";
    if (!nvic || _.isEmpty(nvic)) return returnError(req, 400, { nvic: "FIELDISREQUIRED" }, res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    let sum_insured_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_sum_insured.url;
    sum_insured_url = sum_insured_url.replace("{{nvic}}", nvic);
    sum_insured_url = sum_insured_url.replace("{{postCode}}", postCode);

    let sum_insured = await common.getAPI(sum_insured_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Get Car Sum Insured Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        // return returnError(req, 500, "CONNECTIONERROR", res);
        return { sumInsured: 0.00 }
    });
    return returnSuccess(200, sum_insured, res);
}

exports.get_pg_url = async (req, res) => {
    let order_id = req.body.order_id ? req.body.order_id : "";
    if (!order_id || _.isEmpty(order_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    let order_type = req.body.order_type ? req.body.order_type : "Motor";

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
        "Content-Type": 'application/json',
        "Authorization": 'i2go-id ' + member.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
    }

    // Get Incomplete Order from i2go 
    let order_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
    order_url = order_url.replace("{{incompleteOrderID}}", order_id);
    let order = await common.getAPI(order_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Get Incomplete Order Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (!order || _.isEmpty(order)) {
        console.log("No Record found from i2go");
        return returnError(req, 500, "NORECORDFOUND", res);
    } else {
        if (order_type == 'Recurring') {
            let topup_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_topup.url;
            topup_url = topup_url.replace("{{incompleteOrderID}}", order_id);

            await common.getAPI(topup_url, {}, headers_i2go, member.psmbruid, 'C', true).then((resp) => {
                return returnSuccess(200, resp, res);
            }).catch(err => {
                console.log(
                    "Get Topup Response Error",
                    err && err.response
                        ? err.response.data
                            ? err.response.data
                            : err.response
                        : err
                );
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        } else {
            // Check if need to utilize credits
            let use_credit = false;
            if (order.attributes && order.attributes.length > 0) {
                use_credit = await getVehicle_field(order.attributes, "utilize_credit", false);
                if (!use_credit || _.isEmpty('' + use_credit)) use_credit = false;
            };

            // Check if Applying any Promo Code
            let use_promo = await psmbrprc.findOne({
                where: {
                    psprcqid: order_id,
                    psmbruid: member.psmbruid,
                    psprcrst: "PEN"
                }, raw: true
            });
            let extraData = {
                checkCredits: use_credit
            };
            if (use_promo && use_promo.psprcram && !_.isNaN(parseFloat(use_promo.psprcram)) && parseFloat(use_promo.psprcram) > 0) {
                extraData.voucher = {
                    "amount": parseFloat(use_promo.psprcram),
                    "code": use_promo.psprccde,
                    "reference": use_promo.psprcref
                }
            }

            // Generate PG URL
            let pg_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_pg_url.url;
            let body_i2go = {
                "incompleteOrder": order_id,
                "successUrl": process.env.LIMAU_URL + "/payment/callback?order_id=" + order_id + "&status=success",
                "failUrl": process.env.LIMAU_URL + "/payment/callback?order_id=" + order_id + "&status=failed",
                "extraData": extraData
            }

            await common.postAPI(pg_url, body_i2go, headers_i2go, req.user.psmbruid, "C").then((resp) => {
                return returnSuccess(200, resp, res);
            }).catch(err => {
                console.log("Generate PG URL Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            })
        }
    }
}

exports.complete_payment = async (req, res) => {
    let order_id = req.query.incompleteOrderId ? req.query.incompleteOrderId : "";
    let policy_id = req.query.policyId ? req.query.policyId : "";
    let status = req.query.status ? req.query.status : false;
    let promo_reference = req.query.voucherReference ? req.query.voucherReference : "";
    let credits_reference = req.query.credits_reference ? req.query.credits_reference : "";
    let bp_id = req.query.bpId ? req.query.bpId : "";
    let policy_number = req.query.policyNumber ? req.query.policyNumber : "";
    let payment_type = req.query.paymentType ? req.query.paymentType : "";
    let payment_amount = req.query.paymentAmount ? req.query.paymentAmount : "";

    if (!order_id || _.isEmpty(order_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    if (status) {
        let member = "";
        if (bp_id && !_.isEmpty(bp_id)) {
            member = await psmbrprf.findOne({
                where: {
                    psmbrpid: bp_id
                }, raw: true
            });
            if (!member) return returnError(req, 500, "MEMBERNOTFOUND", res);
            if (promo_reference && !_.isEmpty(promo_reference)) {
                // Check if Promo Code have Usage
                let usage = await psmbrprc.findOne({
                    where: {
                        psmbruid: member.psmbruid,
                        psprcref: promo_reference,
                        psprcqid: order_id,
                        psprcrst: "PEN"
                    }, raw: true, attributes: ['id']
                });
                if (usage) {
                    await psmbrprc.update({
                        psprcrst: "CMP",
                        psprcrsd: new Date()
                    }, {
                        where: {
                            id: usage.id
                        }
                    })
                }
            }

            if (credits_reference && !_.isEmpty(credits_reference)) {
                let reward_member = await psrwdmbr.findOne({
                    where: {
                        psrwluid: bp_id
                    }, raw: true
                });

                // Check if Credits have usage
                let usage = await psrwdrdp.findOne({
                    where: {
                        psrwmuid: reward_member.psrwmuid,
                        psrdpoid: order_id,
                        psrdpref: credits_reference
                    }, raw: true
                });

                if (usage) {
                    await psrwdrdp.update({
                        psprcrst: "CMP",
                        psprcrsd: new Date()
                    }, {
                        where: {
                            id: usage.id
                        }
                    });
                }
            }
        }

        let vehicle = await psmbrveh.findOne({
            where: {
                psmbriid: order_id
            }, raw: true
        });
        if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
        if (vehicle.psvehrat != "Y" || !_.isEmpty(vehicle.psvehpol)) return returnError(req, 500, "INVALIDSTATUS", res);
        else {
            if (!_.isEmpty(policy_id)) {
                // Get Purchaser Information
                let purchaser = await psmbrprf.findOne({
                    where: {
                        psmbrpid: vehicle.pspsruid
                    }, raw: true
                });

                if (purchaser) {
                    await psmbrveh.update({
                        psvehpol: policy_id
                    }, {
                        where: {
                            id: vehicle.id
                        }
                    });

                    const headers_i2go = {
                        "Content-Type": 'application/json',
                        "Authorization": 'i2go-id ' + purchaser.psmbrptk//"i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
                    }

                    // Get Policy
                    let policy_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_detail.url;
                    policy_url = policy_url.replace("{{policyID}}", policy_id);
                    policy_url = policy_url + "/?expand=versions";

                    let policy = await common.getAPI(policy_url, {}, headers_i2go, "SYS", "C", true).catch(err => {
                        console.log("Get Policy Detail Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                        return "";
                    });
                    if (policy) {
                        // Check if need to issue a referral credit
                        let purchaser = await psmbrprf.findOne({
                            where: {
                                psmbruid: vehicle.psmbruid
                            }, raw: true
                        });

                        // Find Referral
                        if (purchaser.psmbrref && !_.isEmpty(purchaser.psmbrref)) {
                            await rewards_common.issue_earned_fc(purchaser.psmbruid, policy.number);
                        }

                        // Check if need to create new Policy
                        await rewards_common.create_policy(vehicle.psmbruid, {
                            id: policy.self.id,
                            number: policy_number,
                            holder: policy.holder.id,
                            version_id: policy.versions[0].self.id
                        }, {
                            psvehchs: vehicle.psvehchs,
                            psvehcpl: vehicle.psvehcpl
                        }, vehicle.psmdruid);

                        // Create Payment 
                        await psmbrppt.create({
                            psmbruid: bp_id,
                            pspptodr: order_id,
                            pspptpol: policy_id,
                            pspptamt: payment_amount,
                            psppttyp: payment_type
                        });

                        // Get Order
                        // let get_pricing_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_quotation_price.url;
                        // get_pricing_url = get_pricing_url.replace("{{incompleteOrderID}}", order_id);
                        // let pricing = await common.getAPI(get_pricing_url, {}, headers_i2go, "SYS", "C", true).catch(err => {
                        //     console.log("Get Policy Pricing Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                        //     return "";
                        // })

                        // Update Profiling for Payment Complete
                        // await rewards_common.generate_profiling(purchaser.psmbruid, policy_number, "Yearly", policy.versions[0].startDate, order_id, pricing.yearly.basicOd, pricing.yearly.basicOd);
                    }
                } else console.log("Error Generating Rewards Profiling");
            }
            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
        }
    } else {
        if (promo_reference && !_.isEmpty(promo_reference)) {
            // Check if Promo Code have Usage
            let usage = await psmbrprc.findOne({
                where: {
                    psmbruid: req.user.psmbruid,
                    psprcqid: order_id,
                    psprcref: promo_reference,
                    psprcrst: "PEN"
                }, raw: true, attributes: ['id']
            });
            if (usage) {
                await psmbrprc.update({
                    psprcrst: "FAL"
                }, {
                    where: {
                        id: usage.id
                    }
                })
            }
        }

        if (credits_reference && !_.isEmpty(credits_reference)) {
            let earmarked = await psmbrcrd.findOne({
                where: {
                    pscrdref: credits_reference
                }, raw: true
            });

            if (earmarked) {
                await psmbrcrd.update({
                    psprcrst: "FAL"
                }, {
                    where: {
                        id: earmarked.id
                    }
                });

                let transactions = await psmbrcrb.findAll({
                    where: {
                        pscrdref: credits_reference
                    }, raw: true
                });

                // Refund Transactions
                for (var i = 0; i < transactions.length; i++) {
                    let trx = transactions[i];

                    // Find Transaction
                    let member_trx = await psrwdtrx.findOne({
                        where: {
                            pstrxref: trx.pstrxref
                        }, raw: true
                    });
                    if (member_trx) {
                        // Find Reversal TC
                        let trx_code = await pstrnscd.findOne({
                            where: {
                                pstrnscd: pstrxtcd
                            }, raw: true
                        });

                        // Write Transaction
                        await rewards_common.credit_transaction(member.psmbruid, trx.psrwaccn, trx_code.pstrnrev, member_trx.pstrxamt, member.psmbruid, credits_reference)
                    }
                }
            }
        }

        return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    }
}

exports.create_vehicle = async (req, res) => {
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

    // Variables - Mandatory
    let veh_no = req.body.veh_no ? req.body.veh_no : "";
    let veh_insured = req.body.veh_insured ? req.body.veh_insured : 0;
    let veh_make = req.body.veh_make ? req.body.veh_make : "";
    let veh_model = req.body.veh_model ? req.body.veh_model : "";
    let veh_variant = req.body.veh_variant ? req.body.veh_variant : "";
    let veh_year = req.body.veh_year ? req.body.veh_year : "";
    let veh_usage = req.body.veh_usage ? req.body.veh_usage : "";

    // Variables - Optional
    let veh_chasis = req.body.veh_chasis_no ? req.body.veh_chasis_no : "";
    let veh_engine = req.body.veh_engine_no ? req.body.veh_engine_no : "";
    let ncd_transfer = req.body.ncd_transfer ? req.body.ncd_transfer : "N";
    let prev_veh_no = req.body.prev_veh_no ? req.body.prev_veh_no : "";

    // Validation
    let errors = {};
    let err_ind = false;
    if (!veh_insured || _.isEmpty('' + veh_insured) || veh_insured == 0) {
        err_ind = true;
        errors.veh_insured = "FIELDISREQUIRED"
    }
    if (!veh_make || _.isEmpty('' + veh_make)) {
        err_ind = true;
        errors.veh_make = "FIELDISREQUIRED"
    }
    if (!veh_model || _.isEmpty('' + veh_model)) {
        err_ind = true;
        errors.veh_model = "FIELDISREQUIRED"
    }
    if (!veh_variant || _.isEmpty('' + veh_variant)) {
        err_ind = true;
        errors.veh_variant = "FIELDISREQUIRED"
    }
    if (!veh_usage || _.isEmpty('' + veh_usage)) {
        err_ind = true;
        errors.veh_usage = "FIELDISREQUIRED"
    } else if (veh_usage != "private_individual" && veh_usage != "private_company") {
        err_ind = true;
        errors.veh_usage = "INVALIDDATAVALUE";
    }
    if (!veh_year || _.isEmpty('' + veh_year)) {
        err_ind = true;
        errors.veh_year = "FIELDISREQUIRED"
    }

    if (err_ind) return returnError(req, 400, errors, res);
    else {
        // 1. To Get Engine Number & Chasis Number & Body Type & Built Type
        let veh_body_type = "";
        let veh_built_type = "";
        if (veh_no && !_.isEmpty(veh_no)) {
            // Check ISM for Vehicle Information
            let ism_info_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_search.url;
            let ism_info = await common.postAPI(ism_info_url, {
                veh_reg_no: veh_no
            }, headers_i2go, req.user.psmbruid, "C").catch(err => {
                console.log("Get Vehicle Details from ISM Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });
            if (!ism_info || _.isEmpty(ism_info)) {
                if (!veh_chasis || _.isEmpty(veh_chasis)) {
                    err_ind = true;
                    errors.veh_chasis_no = "FIELDISREQUIRED";
                }
                if (!veh_engine || _.isEmpty(veh_engine)) {
                    err_ind = true;
                    errors.veh_engine_no = "FIELDISREQUIRED";
                }
            } else {
                veh_chasis = ism_info.data.chassisNo;
                veh_engine = ism_info.data.engineNo;
                veh_body_type = ism_info.data.bodyType;
                veh_built_type = ism_info.data.builtType;
            }
        } else {
            if (!veh_chasis || _.isEmpty(veh_chasis)) {
                err_ind = true;
                errors.veh_chasis_no = "FIELDISREQUIRED";
            }
            if (!veh_engine || _.isEmpty(veh_engine)) {
                err_ind = true;
                errors.veh_engine_no = "FIELDISREQUIRED";
            }
        }

        // Check if have previous Vehicle
        let exist_check = await psmbrveh.findOne({
            where: {
                psmbruid: req.user.psmbruid,
                [Op.or]: [
                    { psvehchn: veh_chasis }
                ]
            }, raw: true
        });

        if (exist_check) return returnError(req, 400, { veh_chasis_no: "RECORDEXISTS" }, res);

        // 2. To Get Vehicle NVIC & CC
        let veh_cc = "";
        let get_nvic_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_information.url;
        get_nvic_url = get_nvic_url.replace("{{make}}", veh_make);
        get_nvic_url = get_nvic_url.replace("{{model}}", veh_model);
        get_nvic_url = get_nvic_url.replace("{{year}}", veh_year);
        let veh_nvic = await common.getAPI(get_nvic_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Vehicle NVIC Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!veh_nvic || _.isEmpty(veh_nvic)) {
            err_ind = true;
            errors.veh_make = "INVALIDDATAVALUE"
            errors.veh_model = "INVALIDDATAVALUE"
            errors.veh_year = "INVALIDDATAVALUE"
        } else {
            veh_cc = veh_nvic[0].extraData.cc;
            veh_nvic = veh_nvic[0].extraData.nvic;
        }
        if (err_ind) return returnError(req, 400, errors, res);

        // 3. To Get Vehicle Style
        let veh_style = "";
        let get_style_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_style.url;
        get_style_url = get_style_url.replace("{{nvic}}", veh_nvic);
        veh_style = await common.getAPI(get_style_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Vehicle NVIC Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });

        if (!veh_style || _.isEmpty(veh_style)) {
            err_ind = true;
            errors.veh_make = "INVALIDDATAVALUE"
            errors.veh_model = "INVALIDDATAVALUE"
            errors.veh_year = "INVALIDDATAVALUE"
        } else {
            veh_body_type = veh_style[0].extraData.bodyTypeGroup;
            veh_style = veh_style[0].extraData.style;
            veh_style = await body_mapping(veh_style);
        }
        if (err_ind) return returnError(req, 400, errors, res);

        // 4. Create i2go Vehicle
        let create_vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_add.url;

        // Format Input
        const body_create_vehicle = {
            "name": veh_chasis,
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
                    "value": veh_no && !_.isEmpty(veh_no) ? veh_no : "NA",
                    "value_display": veh_no && !_.isEmpty(veh_no) ? veh_no : "NA"
                },
                {
                    "key": "sum_insured",
                    "key_display": "Sum Insured",
                    "value": veh_insured,
                    "value_display": veh_insured
                },
                {
                    "key": "type_of_use",
                    "key_display": "Type of use",
                    "value": veh_usage,
                    "value_display": veh_usage == "private_individual" ? "Individual" : "Company"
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
                    "value": veh_chasis,
                    "value_display": veh_chasis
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
                    "value": veh_make + " " + veh_model + " " + + " " + veh_variant + " " + veh_year,
                    "value_display": veh_make + " " + veh_model + " " + veh_variant + " " + veh_year,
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
                    "key": "has_previous_ncd",
                    "key_display": "Do you have NCD transfer?",
                    "value": ncd_transfer == "Y" ? true : false,
                    "value_display": ncd_transfer == "Y" ? "YES" : "No",
                }
            ]
        }

        if (ncd_transfer == "Y") {
            body_create_vehicle.attributes.push({
                "key": "previous_vehicle_registration_number",
                "value": prev_veh_no,
                "key_display": "Previous Vehicle Registration Number",
                "value_display": prev_veh_no
            })
        }

        let create_vehicle = await common.postAPI(create_vehicle_url, body_create_vehicle, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Create Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return false;
        });
        if (!create_vehicle) return returnError(req, 500, "UNEXPECTEDERROR", res);
        else {
            // Check if have previous vehicle
            let prev_vehicle = await psmbrveh.findOne({
                where: {
                    psmbruid: req.user.psmbruid
                }, raw: true, attributes: ['psvehfav']
            });

            // Create psmbrveh Records
            await psmbrveh.create({
                psmbruid: req.user.psmbruid,
                psmbrvid: create_vehicle.self.id,
                psvehchn: veh_chasis,
                psvehcpl: veh_no && !_.isEmpty(veh_no) ? veh_no : "NA",
                psvehfav: prev_vehicle ? prev_vehicle.psvehfav == "Y" ? "N" : "Y" : "Y",
                psvehact: "Y",
                psvehbtp: veh_style,
                psvehclr: "WHT"
            }).then(() => {
                return returnSuccess(200, { vehicle_id: create_vehicle.self.id }, res);
            }).catch(err => {
                console.log("Create Vehicle Error (psmbrveh)", err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        }
    }
}

exports.create_vehicle_exist = async (req, res) => {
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

    // Variables - Mandatory
    let veh_no = req.body.veh_no ? req.body.veh_no : "";
    let veh_id = req.body.veh_id ? req.body.veh_id : "";
    let sum_insured = req.body.sum_insured ? req.body.sum_insured : "0";

    // Validation
    let errors = {};
    let err_ind = false;

    if (!veh_no || _.isEmpty('' + veh_no)) {
        if (!veh_id || _.isEmpty('' + veh_id)) {
            err_ind = true;
            errors.veh_no = "FIELDISREQUIRED"
        }
    }
    if (sum_insured == 0) {
        err_ind = true;
        errors.sum_insured = "FIELDISREQUIRED"
    }

    if (err_ind) return returnError(req, 400, errors, res);
    else {
        // 1. To Get Vehicle Information
        let veh_body_type = "";
        let veh_built_type = "";
        let veh_cc = "";
        let veh_nvic = "";
        let veh_make = "";
        let veh_model = "";
        let veh_variant = "";
        let veh_year = "";

        // Check ISM for Vehicle Information
        let ism_info_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_search.url;
        let ism_info = await common.postAPI(ism_info_url, {
            veh_reg_no: veh_no
        }, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Vehicle Details from ISM Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!ism_info || _.isEmpty(ism_info)) {
            if (!veh_no || _.isEmpty(veh_no)) {
                err_ind = true;
                errors.veh_no = "NORECORDFOUND";
            }
        } else {
            veh_chasis = ism_info.data.chassisNo;
            veh_engine = ism_info.data.engineNo;
            veh_body_type = ism_info.data.bodyType;
            veh_built_type = ism_info.data.builtType;
            veh_cc = ism_info.data.cubicCapacity;
            veh_nvic = ism_info.data.nvic;
            veh_make = ism_info.data.vehMake;;
            veh_model = ism_info.data.vehModel;;
            veh_variant = ism_info.data.customVariant;;
            veh_year = ism_info.data.yearOfMake;;
        }

        // Check if have previous Vehicle
        let exist_check = await psmbrveh.findOne({
            where: {
                psmbruid: req.user.psmbruid,
                [Op.or]: [
                    { psvehcpl: veh_no }
                ]
            }, raw: true
        });

        if (exist_check) return returnError(req, 400, { veh_no: "RECORDEXISTS" }, res);

        // 2. To Get Vehicle Style
        let veh_style = "";
        let get_style_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_style.url;
        get_style_url = get_style_url.replace("{{nvic}}", veh_nvic);
        veh_style = await common.getAPI(get_style_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Vehicle Style Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });

        if (!veh_style || _.isEmpty(veh_style)) {
            err_ind = true;
            errors.veh_no = "NORECORDFOUND";
        } else {
            veh_body_type = veh_style[0].extraData.bodyTypeGroup;
            veh_style = veh_style[0].extraData.style;
            veh_style = await body_mapping(veh_style);
        }
        if (err_ind) return returnError(req, 400, errors, res);

        // 3. Get Sum Insured
        // let sum_insured = "";
        // let get_sum_insured_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_sum_insured.url;
        // get_sum_insured_url = get_sum_insured_url.replace("{{nvic}}", veh_nvic);
        // get_sum_insured_url = get_sum_insured_url.replace("{{postCode}}", veh_postcode);
        // sum_insured = await common.getAPI(get_sum_insured_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        //     console.log("Get Vehicle Sum Insured Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        //     return "";
        // });
        // if (!sum_insured || _.isEmpty(sum_insured)) {
        //     err_ind = true;
        //     errors.veh_no = "NORECORDFOUND";
        // }
        // if (err_ind) return returnError(req, 400, errors, res);

        // 4. Create i2go Vehicle
        let create_vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_add.url;

        // Format Input
        const body_create_vehicle = {
            "name": veh_chasis,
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
                    "value": veh_no,
                    "value_display": veh_no
                },
                {
                    "key": "sum_insured",
                    "key_display": "Sum Insured",
                    "value": sum_insured,
                    "value_display": sum_insured
                },
                // {
                //     "key": "type_of_use",
                //     "key_display": "Type of use",
                //     "value": veh_usage,
                //     "value_display": veh_usage == "private_individual" ? "Individual" : "Company"
                // },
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
                    "value": veh_chasis,
                    "value_display": veh_chasis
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
                    "value": veh_make + " " + veh_model + " " + + " " + veh_variant + " " + veh_year,
                    "value_display": veh_make + " " + veh_model + " " + veh_variant + " " + veh_year,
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
                // {
                //     "key": "has_previous_ncd",
                //     "key_display": "Do you have NCD transfer?",
                //     "value": ncd_transfer == "Y" ? true : false,
                //     "value_display": ncd_transfer == "Y" ? "YES" : "No",
                // }
            ]
        }

        // if (ncd_transfer == "Y") {
        //     body_create_vehicle.attributes.push({
        //         "key": "previous_vehicle_registration_number",
        //         "value": prev_veh_no,
        //         "key_display": "Previous Vehicle Registration Number",
        //         "value_display": prev_veh_no
        //     })
        // }

        let create_vehicle = await common.postAPI(create_vehicle_url, body_create_vehicle, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Create Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return false;
        });
        if (!create_vehicle) return returnError(req, 500, "UNEXPECTEDERROR", res);
        else {
            // Check if have previous vehicle
            let prev_vehicle = await psmbrveh.findOne({
                where: {
                    psmbruid: req.user.psmbruid
                }, raw: true, attributes: ['psvehfav']
            });

            // Create psmbrveh Records
            await psmbrveh.create({
                psmbruid: req.user.psmbruid,
                psmbrvid: create_vehicle.self.id,
                psvehchn: veh_chasis,
                psvehcpl: veh_no && !_.isEmpty(veh_no) ? veh_no : "NA",
                psvehfav: prev_vehicle ? prev_vehicle.psvehfav == "Y" ? "N" : "Y" : "Y",
                psvehact: "Y",
                psvehbtp: veh_style,
                psvehclr: "WHT"
            }).then(() => {
                return returnSuccess(200, { vehicle_id: create_vehicle.self.id }, res);
            }).catch(err => {
                console.log("Create Vehicle Error (psmbrveh)", err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        }
    }
}

exports.ownership_transfer = async (req, res) => {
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

    // Variables - Mandatory
    let veh_no = req.body.veh_no ? req.body.veh_no : "";
    let veh_usage = req.body.veh_usage ? req.body.veh_usage : "";

    // Validation
    let errors = {};
    let err_ind = false;

    if (!veh_no || _.isEmpty('' + veh_no)) {
        err_ind = true;
        errors.veh_no = "FIELDISREQUIRED"
    }

    if (!veh_usage || _.isEmpty('' + veh_usage)) {
        err_ind = true;
        errors.veh_usage = "FIELDISREQUIRED"
    } else if (veh_usage != "private_individual" && veh_usage != "private_company") {
        err_ind = true;
        errors.veh_usage = "INVALIDDATAVALUE"
    }

    if (err_ind) return returnError(req, 400, errors, res);
    else {
        // 1. To Get Vehicle Information
        let veh_body_type = "";
        let veh_built_type = "";
        let veh_cc = "";
        let veh_nvic = "";
        let veh_make = "";
        let veh_model = "";
        let veh_variant = "";
        let veh_year = "";
        let veh_chasis = "";

        // Check ISM for Vehicle Information
        let ism_info_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_search.url;
        let ism_info = await common.postAPI(ism_info_url, {
            veh_reg_no: veh_no
        }, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Vehicle Details from ISM Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!ism_info || _.isEmpty(ism_info)) {
            if (!veh_no || _.isEmpty(veh_no)) {
                err_ind = true;
                errors.veh_no = "NORECORDFOUND";
            }
        } else {
            veh_chasis = ism_info.data.chassisNo;
            veh_engine = ism_info.data.engineNo;
            veh_body_type = ism_info.data.bodyType;
            veh_built_type = ism_info.data.builtType;
            veh_cc = ism_info.data.cubicCapacity;
            veh_nvic = ism_info.data.nvic;
            veh_make = ism_info.data.vehMake;
            veh_model = ism_info.data.vehModel;
            veh_variant = ism_info.data.customVariant;
            veh_year = ism_info.data.yearOfMake;
        }

        // Check if have previous Vehicle
        let exist_check = await psmbrveh.findOne({
            where: {
                psmbruid: req.user.psmbruid,
                [Op.or]: [
                    { psvehcpl: veh_no }
                ]
            }, raw: true
        });

        if (exist_check) return returnError(req, 400, { veh_no: "RECORDEXISTS" }, res);

        // 2. To Get Vehicle Style
        let veh_style = "";
        let get_style_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_style.url;
        get_style_url = get_style_url.replace("{{nvic}}", veh_nvic);
        veh_style = await common.getAPI(get_style_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Vehicle Style Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });

        if (!veh_style || _.isEmpty(veh_style)) {
            err_ind = true;
            errors.veh_no = "NORECORDFOUND";
        } else {
            veh_body_type = veh_style[0].extraData.bodyTypeGroup;
            veh_style = veh_style[0].extraData.style;
            veh_style = await body_mapping(veh_style);
        }
        if (err_ind) return returnError(req, 400, errors, res);

        // 3. Get Sum Insured
        let sum_insured = "";
        let get_sum_insured_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_sum_insured.url;
        get_sum_insured_url = get_sum_insured_url.replace("{{nvic}}", veh_nvic);
        // get_sum_insured_url = get_sum_insured_url.replace("{{postCode}}", veh_postcode);
        sum_insured = await common.getAPI(get_sum_insured_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Get Vehicle Sum Insured Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!sum_insured || _.isEmpty(sum_insured)) {
            err_ind = true;
            errors.veh_no = "NORECORDFOUND";
        }
        if (err_ind) return returnError(req, 400, errors, res);

        // 4. Get Vehicle NCD Values
        // let ncd_values = "";
        // let get_ncd_value_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_ncd.url;
        // let get_ncd_value_body = {
        //     "pre_veh_no": ncd_transfer == 'Y' ? prev_veh_no : veh_no,
        //     "ins_code": 450,
        //     "ref_no": "ENQ01",
        //     "doctype": "ENQ",
        //     "id_no_1": id_number,
        //     "vehClass": ism_info.data.vehClass,
        //     "coverType": ism_info.data.coverType,
        //     "vehUsed": ism_info.data.vehUse,
        //     "curVehNo": veh_no,
        //     "curChassisNo": veh_chasis
        // }
        // ncd_values = await common.postAPI(get_ncd_value_url, get_ncd_value_body, headers_i2go, req.user.psmbruid, "C").catch(err => {
        //     console.log("Failed to get NCD Values", err && err.response ? err.response.data ? err.response.data : err.response : err);
        //     return false;
        // });
        // if (!ncd_values) return returnError(req, 500, "UNEXPECTEDERROR", res);

        // 5. Create i2go Vehicle
        let create_vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_add.url;

        // Format Input
        const body_create_vehicle = {
            "name": veh_chasis,
            "amount": 0,
            "number": "",
            "attributes": [
                {
                    "key": "reason",
                    "key_display": "Reason",
                    "value": "New",
                    "value_display": "Transfer"
                },
                {
                    "key": "vehicle_registration_number",
                    "key_display": "Vehicle Registration Number",
                    "value": veh_no,
                    "value_display": veh_no
                },
                {
                    "key": "sum_insured",
                    "key_display": "Sum Insured",
                    "value": sum_insured || 0,
                    "value_display": sum_insured || 0
                },
                {
                    "key": "type_of_use",
                    "key_display": "Type of use",
                    "value": veh_usage,
                    "value_display": veh_usage == "private_individual" ? "Individual" : "Company"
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
                    "value": veh_chasis,
                    "value_display": veh_chasis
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
                    "value": veh_make + " " + veh_model + " " + veh_year,
                    "value_display": veh_make + " " + veh_model + " " + veh_year,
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
                // {
                //     "key": "has_previous_ncd",
                //     "key_display": "Do you have NCD transfer?",
                //     "value": ncd_transfer == "Y" ? true : false,
                //     "value_display": ncd_transfer == "Y" ? "YES" : "No",
                // },
                // {
                //     "key": "ncd_windscreen_sum_insured",
                //     "key_display": "NCD Windscreen Sum Insured",
                //     "value": 1000,
                //     "value_display": 1000
                // },
                // {
                //     "key": "ncd_vehicle_own_damage_claim",
                //     "key_display": "NCD Vehicle Own Damage Claim",
                //     "value": 0,
                //     "value_display": 0
                // },
                // {
                //     "key": "ncd_windscreen_claim",
                //     "key_display": "NCD Windscreen Claim",
                //     "value": 0,
                //     "value_display": 0
                // },
                // {
                //     "key": "ncd_theft_claim",
                //     "key_display": "NCD Theft Claim",
                //     "value": 0,
                //     "value_display": 0
                // },
                // {
                //     "key": "next_ncd_effective_date",
                //     "key_display": "Next NCD Effective Date",
                //     "value": await format_date_ncd(ncd_values.data.nxtNcdEffDt),
                //     "value_display": await format_date_ncd(ncd_values.data.nxtNcdEffDt)
                // },
                // {
                //     "key": "next_ncd_level",
                //     "key_display": "Next NCD Level",
                //     "value": ncd_values.data.nxtNcdLevel,
                //     "value_display": 2
                // },
                // {
                //     "key": "curr_ncd_level",
                //     "key_display": "Current NCD Level",
                //     "value": ncd_values.data.curNcdLevel,
                //     "value_display": ncd_values.data.curNcdLevel
                // }
            ]
        }

        // if (ncd_transfer == "Y") {
        //     body_create_vehicle.attributes.push({
        //         "key": "previous_vehicle_registration_number",
        //         "value": prev_veh_no,
        //         "key_display": "Previous Vehicle Registration Number",
        //         "value_display": prev_veh_no
        //     })
        // }

        let create_vehicle = await common.postAPI(create_vehicle_url, body_create_vehicle, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Create Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return false;
        });
        if (!create_vehicle) return returnError(req, 500, "UNEXPECTEDERROR", res);
        else {
            // Check if have previous vehicle
            let prev_vehicle = await psmbrveh.findOne({
                where: {
                    psmbruid: req.user.psmbruid
                }, raw: true, attributes: ['psvehfav']
            });

            // Create psmbrveh Records
            await psmbrveh.create({
                psmbruid: req.user.psmbruid,
                psmbrvid: create_vehicle.self.id,
                psvehchn: veh_chasis,
                psvehcpl: veh_no,
                psvehfav: prev_vehicle ? prev_vehicle.psvehfav == "Y" ? "N" : "Y" : "Y",
                psvehact: "Y",
                psvehbtp: veh_style,
                psvehclr: "WHT"
            }).then(() => {
                return returnSuccess(200, { vehicle_id: create_vehicle.self.id }, res);
            }).catch(err => {
                console.log("Create Vehicle Error (psmbrveh)", err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        }
    }
}

exports.update_additional_exist = async (req, res) => {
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

    // Variables - Mandatory
    let vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";
    let postcode = req.body.postcode ? req.body.postcode : "";
    let veh_usage = req.body.veh_usage ? req.body.veh_usage : "";

    // Variables - Condition
    let id_type = req.body.id_type ? req.body.id_type : "";
    let id_number = req.body.id_number ? req.body.id_number : "";

    // Variables - Optional
    let ncd_transfer = req.body.ncd_transfer ? req.body.ncd_transfer : "N";
    let prev_veh_no = req.body.prev_veh_no ? req.body.prev_veh_no : "";
    let roadTax = req.body.roadTax ? req.body.roadTax : "N";
    let roadTaxMonth = req.body.roadTaxMonth ? req.body.roadTaxMonth : "";
    // Variables - Address
    let addr_line1 = req.body.addr_line1 ? req.body.addr_line1 : "";
    let addr_line2 = req.body.addr_line2 ? req.body.addr_line2 : "";
    let addr_state = req.body.addr_state ? req.body.addr_state : "";
    let addr_city = req.body.addr_city ? req.body.addr_city : "";
    let addr_country = req.body.addr_country ? req.body.addr_country : "";
    let addr_postal_code = req.body.addr_postal_code ? req.body.addr_postal_code : "";

    // Validation
    let errors = {};
    let err_ind = false;
    if (!vehicle_id || _.isEmpty('' + vehicle_id)) {
        err_ind = true;
        errors.vehicle_id = "FIELDISREQUIRED"
    }

    if (!veh_usage || _.isEmpty('' + veh_usage)) {
        err_ind = true;
        errors.veh_usage = "FIELDISREQUIRED"
    } else {
        if (veh_usage != "private_individual" && veh_usage != "private_company") {
            err_ind = true;
            errors.veh_usage = "INVALIDDATAVALUE"
        }
    }

    if (id_type && !_.isEmpty('' + id_type)) {
        if (id_type != "Passport" && id_type != "National ID" && id_type != "Driving License" && id_type != "Other") {
            err_ind = true;
            errors.id_type = "INVALIDDATAVALUE";
        }

        if (!id_number || _.isEmpty('' + id_number)) {
            err_ind = true;
            errors.id_number = "FIELDISREQUIRED"
        }
    }

    if (id_number && !_.isEmpty('' + id_number)) {
        if (!id_type || _.isEmpty('' + id_type)) {
            err_ind = true;
            errors.id_type = "FIELDISREQUIRED"
        }
    }

    if (roadTax && roadTax == 'Y') {
        // Validate Road Tax Month
        if (!roadTaxMonth || _.isEmpty(roadTaxMonth)) {
            err_ind = true;
            errors.roadTaxMonth = "FIELDISREQUIRED"
        } else if (roadTaxMonth != "6" && roadTaxMonth != "12") {
            err_ind = true;
            errors.roadTaxMonth = "INVALIDDATAVALUE"
        }

        // Validate Address
        if (!addr_line1 || _.isEmpty(addr_line1)) {
            err_ind = true;
            errors.addr_line1 = "FIELDISREQUIRED";
        }
        if (!addr_state || _.isEmpty(addr_state)) {
            err_ind = true;
            errors.addr_state = "FIELDISREQUIRED";
        }
        if (!addr_city || _.isEmpty(addr_city)) {
            err_ind = true;
            errors.addr_city = "FIELDISREQUIRED";
        }
        if (!addr_country || _.isEmpty(addr_country)) {
            err_ind = true;
            errors.addr_country = "FIELDISREQUIRED";
        }
        if (!addr_postal_code || _.isEmpty(addr_postal_code)) {
            err_ind = true;
            errors.addr_postal_code = "FIELDISREQUIRED";
        }
    }

    if (ncd_transfer == 'Y') {
        if (!prev_veh_no || _.isEmpty(prev_veh_no)) {
            err_ind = true;
            errors.prev_veh_no = "FIELDISREQUIRED";
        }
    }

    let postcode_information = [];
    if (!postcode || _.isEmpty('' + postcode)) {
        err_ind = true;
        errors.postcode = "FIELDISREQUIRED"
    } else {
        // Validate Postal Code
        let postcode_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_choice_postCode.url;
        postcode_path = postcode_path.replace("{{postCode}}", req.body.postcode);

        postcode_information = await common.getAPI(postcode_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
            console.log("Get Postcode Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            err_ind = true;
            return "";
        });
        if (_.isEmpty(postcode_information)) errors.postcode = "INVALIDDATAVALUE";
    }

    if (err_ind) return returnError(req, 400, errors, res);

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbrvid: vehicle_id
        }, raw: true
    });
    let vehicle_i2go = "";
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        // Get Vehicle Information (i2go)
        let get_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
        get_vehicle_path = get_vehicle_path.replace("{{vehicle}}", vehicle_id);
        vehicle_i2go = await common.getAPI(get_vehicle_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
            console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!vehicle_i2go) {
            console.log("i2go item Not Found")
            return returnError(req, 500, "NORECORDFOUND", res);
        }
    }

    // Check if need to update IC Number & Type
    if (!_.isEmpty(id_type) && !_.isEmpty(id_number)) {
        // Get Business Partner
        let get_bp_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_getUser.url;
        let bp_i2go = await common.getAPI(get_bp_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
            console.log("Get BP Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!bp_i2go) {
            console.log("i2go BP Not Found");
            return returnError(req, 500, "NORECORDFOUND", res);
        }

        // 2. Call Patch Business Partner
        let bp_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_patchUser.url;
        bp_path = bp_path.replace("{{user}}", req.user.psmbrpid);
        let err_ind = false;
        await common.postAPI(bp_path, { idType: id_type, idNumber: id_number }, headers_i2go, req.user.psusrunm, "C", "A").catch(err => {
            console.log("Update Business Partner Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            err_ind = true;
        });
        if (err_ind) return returnError(req, 500, "UNEXPECTEDERROR", res);
    }

    // Update Vehicle Region & Additional Perils
    let patch_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_upd.url;
    patch_vehicle_path = patch_vehicle_path.replace("{{vehicle}}", vehicle_id);

    let body_patch_vehicle = vehicle_i2go.attributes;
    body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "type_of_use", "Type of use", veh_usage, veh_usage == "private_individual" ? "Individual" : "Company");
    body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "region", "Region", postcode_information[0].value.region, postcode_information[0].value.region);
    body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "vehicle_used_location_postcode", "Vehicle Used Location Postcode", req.body.postcode, req.body.postcode);
    body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "city", "City", postcode_information[0].value.city, postcode_information[0].value.city);
    body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "state", "State", postcode_information[0].value.state, postcode_information[0].value.state);

    // Format Additional Perils
    let additional_items = await additional_perils(headers_i2go, req.user.psusrunm).catch(err => {
        console.log("Patch Vehicle Get Additional Perils Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });

    if (additional_items && !_.isEmpty(additional_items)) {
        // Add Additional Perils into Patch Body
        for (var i = 0; i < additional_items.length; i++) {
            let obj = additional_items[i];
            if (obj.key != "windscreen") {
                body_patch_vehicle = await updVehicle_field(body_patch_vehicle, obj.key, obj.name, true, "Yes");
            } else {
                body_patch_vehicle = await updVehicle_field(body_patch_vehicle, obj.key, obj.name, true, "Yes");
                body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "windscreen_sum_insured", "windscreen_sum_insured", "200", "200.00");
                body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "windscreen_claim", "Windscreen Claim", "0", "0");
            }
        }
    }

    // Road Tax
    if (roadTax == "Y") {
        if (roadTaxMonth == "6" || roadTaxMonth == 6) {
            body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_six_months", "Road Tax (6 months)", true, "Yes");
            body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_one_year", "Road Tax (1 year)", false, "No");
        } else {
            body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_six_months", "Road Tax (6 months)", false, "No");
            body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_one_year", "Road Tax (1 year)", true, "Yes");
        }

        let formatted_address = "";
        if (addr_line2 && !_.isEmpty(addr_line2))
            formatted_address =
                addr_line1 + " " + addr_line2 + " " + addr_state + " " + addr_city + " " + addr_country + " " + addr_postal_code;
        else formatted_address = addr_line1 + " " + addr_state + " " + addr_city + " " + addr_country + " " + addr_postal_code;

        body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_address", "Road Tax Address", {
            line1: addr_line1,
            line2: addr_line2,
            state: addr_state,
            city: addr_city,
            country: addr_country,
            postal_code: addr_postal_code
        }, formatted_address);
    } else {
        body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_six_months", "Road Tax (6 months)", false, "No");
        body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_one_year", "Road Tax (1 year)", false, "No");
    }

    // NCD Transfer
    if (ncd_transfer == "Y") {
        body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "has_previous_ncd", "Do you have NCD transfer?", true, "Yes");
        body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "previous_vehicle_registration_number", "Previous Vehicle Registration Number", prev_veh_no, prev_veh_no);
    } else {
        body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "has_previous_ncd", "Do you have NCD transfer?", false, "No");
    }

    await common.postAPI(patch_vehicle_path, { attributes: body_patch_vehicle }, headers_i2go, req.user.psusrunm, "C", "A").then(() => {
        return returnSuccess(200, { vehicle_id: vehicle_id }, res);
    }).catch(err => {
        console.log("Patch Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.update_additional = async (req, res) => {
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

    // Variables - Mandatory
    let vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";
    let postcode = req.body.postcode ? req.body.postcode : "";

    // Variables - Condition
    let id_type = req.body.id_type ? req.body.id_type : "";
    let id_number = req.body.id_number ? req.body.id_number : "";

    // // Variables - Optional
    // let roadTax = req.body.roadTax ? req.body.roadTax : "N";
    // let roadTaxMonth = req.body.roadTaxMonth ? req.body.roadTaxMonth : "";
    // // Variables - Address
    // let addr_line1 = req.body.addr_line1 ? req.body.addr_line1 : "";
    // let addr_line2 = req.body.addr_line2 ? req.body.addr_line2 : "";
    // let addr_state = req.body.addr_state ? req.body.addr_state : "";
    // let addr_city = req.body.addr_city ? req.body.addr_city : "";
    // let addr_country = req.body.addr_country ? req.body.addr_country : "";
    // let addr_postal_code = req.body.addr_postal_code ? req.body.addr_postal_code : "";

    // Validation
    let errors = {};
    let err_ind = false;
    if (!vehicle_id || _.isEmpty('' + vehicle_id)) {
        err_ind = true;
        errors.vehicle_id = "FIELDISREQUIRED"
    }

    if (id_type && !_.isEmpty('' + id_type)) {
        if (id_type != "Passport" && id_type != "National ID" && id_type != "Driving License" && id_type != "Other") {
            err_ind = true;
            errors.id_type = "INVALIDDATAVALUE";
        }

        if (!id_number || _.isEmpty('' + id_number)) {
            err_ind = true;
            errors.id_number = "FIELDISREQUIRED"
        }
    }

    if (id_number && !_.isEmpty('' + id_number)) {
        if (!id_type || _.isEmpty('' + id_type)) {
            err_ind = true;
            errors.id_type = "FIELDISREQUIRED"
        }
    }

    // if (roadTax && roadTax == 'Y') {
    //     // Validate Road Tax Month
    //     if (!roadTaxMonth || _.isEmpty(roadTaxMonth)) {
    //         err_ind = true;
    //         errors.roadTaxMonth = "FIELDISREQUIRED"
    //     } else if (roadTaxMonth != "6" && roadTaxMonth != "12") {
    //         err_ind = true;
    //         errors.roadTaxMonth = "INVALIDDATAVALUE"
    //     }

    //     // Validate Address
    //     if (!addr_line1 || _.isEmpty(addr_line1)) {
    //         err_ind = true;
    //         errors.addr_line1 = "FIELDISREQUIRED";
    //     }
    //     if (!addr_state || _.isEmpty(addr_state)) {
    //         err_ind = true;
    //         errors.addr_state = "FIELDISREQUIRED";
    //     }
    //     if (!addr_city || _.isEmpty(addr_city)) {
    //         err_ind = true;
    //         errors.addr_city = "FIELDISREQUIRED";
    //     }
    //     if (!addr_country || _.isEmpty(addr_country)) {
    //         err_ind = true;
    //         errors.addr_country = "FIELDISREQUIRED";
    //     }
    //     if (!addr_postal_code || _.isEmpty(addr_postal_code)) {
    //         err_ind = true;
    //         errors.addr_postal_code = "FIELDISREQUIRED";
    //     }
    // }

    let postcode_information = [];
    if (!postcode || _.isEmpty('' + postcode)) {
        err_ind = true;
        errors.postcode = "FIELDISREQUIRED"
    } else {
        // Validate Postal Code
        let postcode_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_choice_postCode.url;
        postcode_path = postcode_path.replace("{{postCode}}", req.body.postcode);

        postcode_information = await common.getAPI(postcode_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
            console.log("Get Postcode Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            err_ind = true;
            return "";
        });
        if (_.isEmpty(postcode_information)) {
            err_ind = true;
            errors.postcode = "INVALIDDATAVALUE";
        }
    }

    if (err_ind) return returnError(req, 400, errors, res);

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbrvid: vehicle_id
        }, raw: true
    });
    let vehicle_i2go = "";
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        // Get Vehicle Information (i2go)
        let get_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
        get_vehicle_path = get_vehicle_path.replace("{{vehicle}}", vehicle_id);
        vehicle_i2go = await common.getAPI(get_vehicle_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
            console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!vehicle_i2go) {
            console.log("i2go item Not Found")
            return returnError(req, 500, "NORECORDFOUND", res);
        }
    }

    // Check if need to update IC Number & Type
    if (!_.isEmpty(id_type) && !_.isEmpty(id_number)) {
        // Get Business Partner
        let get_bp_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_getUser.url;
        let bp_i2go = await common.getAPI(get_bp_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
            console.log("Get BP Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!bp_i2go) {
            console.log("i2go BP Not Found");
            return returnError(req, 500, "NORECORDFOUND", res);
        }

        // 2. Call Patch Business Partner
        let bp_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_patchUser.url;
        bp_path = bp_path.replace("{{user}}", req.user.psmbrpid);
        let err_ind = false;
        await common.postAPI(bp_path, { idType: id_type, idNumber: id_number }, headers_i2go, req.user.psusrunm, "C", "A").catch(err => {
            console.log("Update Business Partner Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            err_ind = true;
        });
        if (err_ind) return returnError(req, 500, "UNEXPECTEDERROR", res);
    }

    // Update Vehicle Region & Additional Perils
    let patch_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_upd.url;
    patch_vehicle_path = patch_vehicle_path.replace("{{vehicle}}", vehicle_id);

    let body_patch_vehicle = vehicle_i2go.attributes;
    body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "region", "Region", postcode_information[0].value.region, postcode_information[0].value.region);
    body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "vehicle_used_location_postcode", "Vehicle Used Location Postcode", req.body.postcode, req.body.postcode);
    body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "city", "City", postcode_information[0].value.city, postcode_information[0].value.city);
    body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "state", "State", postcode_information[0].value.state, postcode_information[0].value.state);

    // Format Additional Perils
    let additional_items = await additional_perils(headers_i2go, req.user.psusrunm).catch(err => {
        console.log("Patch Vehicle Get Additional Perils Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });

    if (additional_items && !_.isEmpty(additional_items)) {
        // Add Additional Perils into Patch Body
        for (var i = 0; i < additional_items.length; i++) {
            let obj = additional_items[i];
            if (obj.key != "windscreen") {
                body_patch_vehicle = await updVehicle_field(body_patch_vehicle, obj.key, obj.name, true, "Yes");
            } else {
                body_patch_vehicle = await updVehicle_field(body_patch_vehicle, obj.key, obj.name, true, "Yes");
                body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "windscreen_sum_insured", "windscreen_sum_insured", "200", "200.00");
            }
        }
    }

    // Road Tax
    if (roadTax == "Y") {
        if (roadTaxMonth == "6" || roadTaxMonth == 6) {
            body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_six_months", "Road Tax (6 months)", true, "Yes");
            body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_one_year", "Road Tax (1 year)", false, "No");
        } else {
            body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_six_months", "Road Tax (6 months)", false, "No");
            body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_one_year", "Road Tax (1 year)", true, "Yes");
        }

        let formatted_address = "";
        if (addr_line2 && !_.isEmpty(addr_line2))
            formatted_address =
                addr_line1 + " " + addr_line2 + " " + addr_state + " " + addr_city + " " + addr_country + " " + addr_postal_code;
        else formatted_address = addr_line1 + " " + addr_state + " " + addr_city + " " + addr_country + " " + addr_postal_code;

        body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_address", "Road Tax Address", {
            line1: addr_line1,
            line2: addr_line2,
            state: addr_state,
            city: addr_city,
            country: addr_country,
            postal_code: addr_postal_code
        }, formatted_address);
    } else {
        body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_six_months", "Road Tax (6 months)", false, "No");
        body_patch_vehicle = await updVehicle_field(body_patch_vehicle, "road_tax_one_year", "Road Tax (1 year)", false, "No");
    }

    await common.postAPI(patch_vehicle_path, { attributes: body_patch_vehicle }, headers_i2go, req.user.psusrunm, "C", "A").then(() => {
        return returnSuccess(200, { vehicle_id: vehicle_id }, res);
    }).catch(err => {
        console.log("Patch Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.create_order = async (req, res) => {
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

    // Variables - Mandatory
    let order_id = req.body.order_id ? req.body.order_id : "";

    // Validation
    let errors = {};
    let err_ind = false;
    if (!order_id || _.isEmpty('' + order_id)) {
        err_ind = true;
        errors.order_id = "FIELDISREQUIRED"
    }

    if (err_ind) return returnError(req, 400, errors, res);

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbriid: order_id
        }, raw: true
    });

    let vehicle_i2go = "";
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
    let validate_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_validate_rules.url;
    validate_path = validate_path.replace("{{incompleteOrderID}}", order_id);

    let error_msg = "";
    let validate = await common.postAPI(
        validate_path,
        { progress: 40, checkBusinessRules: true },
        headers_i2go, req.user.psmbruid, 'C', 'A').catch(err => {
            console.log("Rate incomplete order error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
            return "";
        });
    if (!validate || _.isEmpty(validate)) return returnError(req, 500, "", res, "I2GOERROR", error_msg);//return returnError(req, 500, "UNEXPECTEDERROR", res);
    else {
        // Check if Quotation is Referred
        if (validate.status == 'Referral') {
            // Update Member Vehicle File
            await psmbrveh.update({
                psvehrat: "Y",
                psvehsts: "R",
                psvehstd: new Date(),
                psmbriid: order_id,
            }, {
                where: {
                    id: vehicle.id
                }
            });

            return returnSuccess(200, { order_id: order_id }, res);
        }
    }

    // Rate Incomplete Order
    let rate_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_incomplete_rate.url;
    rate_path = rate_path.replace("{{incompleteOrderID}}", order_id);
    await common.postAPI(rate_path, {
        "checkBusinessRules": false,
        "createNewVersion": false,
        "endorsementNote": false,
        "isMta": false,
        "saveToDb": true,
        "step": 0,
    }, headers_i2go, "C", req.user.psmbruid, "U").then(async () => {
        // Update Member Vehicle File
        await psmbrveh.update({
            psvehrat: "Y",
            psvehsts: "R",
            psvehstd: new Date(),
            psmbriid: order_id,
        }, {
            where: {
                id: vehicle.id
            }
        });

        return returnSuccess(200, { order_id: order_id }, res);
    }).catch(err => {
        // console.log("Rate incomplete order error", err);
        console.log("Rate incomplete order error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        let error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
        if (err.response.data.status == 'decline') {
            if (err.response.data.messages[0] && !_.isEmpty(err.response.data.messages[0])) return returnError(req, 500, "", res, "I2GOERROR", err.response.data.messages[0]);
            // if (err.response.data.messages[0] == 'Vehicle age above 20 years') return returnError(req, 500, "VEHICLEAGEEXCEED", res);
        }
        return returnError(req, 500, "", res, "I2GOERROR", error_msg)
        // return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.update_vehicle = async (req, res) => {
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

    const veh_id = req.body.vehicle_id ? req.body.vehicle_id : "";
    if (!veh_id || _.isEmpty(veh_id)) return returnError(req, 400, { vehicle_id: "FIELDISREQUIRED" }, res);

    const veh_no = req.body.veh_no ? req.body.veh_no : "";
    if (!veh_no || _.isEmpty(veh_no)) return returnError(req, 400, { veh_no: "FIELDISREQUIRED" }, res);

    const road_tax_start = req.body.road_tax_start ? req.body.road_tax_start : "";
    if (!road_tax_start || _.isEmpty('' + road_tax_start)) return returnError(req, 400, { road_tax_start: "FIELDISREQUIRED" }, res);
    // const road_tax_end = req.body.road_tax_end ? req.body.road_tax_end : "";

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbrvid: veh_id
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res)
    else {
        let veh_body = {
            vehRegNo: veh_no,
            incompleteOrder: vehicle.psmbriid,
            roadTaxSdate: road_tax_start,
        }

        let upd_vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_upd_veh_no.url;
        await common.postAPI(upd_vehicle_url, veh_body, headers_i2go, req.user.psmbruid, "C").catch(err => {
            console.log("Update Vehicle Number Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return returnError(req, 500, "", res, "I2GOERROR", err && err.response ? err.response.data ? err.response.data : err.response : err);
        });

        return returnSuccess(200, "RECORDUPDATED", res);
    }
}

exports.update_quotation = async (req, res) => {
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

    let order_id = req.body.order_id ? req.body.order_id : "";
    if (!order_id || _.isEmpty(order_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let plan = req.body.plan ? req.body.plan : "";
    if (!plan || _.isEmpty(plan)) return returnError(req, 500, "PLANISREQUIRED", res);
    else if (plan != 'M' && plan != 'Y') return returnError(req, 500, "INVALIDPLAN", res);

    // Variables - Address
    let addr_line1 = req.body.addr_line1 ? req.body.addr_line1 : "";
    let addr_line2 = req.body.addr_line2 ? req.body.addr_line2 : "";
    let addr_state = req.body.addr_state ? req.body.addr_state : "";
    let addr_city = req.body.addr_city ? req.body.addr_city : "";
    let addr_country = req.body.addr_country ? req.body.addr_country : "";
    let addr_postal_code = req.body.addr_postal_code ? req.body.addr_postal_code : "";

    // Variables - Additional Perils
    let special_perils = req.body.special_perils ? req.body.special_perils : "N";
    let guaranteed_asset_protection = req.body.guaranteed_asset_protection ? req.body.guaranteed_asset_protection : "N";
    let gap_coverage = req.body.gap_coverage ? req.body.gap_coverage : 0;
    let ice_bundled_benefits = req.body.ice_bundled_benefits ? req.body.ice_bundled_benefits : "";
    let motorist_personal_accident = req.body.motorist_personal_accident ? req.body.motorist_personal_accident : "";
    let roadside_assistance_unlimited = req.body.roadside_assistance_unlimited ? req.body.roadside_assistance_unlimited : "";
    let strikes_riots_and_civil_commotion = req.body.strikes_riots_and_civil_commotion ? req.body.strikes_riots_and_civil_commotion : "";
    let windscreen = req.body.windscreen ? req.body.windscreen : "";
    let ws_sum_insured = req.body.windscreen_sum_insured ? req.body.windscreen_sum_insured : 0;
    let ws_claim = req.body.windscreen_claim ? req.body.windscreen_claim : 0;
    let llp = req.body.llp ? req.body.llp : "";
    let road_tax = req.body.road_tax ? req.body.road_tax : "N";
    let road_tax_month = req.body.road_tax_month ? req.body.road_tax_month : "";

    // Validations
    let err_ind = false;
    let errors = {};
    if (guaranteed_asset_protection == "Y") {
        if (!gap_coverage || gap_coverage <= 0) {
            err_ind = true;
            errors.gap_coverage = "INVALIDCOVERAGEPLAN"
        }
    } else if (guaranteed_asset_protection != "Y" && guaranteed_asset_protection != "N") {
        err_ind = true;
        errors.guaranteed_asset_protection = "INVALIDDATAVALUE";
    }

    if (special_perils != "Y" && special_perils != "N") {
        err_ind = true;
        errors.special_perils = "INVALIDDATAVALUE";
    }
    if (ice_bundled_benefits != "Y" && ice_bundled_benefits != "N") {
        err_ind = true;
        errors.ice_bundled_benefits = "INVALIDDATAVALUE";
    }
    if (motorist_personal_accident != "Y" && motorist_personal_accident != "N") {
        err_ind = true;
        errors.motorist_personal_accident = "INVALIDDATAVALUE";
    }
    if (roadside_assistance_unlimited != "Y" && roadside_assistance_unlimited != "N") {
        err_ind = true;
        errors.roadside_assistance_unlimited = "INVALIDDATAVALUE";
    }
    if (strikes_riots_and_civil_commotion != "Y" && strikes_riots_and_civil_commotion != "N") {
        err_ind = true;
        errors.strikes_riots_and_civil_commotion = "INVALIDDATAVALUE";
    }
    if (windscreen != "Y" && windscreen != "N") {
        err_ind = true;
        errors.windscreen = "INVALIDDATAVALUE";
    }
    else if (windscreen == "Y") {
        if (!ws_sum_insured || ws_sum_insured <= 0) {
            err_ind = true;
            errors.ws_sum_insured = "INVALIDDATAVALUE";
        }
        // if (!ws_claim || ws_claim <= 0) {
        //     err_ind = true;
        //     errors.ws_claim = "INVALIDDATAVALUE";
        // }
    }
    if (llp != "Y" && llp != "N") {
        err_ind = true;
        errors.llp = "INVALIDDATAVALUE";
    }
    if (road_tax != "Y" && road_tax != "N") {
        err_ind = true;
        errors.road_tax = "INVALIDDATAVALUE";
    } else {
        if (road_tax == 'Y') {
            if (!road_tax_month || _.isEmpty('' + road_tax_month)) {
                err_ind = true;
                errors.road_tax_month = "FIELDISREQUIRED";
            } else if ((road_tax_month != 6 || road_tax_month != '6') && (road_tax_month != 12 || road_tax_month != '12')) {
                err_ind = true;
                errors.road_tax_month = "INVALIDDATAVALUE";
            }

            if (!addr_line1 || _.isEmpty(addr_line1)) {
                err_ind = true;
                errors.addr_line1 = "FIELDISREQUIRED";
            }
            if (!addr_state || _.isEmpty(addr_state)) {
                err_ind = true;
                errors.addr_state = "FIELDISREQUIRED";
            }
            if (!addr_city || _.isEmpty(addr_city)) {
                err_ind = true;
                errors.addr_city = "FIELDISREQUIRED";
            }
            if (!addr_country || _.isEmpty(addr_country)) {
                err_ind = true;
                errors.addr_country = "FIELDISREQUIRED";
            }
            if (!addr_postal_code || _.isEmpty(addr_postal_code)) {
                err_ind = true;
                errors.addr_postal_code = "FIELDISREQUIRED";
            }
        }
    }

    if (err_ind) return returnError(req, 400, errors, res);

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbriid: order_id
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);

    // Get Quotation
    let quotation_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
    quotation_path = quotation_path.replace("{{incompleteOrderID}}", vehicle.psmbriid);

    let quotation = await common.getAPI(quotation_path, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (!quotation || _.isEmpty(quotation)) return returnError(req, 500, "NORECORDFOUND", res);

    // Get Vehicle
    let i2go_vehicle = quotation.items[0];

    // Format Patch Vehicle Path
    let patch_vehicle_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
    patch_vehicle_path = patch_vehicle_path.replace("{{vehicle}}", vehicle.psmbrvid);

    // Update Additional Perils
    for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
        let obj = i2go_vehicle.attributes[i];

        if (obj.key == "special_perils") {
            obj.value = special_perils == "Y" ? true : false
            obj.value_display = special_perils == "Y" ? "Yes" : "No"
        } else if (obj.key == "guaranteed_asset_protection") {
            obj.value = guaranteed_asset_protection == "Y" ? true : false;
            obj.value_display = guaranteed_asset_protection == "Y" ? "Yes" : "No"
        } else if (obj.key == "gap_coverage") {
            obj.value = guaranteed_asset_protection == "Y" ? gap_coverage : 0;
            obj.value_display = guaranteed_asset_protection == "Y" ? gap_coverage : 0;
        } else if (obj.key == "ice_bundled_benefits") {
            obj.value = ice_bundled_benefits == "Y" ? true : false
            obj.value_display = ice_bundled_benefits == "Y" ? "Yes" : "No";
        } else if (obj.key == "motorist_personal_accident") {
            obj.value = motorist_personal_accident == "Y" ? true : false
            obj.value_display = motorist_personal_accident == "Y" ? "Yes" : "No"
        } else if (obj.key == "roadside_assistance_unlimited") {
            obj.value = roadside_assistance_unlimited == "Y" ? true : false
            obj.value_display = roadside_assistance_unlimited == "Y" ? "Yes" : "No"
        } else if (obj.key == "strikes_riots_and_civil_commotion") {
            obj.value = strikes_riots_and_civil_commotion == "Y" ? true : false
            obj.value_display = strikes_riots_and_civil_commotion == "Y" ? "Yes" : "No"
        } else if (obj.key == "llp") {
            obj.value = llp == "Y" ? true : false
            obj.value_display = llp == "Y" ? "Yes" : "No"
        } else if (obj.key == "windscreen") {
            obj.value = windscreen == "Y" ? true : false
            obj.value_display = windscreen == "Y" ? "Yes" : "No"
        } else if (obj.key == "windscreen_sum_insured") {
            obj.value = windscreen == "Y" ? ws_sum_insured : 0
            obj.value_display = windscreen == "Y" ? ws_sum_insured : 0
        } else if (obj.key == "windscreen_claim") {
            obj.value = windscreen == "Y" ? ws_claim : 0
            obj.value_display = windscreen == "Y" ? ws_claim : 0
        } else if (obj.key == "road_tax_one_year") {
            if (road_tax == "Y" && (road_tax_month == 12 || road_tax_month == '12')) {
                obj.value = true;
                obj.value_display = "Yes"
            } else {
                obj.value = false;
                obj.value_display = 'No'
            }
        } else if (obj.key == "road_tax_six_months") {
            if (road_tax == "Y" && (road_tax_month == 6 || road_tax_month == '6')) {
                obj.value = true;
                obj.value_display = "Yes"
            } else {
                obj.value = false;
                obj.value_display = 'No'
            }
        }
    }

    // Check Key
    let gap_exist = await getVehicle_field(i2go_vehicle.attributes, "guaranteed_asset_protection", true);
    let coverage_exist = await getVehicle_field(i2go_vehicle.attributes, "gap_coverage", true);
    if (guaranteed_asset_protection == 'Y') {
        if (gap_exist != "") {
            // Update it 
            let gap_found = false;
            let coverage_found = false;
            for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                let obj = i2go_vehicle.attributes[i];
                if (obj.key == 'guaranteed_asset_protection') {
                    obj.value = true;
                    obj.value_display = "Y"
                    gap_found = true;
                }
                if (coverage_exist != "" && obj.key == 'gap_coverage') {
                    obj.value = gap_coverage;
                    obj.value_display = gap_coverage;
                    coverage_found = true;
                }
                if (gap_found && coverage_found) break;
            }
            if (gap_found && !coverage_found) {
                i2go_vehicle.attributes.push({
                    "key": "gap_coverage",
                    "key_display": "Gap Coverage",
                    "value": gap_coverage,
                    "value_display": gap_coverage
                })
            }
        } else {
            i2go_vehicle.attributes.push({
                "key": "guaranteed_asset_protection",
                "key_display": "Guaranteed Asset Protection (GAP)",
                "value": true,
                "value_display": "Yes"
            });
            i2go_vehicle.attributes.push({
                "key": "gap_coverage",
                "key_display": "Gap Coverage",
                "value": gap_coverage,
                "value_display": gap_coverage
            });
        }
    } else {
        if (gap_exist != "") {
            let gap_found = false;
            for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                let obj = i2go_vehicle.attributes[i];
                if (obj.key == "guaranteed_asset_protection") {
                    gap_found = true;
                    obj.value = false;
                    obj.value_display = "No";
                }
                if (gap_found) break;
            }
        } else {
            i2go_vehicle.attributes.push({
                "key": "guaranteed_asset_protection",
                "key_display": "Guaranteed Asset Protection (GAP)",
                "value": false,
                "value_display": "No"
            });
        }
        if (coverage_exist != "") {
            let coverage_found = false;
            for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                let obj = i2go_vehicle.attributes[i];
                if (obj.key == "gap_coverage") {
                    coverage_found = true;
                    obj.value = 0;
                    obj.value_display = 0;
                }
                if (coverage_found) break;
            }
        } else {
            i2go_vehicle.attributes.push({
                "key": "gap_coverage",
                "key_display": "Gap Coverage",
                "value": 0,
                "value_display": 0
            });
        }
    }

    let smrt_exist = await getVehicle_field(i2go_vehicle.attributes, "road_tax_six_months", true);
    let oyrt_exist = await getVehicle_field(i2go_vehicle.attributes, "road_tax_one_year", true);
    if (road_tax == "Y") {
        if (road_tax_month == 6 || road_tax_month == '6') {
            if (smrt_exist == "" && oyrt_exist == "") {
                i2go_vehicle.attributes.push({
                    "key": "road_tax_one_year",
                    "key_display": "Road Tax (1 year)",
                    "value": false,
                    "value_display": "No"
                });

                i2go_vehicle.attributes.push({
                    "key": "road_tax_six_months",
                    "key_display": "Road Tax (6 months)",
                    "value": true,
                    "value_display": "Yes"
                });
            } else {
                if (smrt_exist != "") {
                    // Update Six Month Road Tax
                    let smrt_found = false;
                    for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                        let obj = i2go_vehicle.attributes[i];
                        if (obj.key == "road_tax_six_months") {
                            obj.value = true;
                            obj.value_display = "Yes"
                            smrt_found = true;
                        }
                        if (smrt_found) break;
                    }
                } else {
                    i2go_vehicle.attributes.push({
                        "key": "road_tax_six_months",
                        "key_display": "Road Tax (6 months)",
                        "value": true,
                        "value_display": "Yes"
                    });
                }

                if (oyrt_exist != "") {
                    // Update Six Month Road Tax
                    let oyrt_found = false;
                    for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                        let obj = i2go_vehicle.attributes[i];
                        if (obj.key == "road_tax_one_year") {
                            obj.value = false;
                            obj.value_display = "No"
                            oyrt_found = true;
                        }
                        if (oyrt_found) break;
                    }
                } else {
                    i2go_vehicle.attributes.push({
                        "key": "road_tax_one_year",
                        "key_display": "Road Tax (1 year)",
                        "value": false,
                        "value_display": "No"
                    });
                }
            }
        } else {
            if (smrt_exist == "" && oyrt_exist == "") {
                i2go_vehicle.attributes.push({
                    "key": "road_tax_one_year",
                    "key_display": "Road Tax (1 year)",
                    "value": true,
                    "value_display": "Yes"
                });

                i2go_vehicle.attributes.push({
                    "key": "road_tax_six_months",
                    "key_display": "Road Tax (6 months)",
                    "value": false,
                    "value_display": "No"
                });
            } else {
                if (oyrt_exist != "") {
                    // Update Six Month Road Tax
                    let oyrt_found = false;
                    for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                        let obj = i2go_vehicle.attributes[i];
                        if (obj.key == "road_tax_one_year") {
                            obj.value = true;
                            obj.value_display = "Yes"
                            oyrt_found = true;
                        }
                        if (oyrt_found) break;
                    }
                } else {
                    i2go_vehicle.attributes.push({
                        "key": "road_tax_one_year",
                        "key_display": "Road Tax (1 year)",
                        "value": true,
                        "value_display": "Yes"
                    });
                }

                if (smrt_exist != "") {
                    // Update Six Month Road Tax
                    let smrt_found = false;
                    for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                        let obj = i2go_vehicle.attributes[i];
                        if (obj.key == "road_tax_six_months") {
                            obj.value = false;
                            obj.value_display = "No"
                            smrt_found = true;
                        }
                        if (smrt_found) break;
                    }
                } else {
                    i2go_vehicle.attributes.push({
                        "key": "road_tax_six_months",
                        "key_display": "Road Tax (6 months)",
                        "value": false,
                        "value_display": "No"
                    });
                }
            }
        }
    } else {
        if (oyrt_exist == "") {
            i2go_vehicle.attributes.push({
                "key": "road_tax_one_year",
                "key_display": "Road Tax (1 year)",
                "value": false,
                "value_display": "No"
            });
        } else {
            let oyrt_found = false;
            for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                let obj = i2go_vehicle.attributes[i];
                if (obj.key == "road_tax_one_year") {
                    obj.value = false;
                    obj.value_display = "No"
                    oyrt_found = true;
                }
                if (oyrt_found) break;
            }
        }

        if (smrt_exist == "") {
            i2go_vehicle.attributes.push({
                "key": "road_tax_six_months",
                "key_display": "Road Tax (6 months)",
                "value": false,
                "value_display": "No"
            });
        } else {
            let smrt_found = false;
            for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                let obj = i2go_vehicle.attributes[i];
                if (obj.key == "road_tax_six_months") {
                    obj.value = false;
                    obj.value_display = "No"
                    smrt_found = true;
                }
                if (smrt_found) break;
            }
        }
    }

    let addr_exist = await getVehicle_field(i2go_vehicle.attributes, "road_tax_address", true);
    let formatted_address = "";
    if (addr_line2 && !_.isEmpty(addr_line2))
        formatted_address =
            addr_line1 + " " + addr_line2 + " " + addr_state + " " + addr_city + " " + addr_country + " " + addr_postal_code;
    else formatted_address = addr_line1 + " " + addr_state + " " + addr_city + " " + addr_country + " " + addr_postal_code;

    if (addr_exist == "") {
        i2go_vehicle.attributes.push({
            "key": "road_tax_address",
            "key_display": "Road Tax Address",
            "value": {
                line1: addr_line1,
                line2: addr_line2,
                state: addr_state,
                city: addr_city,
                country: addr_country,
                postal_code: addr_postal_code
            },
            "value_display": formatted_address
        });
    } else {
        let address_found = false;
        for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
            let obj = i2go_vehicle.attributes[i];
            if (obj.key == "road_tax_address") {
                obj.value = {
                    line1: addr_line1,
                    line2: addr_line2,
                    state: addr_state,
                    city: addr_city,
                    country: addr_country,
                    postal_code: addr_postal_code
                };
                obj.value_display = formatted_address
                address_found = true;
            }
            if (address_found) break;
        }
    }

    // Trigger Patch Vehicle
    await common.postAPI(patch_vehicle_path, { attributes: i2go_vehicle.attributes }, headers_i2go, req.user.psmbruid, "C", "A").catch(err => {
        console.log("Patch Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    })

    // Check Payment Scheme
    if (plan == "Y") plan = "Yearly";
    else if (plan == "M") plan = "Monthly";

    if (quotation.paymentScheme != plan) {
        // Patch Order
        let patch_order_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_incomplete_patch.url;
        patch_order_url = patch_order_url.replace("{{incompleteOrderID}}", order_id);

        let patch_order = await common.postAPI(patch_order_url,
            { paymentScheme: plan, recurrenceScheme: plan },
            headers_i2go, req.user.psmbruid, "C", "A").catch(err => {
                console.log("Patch Incomplete Order Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return false;
            });
        if (!patch_order) return returnError(req, 500, "UNEXPECTEDERROR", res);
    }

    // Trigger Rate Quotation
    let rate_quotation_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_incomplete_rate.url;
    rate_quotation_path = rate_quotation_path.replace("{{incompleteOrderID}}", order_id);

    await common.postAPI(rate_quotation_path, {
        "checkBusinessRules": false,
        "createNewVersion": false,
        "endorsementNote": false,
        "isMta": false,
        "saveToDb": true,
        "step": 0
    }, headers_i2go, "C", req.user.psmbruid, "U").then(() => {
        return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    }).catch(err => {
        console.log("Patch Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.list_policy = async (req, res) => {
    let exp_ind = req.query.exp_ind ? req.query.exp_ind : false;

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

    // Get Vehicle with Policy
    let vehicles = await psmbrveh.findAll({
        where: {
            [Op.or]: [
                { psmbruid: req.user.psmbruid },
                { pspsruid: req.user.psmbrpid },
                { psmdruid: req.user.psmbrpid },
            ],
            psvehpol: { [Op.ne]: "" }
        }, raw: true
    });

    let policies = [];
    let today = new Date();
    today.setHours(23, 59, 59, 999);
    for (var i = 0; i < vehicles.length; i++) {
        let obj = vehicles[i];

        // Check Vehicle Incomplete Order
        let order_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
        order_url = order_url.replace("{{incompleteOrderID}}", obj.psmbriid);
        let order = await common.getAPI(order_url, {}, headers_i2go, req.user.pmsbruid, "C", true).catch(err => {
            console.log("Get Order Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
            return "";
        });
        if (!_.isEmpty(order)) {
            // Check if Policy is Expired
            let expiry = new Date(order.endDate);
            let expired = false;
            if (expiry.getTime() < today.getTime()) {
                expired = true;
            }

            if ((exp_ind && expired) || !expired) {
                // Get Policy Information
                let policy_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
                policy_url = policy_url.replace("{{versionID}}", order.policyVersion.id);
                let policy = await common.getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
                    console.log("Get Policy Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return "";
                });
                if (policy && !_.isEmpty(policy)) {
                    let creator = await psmbrprf.findOne({
                        where: {
                            psmbruid: obj.psmbruid
                        }, raw: true, attributes: ['psmbrnme']
                    });
                    if (creator) obj.creator = creator.psmbrnme;
                    else obj.creator = "";

                    if (obj.pspsruid && !_.isEmpty(obj.pspsruid)) {
                        let purchaser = await psmbrprf.findOne({
                            where: {
                                psmbrpid: obj.pspsruid
                            }, raw: true, attributes: ['psmbrnme']
                        });
                        if (purchaser) obj.purchaser = purchaser.psmbrnme;
                        else obj.purchaser = "";
                    } else obj.purchaser = "";

                    if (obj.pspsruid && !_.isEmpty(obj.pspsruid)) {
                        let main_driver = await psmbrprf.findOne({
                            where: {
                                psmdruid: obj.pspsruid
                            }, raw: true, attributes: ['psmbrnme']
                        });
                        if (main_driver) obj.main_driver = main_driver.psmbrnme;
                        else obj.main_driver = "";
                    } else obj.main_driver = "";

                    policies.push({
                        policyNumber: policy.policy.number,
                        startDate: policy.startDate,
                        endDate: policy.endDate,
                        recurringScheme: policy.recurrenceScheme,
                        veh_chasis: obj.psvehchn,
                        veh_no: obj.psvehcpl,
                        veh_id: obj.psmbrvid,
                        order_id: obj.psmbriid,
                        policy_id: obj.psvehpol,
                        creator: obj.creator,
                        purchaser: obj.purchaser,
                        main_driver: obj.main_driver,
                        version_id: order.policyVersion.id
                    });
                }
            }
        }
    }
    return returnSuccess(200, policies, res);
}

exports.gen_quotation = async (req, res) => {
    // Variables
    let fullName = req.body.fullName ? req.body.fullName : "";
    let veh_no = req.body.vehNo ? req.bdoy.vehNo : "";
    let ic_no = req.body.icNo ? req.body.icNo : "";
    let post_code = req.body.postCode ? req.body.postCode : "";
    let email = req.body.email ? req.body.email : "";
    let mobile = req.body.mobile ? req.body.mobile : "";
    let custType = req.body.custType ? req.body.custType : "";

    // Find Existing Member
    let member = await psmbrprf.findOne({
        where: {
            psmbreml: email
        }, raw: true
    });

    if (!member) {
        let vehicle = await psmbrveh.findOne({
            where: {
                psvehcpl: veh_no
            }, raw: true
        });

        if (vehicle) {
            // return quotation
            return returnError(req, 500, "METHODUNAVAILABLE", res);
        } else {
            // generate new quotation
            return returnError(req, 500, "METHODUNAVAILABLE", res);
        }
    } else {
        // 1. Create BP
        const postData_i2go = {
            "email": email,
            "fullName": fullName,
            "gender": "Male",
            "maritalStatus": "Married",
            "dob": "1990-01-01",
            "phoneNumber": mobile,
            "duplicateCheck": true,
            "duplicateCheckFields": [
                "email"
            ],
            "incrementEmail": false
        }

        let headers_i2go = {
            "Content-Type": 'application/json',
        }

        let i2go_response = await common.postAPI(
            process.env.I2GO_BASE_URL + i2goConfig.i2go_regUser.url,
            postData_i2go,
            headers_i2go,
            email, "C"
        ).catch(err => {
            console.log("i2go Create User Error", err && err.data ? err.data.data ? err.data.data : err.data : err);
            err_ind = true;
        });

        if (err_ind) return returnError(req, 500, "GENQUOTEERROR", res);

        if (i2go_response) {
            if (main_driver.message == "User Fetched!") {
                // Existing User
                return returnError(req, 500, "METHODUNAVAILABLE", res);
            } else {
                // Create Temp User File
                await psmbrvmd.create({
                    psmbrpid: i2go_response.data.self.id,
                    psmbrpwd: i2go_response.data.password,
                    psmbrphn: mobile,
                    psmbrtyp: "MB"
                });

                // Check ISM for Vehicle Information
                let ism_info_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_search.url;
                let ism_info = await common.postAPI(ism_info_url, {
                    veh_reg_no: veh_no
                }, headers_i2go, req.user.psmbruid, "C").catch(err => {
                    console.log("Get Vehicle Details from ISM Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return "";
                });

                if (!ism_info || _.isEmpty(ism_info)) {
                    return returnError(req, 400, { vehNo: "NORECORDFOUND" }, res);
                } else {
                    // Get Vehicle Style
                    let veh_style = "";
                    let get_style_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_style.url;
                    get_style_url = get_style_url.replace("{{nvic}}", ism_info.data.nvic);
                    veh_style = await common.getAPI(get_style_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
                        console.log("Get Vehicle NVIC Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                        return "";
                    });

                    if (!veh_style || _.isEmpty(veh_style))
                        return returnError(req, 400, { vehNo: "NORECORDFOUND" }, res);

                    // Get Vehicle Sum Insured
                    let veh_sum_insured = "";
                    let get_sum_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_sum_insured.url;
                    get_sum_url = get_sum_url.replace("{{nvic}}", ism_info.data.nvic);
                    get_sum_url = get_sum_url.replace("{{postCode}}", postCode);
                    veh_sum_insured = await common.getAPI(get_sum_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
                        console.log("Get Vehicle Sum Insured Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                        return "";
                    });
                    if (!veh_sum_insured || veh_sum_insured == 0 || _.isEmpty(veh_sum_insured)) veh_sum_insured = 0;
                    else veh_sum_insured = veh_sum_insured.sumInsured;

                    // 4. Create i2go Vehicle
                    let create_vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_add.url;

                    // Format Input
                    const body_create_vehicle = {
                        "name": veh_chasis,
                        "amount": 0,
                        "number": "",
                        "attributes": [
                            {
                                "key": "reason",
                                "key_display": "Reason",
                                "value": "New",
                                "value_display": "New"
                            },
                            {
                                "key": "vehicle_registration_number",
                                "key_display": "Vehicle Registration Number",
                                "value": veh_no,
                                "value_display": veh_no
                            },
                            {
                                "key": "sum_insured",
                                "key_display": "Sum Insured",
                                "value": veh_sum_insured,
                                "value_display": veh_sum_insured
                            },
                            {
                                "key": "type_of_use",
                                "key_display": "Type of use",
                                "value": custType == "COM" ? "private_company" : "private_individual",
                                "value_display": custType == "COM" ? "Company" : "Individual"
                            },
                            {
                                "key": "ism_nvic",
                                "key_display": "ISM NVIC",
                                "value": ism_info.data.nvic,
                                "value_display": ism_info.data.nvic
                            },
                            {
                                "key": "cubic_capacity",
                                "key_display": "Unit of Measure (Cubic Capacity)",
                                "value": ism_info.data.cubicCapacity,
                                "value_display": ism_info.data.cubicCapacity
                            },
                            {
                                "key": "engine_number",
                                "key_display": "Engine Number",
                                "value": ism_info.data.engineNo,
                                "value_display": ism_info.data.engineNo
                            },
                            {
                                "key": "chassis_number",
                                "key_display": "Chassis Number",
                                "value": ism_info.data.chassisNo,
                                "value_display": ism_info.data.chassisNo
                            },
                            {
                                "key": "make",
                                "key_display": "Make",
                                "value": ism_info.data.vehMake,
                                "value_display": ism_info.data.vehMake
                            },
                            {
                                "key": "model",
                                "key_display": "Model",
                                "value": ism_info.data.vehModel,
                                "value_display": ism_info.data.vehModel
                            },
                            {
                                "key": "variant",
                                "key_display": "Variant",
                                "value": veh_style[0].carVariant || "",
                                "value_display": veh_style[0].carVariant || ""
                            },
                            {
                                "key": "year_of_manufacture",
                                "key_display": "Year of Manufacture",
                                "value": ism_info.data.yearOfMake,
                                "value_display": ism_info.data.yearOfMake
                            },
                            {
                                "key": "model_description",
                                "key_display": "Model Description",
                                "value": customVariant || "",
                                "value_display": customVariant || "",
                            },
                            {
                                "key": "body_type",
                                "key_display": "Body Type",
                                "value": ism_info.data.bodyType,
                                "value_display": ism_info.data.bodyType
                            },
                            {
                                "key": "local_import_indicator",
                                "key_display": "Local Import Indicator",
                                "value": ism_info.data.builtType,
                                "value_display": ism_info.data.builtType
                            },
                            {
                                "key": "has_previous_ncd",
                                "key_display": "Do you have NCD transfer?",
                                "value": false,
                                "value_display": "No",
                            }
                        ]
                    }

                    // Create Vehicle
                    let create_vehicle = await common.postAPI(create_vehicle_url, body_create_vehicle, headers_i2go, req.user.psmbruid, "C").catch(err => {
                        console.log("Get Vehicle NVIC Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                        return false;
                    });

                    if (!create_vehicle) return returnError(req, 500, "UNEXPECTEDERROR", res);
                    else {
                        // Check if have previous vehicle
                        let prev_vehicle = await psmbrveh.findOne({
                            where: {
                                psmbreml: email
                            }, raw: true, attributes: ['psvehfav']
                        });

                        // Create psmbrveh Records
                        await psmbrveh.create({
                            psmbruid: i2go_response.data.self.id,
                            psmbrvid: create_vehicle.self.id,
                            psvehchn: ism_info.data.chassisNo,
                            psvehcpl: veh_no,
                            psvehfav: prev_vehicle ? prev_vehicle.psvehfav == "Y" ? "N" : "Y" : "Y",
                            psvehact: "Y",
                            psvehbtp: veh_style[0].extraData.style,
                            psvehclr: "WHT"
                        }).then(() => {
                            // Patch Additional Data


                            // return returnSuccess(200, { vehicle_id: create_vehicle.self.id }, res);
                        }).catch(err => {
                            console.log("Create Vehicle Error (psmbrveh)", err);
                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                        });
                    }
                }

            }


        } else {
            password = "";
            psmbrpid = "";
        }
    }
}

exports.topup = async (req, res) => {
    let version_id = req.query.version_id ? req.query.version_id : "";
    if (!version_id || _.isEmpty(version_id)) return returnError(req, 400, { version_id: "FIELDISREQUIRED" }, res);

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
    let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, true, false, req.user.psmbruid);
    if (!policy_information || _.isEmpty(policy_information)) return returnError(req, 500, "NORECORDFOUND", res);

    // Get Pending Quotations
    let quotations = await vehicle_common.get_upcoming_payment(headers_i2go, member.psmbrpid, policy_information.policy.number, req.user.psmbruid);
    if (quotations.length > 0) quotations = quotations[0];
    let quotation_id = quotations.quotationId && !_.isEmpty(quotations.quotationId) ? quotations.quotationId : "";

    if (!quotation_id || _.isEmpty(quotation_id)) return returnError(req, 500, "NOQUOTATIONFOUND", res);

    let topup_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_topup.url;
    topup_url = topup_url.replace("{{incompleteOrderID}}", quotation_id);

    await common.getAPI(topup_url, {}, headers_i2go, req.user.psmbruid, "C", false).then((resp) => {
        // console.log(resp);
        return returnSuccess(200, { order_id: quotation_id }, res);
    }).catch(err => {
        console.log("i2go Topup Error", err && err.response ? err.response.data ? err.response.data.message ? err.response.data.message : err.response.data : err.response : err);
        if (err.response.data.message == "This quotation has already been paid." || err.response.data.message == "This quotation is not eligible for Topup!") {
            return returnError(req, 500, "INVALIDQUOT", res);
        } else {
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        }
    })
}

exports.extension = async (req, res) => {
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

    const veh_id = req.body.veh_id ? req.body.veh_id : "";
    const ext_duration = req.body.ext_duration ? req.body.ext_duration : "";

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbrvid: veh_id
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        if (!vehicle.psvehpol || _.isEmpty(vehicle.psvehpol)) return returnError(req, 500, "POLICYNOTFOUND", res);
        else {
            // Get Policy ID
            let get_quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
            get_quotation_url = get_quotation_url.replace("{{incompleteOrderID}}", vehicle.psmbriid);
            let quotation = await common.getAPI(get_quotation_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
                console.log("Get Activity ID Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            });
            if (!quotation || _.isEmpty(quotation)) return returnError(req, 500, "UNEXPECTEDERROR", res);

            // Get Activity ID
            let get_activity_id_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_activity_category.url;
            get_activity_id_url = get_activity_id_url.replace("{{ACTIVITY}}", "policy_extension");

            let activity_id = await common.getAPI(get_activity_id_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
                console.log("Get Activity ID Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            })
            if (!activity_id || _.isEmpty(activity_id)) return returnError(req, 500, "UNEXPECTEDERROR", res);

            // Get Activity Attributes
            let get_attributes_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_activity_attributes.url;
            get_attributes_url = get_attributes_url.replace("{{activityCategoryID}}", activity_id[0].self.id);
            let attributes = await common.getAPI(get_attributes_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
                console.log("Get Activity Attributes Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return "";
            })
            if (!attributes || _.isEmpty(attributes)) return returnError(req, 500, "UNEXPECTEDERROR", res);

            // Create Activity
            let attributes_formatted = [];
            for (var i = 0; i < attributes.length; i++) {
                let obj = attributes[i];
                attributes_formatted.push({
                    attribute: obj.self.href,
                    value: ext_duration
                });
            }

            let body_create_activity = {
                "category": activity_id[0].self.id,
                "description": "MTA for Policy: " + vehicle.psvehpol,
                "priority": "56ec8189-21b8-42a7-961c-b5cf57420ef9",
                "linkedTo": quotation.policy.self.href,
                "values": attributes_formatted
            }

            let create_activity_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_create_activity.url;
            await common.postAPI(create_activity_url, body_create_activity, headers_i2go, req.user.psmbruid, "C").then(() => {
                return returnSuccessMessage(req, 200, "RECORDCREATED", res);
            }).catch(err => {
                console.log("Create Activity Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            })
        }
    }
}

exports.create_holder = async (req, res) => {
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

    let full_name = req.body.full_name ? req.body.full_name : "";
    let id_type = req.body.id_type ? req.body.id_type : "";
    let id_number = req.body.id_number ? req.body.id_number : "";
    let id_number2 = req.body.id_number2 ? req.body.id_number2 : "";
    let dob = req.body.dob ? req.body.dob : "";
    let gender = req.body.gender ? req.body.gender : "";

    let create_ph_body = {
        "idType": id_type, //National ID / Passport
        "idNumber": id_number,
        "nationality": "Malaysian",
        // "emailPrimary": "{{$randomLoremWord}}@mailinator.com",
        "fullName": full_name,
        "dob": dob,
        "gender": gender,
        "maritalStatus": "Married",
        // "phoneHome": "0123456789",
        // "phoneMobile": "0123456789",
        "category": "Person",
        "duplicateCheck": true,
        "duplicateCheckFields": [
            "id_number"
        ]
        ,
        "extraData": [
            // {
            //     "key": "employment_status",
            //     "key_display": "Employment Status",
            //     "value": "Permanent",
            //     "value_display": "Permanent"
            // },
        ]
    }

    if (!_.isEmpty(id_number2)) create_ph_body.extraData.push({
        "key": "old_business_registration_no",
        "key_display": "Business Registration No (Old)",
        "value": id_number2,
        "value_display": id_number2
    });

}

exports.request_add_vehicle = async (req, res) => {
    // //Validation
    const { errors, isValid } = validatePsmbrvehInput(
        JSON.parse(req.body.psrqtbdy),
        "A"
    );
    if (!isValid) return returnError(req, 400, errors, res);
    // Validate Code
    let ddlErrors = {};
    // let sts = await common.retrieveSpecificGenCodes(
    //   req,
    //   "APRV",
    //   JSON.parse(req.body.psrqtbdy).psrqtsts
    // );
    // if (!sts || _.isEmpty(sts.prgedesc)) ddlErrors.psrqtsts = "INVALIDDATAVALUE";

    if (!_.isEmpty(ddlErrors)) return returnError(req, 400, ddlErrors, res);
    let body = JSON.parse(req.body.psrqtbdy);
    // let isExist = await psrwdtrx.findOne({
    //   where: { pstrxref: body.pstrxref },
    //   raw: true,
    //   attributes: ["pstrxref"],
    // });
    // if (isExist) return returnError(req, 400, { pstrxref: "RECORDEXISTS" }, res);

    let member = await psrwdmbr.findOne({
        where: { psrwmuid: body.psrwmuid },
        attributes: ["psrwmeml", "psrwmphn"],
    });

    if (member) {
        body.psrwmeml = member.psrwmeml
        body.psrwmphn = member.psrwmphn
    } else {
        body.psrwmeml = ""
        body.psrwmphn = ""
    }

    let vehicleCount = await psmbrveh.count({ where: { psmbruid: body.psrwmuid }, raw: true })
    body.currentVehicleNo = vehicleCount

    req.body.psrqtkey = JSON.stringify({ psmbruid: body.psrwmuid });

    req.body.psrqtbdy = JSON.stringify(body);
    const t = await connection.sequelize.transaction();
    try {
        common.generateRequest(req, t);
    } catch (err) {
        await t.rollback();
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    } finally {
        return returnSuccessMessage(req, 200, "REQUESTSENT", res);
    }
}

exports.update_quotation_min = async (req, res) => {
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

    let order_id = req.body.order_id ? req.body.order_id : "";
    if (!order_id || _.isEmpty(order_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let plan = req.body.plan ? req.body.plan : "";
    if (!plan || _.isEmpty(plan)) return returnError(req, 500, "PLANISREQUIRED", res);
    else if (plan != 'M' && plan != 'Y') return returnError(req, 500, "INVALIDPLAN", res);

    // Variables - Address
    let addr_line1 = req.body.addr_line1 ? req.body.addr_line1 : "";
    let addr_line2 = req.body.addr_line2 ? req.body.addr_line2 : "";
    let addr_state = req.body.addr_state ? req.body.addr_state : "";
    let addr_city = req.body.addr_city ? req.body.addr_city : "";
    let addr_country = req.body.addr_country ? req.body.addr_country : "";
    let addr_postal_code = req.body.addr_postal_code ? req.body.addr_postal_code : "";

    // Variables - Additional Perils
    let special_perils = req.body.special_perils ? req.body.special_perils : "N";
    let guaranteed_asset_protection = req.body.guaranteed_asset_protection ? req.body.guaranteed_asset_protection : "N";
    let gap_coverage = req.body.gap_coverage ? req.body.gap_coverage : 0;
    let ice_bundled_benefits = req.body.ice_bundled_benefits ? req.body.ice_bundled_benefits : "";
    let motorist_personal_accident = req.body.motorist_personal_accident ? req.body.motorist_personal_accident : "";
    let roadside_assistance_unlimited = req.body.roadside_assistance_unlimited ? req.body.roadside_assistance_unlimited : "";
    let strikes_riots_and_civil_commotion = req.body.strikes_riots_and_civil_commotion ? req.body.strikes_riots_and_civil_commotion : "";
    let windscreen = req.body.windscreen ? req.body.windscreen : "";
    let ws_sum_insured = req.body.windscreen_sum_insured ? req.body.windscreen_sum_insured : 0;
    let ws_claim = req.body.windscreen_claim ? req.body.windscreen_claim : 0;
    let llp = req.body.llp ? req.body.llp : "";
    let road_tax = req.body.road_tax ? req.body.road_tax : "N";
    let road_tax_month = req.body.road_tax_month ? req.body.road_tax_month : "";

    // Validations
    let err_ind = false;
    let errors = {};
    if (guaranteed_asset_protection == "Y") {
        if (!gap_coverage || gap_coverage <= 0) {
            err_ind = true;
            errors.gap_coverage = "INVALIDCOVERAGEPLAN"
        }
    } else if (guaranteed_asset_protection != "Y" && guaranteed_asset_protection != "N") {
        err_ind = true;
        errors.guaranteed_asset_protection = "INVALIDDATAVALUE";
    }

    if (special_perils != "Y" && special_perils != "N") {
        err_ind = true;
        errors.special_perils = "INVALIDDATAVALUE";
    }
    if (ice_bundled_benefits != "Y" && ice_bundled_benefits != "N") {
        err_ind = true;
        errors.ice_bundled_benefits = "INVALIDDATAVALUE";
    }
    if (motorist_personal_accident != "Y" && motorist_personal_accident != "N") {
        err_ind = true;
        errors.motorist_personal_accident = "INVALIDDATAVALUE";
    }
    if (roadside_assistance_unlimited != "Y" && roadside_assistance_unlimited != "N") {
        err_ind = true;
        errors.roadside_assistance_unlimited = "INVALIDDATAVALUE";
    }
    if (strikes_riots_and_civil_commotion != "Y" && strikes_riots_and_civil_commotion != "N") {
        err_ind = true;
        errors.strikes_riots_and_civil_commotion = "INVALIDDATAVALUE";
    }
    if (windscreen != "Y" && windscreen != "N") {
        err_ind = true;
        errors.windscreen = "INVALIDDATAVALUE";
    }
    else if (windscreen == "Y") {
        if (!ws_sum_insured || ws_sum_insured <= 0) {
            err_ind = true;
            errors.ws_sum_insured = "INVALIDDATAVALUE";
        }
        // if (!ws_claim || ws_claim <= 0) {
        //     err_ind = true;
        //     errors.ws_claim = "INVALIDDATAVALUE";
        // }
    }
    if (llp != "Y" && llp != "N") {
        err_ind = true;
        errors.llp = "INVALIDDATAVALUE";
    }
    if (road_tax != "Y" && road_tax != "N") {
        err_ind = true;
        errors.road_tax = "INVALIDDATAVALUE";
    } else {
        if (road_tax == 'Y') {
            if (!road_tax_month || _.isEmpty('' + road_tax_month)) {
                err_ind = true;
                errors.road_tax_month = "FIELDISREQUIRED";
            } else if ((road_tax_month != 6 || road_tax_month != '6') && (road_tax_month != 12 || road_tax_month != '12')) {
                err_ind = true;
                errors.road_tax_month = "INVALIDDATAVALUE";
            }

            if (!addr_line1 || _.isEmpty(addr_line1)) {
                err_ind = true;
                errors.addr_line1 = "FIELDISREQUIRED";
            }
            if (!addr_state || _.isEmpty(addr_state)) {
                err_ind = true;
                errors.addr_state = "FIELDISREQUIRED";
            }
            if (!addr_city || _.isEmpty(addr_city)) {
                err_ind = true;
                errors.addr_city = "FIELDISREQUIRED";
            }
            if (!addr_country || _.isEmpty(addr_country)) {
                err_ind = true;
                errors.addr_country = "FIELDISREQUIRED";
            }
            if (!addr_postal_code || _.isEmpty(addr_postal_code)) {
                err_ind = true;
                errors.addr_postal_code = "FIELDISREQUIRED";
            }
        }
    }

    if (err_ind) return returnError(req, 400, errors, res);

    let vehicle = await psmbrveh.findOne({
        where: {
            psmbriid: order_id
        }, raw: true
    });
    if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);

    // Get Quotation
    let quotation_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
    quotation_path = quotation_path.replace("{{incompleteOrderID}}", vehicle.psmbriid);

    let quotation = await common.getAPI(quotation_path, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
        console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
    });
    if (!quotation || _.isEmpty(quotation)) return returnError(req, 500, "NORECORDFOUND", res);

    // Get Vehicle
    let i2go_vehicle = quotation.items[0];

    // Format Patch Vehicle Path
    let patch_vehicle_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
    patch_vehicle_path = patch_vehicle_path.replace("{{vehicle}}", vehicle.psmbrvid);

    // Update Additional Perils
    for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
        let obj = i2go_vehicle.attributes[i];

        if (obj.key == "special_perils") {
            obj.value = special_perils == "Y" ? true : false
            obj.value_display = special_perils == "Y" ? "Yes" : "No"
        } else if (obj.key == "guaranteed_asset_protection") {
            obj.value = guaranteed_asset_protection == "Y" ? true : false;
            obj.value_display = guaranteed_asset_protection == "Y" ? "Yes" : "No"
        } else if (obj.key == "gap_coverage") {
            obj.value = guaranteed_asset_protection == "Y" ? gap_coverage : 0;
            obj.value_display = guaranteed_asset_protection == "Y" ? gap_coverage : 0;
        } else if (obj.key == "ice_bundled_benefits") {
            obj.value = ice_bundled_benefits == "Y" ? true : false
            obj.value_display = ice_bundled_benefits == "Y" ? "Yes" : "No";
        } else if (obj.key == "motorist_personal_accident") {
            obj.value = motorist_personal_accident == "Y" ? true : false
            obj.value_display = motorist_personal_accident == "Y" ? "Yes" : "No"
        } else if (obj.key == "roadside_assistance_unlimited") {
            obj.value = roadside_assistance_unlimited == "Y" ? true : false
            obj.value_display = roadside_assistance_unlimited == "Y" ? "Yes" : "No"
        } else if (obj.key == "strikes_riots_and_civil_commotion") {
            obj.value = strikes_riots_and_civil_commotion == "Y" ? true : false
            obj.value_display = strikes_riots_and_civil_commotion == "Y" ? "Yes" : "No"
        } else if (obj.key == "llp") {
            obj.value = llp == "Y" ? true : false
            obj.value_display = llp == "Y" ? "Yes" : "No"
        } else if (obj.key == "windscreen") {
            obj.value = windscreen == "Y" ? true : false
            obj.value_display = windscreen == "Y" ? "Yes" : "No"
        } else if (obj.key == "windscreen_sum_insured") {
            obj.value = windscreen == "Y" ? ws_sum_insured : 0
            obj.value_display = windscreen == "Y" ? ws_sum_insured : 0
        } else if (obj.key == "windscreen_claim") {
            obj.value = windscreen == "Y" ? ws_claim : 0
            obj.value_display = windscreen == "Y" ? ws_claim : 0
        } else if (obj.key == "road_tax_one_year") {
            if (road_tax == "Y" && (road_tax_month == 12 || road_tax_month == '12')) {
                obj.value = true;
                obj.value_display = "Yes"
            } else {
                obj.value = false;
                obj.value_display = 'No'
            }
        } else if (obj.key == "road_tax_six_months") {
            if (road_tax == "Y" && (road_tax_month == 6 || road_tax_month == '6')) {
                obj.value = true;
                obj.value_display = "Yes"
            } else {
                obj.value = false;
                obj.value_display = 'No'
            }
        }
    }

    // Check Key
    let gap_exist = await getVehicle_field(i2go_vehicle.attributes, "guaranteed_asset_protection", true);
    let coverage_exist = await getVehicle_field(i2go_vehicle.attributes, "gap_coverage", true);
    if (guaranteed_asset_protection == 'Y') {
        if (gap_exist != "") {
            // Update it 
            let gap_found = false;
            let coverage_found = false;
            for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                let obj = i2go_vehicle.attributes[i];
                if (obj.key == 'guaranteed_asset_protection') {
                    obj.value = true;
                    obj.value_display = "Y"
                    gap_found = true;
                }
                if (coverage_exist != "" && obj.key == 'gap_coverage') {
                    obj.value = gap_coverage;
                    obj.value_display = gap_coverage;
                    coverage_found = true;
                }
                if (gap_found && coverage_found) break;
            }
            if (gap_found && !coverage_found) {
                i2go_vehicle.attributes.push({
                    "key": "gap_coverage",
                    "key_display": "Gap Coverage",
                    "value": gap_coverage,
                    "value_display": gap_coverage
                })
            }
        } else {
            i2go_vehicle.attributes.push({
                "key": "guaranteed_asset_protection",
                "key_display": "Guaranteed Asset Protection (GAP)",
                "value": true,
                "value_display": "Yes"
            });
            i2go_vehicle.attributes.push({
                "key": "gap_coverage",
                "key_display": "Gap Coverage",
                "value": gap_coverage,
                "value_display": gap_coverage
            });
        }
    } else {
        if (gap_exist != "") {
            let gap_found = false;
            for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                let obj = i2go_vehicle.attributes[i];
                if (obj.key == "guaranteed_asset_protection") {
                    gap_found = true;
                    obj.value = false;
                    obj.value_display = "No";
                }
                if (gap_found) break;
            }
        } else {
            i2go_vehicle.attributes.push({
                "key": "guaranteed_asset_protection",
                "key_display": "Guaranteed Asset Protection (GAP)",
                "value": false,
                "value_display": "No"
            });
        }
        if (coverage_exist != "") {
            let coverage_found = false;
            for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                let obj = i2go_vehicle.attributes[i];
                if (obj.key == "gap_coverage") {
                    coverage_found = true;
                    obj.value = 0;
                    obj.value_display = 0;
                }
                if (coverage_found) break;
            }
        } else {
            i2go_vehicle.attributes.push({
                "key": "gap_coverage",
                "key_display": "Gap Coverage",
                "value": 0,
                "value_display": 0
            });
        }
    }

    let smrt_exist = await getVehicle_field(i2go_vehicle.attributes, "road_tax_six_months", true);
    let oyrt_exist = await getVehicle_field(i2go_vehicle.attributes, "road_tax_one_year", true);
    if (road_tax == "Y") {
        if (road_tax_month == 6 || road_tax_month == '6') {
            if (smrt_exist == "" && oyrt_exist == "") {
                i2go_vehicle.attributes.push({
                    "key": "road_tax_one_year",
                    "key_display": "Road Tax (1 year)",
                    "value": false,
                    "value_display": "No"
                });

                i2go_vehicle.attributes.push({
                    "key": "road_tax_six_months",
                    "key_display": "Road Tax (6 months)",
                    "value": true,
                    "value_display": "Yes"
                });
            } else {
                if (smrt_exist != "") {
                    // Update Six Month Road Tax
                    let smrt_found = false;
                    for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                        let obj = i2go_vehicle.attributes[i];
                        if (obj.key == "road_tax_six_months") {
                            obj.value = true;
                            obj.value_display = "Yes"
                            smrt_found = true;
                        }
                        if (smrt_found) break;
                    }
                } else {
                    i2go_vehicle.attributes.push({
                        "key": "road_tax_six_months",
                        "key_display": "Road Tax (6 months)",
                        "value": true,
                        "value_display": "Yes"
                    });
                }

                if (oyrt_exist != "") {
                    // Update Six Month Road Tax
                    let oyrt_found = false;
                    for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                        let obj = i2go_vehicle.attributes[i];
                        if (obj.key == "road_tax_one_year") {
                            obj.value = false;
                            obj.value_display = "No"
                            oyrt_found = true;
                        }
                        if (oyrt_found) break;
                    }
                } else {
                    i2go_vehicle.attributes.push({
                        "key": "road_tax_one_year",
                        "key_display": "Road Tax (1 year)",
                        "value": false,
                        "value_display": "No"
                    });
                }
            }
        } else {
            if (smrt_exist == "" && oyrt_exist == "") {
                i2go_vehicle.attributes.push({
                    "key": "road_tax_one_year",
                    "key_display": "Road Tax (1 year)",
                    "value": true,
                    "value_display": "Yes"
                });

                i2go_vehicle.attributes.push({
                    "key": "road_tax_six_months",
                    "key_display": "Road Tax (6 months)",
                    "value": false,
                    "value_display": "No"
                });
            } else {
                if (oyrt_exist != "") {
                    // Update Six Month Road Tax
                    let oyrt_found = false;
                    for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                        let obj = i2go_vehicle.attributes[i];
                        if (obj.key == "road_tax_one_year") {
                            obj.value = true;
                            obj.value_display = "Yes"
                            oyrt_found = true;
                        }
                        if (oyrt_found) break;
                    }
                } else {
                    i2go_vehicle.attributes.push({
                        "key": "road_tax_one_year",
                        "key_display": "Road Tax (1 year)",
                        "value": true,
                        "value_display": "Yes"
                    });
                }

                if (smrt_exist != "") {
                    // Update Six Month Road Tax
                    let smrt_found = false;
                    for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                        let obj = i2go_vehicle.attributes[i];
                        if (obj.key == "road_tax_six_months") {
                            obj.value = false;
                            obj.value_display = "No"
                            smrt_found = true;
                        }
                        if (smrt_found) break;
                    }
                } else {
                    i2go_vehicle.attributes.push({
                        "key": "road_tax_six_months",
                        "key_display": "Road Tax (6 months)",
                        "value": false,
                        "value_display": "No"
                    });
                }
            }
        }
    } else {
        if (oyrt_exist == "") {
            i2go_vehicle.attributes.push({
                "key": "road_tax_one_year",
                "key_display": "Road Tax (1 year)",
                "value": false,
                "value_display": "No"
            });
        } else {
            let oyrt_found = false;
            for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                let obj = i2go_vehicle.attributes[i];
                if (obj.key == "road_tax_one_year") {
                    obj.value = false;
                    obj.value_display = "No"
                    oyrt_found = true;
                }
                if (oyrt_found) break;
            }
        }

        if (smrt_exist == "") {
            i2go_vehicle.attributes.push({
                "key": "road_tax_six_months",
                "key_display": "Road Tax (6 months)",
                "value": false,
                "value_display": "No"
            });
        } else {
            let smrt_found = false;
            for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
                let obj = i2go_vehicle.attributes[i];
                if (obj.key == "road_tax_six_months") {
                    obj.value = false;
                    obj.value_display = "No"
                    smrt_found = true;
                }
                if (smrt_found) break;
            }
        }
    }

    let addr_exist = await getVehicle_field(i2go_vehicle.attributes, "road_tax_address", true);
    let formatted_address = "";
    if (addr_line2 && !_.isEmpty(addr_line2))
        formatted_address =
            addr_line1 + " " + addr_line2 + " " + addr_state + " " + addr_city + " " + addr_country + " " + addr_postal_code;
    else formatted_address = addr_line1 + " " + addr_state + " " + addr_city + " " + addr_country + " " + addr_postal_code;

    if (addr_exist == "") {
        i2go_vehicle.attributes.push({
            "key": "road_tax_address",
            "key_display": "Road Tax Address",
            "value": {
                line1: addr_line1,
                line2: addr_line2,
                state: addr_state,
                city: addr_city,
                country: addr_country,
                postal_code: addr_postal_code
            },
            "value_display": formatted_address
        });
    } else {
        let address_found = false;
        for (var i = 0; i < i2go_vehicle.attributes.length; i++) {
            let obj = i2go_vehicle.attributes[i];
            if (obj.key == "road_tax_address") {
                obj.value = {
                    line1: addr_line1,
                    line2: addr_line2,
                    state: addr_state,
                    city: addr_city,
                    country: addr_country,
                    postal_code: addr_postal_code
                };
                obj.value_display = formatted_address
                address_found = true;
            }
            if (address_found) break;
        }
    }

    // Trigger Patch Vehicle
    await common.postAPI(patch_vehicle_path, { attributes: i2go_vehicle.attributes }, headers_i2go, req.user.psmbruid, "C", "A").catch(err => {
        console.log("Patch Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    })

    // Check Payment Scheme
    if (plan == "Y") plan = "Yearly";
    else if (plan == "M") plan = "Monthly";

    if (quotation.paymentScheme != plan) {
        // Patch Order
        let patch_order_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_incomplete_patch.url;
        patch_order_url = patch_order_url.replace("{{incompleteOrderID}}", order_id);

        let patch_order = await common.postAPI(patch_order_url,
            { paymentScheme: plan, recurrenceScheme: plan },
            headers_i2go, req.user.psmbruid, "C", "A").catch(err => {
                console.log("Patch Incomplete Order Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                return false;
            });
        if (!patch_order) return returnError(req, 500, "UNEXPECTEDERROR", res);
    }

    // Trigger Rate Quotation
    let rate_quotation_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_incomplete_rate.url;
    rate_quotation_path = rate_quotation_path.replace("{{incompleteOrderID}}", order_id);

    await common.postAPI(rate_quotation_path, {
        "checkBusinessRules": false,
        "createNewVersion": false,
        "endorsementNote": false,
        "isMta": false,
        "saveToDb": true,
        "step": 0
    }, headers_i2go, "C", req.user.psmbruid, "U").then(() => {
        return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    }).catch(err => {
        console.log("Patch Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

// Local Functions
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
                        vehicle.veh_chasis_no = attr.value;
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
                        break;
                    case "financed_by":
                        vehicle.financed_by = attr.value;
                        vehicle.financed_bydsc = attr.value_display;
                        break;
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