const cron = require("node-cron");
const exec = require('child_process').exec;
const _ = require("lodash");
const { v4: uuidv4 } = require('uuid');

const db = require("../models");
const Op = db.Sequelize.Op;
const pssysjob = db.pssysjob;
const psusrprf = db.psusrprf;
const psnotsch = db.psnotsch;
const pschnncp = db.pschnncp;
const pschnpar = db.pschnpar;
const psnotipf = db.psnotipf;
const psnotimg = db.psnotimg;
const psnotmda = db.psnotmda;
const psmbrprf = db.psmbrprf;
const psmbrreg = db.psmbrreg;
const igcifmas = db.igcifmas;
const igpolmas = db.igpolmas;
const igpolver = db.igpolver;
const igvehmas = db.igvehmas;
const igquomas = db.igquomas;
const igtrnmas = db.igtrnmas;
const pswthday = db.pswthday;
const pswtcmap = db.pswtcmap;
const psnotdvh = db.psnotdvh;

const common = require('../common/common');

function sendNotification() {
    // */30 * * * * >> Every 30 minutes
    cron.schedule('*/30 * * * *', async function () {
        let start = new Date();
        try {
            console.log("Scheduled Notification Send Process Start.")
            let allSchedules = await psnotsch.findAll({
                where: {
                    psschsts: "Y"
                }, raw: true
            });
            console.log("Total Active Scheduled Found: " + allSchedules.length);

            let validSchedules = [];
            console.log("Retrieving Valid Schedules...")
            for (var i = 0; i < allSchedules.length; i++) {
                let obj = allSchedules[i];
                let scheduledStartDate = obj.psschstd;
                let scheduledExpiryDate = obj.psschexp;
                let isRequired = false;

                isRequired = await compareScheduleDate(scheduledStartDate, scheduledExpiryDate, obj.id);
                if (isRequired) {
                    validSchedules.push(obj);
                }
            }

            console.log("Valid Schedules retrieved: " + validSchedules.length);
            if (validSchedules.length > 0) {
                for (var i = 0; i < validSchedules.length; i++) {
                    let validSchedulesObj = validSchedules[i];
                    console.log("Processing Schedule Id: " + validSchedulesObj.id);
                    await sendScheduledNotification(validSchedulesObj).then(async (result) => {
                        if (result.error) {
                            console.log("Send Scheduled Notification Error: ", result.error)
                        } else {
                            let updateInput = {}
                            if (validSchedulesObj.psschfrq == "") {
                                updateInput.psschsts = "N";
                                updateInput.psschsdt = new Date();
                            } else {
                                updateInput.psschstd = calculateNextScheduleDate(validSchedulesObj.psschstd, validSchedulesObj.psschfrq, validSchedulesObj.psschfrv)
                            }

                            console.log("Update Next Schedule date...");
                            //Update Next scheduled Date
                            await psnotsch.update(updateInput, {
                                where: {
                                    id: validSchedulesObj.id
                                }
                            });
                            console.log("Next Schedule date updated.");
                        }
                    }).catch((err) => {
                        console.log("Send Scheduled Notification Error: ", err);
                    });
                }
            }

            //Create Success Job History
            await pssysjob.create({
                psjobcde: "SCHN",
                psjobsts: "CMP",
                psjobmsg: "",
                psjobstd: start,
                psjobend: new Date()
            });
            console.log("Scheduled Notification Send Process End.")
        } catch (err) {
            console.log("Send Notification: ", err);
            await pssysjob.create({
                psjobcde: "SCHN",
                psjobsts: "ERR",
                psjobmsg: err && err.message ? JSON.stringify(err.message) : JSON.stringify(err),
                psjobstd: start,
                psjobend: new Date()
            });
        }
    });
}

async function compareScheduleDate(startDate, expiryDate, scheduleId) {
    // console.log("Validating Schedule...")
    let result = false;
    const scheduledDate = new Date(startDate);
    const scheduledExpiryDate = expiryDate != null ? new Date(expiryDate) : null;
    const todaysDate = new Date();

    if (expiryDate != null) {
        if (todaysDate > scheduledExpiryDate) {
            //Update Scheduled Status to N if expired
            await psnotsch.update({
                psschsts: "N",
                psschsdt: new Date()
            }, {
                where: {
                    id: scheduleId
                }
            });
        }
        if (todaysDate <= scheduledExpiryDate && todaysDate >= scheduledDate) {
            result = true;
        }
    } else {
        if (todaysDate >= scheduledDate) {
            result = true;
        }
    }
    // console.log("Validation Complete.")
    return result;
}

