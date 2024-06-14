const cron = require("node-cron");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");
const { Client } = require("@googlemaps/google-maps-services-js");

const db = require("../models");
const Op = db.Sequelize.Op;
const pswthday = db.pswthday;
const pswtcmap = db.pswtcmap;
const psmbrprf = db.psmbrprf;
const psnotsch = db.psnotsch;
const psnotimg = db.psnotimg;
const pswthprm = db.pswthprm;
const pssysjob = db.pssysjob;

const common = require('../common/common');

async function weatherForecast() {
    //'0 0 * * *' >> 12 am every day
    //'0 */5 * * *' >> At the start of every 5th hour 12am, 5am, 10am, 3pm, and 8pm
    cron.schedule('0 */5 * * *', async function () {
        let start = new Date();
        try {
            console.log("Retrieving State Weather Information -- Start");
            let today = start.getFullYear() + "-" + _.padStart(start.getMonth(), 2, '0') + "-" + _.padStart(start.getDate(), 2, '0');

            // Get all state weather forecast
            let stateForecast_url = "https://api.data.gov.my/weather/forecast/?contains=St@location__location_id&date_start={start_date}@date";
            stateForecast_url = stateForecast_url.replace("{start_date}", today);
            await common.getAPI(stateForecast_url, {}, {}, "SYS", "T").then(async (resp) => {
                console.log("State Weather Response length: ", resp.length);
                if (resp.length > 0) {
                    for (var i = 0; i < resp.length; i++) {
                        let obj = resp[i];
                        let startDate = obj.date + " 00:00:00";
                        let endDate = obj.date + " 23:59:59";
                        await pswthday.findOne({
                            where: {
                                pswthdat: {
                                    [Op.between]: [startDate, endDate]
                                },
                                pswthloc: obj.location.location_id,
                                pswthtyp: "ST",
                            }, raw: true, attributes: { exclude: ['prmntusr', 'updatedAt', 'createdAt'] }
                        }).then(async (weatherDay) => {
                            if (weatherDay) {
                                await pswthday.update({
                                    pswthmon: await weather_mapping(obj.morning_forecast),
                                    pswthaft: await weather_mapping(obj.afternoon_forecast),
                                    pswthngt: await weather_mapping(obj.night_forecast),
                                    pswthtmn: obj.min_temp,
                                    pswthtmx: obj.max_temp,
                                    mntuser: 'SYS'
                                }, {
                                    where: {
                                        id: weatherDay.id
                                    }
                                }).catch(err => {
                                    console.log("Update State Weather Error", err);
                                });
                            } else {
                                let googleMapping = await getGoogleLocation(obj.location.location_id, obj.location.location_name, "ST");
                                let locationMap = "";
                                if (!_.isEmpty(googleMapping)) {
                                    locationMap = googleMapping.state;
                                }

                                await pswthday.create({
                                    pswthdat: obj.date,
                                    pswthloc: obj.location.location_id,
                                    pswthlod: obj.location.location_name,
                                    pswthmon: await weather_mapping(obj.morning_forecast),
                                    pswthaft: await weather_mapping(obj.afternoon_forecast),
                                    pswthngt: await weather_mapping(obj.night_forecast),
                                    pswthtmn: obj.min_temp,
                                    pswthtmx: obj.max_temp,
                                    pswthtyp: "ST",
                                    pslocmap: locationMap
                                }).catch(err => {
                                    console.log("Create State Weather Error", err);
                                });
                            }
                        });
                    }
                }
                console.log("Retrieving State Weather Information -- End");
            }).catch(err => {
                console.log("Failed to get Today State Weather", err);
                console.log("Retrieving State Weather Information -- Error");
                return err;
            })

            console.log("Retrieving Town Weather Information -- Start");
            //Get all town weather forecast
            let townForecast_url = "https://api.data.gov.my/weather/forecast/?contains=Tn@location__location_id&date_start={start_date}@date";
            townForecast_url = townForecast_url.replace("{start_date}", today);
            await common.getAPI(townForecast_url, {}, {}, "SYS", "T").then(async (resp) => {
                console.log("Town Weather Response length: ", resp.length);
                if (resp.length > 0) {
                    for (var i = 0; i < resp.length; i++) {
                        let obj = resp[i];

                        let startDate = obj.date + " 00:00:00";
                        let endDate = obj.date + " 23:59:59";
                        await pswthday.findOne({
                            where: {
                                pswthdat: {
                                    [Op.between]: [startDate, endDate]
                                },
                                pswthloc: obj.location.location_id,
                                pswthtyp: "TN",
                            }, raw: true, attributes: { exclude: ['prmntusr', 'updatedAt', 'createdAt'] }
                        }).then(async (weatherDay) => {
                            if (weatherDay) {
                                await pswthday.update({
                                    pswthmon: await weather_mapping(obj.morning_forecast),
                                    pswthaft: await weather_mapping(obj.afternoon_forecast),
                                    pswthngt: await weather_mapping(obj.night_forecast),
                                    pswthtmn: obj.min_temp,
                                    pswthtmx: obj.max_temp,
                                    mntuser: 'SYS'
                                }, {
                                    where: {
                                        id: weatherDay.id
                                    }
                                }).catch(err => {
                                    console.log("Update Town Weather Error", err);
                                });
                            } else {
                                let googleMapping = await getGoogleLocation(obj.location.location_id, obj.location.location_name, "TN");
                                if (!_.isEmpty(googleMapping)) {
                                    if (googleMapping.city != "") {
                                        locationMap = googleMapping.city;
                                    } else {
                                        locationMap = googleMapping.state;
                                    }
                                }

                                await pswthday.create({
                                    pswthdat: obj.date,
                                    pswthloc: obj.location.location_id,
                                    pswthlod: obj.location.location_name,
                                    pswthmon: await weather_mapping(obj.morning_forecast),
                                    pswthaft: await weather_mapping(obj.afternoon_forecast),
                                    pswthngt: await weather_mapping(obj.night_forecast),
                                    pswthtmn: obj.min_temp,
                                    pswthtmx: obj.max_temp,
                                    pswthtyp: "TN",
                                    pslocmap: locationMap
                                }).catch(err => {
                                    console.log("Create Town Weather Error", err);
                                });
                            }
                        });
                    }
                }
                console.log("Retrieving Town Weather Information -- End");
            }).catch(err => {
                console.log("Failed to get Today Town Weather", err);
                console.log("Retrieving Town Weather Information -- Error");
                return err;
            })

            //Remove old weather data - Only Keep 7 days record
            console.log("Removing Old Weather Information -- Start");
            let todayDate = new Date();
            todayDate.setHours(0, 0, 0, 0);
            let oldDataList = await pswthday.findAll({
                where: {
                    pswthdat: {
                        [Op.lt]: todayDate
                    }
                }, raw: true, attributes: ["id"]
            });

            if (oldDataList && oldDataList.length > 0) {
                let oldDataId = [];
                for (var i = 0; i < oldDataList.length; i++) {
                    oldDataId.push(oldDataList[i].id)
                }

                await pswthday.destroy({
                    where: { id: oldDataId },
                }).catch((err) => {
                    return err;
                });
            }
            console.log("Removing Old Weather Information -- End");

            //Create Success Job History
            await pssysjob.create({
                psjobcde: "WTHJ",
                psjobsts: "CMP",
                psjobmsg: "",
                psjobstd: start,
                psjobend: new Date()
            });
        } catch (err) {
            console.log("Weather Job Error", err);
            await pssysjob.create({
                psjobcde: "WTHJ",
                psjobsts: "ERR",
                psjobmsg: err && err.message ? JSON.stringify(err.message) : JSON.stringify(err),
                psjobstd: start,
                psjobend: new Date()
            });
        }
    });
}

