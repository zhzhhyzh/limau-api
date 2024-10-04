// Import
const db = require("../models");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const _ = require("lodash");

// Table File
const igcifmas = db.igcifmas;
const igpolmas = db.igpolmas;
const igpolver = db.igpolver;
const igvehmas = db.igvehmas;
const igquomas = db.igquomas;
const igtrnmas = db.igtrnmas;
const igpolrel = db.igpolrel;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const dmcommon = require('../common/datamart-common');
const connection = require("../common/db");

// Input Validation
const validateDataMartInput = require('../validation/datamart-validation');

exports.dataMartMaintenance = async (req, res) => {
    // Logging
    await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, "INCOMING", "", req.body);

    const { errors, isValid } = validateDataMartInput(req.body, '');
    if (!isValid) return returnError(req, 400, errors, res);

    const t = await connection.sequelize.transaction();

    let purchaserObj = {};
    let holderObj = {};
    let mainDriverObj = {};

    if (req.body.purchaser && !_.isEmpty(req.body.purchaser)) {
        let purchaser = req.body.purchaser;
        purchaserObj.igcfuuid = purchaser.id;
        purchaserObj.igcfname = purchaser.name;
        purchaserObj.igcfidno = purchaser.id_number;
        purchaserObj.igcfphno = purchaser.phone;
        purchaserObj.igcfemal = purchaser.email;
    }

    if (req.body.holder && !_.isEmpty(req.body.holder)) {
        let holder = req.body.holder;
        holderObj.igcfuuid = holder.id;
        holderObj.igcfname = holder.name;
        holderObj.igcfidno = holder.id_number;
        holderObj.igcfphno = holder.phone;
        holderObj.igcfemal = holder.email;
    }

    if (req.body.main_driver && !_.isEmpty(req.body.main_driver)) {
        let mainDriver = req.body.main_driver;
        mainDriverObj.igcfuuid = mainDriver.id;
        mainDriverObj.igcfname = mainDriver.name;
        mainDriverObj.igcfidno = mainDriver.id_number;
        mainDriverObj.igcfphno = mainDriver.phone;
        mainDriverObj.igcfemal = mainDriver.email;
    }

    if (req.body.policy && req.body.policy.number && req.body.policy.number != "") {
        //Insert or Update Data Mart (With Policy)
        await generatePolicy(req, t).then(async () => {
            //Generate Purchaser CIF
            await generateCIF(purchaserObj, req.user.psusrunm, t).then(async () => {
                //Generate Holder CIF
                await generateCIF(holderObj, req.user.psusrunm, t).then(async () => {
                    //Generate Main Driver CIF
                    await generateCIF(mainDriverObj, req.user.psusrunm, t).then(async () => {
                        //Generate Policy Version
                        await generatePolicyVersion(req, t).then(async () => {
                            //Generate Vehicle Info
                            await generatePolicyVersionItem(req, t).then(async () => {
                                //Generate Quotation
                                await generateQuotation(req, t).then(async () => {
                                    //Generate Transaction
                                    await generateTransaction(req, t).then(async () => {
                                        await t.commit();
                                        // await generatePolicyRelationFile(req.body.policy.id).catch(async (error) => {
                                        //     console.log("Policy relation creation or update error:", error);
                                        //     await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode, error.err, error.inbody);
                                        // });
                                        return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
                                    }).catch(async (error) => {
                                        await t.rollback();
                                        await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode, error.err, error.inbody);
                                        return returnError(req, 500, "GENTRNERROR", res);
                                    });
                                }).catch(async (error) => {
                                    await t.rollback();
                                    await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode, error.err, error.inbody);
                                    return returnError(req, 500, "GENQUOERROR", res);
                                });
                            }).catch(async (error) => {
                                await t.rollback();
                                await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode, error.err, error.inbody);
                                return returnError(req, 500, "GENVEHERROR", res);
                            });
                        }).catch(async (error) => {
                            await t.rollback();
                            await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode, error.err, error.inbody);
                            return returnError(req, 500, "GENPOLVRERROR", res);
                        });
                    }).catch(async (error) => {
                        await t.rollback();
                        await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode + "MDCIF", error.err, error.inbody);
                        return returnError(req, 500, "GENMDCIFERROR", res);
                    });
                }).catch(async (error) => {
                    await t.rollback();
                    await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode + "HDCIF", error.err, error.inbody);
                    return returnError(req, 500, "GENHDCIFERROR", res);
                });
            }).catch(async (error) => {
                await t.rollback();
                await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode + "PRCIF", error.err, error.inbody);
                return returnError(req, 500, "GENPRCIFERROR", res);
            });
        }).catch(async (error) => {
            await t.rollback();
            await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode, error.err, error.inbody);
            return returnError(req, 500, "GENPOLERROR", res);
        });
    } else {
        if (req.body.business_partner && req.body.business_partner.id != "") {
            let businessPartnerObj = {};
            let businessPartner = req.body.business_partner;
            businessPartnerObj.igcfuuid = businessPartner.id;
            businessPartnerObj.igcfname = businessPartner.name;
            businessPartnerObj.igcfidno = businessPartner.id_number;
            businessPartnerObj.igcfphno = businessPartner.phone;
            businessPartnerObj.igcfemal = businessPartner.email;

            await generateCIF(businessPartnerObj, req.user.psusrunm, "UPD",t).then(async () => {
                await t.commit();
                return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
            }).catch(async (error) => {
                await t.rollback();
                await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode + "CIF", error.err, error.inbody);
                return returnError(req, 500, "UPDCIFERROR", res);
            });
        } else {
            // Insert or Update Quotation and Customer Info
            await generateCIF(purchaserObj, req.user.psusrunm, t).then(async () => {
                //Generate Holder CIF
                await generateCIF(holderObj, req.user.psusrunm, t).then(async () => {
                    //Generate Quotation
                    await generateQuotation(req, t).then(async () => {
                        await t.commit();
                        return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
                    }).catch(async (error) => {
                        await t.rollback();
                        await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode, error.err, error.inbody);
                        return returnError(req, 500, "GENQUOERROR", res);
                    });
                }).catch(async (error) => {
                    await t.rollback();
                    await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode + "HDCIF", error.err, error.inbody);
                    return returnError(req, 500, "GENHDCIFERROR", res);
                });
            }).catch(async (error) => {
                await t.rollback();
                await dmcommon.writeDMLog("", "/datamart/dataMartMaintenance", req.user.psusrunm, error.errCode + "PRCIF", error.err, error.inbody);
                return returnError(req, 500, "GENPRCIFERROR", res);
            });
        }
    }
}

