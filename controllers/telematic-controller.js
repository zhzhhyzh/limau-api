// Import
const db = require("../models");
const _ = require('lodash');
const jwt = require("jwt-decode");

// Table File
const psmbrprf = db.psmbrprf;
const psrwdstp = db.psrwdstp;
const psmbrvmd = db.psmbrvmd;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const vehicle_common = require("../common/vehicle-common")

// Constant
const tmConfig = require("../constant/telematicConfig");

exports.daily_stat = async (req, res) => {
    // Find Member
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    let account_created = await checkTokenExpiry(member).catch(err => { return false });
    if (!account_created) return returnSuccess(200, [], res);
    // if (!member || _.isEmpty(member.psmbrdid)) return returnSuccess(200, [], res);

    let startDate = req.query.startDate ? req.query.startDate : "";
    let endDate = req.query.endDate ? req.query.endDate : "";

    if (!startDate || _.isEmpty('' + startDate) && !endDate || _.isEmpty('' + endDate)) {
        // Find Parameter
        let recordMonth = await common.retrieveSpecificGenCodes(req, "TMRSET", "RMONTH");
        if (!recordMonth || _.isEmpty(recordMonth.prgedesc)) recordMonth = 6;
        let today = new Date();
        let start = new Date(today);
        start.setMonth(start.getMonth() - recordMonth);
        startDate = start.getFullYear() + '-' + (start.getMonth() + 1) + "-" + start.getDate();
        endDate = today.getFullYear() + '-' + (today.getMonth() + 1) + "-" + today.getDate();
    } else {
        if (!startDate || _.isEmpty('' + startDate)) return returnError(req, 400, { startDate: "FIELDISREQUIRED" }, res);
        if (!endDate || _.isEmpty('' + endDate)) return returnError(req, 400, { endDate: "FIELDISREQUIRED" }, res);

        startDate = new Date(startDate);
        if (_.isNaN(startDate.getTime())) return returnError(req, 400, { startDate: "INVALIDDATAVALUE" }, res);
        endDate = new Date(endDate);
        if (_.isNaN(endDate.getTime())) return returnError(req, 400, { endDate: "INVALIDDATAVALUE" }, res);

        startDate = startDate.getFullYear() + '-' + (startDate.getMonth() + 1) + "-" + startDate.getDate();
        endDate = endDate.getFullYear() + '-' + (endDate.getMonth() + 1) + "-" + endDate.getDate();
    }

    // Format Params
    let params = {
        StartDate: startDate,
        EndDate: endDate
    }

    // Format Headers
    let headers = {
        "accept": "application/json",
        "Content-Type": "application/json",
        "authorization": "Bearer " + member.psmbrttk
    }

    // Trigger Telematic
    await common.getAPI(tmConfig.tm_base_URL2 + tmConfig.tm_stat_daily, params, headers, req.user.psmbruid, "C").then((response) => {
        return returnSuccess(200, response, res);
    });
}