function weather_mapping(weather) {
    return new Promise(async (resolve, reject) => {
        let description = "";

        await pswtcmap.findOne({
            where: {
                pswthocd: weather
            }, raw: true, attributes: ['pswthcde']
        }).then((result) => {
            if (result) {
                description = result.pswthcde;
            } else {
                description = weather;
            }
        });

        return resolve(description);
    })
}

function maintainWeatherSchedule() {
    //'0 1 * * *' >> 1 am every day
    cron.schedule('0 1 * * *', async function () {
        let start = new Date();
        try {
            console.log("Maintain Forecast Scheduler - Begin")
            //Get recipients
            let member = await psmbrprf.findAll({
                where: {
                    [Op.or]: [
                        { psmbrlkl: { [Op.ne]: '' } },
                        { psmbrltn: { [Op.ne]: '' } },
                    ]
                }, raw: true
            });

            let recipientsArr = [];
            if (member) {
                for (var i = 0; i < member.length; i++) {
                    let memberObj = member[i];
                    recipientsArr.push(memberObj.psmbreml);
                }
            }

            // Get weather parameter
            await pswthprm.findOne({
                raw: true,
            }).then(async (weatherParam) => {
                if (weatherParam) {
                    // Get Template Info
                    let templateInfo = await psnotimg.findOne({
                        where: {
                            psnotcde: "WTH001",
                            psnotchn: "PSH",
                            psmsglng: "1",
                        }, raw: true, attributes: { exclude: ['prmntusr', 'updatedAt', 'createdAt'] }
                    })

                    // Handle Morning Schedule
                    if (weatherParam.pswthams && weatherParam.pswthams != "") {
                        await psnotsch.findOne({
                            where: {
                                psnotsrf: weatherParam.pswthams
                            }, raw: true, attributes: { exclude: ['prmntusr', 'updatedAt', 'createdAt'] }
                        }).then(async (scheduled) => {
                            if (scheduled) {
                                await updateSchedule(recipientsArr, weatherParam, scheduled, "MORNING").then(() => {
                                    console.log("Update Morning schedule completed.");
                                }).catch((err) => {
                                    console.log("Update Morning schedule error: ", err);
                                });
                            } else {
                                await createSchedule(recipientsArr, weatherParam, templateInfo, "MORNING").then(() => {
                                    console.log("Create Morning schedule completed.");
                                }).catch((err) => {
                                    console.log("Create Morning schedule error: ", err);
                                });
                            }
                        })
                    } else {
                        await createSchedule(recipientsArr, weatherParam, templateInfo, "MORNING").then(() => {
                            console.log("Create Morning schedule completed.");
                        }).catch((err) => {
                            console.log("Create Morning schedule error: ", err);
                        });
                    }

                    // Handle Afternoon Schedule
                    if (weatherParam.pswthafs && weatherParam.pswthafs != "") {
                        await psnotsch.findOne({
                            where: {
                                psnotsrf: weatherParam.pswthafs
                            }, raw: true, attributes: { exclude: ['prmntusr', 'updatedAt', 'createdAt'] }
                        }).then(async (scheduled) => {
                            if (scheduled) {
                                await updateSchedule(recipientsArr, weatherParam, scheduled, "AFTERNOON").then(() => {
                                    console.log("Update Afternoon schedule completed.");
                                }).catch((err) => {
                                    console.log("Update Afternoon schedule error: ", err);
                                });
                            } else {
                                await createSchedule(recipientsArr, weatherParam, templateInfo, "AFTERNOON").then(() => {
                                    console.log("Create Afternoon schedule completed.");
                                }).catch((err) => {
                                    console.log("Create Afternoon schedule error: ", err);
                                });
                            }
                        })
                    } else {
                        await createSchedule(recipientsArr, weatherParam, templateInfo, "AFTERNOON").then(() => {
                            console.log("Create Afternoon schedule completed.");
                        }).catch((err) => {
                            console.log("Create Afternoon schedule error: ", err);
                        });
                    }

                    // Handle Night Schedule
                    if (weatherParam.pswthngs && weatherParam.pswthngs != "") {
                        await psnotsch.findOne({
                            where: {
                                psnotsrf: weatherParam.pswthngs
                            }, raw: true, attributes: { exclude: ['prmntusr', 'updatedAt', 'createdAt'] }
                        }).then(async (scheduled) => {
                            if (scheduled) {
                                await updateSchedule(recipientsArr, weatherParam, scheduled, "NIGHT").then(() => {
                                    console.log("Update Night schedule completed.");
                                }).catch((err) => {
                                    console.log("Update Night schedule error: ", err);
                                });
                            } else {
                                await createSchedule(recipientsArr, weatherParam, templateInfo, "NIGHT").then(() => {
                                    console.log("Create Night schedule completed.");
                                }).catch((err) => {
                                    console.log("Create Night schedule error: ", err);
                                });
                            }
                        })
                    } else {
                        await createSchedule(recipientsArr, weatherParam, templateInfo, "NIGHT").then(() => {
                            console.log("Create Night schedule completed.");
                        }).catch((err) => {
                            console.log("Create Night schedule error: ", err);
                        });
                    }
                }
            });

            //Create Success Job History
            await pssysjob.create({
                psjobcde: "WTHM",
                psjobsts: "CMP",
                psjobmsg: "",
                psjobstd: start,
                psjobend: new Date()
            });
            console.log("Maintain Forecast Scheduler - End")
        } catch (err) {
            console.log("Weather Job Maintenance Error", err);
            await pssysjob.create({
                psjobcde: "WTHM",
                psjobsts: "ERR",
                psjobmsg: err && err.message ? JSON.stringify(err.message) : JSON.stringify(err),
                psjobstd: start,
                psjobend: new Date()
            });
        }
    });
}