async function sendScheduledNotification(scheduleObj) {
    try {
        // Logging
        await common.writeLog("", "/goomnisend-job/sendNotification", "SYS", "O", "T", scheduleObj);

        //Retrieve Template info if Template Code exist
        let template = "";
        if (scheduleObj.psnotcde && !_.isEmpty(scheduleObj.psnotcde)) {
            template = await psnotipf.findOne({
                where: {
                    psnotcde: scheduleObj.psnotcde,
                    psnotchn: scheduleObj.psnotchn
                }, raw: true
            });
            if (!template) return { error: "Template Not Found" };
            else if (template & template.psnotist != 'Y') return { error: "Template Not Active" };;
        }

        let metadataFlag = false;
        let isPolicyMetadata = false;
        let isQuotationMetadata = false;
        if (scheduleObj.psnotchn != "WAP") {
            if (template) {
                let metadataInfo = await psnotimg.findOne({
                    where: {
                        psnotcde: template.psnotcde,
                        psnotchn: template.psnotchn,
                        psmsglng: "1"
                    },
                    raw: true,
                    attributes: ["psmsgmta"],
                });

                if (metadataInfo) {
                    let metadata = metadataInfo.psmsgmta;
                    if (typeof metadata == "string") {
                        metadata = JSON.parse(metadataInfo.psmsgmta);
                    }

                    if (metadata.length > 0) {
                        metadataFlag = true;

                        //Check contain Policy or Quotation related metadata
                        let requiredTableArr = [];
                        for (var i = 0; i < metadata.length; i++) {
                            let metadataObj = metadata[i];

                            if (metadataObj.field == "{{forecastmessage}}") continue;

                            let metaTable = await psnotmda.findOne({
                                where: {
                                    psmdafld: metadataObj.field,
                                },
                                raw: true,
                                attributes: ["psmdafle"],
                            });

                            if (metaTable) {
                                requiredTableArr.push(metaTable.psmdafle);
                            }
                        }

                        //Distinct required Table
                        requiredTableArr = requiredTableArr.filter((value, index, array) => array.indexOf(value) === index).filter((value) => value.trim() !== "");
                        const policyRelatedTable = ["igpolmas", "igpolver", "igvehmas", "igcifmas", "igtrnmas"];
                        const quotationRelatedTable = ["igquomas"];

                        isPolicyMetadata = policyRelatedTable.some(tables => requiredTableArr.includes(tables));
                        isQuotationMetadata = quotationRelatedTable.some(tables => requiredTableArr.includes(tables));
                    }
                }
            }
        } else {
            if (!_.isEmpty(scheduleObj.psmsgbdy)) {
                let metadata = scheduleObj.psmsgbdy;
                metadata = metadata.replaceAll("{{", "");
                metadata = metadata.replaceAll("}}", "");
                metadata = metadata.split(",");

                metadataFlag = true;

                let requiredTableArr = [];
                for (var i = 0; i < metadata.length; i++) {
                    let metadataObj = metadata[i];

                    let metaTable = await psnotmda.findOne({
                        where: {
                            psmdafld: metadataObj,
                        },
                        raw: true,
                        attributes: ["psmdafle"],
                    });

                    if (metaTable) {
                        requiredTableArr.push(metaTable.psmdafle);
                    }
                }

                //Distinct required Table
                requiredTableArr = requiredTableArr.filter((value, index, array) => array.indexOf(value) === index).filter((value) => value.trim() !== "");
                const policyRelatedTable = ["igpolmas", "igpolver", "igvehmas", "igcifmas", "igtrnmas"];
                const quotationRelatedTable = ["igquomas"];

                isPolicyMetadata = policyRelatedTable.some(tables => requiredTableArr.includes(tables));
                isQuotationMetadata = quotationRelatedTable.some(tables => requiredTableArr.includes(tables));
            }
        }

        // Format Receivers
        console.log("Begin Recipients validation...");
        let receiverArray = [];
        if (scheduleObj.psnotcde == "WTH001") {
            receiverArray = await retrieveMember();
        } else if (scheduleObj.psnotrcv !== "") {
            receiverArray = scheduleObj.psnotrcv.split(";");
        }
        
        let receivers = {};
        let policyRecipient = [];
        let quotationRecipient = [];
        if (scheduleObj.pssegcde && !_.isEmpty(scheduleObj.pssegcde)) {
            //Retrieve Recipients by Segment Rule
            let recipients = await common.retrieveRecipientsBySegmentRules(scheduleObj.pssegcde);
            if (recipients.length > 0) {
                let recipientsArray = [];
                for (var i = 0; i < recipients.length; i++) {
                    let recipientsObj = recipients[i];
                    if (scheduleObj.psnotchn == "WAP") {
                        recipientsArray.push(recipientsObj.igcfphno);
                    } else {
                        recipientsArray.push(recipientsObj.igcfemal);
                    }

                    if (recipientsObj.recordType == "quotation") {
                        if (scheduleObj.psnotchn == "WAP") {
                            quotationRecipient.push({
                                phone: recipientsObj.igcfphno,
                                quotationId: recipientsObj.igquouid,
                                isUsed: false
                            });
                        } else {
                            quotationRecipient.push({
                                email: recipientsObj.igcfemal,
                                quotationId: recipientsObj.igquouid,
                                isUsed: false
                            });
                        }

                    }

                    if (recipientsObj.recordType == "policy") {
                        if (scheduleObj.psnotchn == "WAP") {
                            policyRecipient.push({
                                phone: recipientsObj.igcfphno,
                                policyId: recipientsObj.igpluuid,
                                isUsed: false
                            });
                        } else {
                            policyRecipient.push({
                                email: recipientsObj.igcfemal,
                                policyId: recipientsObj.igpluuid,
                                isUsed: false
                            });
                        }
                    }
                }

                if (scheduleObj.psrcvdst) {
                    recipientsArray = recipientsArray
                        .filter((value, index, array) => {
                            return array.indexOf(value) === index;
                        })
                        .filter((value) => value.trim() !== "");
                }
                receivers = await common.formatReceiver(recipientsArray, scheduleObj.psnotchn);
            } else {
                return { error: "Invalid Recipient" };
            }
        } else {
            if (receiverArray.length < 1) return { error: "Invalid Recipient" };

            let memberOption = {};
            let newReceiverArray = [];
            if (metadataFlag) {
                for (var a = 0; a < receiverArray.length; a++) {
                    if (scheduleObj.psnotchn == "WAP") {
                        memberOption.psmbrphn = receiverArray[a];
                    } else {
                        memberOption.psmbreml = receiverArray[a];
                    }

                    //Get Policy Id
                    let memberInfo = await psmbrprf.findOne({
                        where: memberOption,
                        raw: true,
                    });

                    if (memberInfo) {
                        if (isPolicyMetadata) {
                            let policyInfo = await igpolmas.findAll({
                                where: {
                                    igplpcid: memberInfo.psmbrpid,
                                    igplstas: "Active"
                                },
                                raw: true,
                            })

                            if (policyInfo && policyInfo.length > 0) {
                                for (var i = 0; i < policyInfo.length; i++) {
                                    let polObj = policyInfo[i];
                                    if (scheduleObj.psnotchn == "WAP") {
                                        policyRecipient.push({
                                            phone: receiverArray[a],
                                            policyId: polObj.igpluuid,
                                            isUsed: false
                                        });
                                    } else {
                                        policyRecipient.push({
                                            email: receiverArray[a],
                                            policyId: polObj.igpluuid,
                                            isUsed: false
                                        });
                                    }
                                    newReceiverArray.push(receiverArray[a]);
                                }
                            }
                        }

                        if (isQuotationMetadata) {
                            let quotationInfo = await igquomas.findAll({
                                where: {
                                    igcfuuid: memberInfo.psmbrpid,
                                    igquosts: {
                                        [Op.in]: ["Quoted", "Incomplete", "Referral", "Referral Approved", "MTA Approved"]
                                    }
                                },
                                raw: true,
                            })
                            if (quotationInfo && quotationInfo.length > 0) {
                                for (var i = 0; i < quotationInfo.length; i++) {
                                    let quoObj = quotationInfo[i];
                                    if (scheduleObj.psnotchn == "WAP") {
                                        quotationRecipient.push({
                                            phone: receiverArray[a],
                                            quotationId: quoObj.igquouid,
                                            isUsed: false
                                        });
                                    } else {
                                        quotationRecipient.push({
                                            email: receiverArray[a],
                                            quotationId: quoObj.igquouid,
                                            isUsed: false
                                        });
                                    }
                                    newReceiverArray.push(receiverArray[a]);
                                }
                            }
                        }
                    }
                }
            }

            if (newReceiverArray.length == 0) newReceiverArray = receiverArray;

            //Overwrite with original receiver array if Category is Weather Forecast(WTF)
            if (scheduleObj.psnotcat == "WTF") {
                newReceiverArray = receiverArray;
            }

            //Overwrite with original receiver array if not template
            if (!scheduleObj.psnotcde || _.isEmpty(scheduleObj.psnotcde)) {
                newReceiverArray = receiverArray;
            }

            //Overwrite with original receiver array if not template
            if (!metadataFlag) {
                newReceiverArray = receiverArray;
            }

            //Overwrite with original receiver array if Whatsapp message with no metadata
            if (scheduleObj.psnotchn == "WAP" && _.isEmpty(scheduleObj.psmsgbdy)) {
                newReceiverArray = receiverArray;
            }

            if (scheduleObj.psnotchn == "PSH") {
                receivers = await common.formatReceiver(newReceiverArray, "PSH");
                if (_.isEmpty(receivers)) return { error: "Invalid Recipient" };
            } else if (scheduleObj.psnotchn == "WAP") {
                receivers = await common.formatReceiver(newReceiverArray, "WAP");
                if (_.isEmpty(receivers)) return { error: "Invalid Recipient" };
            } else {
                receivers = await common.formatReceiver(newReceiverArray, "EML");

                let no_err_indicator = true;
                for (var i = 0; i < receivers.email.length; i++) {
                    let obj = receivers.email[i];
                    let no_err_indicator = await common.validateEmailFormat(obj);
                    if (!no_err_indicator) break;
                }

                if (!no_err_indicator) {
                    return { error: "Invalid Recipient" };
                }
            }
        }

        if (_.isEmpty(receivers)) return { error: "Invalid Recipient" };

        if (receivers.members && receivers.members.length < 1 && receivers.not_found && receivers.not_found.length < 1) {
            return { error: "Invalid Recipient" };
        }

        console.log("Recipients validation completed.");
        console.log("Member found: " + receivers.members.length);
        console.log("Non Member Found: " + receivers.not_found.length);

        let notificationCategory = "";
        let comChannelCode = "";

        if (template) {
            let notiCategory = await pschnncp.findOne({
                where: {
                    psncpcde: template.psnotcat
                }, raw: true
            });

            if (notiCategory) {
                comChannelCode = notiCategory.pschncde;
                notificationCategory = template.psnotcat;
            }
            else return { error: "Notification Category Not Found" };
        } else {
            let notiCategory = await pschnncp.findOne({
                where: {
                    psncpcde: scheduleObj.psnotcat
                }, raw: true
            });

            if (notiCategory) {
                comChannelCode = notiCategory.pschncde;
                notificationCategory = scheduleObj.psnotcat;
            }
            else return { error: "Notification Category Not Found" };
        }

        // Check Attachments
        let att_option = [];
        let attachment = [];
        attachment = (scheduleObj.psmsgatt).split(";");
        attachment = attachment.filter((value, index, array) => {
            return array.indexOf(value) === index;
        }).filter((value) => value.trim() !== "");

        if (attachment.length > 0) {
            for (var i = 0; i < attachment.length; i++) {
                let att = attachment[i];
                // Find Document
                let doc = await common.retrieveFile(att).catch(err => {
                    console.log("File Retrieval Error: ", err)
                    return { error: "File Retrieval Error" };
                });

                if (doc) {
                    att_option.push({
                        filename: doc.name,
                        sysname: doc.sysname,
                        path: doc.path
                    });
                }
            }
            if (attachment.length > 0 && att_option.length < 1) {
                return { error: "INVALIDDOCUMENT" };
            }
        }

        // Format Message
        let message = {};
        let pushNotType = "";
        let pushNotSubType = "";
        if (template && !_.isEmpty(template)) {
            // Format Message
            message = await common.formatTemplateMultiLingual(null, template, false);

            if (scheduleObj.psnotchn === "PSH") {
                //Set msgTyp(ACTION or ACTVTY) & Set NotiType(AD, OT, QT)
                pushNotType = template.psmsptyp;
                pushNotSubType = template.psmspstp;
            }
        } else {
            if (scheduleObj.psnotchn === "PSH") {
                pushNotType = scheduleObj.psmsptyp;
                pushNotSubType = scheduleObj.psmspstp;
            }

            message = {
                messages: [{
                    lang: "1",
                    lang_description: await common.retrieveSpecificGenCodes(null, "LANG", "1"),
                    message: scheduleObj.psmsgbdy,
                    title: scheduleObj.psmsgttl,
                    object: scheduleObj.psmsgobj,
                    msgUrl: scheduleObj.psmsgurl
                }],
                multilingual: false
            }
        }

        if (message.messages.length > 0) {
            let messageObj = message.messages[0];
            if (scheduleObj.psnotchn == "EML" || scheduleObj.psnotchn == "EMLE") {
                let toSend = [];
                //let toSendNotFound = [];
                let templateCode = "";
                if (template) {
                    if (receivers.members_lang.length > 0) {
                        templateCode = template.psnotcde;
                        toSend = await common.formatEmailRecvContent(receivers.members_lang, template, "");
                    }
                    // if (receivers.not_found.length > 0) {
                    //     toSendNotFound = await common.formatEmailRecvContent(receivers.not_found, template, "");
                    // }
                } else {
                    if (receivers.members_lang.length > 0) {
                        let receiver_eml = [];
                        for (var j = 0; j < receivers.members_lang.length; j++) {
                            let obj = receivers.members_lang[j];
                            receiver_eml.push(obj.to);
                        }

                        toSend = [{
                            receivers: receiver_eml,
                            cc_recv: [],
                            bcc_recv: [],
                            title: messageObj.title,
                            content: messageObj.message,
                            object: messageObj.object,
                            language: '1',
                            attachment: att_option
                        }];
                    }

                    // if (receivers.not_found.length > 0) {
                    //     let receiver_eml = [];
                    //     for (var j = 0; j < receivers.not_found.length; j++) {
                    //         let obj = receivers.not_found[j];
                    //         receiver_eml.push(obj.to);
                    //     }
                    //     toSendNotFound = [{
                    //         receivers: receiver_eml,
                    //         cc_recv: [],
                    //         bcc_recv: [],
                    //         title: messageObj.title,
                    //         content: messageObj.message,
                    //         object: messageObj.object,
                    //         language: '1',
                    //         attachment: att_option
                    //     }];
                    // }
                }

                let logHeader = uuidv4();
                let successCount = 0;
                let failCount = 0;
                if (toSend.length > 0) {
                    let replaceMetadataWithValue = "";
                    let logCreateObj = {
                        parentRef: logHeader,
                        template_code: templateCode,
                        channel: "EML",
                        caller: "SYS",
                        segmentCode: scheduleObj.pssegcde,
                        notCategory: notificationCategory,
                    };
                    await createOrUpdateLogHeader(logCreateObj, "ADD");
                    for (var i = 0; i < toSend.length; i++) {
                        let toSendObj = toSend[i];
                        for (var j = 0; j < toSendObj.receivers.length; j++) {
                            let receiverObj = toSendObj.receivers[j];
                            let receiver_email = receiverObj;

                            let policyUUID = "";
                            let quotationUUID = "";
                            //Check multiple policy exist
                            let newPolicyArr = [];
                            newPolicyArr = policyRecipient.filter((item) => item.email == receiver_email && item.isUsed == false);
                            if (newPolicyArr.length > 0) {
                                let firstRecord = newPolicyArr[0];
                                policyUUID = firstRecord.policyId;

                                //Update the isUsed to true
                                policyRecipient = policyRecipient.map(item =>
                                    item.policyId === firstRecord.policyId ? { ...item, isUsed: true } : item
                                );
                            }

                            //Check multiple quotation exist
                            let newQuotationArr = [];
                            newQuotationArr = quotationRecipient.filter((item) => item.email == receiver_email && item.isUsed == false);

                            if (newQuotationArr.length > 0) {
                                let firstRecord = newQuotationArr[0];
                                quotationUUID = firstRecord.quotationId;

                                //Update the isUsed to true
                                quotationRecipient = quotationRecipient.map(item =>
                                    item.quotationId === firstRecord.quotationId ? { ...item, isUsed: true } : item
                                );
                            }

                            replaceMetadataWithValue = await replaceMetadataValue(toSendObj, receiverObj, scheduleObj.psnotchn, scheduleObj.psnotcde, "", "", policyUUID, quotationUUID);
                            let toSendByRecipients = [{
                                receivers: [receiverObj],
                                cc_recv: toSendObj.cc_recv,
                                bcc_recv: toSendObj.bcc_recv,
                                title: replaceMetadataWithValue.title,
                                content: replaceMetadataWithValue.content,
                                object: toSendObj.object,
                                language: toSendObj.language,
                                attachment: toSendObj.attachment,
                                originalContent: toSendObj.content
                            }];

                            let sendResult = await common.bulkSendEmail(toSendByRecipients, "SCH", "SYS", comChannelCode, scheduleObj.psnotcde, scheduleObj.pssegcde, scheduleObj.psnotchn, notificationCategory, logHeader).catch(err => {
                                console.log("Send Email Error", err);
                                return { error: "Send Email Error" }
                            });

                            if (sendResult && sendResult.isSuccess) {
                                successCount++;
                            } else {
                                failCount++;
                            }
                        }
                    }
                }

                // if (toSendNotFound.length > 0) {
                //     await common.bulkSendEmail(toSendNotFound, "ADH", req.user.psusrunm, comChannelCode, template.psnotcde, req.body.segmentCode, req.body.channel, notificationCategory).catch(err => {
                //         console.log("Send Email Error", err);
                //     });
                // }

                let logUpdateObj = {
                    parentRef: logHeader,
                    sent: successCount,
                    failed: failCount
                }
                await createOrUpdateLogHeader(logUpdateObj, "UPD");
                return { result: "Success" };
            } else if (scheduleObj.psnotchn == "PSH") {
                // Find Receiver Push Token
                let toSend = {}
                let templateCode = "";
                if (template) {
                    templateCode = template.psnotcde;
                    toSend = await common.formatPushRecvContent(receivers.members_lang, template, {}, {});
                } else {
                    let receiver_sid = [];
                    let receiver_uid = [];
                    let receiver_email = [];
                    for (var j = 0; j < receivers.members_lang.length; j++) {
                        let obj = receivers.members_lang[j];
                        receiver_sid.push(obj.to);
                        receiver_uid.push(obj.uid);
                    }

                    for (var j = 0; j < receivers.email.length; j++) {
                        let obj = receivers.email[j];
                        receiver_email.push(obj);
                    }

                    toSend = [{
                        receivers: receiver_sid,
                        receivers_uid: receiver_uid,
                        email: receiver_email,
                        title: messageObj.title,
                        content: messageObj.message,
                        object: messageObj.object,
                        language: "1",
                        payload: {
                            body: {},
                        },
                        type: pushNotType,
                        pskeybdy: {},//For history purpose
                        msgUrl: messageObj.msgUrl,
                        attachment: att_option
                    }];
                }

                if (toSend.length > 0) {
                    let replaceMetadataWithValue = "";
                    let logHeader = uuidv4();
                    let successCount = 0;
                    let failCount = 0;
                    let logCreateObj = {
                        parentRef: logHeader,
                        template_code: templateCode,
                        channel: "PSH",
                        caller: "SYS",
                        segmentCode: scheduleObj.pssegcde,
                        pushNotType: pushNotType,
                        pushNotSubType: pushNotSubType,
                        pushNotkeyBody: toSend[0].pskeybdy,
                        notCategory: notificationCategory,
                    };
                    await createOrUpdateLogHeader(logCreateObj, "ADD");

                    for (var i = 0; i < toSend.length; i++) {
                        let toSendObj = toSend[i];
                        for (var j = 0; j < toSendObj.receivers.length; j++) {
                            let receiverObj = toSendObj.receivers[j];
                            let receivers_uidObj = toSendObj.receivers_uid[j];
                            let receiver_email = toSendObj.email[j];

                            let policyUUID = "";
                            let quotationUUID = "";
                            //Check multiple policy exist
                            let newPolicyArr = [];
                            newPolicyArr = policyRecipient.filter((item) => item.email == receiver_email && item.isUsed == false);
                            if (newPolicyArr.length > 0) {
                                let firstRecord = newPolicyArr[0];
                                policyUUID = firstRecord.policyId;

                                //Update the isUsed to true
                                policyRecipient = policyRecipient.map(item =>
                                    item.policyId === firstRecord.policyId ? { ...item, isUsed: true } : item
                                );
                            }

                            //Check multiple quotation exist
                            let newQuotationArr = [];
                            newQuotationArr = quotationRecipient.filter((item) => item.email == receiver_email && item.isUsed == false);

                            if (newQuotationArr.length > 0) {
                                let firstRecord = newQuotationArr[0];
                                quotationUUID = firstRecord.quotationId;

                                //Update the isUsed to true
                                quotationRecipient = quotationRecipient.map(item =>
                                    item.quotationId === firstRecord.quotationId ? { ...item, isUsed: true } : item
                                );
                            }

                            replaceMetadataWithValue = await replaceMetadataValue(toSendObj, receivers_uidObj, scheduleObj.psnotchn, scheduleObj.psnotcde, scheduleObj.psnotcat, scheduleObj.pswtftyp, policyUUID, quotationUUID);

                            let toSendByRecipients = [{
                                receivers: [receiverObj],
                                receivers_uid: [receivers_uidObj],
                                title: replaceMetadataWithValue.title,
                                content: replaceMetadataWithValue.content,
                                object: toSendObj.object,
                                language: toSendObj.language,
                                payload: replaceMetadataWithValue.extraData,
                                type: toSendObj.type,
                                pskeybdy: toSendObj.pskeybdy,//For history purpose
                                msgUrl: toSendObj.msgUrl,
                                attachment: toSendObj.attachment,
                                originalContent: toSendObj.content
                            }];

                            let sendResult = await common.osSendPush(toSendByRecipients, "", templateCode, pushNotType == 'ACTION' ? true : false, "SYS", "", scheduleObj.pssegcde, pushNotType, pushNotSubType, toSendObj.pskeybdy, notificationCategory, "SCH", logHeader).catch(err => {
                                console.log("Send Push Notification Error", err.response && err.response.data ? err.response.data : err.response);
                                //return { error: "Send Push Notification Error" }
                            })

                            if (sendResult && sendResult.isSuccess) {
                                successCount++;
                            } else {
                                failCount++;
                            }
                        }
                    }

                    let logUpdateObj = {
                        parentRef: logHeader,
                        sent: successCount,
                        failed: failCount
                    }
                    await createOrUpdateLogHeader(logUpdateObj, "UPD");
                }
                return { result: "Success" };
            } else if (scheduleObj.psnotchn == "WAP") {
                if (template && !_.isEmpty(template)) {
                    let channel = await pschnpar.findOne({
                        where: {
                            pschncde: comChannelCode
                        }, raw: true
                    });
                    if (!channel) return returnError(req, 500, "CHANNELNOTFOUND", res);

                    let logHeader = uuidv4();
                    let successCount = 0;
                    let failCount = 0;

                    if (receivers.members_lang.length > 0 || receivers.not_found.length > 0) {
                        let logCreateObj = {
                            parentRef: logHeader,
                            template_code: template.psnotcde,
                            notCategory: notificationCategory,
                            channel: "WAP",
                            caller: 'SYS'
                        };
                        await createOrUpdateLogHeader(logCreateObj, "ADD");
                    }

                    if (receivers.members_lang.length > 0) {
                        let toSend = await common.formatWhatsappRecvContent(receivers.members_lang, template, {});
                        if (toSend.length > 0) {
                            let replaceMetadataWithValue = "";
                            for (var i = 0; i < toSend.length; i++) {
                                let toSendObj = toSend[i];
                                for (var j = 0; j < toSendObj.receivers.length; j++) {
                                    let receiverObj = toSendObj.receivers[j];
                                    let receiver_phone = receiverObj;

                                    let policyUUID = "";
                                    let quotationUUID = "";
                                    //Check multiple policy exist
                                    let newPolicyArr = [];
                                    newPolicyArr = policyRecipient.filter((item) => item.phone == receiver_phone && item.isUsed == false);
                                    if (newPolicyArr.length > 0) {
                                        let firstRecord = newPolicyArr[0];
                                        policyUUID = firstRecord.policyId;

                                        //Update the isUsed to true
                                        policyRecipient = policyRecipient.map(item =>
                                            item.policyId === firstRecord.policyId ? { ...item, isUsed: true } : item
                                        );
                                    }

                                    //Check multiple quotation exist
                                    let newQuotationArr = [];
                                    newQuotationArr = quotationRecipient.filter((item) => item.phone == receiver_phone && item.isUsed == false);

                                    if (newQuotationArr.length > 0) {
                                        let firstRecord = newQuotationArr[0];
                                        quotationUUID = firstRecord.quotationId;

                                        //Update the isUsed to true
                                        quotationRecipient = quotationRecipient.map(item =>
                                            item.quotationId === firstRecord.quotationId ? { ...item, isUsed: true } : item
                                        );
                                    }

                                    replaceMetadataWithValue = await replaceMetadataValue(toSendObj, receiverObj, scheduleObj.psnotchn, scheduleObj.psnotcde, "", "", policyUUID, quotationUUID);

                                    let toSendByRecipients = [{
                                        receivers: [receiverObj],
                                        externalTemplateName: toSendObj.externalTemplateName,
                                        content: toSendObj.content,
                                        metadata: replaceMetadataWithValue.metadata,
                                        language: toSendObj.language,
                                    }];

                                    let sendResult = await common.infoBipWhatsapp(toSendByRecipients, template, 'SCH', 'SYS', channel, logHeader).catch(err => {
                                        console.log("Send Whatsapp Notification Error: ", err.response && err.response.data ? err.response.data : err.response);
                                    });

                                    if (sendResult && sendResult.isSuccess) {
                                        successCount++;
                                    } else {
                                        failCount++;
                                    }
                                }
                            }
                        }
                    }

                    if (receivers.not_found.length > 0) {
                        let toSend = await common.formatWhatsappRecvContent(receivers.not_found, template, {});
                        if (toSend.length > 0) {
                            for (var i = 0; i < toSend.length; i++) {
                                let toSendObj = toSend[i];

                                let toSendByRecipients = [{
                                    receivers: toSendObj.receivers,
                                    externalTemplateName: toSendObj.externalTemplateName,
                                    content: toSendObj.content,
                                    metadata: [],
                                    language: toSendObj.language,
                                }];

                                if (toSendObj.content == "") {
                                    let sendResult = await common.infoBipWhatsapp(toSendByRecipients, template, 'SCH', 'SYS', channel, logHeader).catch(err => {
                                        console.log("Send Whatsapp Notification Error: ", err.response && err.response.data ? err.response.data : err.response);
                                    });

                                    if (sendResult && sendResult.isSuccess) {
                                        successCount++;
                                    } else {
                                        failCount++;
                                    }
                                }
                            }
                        }
                    }

                    let logUpdateObj = {
                        parentRef: logHeader,
                        sent: successCount,
                        failed: failCount
                    }
                    await createOrUpdateLogHeader(logUpdateObj, "UPD");
                    return { result: "Success" };
                } else {
                    return { error: "Template Not Found" }
                }
            }
            else return { error: "Method Not Supported" };
        } else return { error: "Message Not Found" };
    } catch (err) {
        console.log("Error", err);
        return { error: err };
    }
}