async function generateCIF(inputObj, caller, action, trans) {
    return new Promise(async (resolve, reject) => {
        if (_.isEmpty(inputObj)) {
            return resolve(true);
        }

        let newObj = {};
        newObj.igcfname = inputObj.igcfname;
        newObj.igcfidno = inputObj.igcfidno;
        newObj.igcfphno = inputObj.igcfphno;
        newObj.igcfemal = inputObj.igcfemal;
        newObj.mntuser = caller;

        await igcifmas.findOne({
            where: {
                igcfuuid: inputObj.igcfuuid
            }, raw: true, transaction: trans
        }).then(async (cifmas) => {
            if (cifmas) {//Perform Update
                await dmcommon.createOrUpdateIgCifmas(newObj, "C", cifmas.igcfuuid, trans).then(() => {
                    return resolve(true);
                }).catch(async (err) => {
                    console.log("Error Update CIF: ", err);
                    return reject({
                        errCode: "ERRUPD",
                        err: err,
                        inbody: JSON.stringify(newObj)
                    });
                });
            } else { //Perform Creation 
                if(action == "UPD") return resolve(true);
                
                newObj.igcfuuid = inputObj.igcfuuid;
                newObj.crtuser = caller;
                await dmcommon.createOrUpdateIgCifmas(newObj, "A", "", trans).then(() => {
                    return resolve(true);
                }).catch(async (err) => {
                    console.log("Error Create CIF: ", err);
                    return reject({
                        errCode: "ERRADD",
                        err: err,
                        inbody: JSON.stringify(newObj)
                    });
                });
            }
        }).catch(async (err) => {
            console.log("Error Query CIF: ", err);
            return reject({
                errCode: "ERRQUE",
                err: err,
                inbody: JSON.stringify({
                    igcfuuid: inputObj.igcfuuid
                })
            });
        });
    });
}