exports.acc_stat = async (req, res) => {
    // Find Member
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    let account_created = await checkTokenExpiry(member).catch(err => { return false });
    if (!account_created) return returnSuccess(200, [], res);
    // if (!member || _.isEmpty(member.psmbrdid)) return returnSuccess(200, [], res);

    let startDate = req.query.startDate ? req.query.startDate : "";
    let endDate = req.query.endDate ? req.query.endDate : "";

    if (!startDate || _.isEmpty('' + startDate) && !endDate || _.isEmpty('' + endDate)) {
        // Find Parameter
        let recordMonth = await common.retrieveSpecificGenCodes(req, "TMRSET", "RMONTH");
        if (!recordMonth || _.isEmpty(recordMonth.prgedesc)) recordMonth = 6;
        let today = new Date();
        let start = new Date(today);
        start.setMonth(start.getMonth() - recordMonth);
        startDate = start.getFullYear() + '-' + _.padStart((start.getMonth() + 1), 2, '0') + "-" + _.padStart(start.getDate(), 2, '0');
        endDate = today.getFullYear() + '-' + _.padStart((today.getMonth() + 1), 2, '0') + "-" + _.padStart(today.getDate(), 2, '0');
    } else {
        if (!startDate || _.isEmpty('' + startDate)) return returnError(req, 400, { startDate: "FIELDISREQUIRED" }, res);
        if (!endDate || _.isEmpty('' + endDate)) return returnError(req, 400, { endDate: "FIELDISREQUIRED" }, res);

        startDate = new Date(startDate);
        if (_.isNaN(startDate.getTime())) return returnError(req, 400, { startDate: "INVALIDDATAVALUE" }, res);
        endDate = new Date(endDate);
        if (_.isNaN(endDate.getTime())) return returnError(req, 400, { endDate: "INVALIDDATAVALUE" }, res);

        startDate = startDate.getFullYear() + '-' + _.padStart((startDate.getMonth() + 1), 2, '0') + "-" + _.padStart(startDate.getDate(), 2, '0');
        endDate = endDate.getFullYear() + '-' + _.padStart((endDate.getMonth() + 1), 2, '0') + "-" + _.padStart(endDate.getDate(), 2, '0');
    }

    // Format Params
    let params = {
        StartDate: startDate,
        EndDate: endDate
    }

    // Format Headers
    let headers = {
        "accept": "application/json",
        "Content-Type": "application/json",
        "authorization": "Bearer " + member.psmbrttk
    }

    // Trigger Telematic
    await common.getAPI(tmConfig.tm_base_URL2 + tmConfig.tm_stat_acc, params, headers, req.user.psmbruid, "C").then((response) => {
        return returnSuccess(200, response, res);
    });
}

exports.list_trip = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (req.query.page) from = req.query.page && req.query.page != 0 ? parseInt(req.query.page) + 1 : 1;
    else from = 1;//parseInt(req.query.page)// * parseInt(limit);

    let sorting = "";
    if (!req.query.sorting && !_.isEmpty(req.query.sorting)) sorting = req.query.sorting;
    else sorting = "2";

    // Find Member
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    let account_created = await checkTokenExpiry(member).catch(err => { return false });
    if (!account_created) return returnSuccess(200, [], res);
    // if (!member || _.isEmpty(member.psmbrdid)) return returnSuccess(200, [], res);

    let startDate = req.query.startDate ? req.query.startDate : "";
    let endDate = req.query.endDate ? req.query.endDate : "";

    if (!startDate || _.isEmpty('' + startDate) && !endDate || _.isEmpty('' + endDate)) {
        // Find Parameter
        let recordMonth = await common.retrieveSpecificGenCodes(req, "TMRSET", "RMONTH");
        if (!recordMonth || _.isEmpty(recordMonth.prgedesc)) recordMonth = 6;
        let today = new Date();
        let start = new Date(today);
        start.setMonth(start.getMonth() - recordMonth);
        startDate = start.getFullYear() + '-' + (start.getMonth() + 1) + "-" + start.getDate();
        endDate = today.getFullYear() + '-' + (today.getMonth() + 1) + "-" + today.getDate();
    } else {
        if (!startDate || _.isEmpty('' + startDate)) return returnError(req, 400, { startDate: "FIELDISREQUIRED" }, res);
        if (!endDate || _.isEmpty('' + endDate)) return returnError(req, 400, { endDate: "FIELDISREQUIRED" }, res);

        startDate = new Date(startDate);
        if (_.isNaN(startDate.getTime())) return returnError(req, 400, { startDate: "INVALIDDATAVALUE" }, res);
        endDate = new Date(endDate);
        if (_.isNaN(endDate.getTime())) return returnError(req, 400, { endDate: "INVALIDDATAVALUE" }, res);

        startDate = startDate.getFullYear() + '-' + (startDate.getMonth() + 1) + "-" + startDate.getDate();
        endDate = endDate.getFullYear() + '-' + (endDate.getMonth() + 1) + "-" + endDate.getDate();
    }

    // Format Pody
    let body = {
        StartDate: startDate,
        EndDate: endDate,
        IncludeDetails: true,
        IncludeStatistics: true,
        IncludeScores: true,
        TagsExcluded: [
            ""
        ],
        TagsExcludedOperator: "All",
        Locale: 'EN',
        UnitSystem: 'Si',
        SortBy: sorting == "ASC" ? "1" : "2",
        Paging: { Page: from, Count: limit, IncludePagingInfo: true }
    }

    // Format Headers
    let headers = {
        "accept": "application/json",
        "content-type": "application/json",
        "authorization": "Bearer " + member.psmbrttk
    }

    // Trigger Telematic
    await common.postAPI(tmConfig.tm_base_URL2 + tmConfig.tm_trip_list_URL, body, headers, req.user.psmbruid, "C").then((response) => {
        return returnSuccess(200, response, res);
    });
}