async function replaceMetadataValue(toSendObj, receiverObj, channel, notCode, notCat, session, policyUUID, quotationUUID) {
    //Prepare Recipients Information
    let policyId = "";
    let quotationId = "";
    let lastKnownState = "";
    let lastKnownCity = "";
    let userMemberOption = {};
    let result = {};
    let finalMessage = "";

    if (policyUUID != "") {
        policyId = policyUUID;
    }

    if (quotationUUID != "") {
        quotationId = quotationUUID;
    }

    if (channel == "PSH") {
        userMemberOption.psmbruid = receiverObj;
    } else if (channel == "WAP") {
        userMemberOption.psmbrphn = receiverObj;
    } else {
        userMemberOption.psmbreml = receiverObj;
    }

    let userMemberInfo = await psmbrprf.findOne({
        where: userMemberOption,
        raw: true,
    });
    if (userMemberInfo) {
        //policyId = userMemberInfo.psmbrpid;
        lastKnownState = userMemberInfo.psmbrlkl;
        lastKnownCity = userMemberInfo.psmbrltn;
    }

    let keyObject = {
        "policyId": policyId,
        "quotationId": quotationId,
        "email": channel == "PSH" || channel == "WAP" ? userMemberInfo.psmbreml : receiverObj
    }

    if (channel === "WAP") {
        let metadata = toSendObj.content;
        metadata = metadata.replaceAll("{{", "");
        metadata = metadata.replaceAll("}}", "");
        metadata = metadata.split(",");

        let newMetadataObject = {};
        let requiredTableArr = [];
        for (var i = 0; i < metadata.length; i++) {
            let metadataObj = metadata[i];
            newMetadataObject[metadataObj] = "";

            let metaTable = await psnotmda.findOne({
                where: {
                    psmdafld: metadataObj,
                },
                raw: true,
                attributes: ["psmdafle"],
            });

            if (metaTable) {
                requiredTableArr.push(metaTable.psmdafle);
            }
        }

        //Distinct required Table
        requiredTableArr = requiredTableArr.filter((value, index, array) => array.indexOf(value) === index).filter((value) => value.trim() !== "");

        for (var i = 0; i < requiredTableArr.length; i++) {
            let retrievedData = await retrieveMetadataValue(requiredTableArr[i], keyObject);
            if (retrievedData) {
                Object.keys(newMetadataObject).forEach(key => {
                    if (retrievedData[key]) {
                        newMetadataObject[key] = retrievedData[key];
                    }
                });
            }
        }
        let finalArr = Object.values(newMetadataObject);
        result = { metadata: finalArr };
    } else {
        if (notCat && notCat == "WTF") {
            let today = new Date();
            //let todayDate = today.toISOString().slice(0, 10);
            let todayDate = today.getFullYear() + "-" + _.padStart(today.getMonth() + 1, 2, '0') + "-" + _.padStart(today.getDate(), 2, '0');

            let startDate = todayDate + " 00:00:00";
            let endDate = todayDate + " 23:59:59";

            let filteredResult = [];
            if (lastKnownCity != "") {
                let weatherCityFile = await pswthday.findAll({
                    where: {
                        pswthdat: {
                            [Op.between]: [startDate, endDate]
                        },
                        pslocmap: lastKnownCity,
                        pswthtyp: "TN",
                    }, raw: true, attributes: { exclude: ['prmntusr', 'updatedAt', 'createdAt'] }
                });

                if (weatherCityFile && weatherCityFile.length > 0) {
                    if (weatherCityFile.length == 1) {
                        filteredResult.push({
                            locationId: weatherCityFile[0].pswthloc,
                            locationName: weatherCityFile[0].pswthlod,
                            morning: weatherCityFile[0].pswthmon,
                            afternoon: weatherCityFile[0].pswthaft,
                            night: weatherCityFile[0].pswthngt
                        });
                    }
                }
            }

            if (filteredResult.length == 0) {
                if (lastKnownState != "") {
                    let weatherStateFile = await pswthday.findAll({
                        where: {
                            pswthdat: {
                                [Op.between]: [startDate, endDate]
                            },
                            pslocmap: lastKnownState,
                            pswthtyp: "ST",
                        }, raw: true, attributes: { exclude: ['prmntusr', 'updatedAt', 'createdAt'] }
                    });

                    if (weatherStateFile && weatherStateFile.length > 0) {
                        for (var i = 0; i < weatherStateFile.length; i++) {
                            let weatherStateFileObj = weatherStateFile[i];
                            filteredResult.push({
                                locationId: weatherStateFileObj.pswthloc,
                                locationName: weatherStateFileObj.pswthlod,
                                morning: weatherStateFileObj.pswthmon,
                                afternoon: weatherStateFileObj.pswthaft,
                                night: weatherStateFileObj.pswthngt
                            });
                        }
                    }
                }
            }

            let weatherMessage = toSendObj.content;
            if (filteredResult.length > 0) {
                let option = {};
                if (session == "MORNING") {
                    option.pswthcde = filteredResult[0].morning;
                } else if (session == "AFTERNOON") {
                    option.pswthcde = filteredResult[0].afternoon;
                } else {
                    option.pswthcde = filteredResult[0].night;
                }

                let weatherMessageMapping = await pswtcmap.findOne({
                    where: option,
                    raw: true
                })

                if (weatherMessageMapping) {
                    let selectedMessage = "";
                    if (toSendObj.language == "1") {
                        selectedMessage = weatherMessageMapping.psdescen;
                    } else if (toSendObj.language == "2") {
                        selectedMessage = weatherMessageMapping.psdesccn;
                    } else if (toSendObj.language == "3") {
                        selectedMessage = weatherMessageMapping.psdescmy;
                    }

                    if (selectedMessage != "") {
                        weatherMessage = weatherMessage.replaceAll("{{forecastmessage}}", selectedMessage);
                    }
                }
            }

            if (weatherMessage.indexOf("{{forecastmessage}}") != -1) {
                weatherMessage = weatherMessage.replaceAll("{{forecastmessage}}", "Not Available");
            }

            //toSendObj.content = weatherMessage;
            finalMessage = weatherMessage;
        }

        let metadataInfo = await psnotimg.findOne({
            where: {
                psnotcde: notCode,
                psnotchn: channel,
                psmsglng: toSendObj.language
            },
            raw: true,
            attributes: ["psmsgmta"],
        });

        let newMetadataObject = {};
        if (metadataInfo) {
            let metadata = metadataInfo.psmsgmta;
            if (typeof metadata == "string") {
                metadata = JSON.parse(metadataInfo.psmsgmta);
            }

            let requiredTableArr = [];
            for (var i = 0; i < metadata.length; i++) {
                let metadataObj = metadata[i];

                if (metadataObj.field == "{{forecastmessage}}") continue;

                newMetadataObject[metadataObj.field] = "";

                let metaTable = await psnotmda.findOne({
                    where: {
                        psmdafld: metadataObj.field,
                    },
                    raw: true,
                    attributes: ["psmdafle"],
                });

                if (metaTable) {
                    requiredTableArr.push(metaTable.psmdafle);
                }
            }

            //Distinct required Table
            requiredTableArr = requiredTableArr.filter((value, index, array) => array.indexOf(value) === index).filter((value) => value.trim() !== "");

            for (var i = 0; i < requiredTableArr.length; i++) {
                let retrievedData = await retrieveMetadataValue(requiredTableArr[i], keyObject);
                if (retrievedData) {
                    Object.keys(newMetadataObject).forEach(key => {
                        if (retrievedData[key]) {
                            newMetadataObject[key] = retrievedData[key];
                        }
                    });
                }
            }

            let msg = finalMessage != "" ? finalMessage : toSendObj.content;
            let title = toSendObj.title;
            const keys = Object.keys(newMetadataObject);
            for (var j = 0; j < keys.length; j++) {
                let key = keys[j];
                let value = newMetadataObject[key];
                let toCompare = "{{" + key + "}}";

                if (msg.indexOf(toCompare) > -1) {
                    msg = msg.replaceAll(toCompare, value);
                }
                if (title.indexOf(toCompare) > -1) {
                    title = title.replaceAll(toCompare, value);
                }
            }
            result = { title: title, content: msg };
        } else {
            result = { title: toSendObj.title, content: toSendObj.content };
        }

        if (toSendObj.pskeybdy) {
            let extraDataInfo = toSendObj.pskeybdy.body ? toSendObj.pskeybdy.body : [];
            if (typeof extraDataInfo == "string") {
                extraDataInfo = JSON.parse(extraDataInfo);
            }

            let requiredTableArr = [];
            let newExtraDataObject = {};
            for (var i = 0; i < extraDataInfo.length; i++) {
                let extraDataInfoObj = extraDataInfo[i];
                newExtraDataObject[extraDataInfoObj.key] = "";
                let metaTable = await psnotmda.findOne({
                    where: {
                        psmdafld: extraDataInfoObj.key,
                    },
                    raw: true,
                    attributes: ["psmdafle"],
                });

                if (metaTable) {
                    requiredTableArr.push(metaTable.psmdafle);
                }
            }

            //Distinct required Table
            requiredTableArr = requiredTableArr.filter((value, index, array) => array.indexOf(value) === index).filter((value) => value.trim() !== "");

            for (var i = 0; i < requiredTableArr.length; i++) {
                let retrievedData = await retrieveMetadataValue(requiredTableArr[i], keyObject);
                if (retrievedData) {
                    Object.keys(newExtraDataObject).forEach(key => {
                        if (retrievedData[key]) {
                            newExtraDataObject[key] = retrievedData[key];
                        }
                    });
                }
            }

            result.extraData = { body: newExtraDataObject };
        } else {
            result.extraData = { body: {} };
        }
    }

    return result;
}