async function generatePolicy(req, trans) {
    return new Promise(async (resolve, reject) => {
        let policyObj = {};

        if (req.body.policy) {
            let policy = req.body.policy;
            policyObj.igplpono = policy.number;
            policyObj.igplsdte = policy.start_date;
            policyObj.igpledte = policy.end_date;
            policyObj.igplstas = policy.status;
            policyObj.igplresn = policy.reason;
            policyObj.igplpcid = req.body.purchaser.id;
            policyObj.igplpoid = req.body.holder.id;
            policyObj.igplmdid = req.body.main_driver.id;
            policyObj.igplnpdd = req.body.policy_version.npdd;
            policyObj.mntuser = req.user.psusrunm;
        }

        await igpolmas.findOne({
            where: {
                igpluuid: req.body.policy.id//"f70d49f5-aa5c-4c66-90b4-3f425ae7f812"
            }, raw: true
        }).then(async (polmas) => {
            if (polmas) {//Perform Update
                await dmcommon.createOrUpdateIgPolmas(policyObj, "C", polmas.igpluuid, trans).then(() => {
                    return resolve(true);
                }).catch(async (err) => {
                    console.log("Error Update Policy: ", err);
                    return reject({
                        errCode: "ERRUPDPOL",
                        err: err,
                        inbody: JSON.stringify(policyObj)
                    });
                });
            } else { //Perform Creation 
                policyObj.igpluuid = req.body.policy.id;//"f70d49f5-aa5c-4c66-90b4-3f425ae7f812";
                policyObj.crtuser = req.user.psusrunm;
                await dmcommon.createOrUpdateIgPolmas(policyObj, "A", "", trans).then(() => {
                    return resolve(true);
                }).catch(async (err) => {
                    console.log("Error Create Policy: ", err);
                    return reject({
                        errCode: "ERRADDPOL",
                        err: err,
                        inbody: JSON.stringify(policyObj)
                    });
                });
            }
        }).catch(async (err) => {
            console.log("Error Query Policy: ", err);
            return reject({
                errCode: "ERRQUEPOL",
                err: err,
                inbody: JSON.stringify({
                    igpluuid: req.body.policy && req.body.policy.id != "" ? req.body.policy.id : ""
                })
            });
        });
    });
}