exports.trip_detail = async (req, res) => {
    let id = req.query.id ? req.query.id : "";
    if (!id || _.isEmpty('' + id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    // Find Member
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    let account_created = await checkTokenExpiry(member).catch(err => { return false });
    if (!account_created) return returnSuccess(200, [], res);
    // if (!member || _.isEmpty(member.psmbrdid)) return returnSuccess(200, [], res);

    // Format Pody
    let body = {
        IncludeDetails: true,
        IncludeStatistics: true,
        IncludeScores: true,
        IncludeWaypoints: true,
        IncludeEvents: true,
        Locale: 'EN',
        UnitSystem: 'Si',
    }

    // Format Headers
    let headers = {
        "accept": "application/json",
        "content-type": "application/json",
        "authorization": "Bearer " + member.psmbrttk
    }

    // Trigger Telematic
    await common.postAPI(tmConfig.tm_base_URL2 + tmConfig.tm_trip_detail_URL + "" + id, body, headers, req.user.psmbruid, "C").then((response) => {
        return returnSuccess(200, response, res);
    });
}

exports.daily_score = async (req, res) => {
    // Find Member
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });
    let account_created = await checkTokenExpiry(member).catch(err => { return false });
    if (!account_created) return returnSuccess(200, [], res);
    // if (!member || _.isEmpty(member.psmbrdid)) return returnSuccess(200, [], res);

    let startDate = req.query.startDate ? req.query.startDate : "";
    let endDate = req.query.endDate ? req.query.endDate : "";

    if (!startDate || _.isEmpty('' + startDate) && !endDate || _.isEmpty('' + endDate)) {
        // Find Parameter
        let recordMonth = await common.retrieveSpecificGenCodes(req, "TMRSET", "RMONTH");
        if (!recordMonth || _.isEmpty(recordMonth.prgedesc)) recordMonth = 6;
        let today = new Date();
        let start = new Date(today);
        start.setMonth(start.getMonth() - recordMonth);
        startDate = start.getFullYear() + '-' + (start.getMonth() + 1) + "-" + start.getDate();
        endDate = today.getFullYear() + '-' + (today.getMonth() + 1) + "-" + today.getDate();
    } else {
        if (!startDate || _.isEmpty('' + startDate)) return returnError(req, 400, { startDate: "FIELDISREQUIRED" }, res);
        if (!endDate || _.isEmpty('' + endDate)) return returnError(req, 400, { endDate: "FIELDISREQUIRED" }, res);

        startDate = new Date(startDate);
        if (_.isNaN(startDate.getTime())) return returnError(req, 400, { startDate: "INVALIDDATAVALUE" }, res);
        endDate = new Date(endDate);
        if (_.isNaN(endDate.getTime())) return returnError(req, 400, { endDate: "INVALIDDATAVALUE" }, res);

        startDate = startDate.getFullYear() + '-' + (startDate.getMonth() + 1) + "-" + startDate.getDate();
        endDate = endDate.getFullYear() + '-' + (endDate.getMonth() + 1) + "-" + endDate.getDate();
    }

    // Format Params
    let params = {
        StartDate: startDate,
        EndDate: endDate
    }

    // Format Headers
    let headers = {
        "accept": "application/json",
        "authorization": "Bearer " + member.psmbrttk
    }

    // Trigger Telematic
    await common.getAPI(tmConfig.tm_base_URL2 + tmConfig.tm_score_daily, params, headers, req.user.psmbruid, "C").then((response) => {
        return returnSuccess(200, response, res);
    });
}

