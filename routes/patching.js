const express = require('express');
const router = express.Router();
const _ = require("lodash");
const db = require("../models");

const rewards_common = require("../common/rewards-common");

const Op = db.Sequelize.Op;
const psmbrprf = db.psmbrprf;
const psrwdmbr = db.psrwdmbr;

// @route   POST api/patching/manual_creation
// @desc    Rewards Membner Creation (Manual)
// @access  Private
router.post("/manual_creation", async (req, res) => {
    // 1. Get All Rewards Members
    let rewards_member = await psrwdmbr.findAll({
        where: {
            psrwmsts: "A"
        }, raw: true, attributes: ['psrwluid']
    });
    let members_id = [];
    for (var i = 0; i < rewards_member.length; i++) {
        let mbr = rewards_member[i];
        members_id.push(mbr.psrwluid);
    }

    // 2. Get Missing Members
    let members = await psmbrprf.findAll({
        where: {
            psmbruid: {
                [Op.notIn]: members_id
            }
        }, raw: true
    });

    // 3. Create Missing Members & Accounts
    console.log("Item to Patch > " + members.length);
    for (var i = 0; i < members.length; i++) {
        let mbr = members[i];
        console.log("Patching Member [" + (i + 1) + "] >" + mbr.psmbruid);
        let reward_id = await rewards_common.create_member_signup(
            mbr.psmbrnme, mbr.psmbreml, mbr.psmbrphn, mbr.psmbruid, mbr.psmbrpid, mbr.psmbrdid).catch(err => {
                console.log("Create Reward Member Error", err);
                console.log("Member ID: ", mbr.psmbruid)
            });
        if (reward_id)
            await rewards_common.create_accounts(reward_id, "").catch(err => {
                console.log("Create Reward Account Error", err);
                console.log("Reward ID: ", reward_id)
            });
    }
    return res.status(204).json("");
});

module.exports = router;