async function generatePolicyVersion(req, trans) {
    return new Promise(async (resolve, reject) => {
        let policyVersionOj = {};

        if (req.body.policy_version) {
            let policyVersion = req.body.policy_version;
            policyVersionOj.igpovrtt = policyVersion.title;
            policyVersionOj.igpovrmt = policyVersion.mtaType;
            policyVersionOj.igpovrsd = policyVersion.start_date;
            policyVersionOj.igpovred = policyVersion.end_date;
            policyVersionOj.igpovric = policyVersion.is_current && String(policyVersion.is_current).toLowerCase() == "true" ? true : false;
            policyVersionOj.igpovrir = policyVersion.auto_debit && String(policyVersion.auto_debit).toLowerCase() == "true" ? true : false;
            policyVersionOj.mntuser = req.user.psusrunm;

            await igpolver.findOne({
                where: {
                    igpluuid: req.body.policy.id,//"f70d49f5-aa5c-4c66-90b4-3f425ae7f812"
                    igpovrid: policyVersion.id
                }, raw: true
            }).then(async (polver) => {
                if (polver) {//Perform Update
                    await dmcommon.createOrUpdateIgPolver(policyVersionOj, "C", policyVersion.id, trans).then(() => {
                        return resolve(true);
                    }).catch(async (err) => {
                        console.log("Error Update Policy Version: ", err);
                        return reject({
                            errCode: "ERRUPDPOLVR",
                            err: err,
                            inbody: JSON.stringify(policyVersionOj)
                        });
                    });
                } else { //Perform Creation 
                    policyVersionOj.igpluuid = req.body.policy.id;
                    policyVersionOj.igpovrid = policyVersion.id;
                    policyVersionOj.crtuser = req.user.psusrunm;

                    //Update previous policy version isCurrent = false
                    await igpolver.update({
                        igpovric: false
                    }, {
                        where: {
                            igpluuid: policyVersionOj.igpluuid
                        }, transaction: trans
                    }).then(async () => {
                        await dmcommon.createOrUpdateIgPolver(policyVersionOj, "A", "", trans).then(() => {
                            return resolve(true);
                        }).catch(async (err) => {
                            console.log("Error Create Policy Version: ", err);
                            return reject({
                                errCode: "ERRADDPOLVR",
                                err: err,
                                inbody: JSON.stringify(policyVersionOj)
                            });
                        });
                    }).catch(async err => {
                        console.log("Update Policy Version isCurrent error: ", err);
                        return reject({
                            errCode: "ERRUPDPOLVRSTS",
                            err: err,
                            inbody: JSON.stringify({
                                igpluuid: policyVersionOj.igpluuid
                            })
                        });
                    });
                }
            }).catch(async (err) => {
                console.log("Error Query Policy Version: ", err);
                return reject({
                    errCode: "ERRQUEPOLVR",
                    err: err,
                    inbody: JSON.stringify({
                        igpluuid: req.body.policy.id,
                        igpovrid: policyVersion.id
                    })
                });
            });
        }
        return resolve(true);
    });
}

async function generatePolicyVersionItem(req, trans) {
    return new Promise(async (resolve, reject) => {
        let policyVersionItemObj = {};

        if (req.body.policy_version_item) {
            let policyVersionItem = req.body.policy_version_item;

            policyVersionItemObj.igvhrgno = policyVersionItem.veh_no;
            policyVersionItemObj.igvhenno = policyVersionItem.veh_engine_no;
            policyVersionItemObj.igvhchno = policyVersionItem.veh_chassis_no;
            policyVersionItemObj.igvhnvic = policyVersionItem.veh_nvic;
            policyVersionItemObj.igvhmake = policyVersionItem.veh_make;
            policyVersionItemObj.igvhmodl = policyVersionItem.veh_model;
            policyVersionItemObj.igvhmfyr = policyVersionItem.veh_manufacture_year;
            policyVersionItemObj.mntuser = req.user.psusrunm;
        }

        await igvehmas.findOne({
            where: {
                igpluuid: req.body.policy.id//"f70d49f5-aa5c-4c66-90b4-3f425ae7f812"
            }, raw: true
        }).then(async (vehmas) => {
            if (vehmas) {//Perform Update
                await dmcommon.createOrUpdateIgVehmas(policyVersionItemObj, "C", vehmas.igpluuid, trans).then(() => {
                    return resolve(true);
                }).catch(async (err) => {
                    console.log("Error Update Vehicle: ", err);
                    return reject({
                        errCode: "ERRUPDVEH",
                        err: err,
                        inbody: JSON.stringify(policyVersionItemObj)
                    });
                });
            } else { //Perform Creation 
                policyVersionItemObj.igpluuid = req.body.policy.id;
                policyVersionItemObj.crtuser = req.user.psusrunm;
                await dmcommon.createOrUpdateIgVehmas(policyVersionItemObj, "A", "", trans).then(() => {
                    return resolve(true);
                }).catch(async (err) => {
                    console.log("Error Create Vehicle: ", err);
                    return reject({
                        errCode: "ERRADDVEH",
                        err: err,
                        inbody: JSON.stringify(policyVersionItemObj)
                    });
                });
            }
        }).catch(async (err) => {
            console.log("Error Query Vehicle: ", err);
            return reject({
                errCode: "ERRQUEVEH",
                err: err,
                inbody: JSON.stringify({
                    igpluuid: req.body.policy.id
                })
            });
        });
    });
}

