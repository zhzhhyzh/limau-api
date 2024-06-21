const cron = require("node-cron");
const _ = require("lodash");

const db = require("../models");
const Op = db.Sequelize.Op;
const psrwdpfl = db.psrwdpfl;
const psrwdpol = db.psrwdpol;
const psrwdmbr = db.psrwdmbr;
const psmbrstp = db.psmbrstp;
const pssysjob = db.pssysjob;

const common = require('../common/common');
const general = require("../common/general");
const rewards_common = require('../common/rewards-common');
const i2goConfig = require("../constant/i2goConfig");

async function calculateRewardsProfiling() {
    //'0 12 * * *' >> 12 am every day
    cron.schedule('0 12 * * *', async function () {
        try {
            console.log("Calculate Profiling -- Start");

            let start = new Date();
            let today_start = new Date(start);
            today_start.setHours(0, 0, 0, 0);
            let today_end = new Date(start);
            today_end.setHours(23, 59, 59, 999);

            // Find Profiling that statement Ends Today
            let profilings = await psrwdpfl.findAll({
                where: {
                    pspflstd: {
                        [Op.or]: [
                            { [Op.gte]: today_start },
                            { [Op.lte]: today_end },
                        ]
                    }
                }, raw: true
            });

            console.log("Records > " + profilings.length);
            for (var i = 0; i < profilings.length; i++) {
                let profiling = profilings[i];
                let policy = await psrwdpol.findOne({
                    where: {
                        psrwpref: profiling.psrwpref
                    }, raw: true, attributes: ['psrwpnum', 'psrwmuid']
                })

                if (policy && !_.isEmpty(policy.psrwpnum)) {
                    console.log("Processing Records > " + policy.psrwpnum);
                    // Get Member
                    let member = await psrwdmbr.findOne({
                        where: {
                            psrwmuid: policy.psrwmuid
                        }, raw: true
                    });
                    if (!member) continue;

                    await rewards_common.calculateAveragePayment(member.psrwluid, policy.psrwpnum, profiling.pspflpmn).catch(err => {
                        console.log("Process Average Payment Error", err);
                    });
                    await rewards_common.calculateAverageUsage(member.psrwluid, policy.psrwpnum, profiling.pspflpmn).catch(err => {
                        console.log("Process Average Usage Error", err);
                    });
                    await rewards_common.calculateAverageSteps(member.psrwluid, policy.psrwpnum, profiling.pspflpmn).catch(err => {
                        console.log("Process Average Steps Error", err);
                    });
                    await rewards_common.calculateAverageScores(member.psrwluid, policy.psrwpnum, profiling.pspflpmn).catch(err => {
                        console.log("Process Average Scores Error", err);
                    });
                    await rewards_common.calculateCreditsToIssue(policy.psrwpnum, profiling.pspflpmn).catch(err => {
                        console.log("Process Calculate Credits to Issue Error", err);
                    })
                    await rewards_common.issueCredits(policy.psrwpnum, profiling.pspflpmn).catch(err => {
                        console.log("Process Issue Credits Error", err);
                    })
                }
            }

            console.log("Calculate Profiling -- Completed");
        } catch (err) {
            console.log("Calculate Profiling -- Error", err);
        }
    });
}

