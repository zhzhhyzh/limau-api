const cron = require("node-cron");
const _ = require("lodash");
const fs = require("fs");
const path = require("path");
const { parse } = require("csv-parse");

const db = require("../models");
const Op = db.Sequelize.Op;
const tmtrpsum = db.tmtrpsum;
const tmscrsum = db.tmscrsum;
const pssysjob = db.pssysjob;
const tmtrppcl = db.tmtrppcl;

const common = require('../common/common');
const general = require("../common/general");


async function downloadDailyReports() {
    cron.schedule('0 0 * * *', async function () {
        try {
            console.log("Download Reports from S3 Bucket -- Start");
            let today = new Date();
            today.setDate(today.getDate() - 1);

            let prefix = today.getFullYear() + "-" + _.padStart(today.getMonth() + 1, 2, '0') + "-" + _.padStart(today.getDate(), 2, '0');
            // Download the zip files from S3 Bucket
            await common.getS3Object(prefix, "TRIP").then((resp) => {
                console.log("Resp", resp);
            })

            // Check Directory of the damoov_zips if have any files
            const zipFilePath = path.join(process.cwd() + "/documents/damoov_zips/");
            const reportFilePath = path.join(process.cwd() + "/documents/damoov_trips");
            const zip_files = fs.readdirSync(zipFilePath)

            zip_files.forEach(file => {
                // Unzip The Files
                common.extractFilesFromZip(zipFilePath + file, reportFilePath, prefix).then((resp) => {
                    console.log(resp);
                });
            })

            await pssysjob.create({
                psjobcde: "TDDR", // Trip Download Daily Reports
                psjobsts: "CMP",
                psjobmsg: "",//err && err.message ? JSON.stringify(err.message) : JSON.stringify(err),
                psjobstd: today,
                psjobend: new Date()
            });
            console.log("Download Reports from S3 Bucket -- End");
        } catch (err) {
            await pssysjob.create({
                psjobcde: "TDDR", // Trip Download Daily Reports
                psjobsts: "ERR",
                psjobmsg: err && err.message ? JSON.stringify(err.message) : JSON.stringify(err),
                psjobstd: today,
                psjobend: new Date()
            });
            console.log("Download Reports from S3 Bucket -- Error", err);
        }
    });
}

async function unzipDailyReports() {
    cron.schedule('10 0 * * *', async function () {
        try {
            console.log("Extract Reports from ZIP -- Start");
            let today = new Date();
            today.setDate(today.getDate() - 1);

            let prefix = today.getFullYear() + "-" + _.padStart(today.getMonth() + 1, 2, '0') + "-" + _.padStart(today.getDate(), 2, '0');
            // Check Directory of the damoov_zips if have any files
            const zipFilePath = path.join(process.cwd() + "/documents/damoov_zips/");
            const reportFilePath = path.join(process.cwd() + "/documents/damoov_trips");
            const zip_files = fs.readdirSync(zipFilePath)

            for (var i = 0; i < zip_files.length; i++) {
                let file = zip_files[i];
                // Unzip The Files
                await common.extractFilesFromZip(zipFilePath + file, reportFilePath, prefix);
            }

            for (var i = 0; i < zip_files.length; i++) {
                let file = zip_files[i];
                // Delete The Zip File
                fs.unlinkSync(zipFilePath + file);
            }

            await pssysjob.create({
                psjobcde: "TUDR", // Trip Unzip Daily Reports
                psjobsts: "CMP",
                psjobmsg: "",//err && err.message ? JSON.stringify(err.message) : JSON.stringify(err),
                psjobstd: today,
                psjobend: new Date()
            });
            console.log("Extract Reports from ZIP -- End");
        } catch (err) {
            await pssysjob.create({
                psjobcde: "TUDR", // Trip Unzip Daily Reports
                psjobsts: "ERR",
                psjobmsg: err && err.message ? JSON.stringify(err.message) : JSON.stringify(err),
                psjobstd: today,
                psjobend: new Date()
            });

            console.log("Extract Reports from ZIP -- Error", err);
        }
    });
}