async function generateQuotation(req, trans) {
    return new Promise(async (resolve, reject) => {
        let quotationObj = {};
        let purchaser = "";

        if (req.body.purchaser) {
            let purchaser = req.body.purchaser;
            purchaser = purchaser.id;
        }

        if (req.body.quotation) {
            let quotation = req.body.quotation;
            quotationObj.igquonum = quotation.number;
            quotationObj.igquoprm = quotation.premium;
            quotationObj.igquopmd = quotation.payment_scheme;
            quotationObj.igquortp = quotation.road_tax_premium;
            quotationObj.igquosts = quotation.status;
            quotationObj.igquoqsd = quotation.start_date;
            quotationObj.igquoqed = quotation.end_date;
            quotationObj.igcfuuid = purchaser;
            quotationObj.mntuser = req.user.psusrunm;

            await igquomas.findOne({
                where: {
                    //igpluuid: req.body.id,//"f70d49f5-aa5c-4c66-90b4-3f425ae7f812"
                    igquouid: quotation.id
                }, raw: true
            }).then(async (quomas) => {
                if (quomas) {//Perform Update
                    await dmcommon.createOrUpdateIgQuomas(quotationObj, "C", quomas.igquouid, trans).then(() => {
                        return resolve(true);
                    }).catch(async (err) => {
                        console.log("Error Update Quotation: ", err);
                        return reject({
                            errCode: "ERRUPDQUO",
                            err: err,
                            inbody: JSON.stringify(quotationObj)
                        });
                    });

                } else { //Perform Creation 
                    let policyUUID = "";
                    if (req.body.policy && req.body.policy.id != "") policyUUID = req.body.policy.id;

                    quotationObj.igpluuid = policyUUID;
                    quotationObj.igquouid = quotation.id;
                    quotationObj.crtuser = req.user.psusrunm;

                    await dmcommon.createOrUpdateIgQuomas(quotationObj, "A", "", trans).then(() => {
                        return resolve(true);
                    }).catch(async (err) => {
                        console.log("Error Create Quotation: ", err);
                        return reject({
                            errCode: "ERRADDQUO",
                            err: err,
                            inbody: JSON.stringify(quotationObj)
                        });
                    });
                }
            }).catch(async (err) => {
                console.log("Error Query Quotation: ", err);
                return reject({
                    errCode: "ERRQUEQUO",
                    err: err,
                    inbody: JSON.stringify({
                        igpluuid: req.body.policy && req.body.policy.id != "" ? req.body.policy.id : "",
                        igquouid: quotation.id
                    })
                });
            });
        }
    });
}