async function patch_policy_information() {
    cron.schedule('0 */12 * * *', async function () {
        try {
            console.log("Patch Policy Information -- Start");

            let start = new Date();
            let today_start = new Date(start);
            today_start.setHours(0, 0, 0, 0);
            let today_end = new Date(start);
            today_end.setHours(23, 59, 59, 999);

            let policy = await psrwdpol.findAll({
                where: {
                    psrwpnum: ''
                }, raw: true
            });

            const headers_i2go = {
                "Content-Type": 'application/json',
                "Authorization": 'i2go-id 3ff342bba9c3320b24221b1032f78cbb518b6abd'
            }

            console.log("Records > " + policy.length);
            for (var i = 0; i < policy.length; i++) {
                let policy_id = policy[i].psrwpoid;

                // Get Policy
                let policy_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_detail.url;
                policy_url = policy_url.replace("{{policyID}}", policy_id);
                policy_url = policy_url + "/?expand=versions";

                let policy_obj = await common.getAPI(policy_url, {}, headers_i2go, "SYS", "C", true).catch(err => {
                    console.log("Get Policy Detail Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
                    return "";
                });

                if (policy_obj && !_.isEmpty(policy_obj)) {
                    let to_update = {
                        psrwpnum: policy_obj.number,
                    }
                    if (!policy[i].psrwpvid || _.isEmpty('' + policy[i].psrwpvid)) to_update.psrwpvid = policy_obj.versions[0].self.id
                    if (!policy[i].psrwhoid || _.isEmpty('' + policy[i].psrwhoid)) to_update.psrwhoid = policy_obj.holder.id

                    await psrwdpol.update(to_update, {
                        where: {
                            id: policy[i].id
                        }
                    })
                }
            }

            console.log("Patch Policy Information -- Completed");
        } catch (err) {
            console.log("Patch Policy Information -- Error", err);
        }
    });
}

async function housekeep_member_step() {
    cron.schedule('0 1 * * *', async function () {
        try {
            let start = new Date();
            console.log("Member Steps Housekeeping -- Start");

            let stepsRecord = await psmbrstp.findAll({
                raw: true,
                attributes: ["id", "psmbruid", "psmbrsdt", "psmbrstp", "psmbrlsd"],
                order: [["psmbruid", "asc"], ["psmbrsdt", "asc"]],
            });

            if (stepsRecord.length > 0) {
                const distinctedRecord = removeDuplicatesData(stepsRecord);
                let validRecords = [];
                if (distinctedRecord.length > 0) {
                    for (var i = 0; i < distinctedRecord.length; i++) {
                        validRecords.push(distinctedRecord[i].id);
                    }
                }
                let invalidRecords = [];
                if (validRecords.length > 0) { invalidRecords = stepsRecord.filter(item => !validRecords.includes(item.id)); }

                if (invalidRecords.length > 0) {
                    let invalidRecordID = [];
                    for(var z = 0; z < invalidRecords.length; z++){
                        invalidRecordID.push(invalidRecords[z].id);
                    }
                    await psmbrstp.destroy({
                        where: {
                            id: invalidRecordID
                        },
                    }).then(() => {
                        console.log("Duplicates Deleted.");
                    }).catch((err) => {
                        console.log("Failed to delete.");
                        return err;
                    });
                }
            }

            console.log("Member Steps Housekeeping -- End");

            //Create Success Job History
            await pssysjob.create({
                psjobcde: "MBRS",
                psjobsts: "CMP",
                psjobmsg: "",
                psjobstd: start,
                psjobend: new Date()
            });
        } catch (err) {
            console.log("Member Steps Housekeep Error", err);
            await pssysjob.create({
                psjobcde: "MBRS",
                psjobsts: "ERR",
                psjobmsg: err && err.message ? JSON.stringify(err.message) : JSON.stringify(err),
                psjobstd: start,
                psjobend: new Date()
            });
        }
    });
}

function removeDuplicatesData(dataArrayObj) {
    const latest = new Map();

    dataArrayObj.forEach(record => {
        const key = `${record.psmbruid}_${record.psmbrsdt}`;
        const currentSyncDate = new Date(record.psmbrlsd);

        if (!latest.has(key) || currentSyncDate > new Date(latest.get(key).psmbrlsd)) {
            latest.set(key, record);
        }
    });

    return Array.from(latest.values());
}

module.exports = {
    calculateRewardsProfiling: calculateRewardsProfiling,
    patch_policy_information: patch_policy_information,
    housekeep_member_step: housekeep_member_step,
}