async function retrieveMetadataValue(table, keys) {
    let tableData = "";
    switch (table) {
        case "psusrprf":
            tableData = await psusrprf.findOne({
                where: {
                    psusreml: keys.email,
                },
                raw: true,
                attributes: ["psusrunm", "psusrnam", "psusrpwd"],
            });
            break;
        case "psmbrreg":
            tableData = await psmbrreg.findOne({
                where: {
                    psmbreml: keys.email,
                },
                raw: true,
                attributes: ["psmbrrgf", "psmbrnme", "psmbrctc", "psmbrraw", "psmbrphn", "psmbreml", "psmbrvrd"],
            });
            break;
        case "psmbrprf":
            tableData = await psmbrprf.findOne({
                where: {
                    psmbreml: keys.email,
                },
                raw: true,
                attributes: ["psmbrnme", "psmbrrfc", "psmbrscr"]
            });
            break;
        case "igcifmas":
            await igpolmas.findOne({
                where: {
                    igpluuid: keys.policyId,
                    igplstas: "Active"
                },
                raw: true,
                attributes: ["igplpcid"]
            }).then(async (polmas) => {
                if (polmas) {
                    tableData = await igcifmas.findOne({
                        where: {
                            igcfuuid: polmas.igplpcid,
                        },
                        raw: true,
                        attributes: ["igcfuuid", "igcfname", "igcfidno", "igcfphno", "igcfemal"]
                    });
                }
            });
            break;
        case "igpolmas":
            tableData = await igpolmas.findOne({
                where: {
                    igpluuid: keys.policyId,
                    igplstas: "Active"
                },
                raw: true,
                attributes: ["igpluuid", "igplpono", "igplsdte", "igpledte", "igplstas", "igplresn", "igplnpdd", "igplpcid", "igplpoid", "igplmdid"]
            });

            if (tableData && !_.isEmpty(tableData)) {
                tableData.igplsdte = await common.formatDateTime(tableData.igplsdte, "", "DD-MM-YYYY");
                tableData.igpledte = await common.formatDateTime(tableData.igpledte, "", "DD-MM-YYYY");
                tableData.igplnpdd = await common.formatDateTime(tableData.igplnpdd, "", "DD-MM-YYYY");
            }
            break;
        case "igpolver":
            tableData = await igpolver.findOne({
                where: {
                    igpluuid: keys.policyId,
                    igpovric: false
                },
                raw: true,
                attributes: ["igpovrid", "igpovrtt", "igpovrmt", "igpovrsd", "igpovred", "igpovrir"]
            });

            if (tableData && !_.isEmpty(tableData)) {
                tableData.igpovrsd = await common.formatDateTime(tableData.igpovrsd, "", "DD-MM-YYYY");
                tableData.igpovred = await common.formatDateTime(tableData.igpovred, "", "DD-MM-YYYY");
            }
            break;
        case "igquomas":
            let option = {};
            if (keys.quotationId != "") option.igquouid = keys.quotationId;
            else option.igpluuid = keys.policyId;

            tableData = await igquomas.findOne({
                where: option,
                raw: true,
                attributes: ["igquouid", "igquonum", "igquoprm", "igquopmd", "igquortp", "igquosts", "igquoqsd", "igquoqed"]
            });

            if (tableData && !_.isEmpty(tableData)) {
                tableData.igquoqsd = await common.formatDateTime(tableData.igquoqsd, "", "DD-MM-YYYY");
                tableData.igquoqed = await common.formatDateTime(tableData.igquoqed, "", "DD-MM-YYYY");
            }
            break;
        case "igvehmas":
            tableData = await igvehmas.findOne({
                where: {
                    igpluuid: keys.policyId
                },
                raw: true,
                attributes: ["igvhrgno", "igvhenno", "igvhchno", "igvhnvic", "igvhmake", "igvhmodl", "igvhmfyr"]
            });
            break;
        case "igtrnmas":
            tableData = await igtrnmas.findOne({
                where: {
                    igpluuid: keys.policyId
                },
                order: [['createdAt', 'DESC']],
                raw: true,
                attributes: ["igtrnuid", "igtrnamt", "igtrnsts", "igtrnpdt", "igtrngtw"]
            });
            if (tableData && !_.isEmpty(tableData)) {
                tableData.igtrnpdt = await common.formatDateTime(tableData.igtrnpdt, "24", "");
            }
            break;
    }
    return tableData;
}