async function generateTransaction(req, trans) {
    return new Promise(async (resolve, reject) => {
        let transactionArr = [];

        if (req.body.transactions) {
            transactionArr = req.body.transactions;
            let policyUUID = req.body.policy.id;
            let errInd = false;
            let errObj = {};
            for (var i = 0; i < transactionArr.length; i++) {
                let transactionArrObj = transactionArr[i];
                let transactionObj = {};
                transactionObj.igpluuid = policyUUID;
                transactionObj.igtrnuid = transactionArrObj.id;
                transactionObj.igtrnamt = transactionArrObj.amount;
                transactionObj.igtrnsts = transactionArrObj.status;
                transactionObj.igtrnpdt = transactionArrObj.paid_date;
                transactionObj.igtrngtw = transactionArrObj.payment_gateway;
                transactionObj.crtuser = req.user.psusrunm;
                transactionObj.mntuser = req.user.psusrunm;

                await igtrnmas.findOne({
                    where: {
                        igtrnuid: transactionArrObj.id
                    }, raw: true, transaction: trans
                }).then(async (trnmas) => {
                    if (!trnmas) {
                        await dmcommon.createOrUpdateIgTrnmas(transactionObj, "A", "", trans).catch(async () => {
                            errInd = true;
                            console.log("Error Create Transaction: ", err);
                            errObj = {
                                errCode: "ERRADDTRN",
                                err: err,
                                inbody: JSON.stringify(transactionObj)
                            };
                        });
                    }
                }).catch(async (err) => {
                    console.log("Error Query Transaction: ", err);
                    errInd = true;
                    errObj = {
                        errCode: "ERRQUETRN",
                        err: err,
                        inbody: JSON.stringify({
                            igtrnuid: transactionArrObj.id
                        })
                    };
                });

                if (errInd) break;
            }
            if (errInd) {
                return reject(errObj);
            }
            return resolve(true);
        }
        return resolve(true);
    });
}

async function generatePolicyRelationFile(policyUUID, trans) {
    return new Promise(async (resolve, reject) => {
        let policy = await igpolmas.findOne({
            where: {
                igpluuid: policyUUID
            }, raw: true, transaction: trans
        });
        if (!policy) {
            return reject({
                errCode: "NORECORDFOUND",
                err: "Policy Not Found",
                inbody: JSON.stringify({ igpluuid: policyUUID })
            });
        }

        let policyVersion = await igpolver.findOne({
            where: {
                igpluuid: policy.igpluuid,
                igpovric: true
            }, raw: true, transaction: trans
        });
        if (!policyVersion) {
            return reject({
                errCode: "NORECORDFOUND",
                err: "Policy Version Not Found",
                inbody: JSON.stringify({
                    igpluuid: policy.igpluuid,
                    igpovric: true
                })
            });
        }

        let vehicle = await igvehmas.findOne({
            where: {
                igpluuid: policyUUID
            }, raw: true, transaction: trans
        });
        if (!vehicle) {
            return reject({
                errCode: "NORECORDFOUND",
                err: "Vehicle Not Found",
                inbody: JSON.stringify({ igpluuid: policyUUID })
            });
        }

        let polrelObj = {
            igpluuid: policy.igpluuid,
            igplpono: policy.igplpono,
            igpovrid: policyVersion.igpovrid,
            igvhrgno: vehicle.igvhrgno
        }

        await igpolrel.findOne({
            where: {
                igpluuid: policy.igpluuid,
            }, raw: true
        }).then(async (polrel) => {
            if (polrel) {//Perform Update
                await dmcommon.createOrUpdateIgPolrel(polrelObj, "C", polrel.igpluuid).then(() => {
                    return resolve(true);
                }).catch(async (err) => {
                    console.log("Error Update Policy Relation: ", err);
                    return reject({
                        errCode: "ERRUPDPOLREL",
                        err: err,
                        inbody: JSON.stringify(polrelObj)
                    });
                });
            } else { //Perform Creation 
                await dmcommon.createOrUpdateIgPolrel(polrelObj, "A", "").then(() => {
                    return resolve(true);
                }).catch(async (err) => {
                    console.log("Error Create Policy Relation: ", err);
                    return reject({
                        errCode: "ERRADDPOLREL",
                        err: err,
                        inbody: JSON.stringify(polrelObj)
                    });
                });
            }
        }).catch(async (err) => {
            console.log("Error Query Policy Relation: ", err);
            return reject({
                errCode: "ERRQUEPOLREL",
                err: err,
                inbody: JSON.stringify({
                    igpluuid: policy.igpluuid,
                })
            });
        });
    });
}