async function getGoogleLocation(locationId, location, locationType) {
    return new Promise(async (resolve, reject) => {
        if (locationId && locationId != "") {
            await pswthday.findOne({
                where: {
                    pswthloc: locationId,
                    pslocmap: { [Op.ne]: "" }
                }, raw: true, attributes: ['pslocmap']
            }).then(async (result) => {
                if (result) {
                    let resultObj = { city: "", state: "" };

                    if (locationType == "ST") {
                        resultObj.state = result.pslocmap;
                    } else {
                        resultObj.city = result.pslocmap;
                    }
                    return resolve(resultObj);
                } else {
                    if (location && location != "") {
                        const client = new Client({});
                        await client.geocode({
                            params: {
                                address: location,
                                components: 'country:MY',
                                language: "ms",
                                key: process.env.GOOGLE_LOCATION_KEY//"AIzaSyCIli0ZRxAjS_pRaXquymCv_l6QZpyeZ8U"
                            }
                        }).then(async resp => {
                            if (resp.data.results[0]) {
                                let component = resp.data.results[0].address_components;
                                let myState = "";
                                let myCity = "";
                                for (var i = 0; i < component.length; i++) {
                                    let obj = component[i];
                                    if (obj.types[0] == 'administrative_area_level_1') {
                                        myState = obj.long_name;
                                    }
                                    if (obj.types[0] == 'locality') {
                                        myCity = obj.long_name;
                                    }
                                }
                                return resolve({ city: myCity, state: myState });
                            } else {
                                console.log("Google Map (" + location + "): No record found");
                                return resolve({ city: "", state: "" });
                            }
                        }).catch(err => {
                            console.log("Fail to retrieve location info");
                            return reject(err);
                        })
                    } else {
                        return resolve({ city: "", state: "" });
                    }
                }
            });
        }
    });
}