exports.acc_score = async (req, res) => {
    // Find Member
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });

    let account_created = await checkTokenExpiry(member).catch(err => { return false });
    if (!account_created) {
        // Get Newbie Parameter
        let score_par = await psrwdstp.findOne({
            where: {
                psstpscr: "-1"
            },
            raw: true
        })

        return returnSuccess(200, {
            Title: score_par ? score_par.psstpdsc : "",
            Result: {
                SafetyScore: 0,
                SpeedingScore: 0,
                BrakingScore: 0,
                CorneringScore: 0,
                AccelerationScore: 0,
            }
        }, res);
    }

    let startDate = req.query.startDate ? req.query.startDate : "";
    let endDate = req.query.endDate ? req.query.endDate : "";

    if (!startDate || _.isEmpty('' + startDate) && !endDate || _.isEmpty('' + endDate)) {
        // Find Parameter
        let recordMonth = await common.retrieveSpecificGenCodes(req, "TMRSET", "RMONTH");
        if (!recordMonth || _.isEmpty(recordMonth.prgedesc)) recordMonth = 6;
        let today = new Date();
        let start = new Date(today);
        start.setMonth(start.getMonth() - recordMonth);
        startDate = start.getFullYear() + '-' + _.padStart((start.getMonth() + 1), 2, '0') + "-" + _.padStart(start.getDate(), 2, '0');
        endDate = today.getFullYear() + '-' + _.padStart((today.getMonth() + 1), 2, '0') + "-" + _.padStart(today.getDate(), 2, '0');
    } else {
        if (!startDate || _.isEmpty('' + startDate)) return returnError(req, 400, { startDate: "FIELDISREQUIRED" }, res);
        if (!endDate || _.isEmpty('' + endDate)) return returnError(req, 400, { endDate: "FIELDISREQUIRED" }, res);

        startDate = new Date(startDate);
        if (_.isNaN(startDate.getTime())) return returnError(req, 400, { startDate: "INVALIDDATAVALUE" }, res);
        endDate = new Date(endDate);
        if (_.isNaN(endDate.getTime())) return returnError(req, 400, { endDate: "INVALIDDATAVALUE" }, res);

        startDate = startDate.getFullYear() + '-' + _.padStart((startDate.getMonth() + 1), 2, '0') + "-" + _.padStart(startDate.getDate(), 2, '0');
        endDate = endDate.getFullYear() + '-' + _.padStart((endDate.getMonth() + 1), 2, '0') + "-" + _.padStart(endDate.getDate(), 2, '0');
    }

    // Format Params
    // let params = {
    //     StartDate: startDate,
    //     EndDate: endDate
    // }
    let accumulate_score_url = tmConfig.tm_base_URL2 + tmConfig.tm_score_acc;
    accumulate_score_url = accumulate_score_url.replace("{{startDate}}", startDate);
    accumulate_score_url = accumulate_score_url.replace("{{endDate}}", endDate);
    // Format Headers
    let headers = {
        "accept": "application/json",
        "Content-Type": "application/json",
        "authorization": "Bearer " + member.psmbrttk
    }

    // Trigger Telematic
    await common.getAPI(accumulate_score_url, {}, headers, req.user.psmbruid, "C").then(async (response) => {
        response.Title = "";
        let current_tier = response.Result && response.Result.SafetyScore ? parseInt(response.Result.SafetyScore) : 0;

        // Check Score Parameter
        let score_par = await psrwdstp.findAll({
            where: {
                [Op.and]: [
                    { psstpscr: { [Op.lte]: current_tier } },
                    { psstpscr: { [Op.ne]: "-1" } }
                ]
            }, raw: true, order: [['id', 'desc']], limit: 1
        });
        if (score_par.length < 1) {
            if (current_tier > 0) {
                score_par = await psrwdstp.findAll({
                    where: {
                        psstpscr: { [Op.ne]: -1 }
                    },
                    raw: true, order: [['id', 'asc']], limit: 1
                });
            } else {
                score_par = await psrwdstp.findAll({
                    where: {
                        psstpscr: "-1"
                    },
                    raw: true, order: [['id', 'asc']], limit: 1
                })
            }
        }

        let current_tier_obj = score_par.length > 1 ? score_par[0] : {};
        for (var i = 0; i < score_par.length; i++) {
            let obj = score_par[i];
            obj.psstpscr = parseInt(obj.psstpscr);
            if (obj.psstpscr < current_tier || i == (score_par.length - 1)) {
                current_tier = obj.psstpscr;
                current_tier_obj = obj;
            }
        }
        response.Title = current_tier_obj.psstpdsc;
        return returnSuccess(200, response, res);
    });
}