function calculateNextScheduleDate(startDate, freqCode, freqValue) {
    let todayDate = new Date();
    let scheduledDate = new Date(startDate);

    while (todayDate > scheduledDate) {
        let convertedFreqValue = parseInt(freqValue);
        if (freqCode == "D") {
            scheduledDate.setDate(scheduledDate.getDate() + convertedFreqValue);
        } else if (freqCode == "M") {
            scheduledDate.setMonth(scheduledDate.getMonth() + convertedFreqValue);
        } else if (freqCode == "Y") {
            scheduledDate.setFullYear(scheduledDate.getFullYear() + convertedFreqValue);
        }
    }
    return scheduledDate;
}

function createOrUpdateLogHeader(dataObj, action) {
    return new Promise(async (resolve, reject) => {
        if (_.isEmpty(dataObj)) return reject("Empty Data Not allowed");
        let parentRef = "";
        if (dataObj.parentRef && dataObj.parentRef != "") parentRef = dataObj.parentRef;

        if (action == "ADD") {
            await psnotdvh.create({
                psnothrf: dataObj.parentRef,
                psnotcde: dataObj.template_code,
                psnotchn: dataObj.channel,//"PSH",
                psnotpic: dataObj.caller,
                pssegcde: dataObj.segmentCode,
                psmsptyp: dataObj.pushNotType,
                psmspstp: dataObj.pushNotSubType,
                pskeybdy: dataObj.pushNotkeyBody,
                psnotcat: dataObj.notCategory,
            });
            return resolve({ result: true });
        } else {
            await psnotdvh.findOne({
                where: {
                    psnothrf: parentRef
                }, raw: true
            }).then(async (notdvh) => {
                if (notdvh) {
                    await psnotdvh.update(
                        {
                            psnotscn: dataObj.sent,
                            psnotfcn: dataObj.failed,
                            psnotist: "CMP",
                            psnotext: "",
                            psnotdvd: new Date(),
                            psnotcmd: new Date(),
                        },
                        {
                            where: {
                                psnothrf: parentRef
                            }
                        }
                    );
                    return resolve({ result: true });
                } else {
                    return reject("Notification Log Header Not Found");
                }
            });
        }
    });
}

function retrieveMember() {
    return new Promise(async (resolve, reject) => {
        //Get recipients
        let recipientsArr = [];
        let member = await psmbrprf.findAll({
            where: {
                [Op.or]: [
                    { psmbrlkl: { [Op.ne]: '' } },
                    { psmbrltn: { [Op.ne]: '' } },
                ]
            }, raw: true
        });

        if (member) {
            for (var i = 0; i < member.length; i++) {
                let memberObj = member[i];
                recipientsArr.push(memberObj.psmbreml);
            }
        }

        return resolve(recipientsArr);
    });
}

module.exports = {
    sendNotification: sendNotification,
}