// Import
const db = require("../models");
const _ = require("lodash");
const { Client } = require("@googlemaps/google-maps-services-js");

// Table File
const psmbrprf = db.psmbrprf;
const psmbrhbt = db.psmbrhbt;
const tmtrpmas = db.tmtrpmas;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');

// Constant
const telematicConfig = require("../constant/telematicConfig");

// Input Validation

exports.callback = async (req, res) => {
    // Process Response
    if (req.get('x-amz-sns-message-type') == 'Notification') {
        let response = JSON.parse(req.body.Message);
        if (response.Event != 'TrackEnrichmentFinished') return res.status(204).json("");

        // Trigger Telematic for Trip Details
        // Find Member
        let member = await psmbrprf.findOne({
            where: {
                psmbrpid: response.ClientId
            }, raw: true
        });

        if (member) {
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
            await common.postAPI(
                telematicConfig.tm_base_URL2 + telematicConfig.tm_trip_detail_URL + "" + response.Object.Id,
                body, headers, response.ClientId, "C").then(async (response) => {
                    let trip_id = response.Result.Trip.Id;
                    let scores = response.Result.Trip.Scores.Safety ? response.Result.Trip.Scores.Safety : 0;
                    response = response.Result.Trip.Data;

                    // Write Into DB
                    await tmtrpmas.create({
                        pstripid: trip_id,
                        psmbruid: member.psmbruid,
                        pstrpscr: scores ? scores : 0,
                        pstrpstd: response.StartDate,
                        pstrpetd: response.EndDate
                    });

                    // Update Member Latest Average Scores
                    await psmbrprf.update({
                        psmbrscr: scores
                    }, {
                        where: {
                            id: member.id
                        }
                    });
                });
        }
    } else if (req.get('x-amz-sns-message-type') == 'Subscription') {
        console.log("Incoming", req.body);
    }
    return res.status(204).json("");
}

exports.heartbeat = async (req, res) => {
    // Process Response
    if (req.get('x-amz-sns-message-type') == 'Notification') {
        let incoming = JSON.parse(req.body.Message);
        // Get Member
        let member = await psmbrprf.findOne({
            where: {
                psmbrpid: incoming.ClientId
            }, raw: true, attributes: ['psmbrpid', 'psmbruid']
        });
        if (!member) return res.status(204).json("");

        await psmbrhbt.create({
            psmbruid: member.psmbruid,
            pshbtdat: incoming.TimeReceived,
            pshbtbdy: JSON.stringify(incoming) || ""
        });

        // Get Current State
        incoming.LocationLat = incoming.Details.LocationLat;
        incoming.LocationLon = incoming.Details.LocationLon;
        if (incoming.LocationLat && !_.isEmpty('' + incoming.LocationLat) && incoming.LocationLon && !_.isEmpty('' + incoming.LocationLon)) {
            // Check Last Known Location Update
            let last_notify_date = "";
            let hour_difference = 0;
            if (member.psmbrlup && !_.isEmpty('' + member.psmbrlup)) {
                last_notify_date = new Date(member.psmbrlup);
                if (!_.isNaN(last_notify_date)) {
                    let current = new Date().getTime();
                    let time_difference = last_notify_date.getTime() - current;
                    hour_difference = time_difference / (1000 * 60 * 60);
                }
            }

            if (last_notify_date == "" || hour_difference > 24) {
                const client = new Client({});
                client.reverseGeocode({
                    params: {
                        latlng: `${incoming.LocationLat},${incoming.LocationLon}`,
                        key: "AIzaSyCIli0ZRxAjS_pRaXquymCv_l6QZpyeZ8U",
                        language: 'ms'
                    }
                }).then(async resp => {
                    if (resp.data.status === 'OK') {
                        const result = resp.data.results;
                        let component = result[0].address_components;
                        let myLocation = "";
                        let myCity = "";

                        for (var i = 0; i < component.length; i++) {
                            let obj = component[i];
                            if (obj.types[0] == 'administrative_area_level_1') {
                                myLocation = obj.long_name;
                            }
                            if (obj.types[0] == 'locality') {
                                myCity = obj.long_name;
                            }
                        }

                        //Update Member Last Known State and Town
                        await psmbrprf.findOne({
                            where: {
                                psmbrpid: incoming.ClientId
                            }, raw: true, attributes: { exclude: ['prmntusr', 'updatedAt', 'createdAt'] }
                        }).then(async mbrprf => {
                            if (mbrprf) {
                                let new_mbrprf = {
                                    psmbrlkl: myLocation,
                                    psmbrltn: myCity,
                                    psmbrlup: new Date()
                                }

                                await psmbrprf.update(new_mbrprf,
                                    {
                                        where: {
                                            id: mbrprf.id
                                        }
                                    }).catch(err => {
                                        return returnError(req, 500, "UNEXPECTEDERROR", res);
                                    });
                            } else {
                                return returnError(req, 500, "NORECORDFOUND", res);
                            }
                        });
                    } else {
                        return returnError(req, 500, "NORECORDFOUND", res);
                    }
                })
            }
        }

        return res.status(204).json("");
    } else if (req.get('x-amz-sns-message-type') == 'Subscription') {
        console.log("Incoming", req.body);
    } else return res.status(204).json("");
}