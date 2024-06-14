const express = require('express');
const router = express.Router();
const _ = require("lodash");
const db = require("../models");
const { Client } = require("@googlemaps/google-maps-services-js");

const common = require("../common/common");
const general = require("../common/general");

const constant = require('../constant/generalConfig');

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const returnSuccess = require("../common/success");
const returnError = require("../common/error");

const psusrprf = db.psusrprf;
const psmbrprf = db.psmbrprf;
const pschnpar = db.pschnpar;

// @route   POST api/users/create
// @desc    User Create
// @access  Private
router.get("/test", async (req, res) => {
    const fs = require('fs');
    const DIR = "../mykad_model_high_accuracy/model.json";
    let file = fs.existsSync(DIR);

    if (file) {
        rs = fs.createReadStream(DIR);
        rs.on("error", function (err) {
            if (err) {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            }
        });
        rs.pipe(res);
    } else return returnError(req, 500, "UNEXPECTEDERROR", res);
});

router.post('/test', async (req, res) => {
    // Generate Thumbnail & Store to Thumbnail Folder
    // const chatmsgaVideoTPath = constant.chatmsgaVideoTPath;
    // const chatmsgaTempVideoPath = constant.chatmsgaTempVideoPath;
    // const filename = "32afdb3c-a633-479d-9fa7-e32ad8ebe7f9.mp4";
    // const inputFull = chatmsgaTempVideoPath + filename;
    // try {
    //     let proc = new ffmpeg(inputFull).takeScreenshots({
    //         count: 1,
    //         folder: chatmsgaVideoTPath,
    //         filename: filename.split(".")[0] + ".png"
    //     });
    // } catch (err) {
    //     console.log(err);
    // }
    if (req.body.type == "R") {
        let user = await psmbrprf.findOne({
            where: {
                psmbruid: req.body.psmbruid
            }, raw: true, attributes: ['psmbruid']
        });
        let player_id = await common.create_player(user.psmbruid);

        res.status(200).json(player_id);
    } else if (req.body.type == "E") {
        let channel = await pschnpar.findOne({
            where: {
                pschncde: "INFOBIP"
            }, raw: true
        });

        await general.infoBipSendEmail("chiawq@33digitec.com", "", "", "Hello from Infobip", "<p> Hello from infobip </p>", "", "", [], "", "", "", "", channel);
    }
    else {
        let reference = await common.send_push(['LM43', 'LM41', 'LM999', 'LM48'], "Test", "Test Push", 'Test', true, "RQT", "", true);

        let status = await common.getAPI(
            'https://onesignal.com/api/v1/notifications/' + reference + '?app_id=fca2f632-bb6c-4bc6-a581-e27dbf67bd02', {},
            {
                'Authorization': `Basic OGJkYzQyNjAtMGMyNS00ZDdiLTg0ZGUtYWRmYmNiZTY4NmEx`,
            }, "TEST", "C", true).catch(err => {
                console.log("Get Status Error", err.response.data);
                return "";
            });
        console.log("status", status);
        // let name = "HELLO";
        // let contents = "123123";
        // let headings = "132222";

        // const axios = require('axios');

        // const appId = 'fca2f632-bb6c-4bc6-a581-e27dbf67bd02';
        // const restApiKey = 'OGJkYzQyNjAtMGMyNS00ZDdiLTg0ZGUtYWRmYmNiZTY4NmEx';
        // const playerIds = ['7799b6d7-39f5-4071-86c6-bea8c81850ab', 'b8114200-5e46-4a34-8b6b-0fad52c91f5a']; // Add the Player IDs you obtained

        // const notificationContent = {
        //     en: 'Your push notification message',
        // };

        // const apiUrl = 'https://onesignal.com/api/v1/notifications';

        // const headers = {
        //     'Content-Type': 'application/json',
        //     'Authorization': `Basic ${restApiKey}`,
        // };

        // const postData = {
        //     app_id: appId,
        //     include_player_ids: playerIds,
        //     contents: notificationContent,
        // };

        // axios.post(apiUrl, postData, { headers })
        //     .then(response => {
        //         console.log('Notification sent successfully:', response.data);
        //     })
        //     .catch(error => {
        //         console.error('Error sending notification:', error.response.data);
        //     });

        // await common.send_push(req.body.id, name, contents, headings).then(() => {
        //     res.status(200).json("Sent")
        // }).catch(err => {
        //     console.log("Error", err);
        //     res.status(500).json("ERROR");
        // });
    }
});

router.post('/test_email', async (req, res) => {
    let email = await general.tcSendEmail("chiawq@33digitec.com", "", "", "Hi", 'Hi Send Email');
    console.log("Email", email);
    res.status(204).json("");
})

router.post('/test_whatsapp', async (req, res) => {
    let template = await psnotipf.findOne({
        where: {
            psnotcde: "WQTESTWP"
        }, raw: true
    });
    if (template) {
        let member = await psmbrprf.findOne({
            where: {
                psmbruid: req.user.psmbruid
            }, raw: true, attributes: ['psmbrpln']
        });

        let message = await psnotimg.findOne({
            where: {
                psnotcde: "WQTESTWP",
                psnotchn: "WA",
                psnotlng: member && member.psmbrpln ? member.psmbrpln : "1"
            }, raw: true
        });
        if (message) {
            let channel = await pschnpar.findOne({
                where: {
                    pschncde: "INFOBIPWAP"
                }, raw: true
            });

            await general.infoBipWhatsapp("60166260792", message, "ADH", "TEST", channel, { pscifnme: "Chia Wen Qi", vehNo: "WUU235" });
        } else return res.status(204).json("message not found");
    } else return res.status(204).json("template not found");
})

router.get('/test_geocode', async (req, res) => {
    const location = req.query.location;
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

            return returnSuccess(200, { city: myCity, state: myState }, res);
        } else {
            console.log("Google Map (" + location + "): No record found");
            return returnSuccess(200, { city: myCity, state: myState }, res);
        }
    }).catch(err => {
        console.log("Fail to retrieve location info");
        console.log(err)
        return returnError(req, 400, "UNEXPECTEDERROR", res);
    })
})

router.get('/test_reversegeocode', async (req, res) => {
    const lat = req.query.lat;
    const lon = req.query.lon;

    const client = new Client({});
    client.reverseGeocode({
        params: {
            latlng: `${lat},${lon}`,
            language: "ms",
            key: process.env.GOOGLE_LOCATION_KEY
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
            return returnSuccess(200, { city: myCity, state: myLocation }, res);
        } else {
            return returnError(req, 500, "NORECORDFOUND", res);
        }
    })
})

module.exports = router;