async function createSchedule(recipientsArr, weatherParam, templateInfo, session) {
    return new Promise(async (resolve, reject) => {
        // Create Morning Schedule
        let today = new Date();
        let scheduleTime = "";

        if (session == "MORNING") {
            scheduleTime = weatherParam && weatherParam.pswthamt ? weatherParam.pswthamt : "";
        } else if (session == "AFTERNOON") {
            scheduleTime = weatherParam && weatherParam.pswthaft ? weatherParam.pswthaft : "";
        } else {
            scheduleTime = weatherParam && weatherParam.pswthngt ? weatherParam.pswthngt : "";
        }

        let scheduleStartDate = today;
        if (scheduleTime != "") {
            let convertTime = parseInt(scheduleTime);
            scheduleStartDate.setHours(convertTime);
            scheduleStartDate.setMinutes(0);
        }

        let nextScheduleDate = new Date(scheduleStartDate);
        nextScheduleDate.setDate(nextScheduleDate.getDate() + 1);

        let scheduleId = uuidv4();
        let create_notsch = {
            psnotcde: templateInfo && templateInfo.psnotcde ? templateInfo.psnotcde : "",
            psnotsrf: scheduleId,
            psnotchn: "PSH",
            psnotcat: "WTF",
            pssegcde: "",
            psschstd: scheduleStartDate,
            psschfrq: "D",
            psschfrv: "1",
            psschndt: nextScheduleDate,
            psschexp: null,
            psmsgttl: templateInfo && templateInfo.psmsgttl ? templateInfo.psmsgttl : "",
            psmsgbdy: templateInfo && templateInfo.psmsgbdy ? templateInfo.psmsgbdy : "",
            psmsgobj: templateInfo && templateInfo.psmsgobj ? templateInfo.psmsgobj : "",
            psmsgurl: templateInfo && templateInfo.psmsgurl ? templateInfo.psmsgurl : "",
            psmsgatt: "",
            psmsptyp: "ACTVTY",
            psmspstp: "",
            pskeybdy: "",
            psnotrcv: recipientsArr.join(";"),
            psmsgtid: "",
            pswtftyp: session,
            crtuser: "SYS",
            mntuser: "SYS"
        }

        await psnotsch.create(create_notsch).then(async (data) => {
            let created = data.get({ plain: true });
            let option = {};
            if (session == "MORNING") {
                option.pswthams = created.psnotsrf;
            } else if (session == "AFTERNOON") {
                option.pswthafs = created.psnotsrf;
            } else {
                option.pswthngs = created.psnotsrf;
            }

            //Update Weather Param schedule Id
            await pswthprm.update(option, {
                where: {
                    id: weatherParam.id
                }
            });
            return resolve({ result: "Schedule Created" });
        }).catch((err) => {
            console.log("Create Schedule error: ", err);
            return reject({ error: err });
        });
    });
}