exports.leaderboard = async (req, res) => {
    // record count
    // let userCount = req.query.userCount ? req.query.userCount : 50;
    // let roundCount = req.query.roundCount ? req.query.roundCount : 50;
    let scoringRate = req.query.scoringRate ? req.query.scoringRate : 6;

    let userCount = await common.retrieveSpecificGenCodes(req, 'TELEMATIC', 'USERCOUNT');
    if (userCount && userCount.prgedesc && !_.isEmpty(userCount.prgedesc)) userCount = parseInt(userCount.prgedesc);
    else userCount = 20;
    if (_.isNaN(userCount)) userCount = 20;

    let roundCount = await common.retrieveSpecificGenCodes(req, 'TELEMATIC', 'ROUNDCOUNT');
    if (roundCount && roundCount.prgedesc && !_.isEmpty(roundCount.prgedesc)) roundCount = parseInt(roundCount.prgedesc);
    else roundCount = 20;
    if (_.isNaN(roundCount)) roundCount = 20;

    // Find Member
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });

    let account_created = await checkTokenExpiry(member).catch(err => { return false });
    if (!account_created) return returnSuccess(200, [], res);

    // Format Params
    let params = {
        UsersCount: userCount,
        RoundUsersCoun: roundCount,
        Scoringrate: scoringRate
    }

    // Format Headers
    let headers = {
        "accept": "application/json",
        "Content-Type": "application/json",
        "DeviceToken": member.psmbrdid,
        // "authorization": "Bearer " + member.psmbrttk
    }

    // Trigger Telematic
    await common.getAPI(
        tmConfig.tm_base_URL3 + tmConfig.tm_leaderboard, params, headers, req.user.psmbruid, "C").then(async (response) => {
            // Format Response
            let resp = [];
            let leaderboard_users = [];
            const result = response.Result.Users;
            for (var i = 0; i < result.length; i++) {
                resp.push({
                    id: result[i].DeviceToken,
                    position: result[i].Place,
                    name: result[i].Nickname,
                    score: parseInt(result[i].Value),
                    isCurrent: result[i].IsCurrentUser
                });
                leaderboard_users.push(result[i].DeviceToken);
            }

            // Format Pictures
            let pictures = await getMemberPic(leaderboard_users);
            let combinedData = resp.map(item => ({
                ...item,
                ...pictures.find(data => data.psmbrdid === item.id)
            }));

            // Get My Position
            let my_leaderboard = tmConfig.tm_base_URL3 + tmConfig.tm_my_leaderboard;
            let my_position = await common.getAPI(my_leaderboard, {}, headers, req.user.psmbruid, "C", true).catch(err => {
                console.log("Get My Leaderboard Error", err);
                return "";
            });
            if (my_position && !_.isEmpty(my_position)) {
                my_position = {
                    id: my_position.Result.DeviceToken,
                    position: my_position.Result.Place,
                    name: my_position.Result.Nickname,
                    score: parseInt(my_position.Result.Score),
                    ranked: parseInt(my_position.Result.Place) > userCount ? false : true
                }
            }

            return returnSuccess(200, { leaderboard: combinedData, my_position: my_position ? my_position : {} }, res);
        });
}

exports.create_account = async (req, res) => {
    let member = await psmbrprf.findOne({
        where: {
            psmbruid: req.user.psmbruid
        }, raw: true
    });

    if (member.psmbrdid && !_.isEmpty(member.psmbrdid)) return returnError(req, 500, "ACCOUNTEXISTS", res);
    else {
        let i2go_bp = await psmbrvmd.findOne({
            where: {
                psmbrpid: member.psmbrpid
            }, raw: true
        });
        if (!i2go_bp) {
            console.log("Driver Not Found ?");
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        } else {
            // Create Damoov Account
            let damoov_id = await common.createDamoovAccount(member);
            if (damoov_id && !_.isEmpty(damoov_id)) {
                await psmbrvmd.update({
                    psmbrdid: damoov_id
                }, {
                    where: {
                        id: i2go_bp.id
                    }
                });

                await psmbrprf.update({
                    psmbrdid: damoov_id
                }, {
                    where: {
                        id: member.id
                    }
                });

                return returnSuccess(200, { psmbrdid: damoov_id }, res);
            } else {
                console.log("Failed to create damoov account");
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            }
        }
    }
}