async function processDailyReport() {
    //'0 12 * * *' >> 12 am every day
    cron.schedule('2 16 * * *', async function () {
        try {
            console.log("Process Trip Report -- Start");

            let today = new Date();
            let today_start = new Date(today);
            today_start.setHours(0, 0, 0, 0);
            let today_end = new Date(today);
            today_end.setHours(23, 59, 59, 999);

            const reportFilePath = path.join(process.cwd() + "/documents/damoov_trips");
            const reports = fs.readdirSync(reportFilePath)

            for (var i = 0; i < reports.length; i++) {
                let report = reports[i];
                if (report == "scoring_summary.csv") {
                    // Check Today Processed ? 
                    let processed = await tmtrppcl.findOne({
                        where: {
                            pspcldat: today_start,
                            pspclfnm: report
                        }, raw: true
                    });
                    if (!processed) {
                        let rows = await common.csvParse(reportFilePath + "/" + report);

                        for (var j = 0; j < rows.length; j++) {
                            let obj = rows[j];

                            // Format Date
                            let date = obj.Date;
                            date = date.split("/");
                            let dateDD = parseInt(date[0], 10);
                            let dateMM = parseInt(date[1], 10) - 1;
                            let dateYYYY = parseInt(date[2], 10);
                            date = new Date(dateYYYY, dateMM, dateDD);
                            date.setHours(0, 0, 0, 0);

                            await tmscrsum.create({
                                psmbrpid: obj.ClientId,
                                psmbrdid: obj.DeviceToken,
                                psscrdat: date,
                                psscrsca: parseFloat(obj.ScoreAcceleration),
                                psscrscb: parseFloat(obj.ScoreBraking),
                                psscrscs: parseFloat(obj.ScoreSpeeding),
                                psscrscd: parseFloat(obj.ScoreDistraction),
                                psscrsct: parseFloat(obj.ScoreTurn),
                                psscrsco: parseFloat(obj.ScoreOverall),
                                psscrtdt: parseFloat(obj.DistanceKm),
                                psscrtdc: parseInt(obj.TripsAmount),
                                psscrtdr: parseFloat(obj.DurationMinutes)
                            })
                        }

                        await tmtrppcl.create({
                            pspcldat: today_start,
                            pspclfnm: report,
                            pspclrcc: rows.length
                        });
                    }
                } else {
                    // Check Today Processed ? 
                    let processed = await tmtrppcl.findOne({
                        where: {
                            pspcldat: today_start,
                            pspclfnm: report
                        }, raw: true
                    });
                    if (!processed) {
                        let rows = await common.csvParse(reportFilePath + "/" + report);

                        for (var j = 0; j < rows.length; j++) {
                            let obj = rows[j];
                            await tmtrpsum.create({
                                psmbrpid: obj.ClientId,
                                psmbrdid: obj.DeviceToken,
                                pstrpuid: obj.TripId,
                                pstrpsdt: new Date(obj.TripStartLocal),
                                pstrpedt: new Date(obj.TripEndLocal),
                                pstrpslt: parseFloat(obj.StartLatitude),
                                pstrpsln: parseFloat(obj.StartLongitude),
                                pstrpflt: parseFloat(obj.FinishLatitude),
                                pstrpfln: parseFloat(obj.FinishLongitude),
                                pstrpdst: parseFloat(obj.DistanceKm),
                                pstrpdrm: parseFloat(obj.DurationMinutes),
                                pstrpavs: parseFloat(obj.AverageSpeedKmh),
                                pstrpmas: parseFloat(obj.MaxSpeedKmh),
                                pstrpacc: parseInt(obj.AccelerationCount),
                                pstrpbrc: parseInt(obj.BrakingCount),
                                pstrpcrc: parseInt(obj.CorneringCount),
                                pstrpsac: parseInt(obj.SafetyAccelerationScore),
                                pstrpsbc: parseInt(obj.SafetyBrakingScore),
                                pstrpscc: parseInt(obj.SafetyCorneringScore),
                                pstrpspc: parseInt(obj.SafetyPhoneUsageScore),
                                pstrpssc: parseInt(obj.SafetySpeedingScore),
                                pstrptag: obj.UserTags
                            })
                        }

                        await tmtrppcl.create({
                            pspcldat: today_start,
                            pspclfnm: report,
                            pspclrcc: rows.length
                        });
                    }
                }

                // Remove Processed File
                fs.unlinkSync(reportFilePath + "/" + report)
            }

            await pssysjob.create({
                psjobcde: "TPDR", // Trip Process Daily Report
                psjobsts: "CMP",
                psjobmsg: "",//err && err.message ? JSON.stringify(err.message) : JSON.stringify(err),
                psjobstd: today,
                psjobend: new Date()
            });
            console.log("Process Trip Report -- End");
        } catch (err) {
            await pssysjob.create({
                psjobcde: "TPDR", // Trip Process Daily Report
                psjobsts: "ERR",
                psjobmsg: err && err.message ? JSON.stringify(err.message) : JSON.stringify(err),
                psjobstd: new Date(),
                psjobend: new Date()
            });

            console.log("Process Trip Report -- Error", err);
        }
    });
}

module.exports = {
    downloadDailyReports: downloadDailyReports,
    unzipDailyReports: unzipDailyReports,
    processDailyReport: processDailyReport
}