function updateSchedule(recipientsArr, weatherParam, scheduled, session) {
    return new Promise(async (resolve, reject) => {
        if (session == "MORNING") {
            scheduleTime = weatherParam && weatherParam.pswthamt ? weatherParam.pswthamt : "";
        } else if (session == "AFTERNOON") {
            scheduleTime = weatherParam && weatherParam.pswthaft ? weatherParam.pswthaft : "";
        } else {
            scheduleTime = weatherParam && weatherParam.pswthngt ? weatherParam.pswthngt : "";
        }

        let convertTime = parseInt(scheduleTime);
        let startDate = new Date(scheduled.psschstd);
        startDate.setHours(convertTime);
        startDate.setMinutes(0);
        let nextScheduleDate = new Date(startDate);
        nextScheduleDate.setDate(nextScheduleDate.getDate() + 1);;

        await psnotsch.update({
            psschstd: startDate,
            psschndt: nextScheduleDate,
            psnotrcv: recipientsArr.join(";"),
        }, {
            where: {
                id: scheduled.id
            }
        }).then(() => {
            return resolve({ result: "Schedule Updated" })
        }).catch(err => {
            console.log("Update Schedule error: ", err);
            return reject({ error: err })
        });
    });
}

module.exports = {
    weatherForecast: weatherForecast,
    maintainWeatherSchedule: maintainWeatherSchedule
}