// Internal Function
function getMemberPic(leaderboard_users) {
    return new Promise(async (resolve, reject) => {
        let member = await psmbrprf.findAll({
            where: {
                psmbrdid: leaderboard_users
            }, raw: true, attributes: ['psmbrdid', 'psmbrpic']
        });

        if (member) return resolve(member);
        else return "";
    })
}

function loginDamoov(member) {
    return new Promise(async (resolve, reject) => {
        // Login Telematic
        const tm_headers = {
            "content-type": "application/json",
            "accept": "application/json",
            "InstanceId": process.env.TM_API_ID
        }

        const tm_body = {
            "LoginFields": {
                "Devicetoken": member.psmbrdid
            },
            "Password": process.env.TM_API_KEY
        };

        await common.postAPI(
            tmConfig.tm_base_URL + tmConfig.tm_login_URL,
            tm_body,
            tm_headers,
            member.psmbruid,
            "C").then(async (response) => {
                // response = response.data;
                if (response && response.Status === 200) {
                    response = response.Result ? response.Result : {};
                    let t_option = {}
                    if (response.AccessToken && response.AccessToken.Token)
                        t_option.psmbrttk = response.AccessToken.Token;
                    if (response.AccessToken && response.AccessToken.ExpiresIn)
                        t_option.psmbrtke = response.AccessToken.ExpiresIn
                    if (response.RefreshToken)
                        t_option.psmbrtrt = response.RefreshToken;

                    // Update Member Token - Telematic
//                    t_option.psmbrptk = i2go_token;
                    await psmbrprf.update(t_option,
                        { where: { psmbruid: member.psmbruid } }).catch(err => {
                            console.log("Update Token Error", err)
                            return reject(err);
                        });
                }
            }).catch(err => {
                console.log("Error Telematic", err);
                return reject(err);
            });

        return resolve(true);
    })
}

function renewToken(member) {
    return new Promise(async (resolve, reject) => {
        // Renew Telematic Token
        const tm_headers = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        const tm_body = {
            "AccessToken": member.psmbrttk,
            "RefreshToken": member.psmbrtrt
        }

        await common.postAPI(
            tmConfig.tm_base_URL + tmConfig.tm_refresh_URL,
            tm_body,
            tm_headers,
            member.psmbruid,
            "C").then(async (response) => {
                // response = response.data;
                if (response && response.Status === 200) {
                    response = response.Result ? response.Result : {};
                    let t_option = {}
                    if (response.AccessToken && response.AccessToken.Token)
                        t_option.psmbrttk = response.AccessToken.Token;
                    if (response.AccessToken && response.AccessToken.ExpiresIn)
                        t_option.psmbrtke = response.AccessToken.ExpiresIn
                    if (response.RefreshToken)
                        t_option.psmbrtrt = response.RefreshToken;

                    // Update Member Token - Telematic
                    t_option.psmbrptk = i2go_token;
                    await psmbrprf.update(t_option,
                        { where: { psmbruid: member.psmbruid } }).catch(err => {
                            console.log("Update Token Error", err)
                            return reject(err);
                        });
                }
            }).catch(err => {
                console.log("Error Telematic", err);
                return reject(err);
            });

        return resolve(true);
    })
}

function checkTokenExpiry(member) {
    return new Promise(async (resolve, reject) => {
        if (!member || _.isEmpty(member.psmbrdid)) return resolve(false);
        else if (member && member.psmbrdid && !_.isEmpty(member.psmbrdid)) {
            // Check Expired
            let expired = false;
            if (member.psmbrttk && !_.isEmpty(member.psmbrttk)) {
                let decoded = await jwt(member.psmbrttk);
                if (!decoded || !decoded.exp) {
                    expired = true;
                }
                const currentTime = Math.floor(Date.now() / 1000);
                if (decoded.exp < currentTime) expired = true;
            }

            if ((!member.psmbrttk || _.isEmpty(member.psmbrttk)) || expired) {
                if (expired) {
                    // Renew Token
                    await renewToken(member)
                } else {
                    // Login Damoov
                    await loginDamoov(member)
                }
            } else if (member.psmbrttk && !_.isEmpty(member.psmbrttk) && !expired) return resolve(true);
            else return resolve(false);
        }
        return resolve(true);
    })
}