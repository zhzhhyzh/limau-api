const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateOptional = require('../common/authenticate_optional');
// -- Load Controller -- //
const rewards = require("../controllers/rewards-controller");

// @route   POST api/rewards/redeem_credits
// @desc    Daily Driving Statistic
// @access  Private
router.post("/redeem_credits", authenticateOptional, rewards.earmark);

module.exports = router;