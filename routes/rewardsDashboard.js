const express = require('express');
const { authenticate } = require('passport');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');

// -- Load Controller -- //
const rewardsDashboard = require("../controllers/rewardsDashboard-controller");

// @route   GET api/rewardsDashboard/main
// @desc    Get Main Rewards
// @access  Public
router.get("/main", authenticateRoute, rewardsDashboard.main);

// @route   GET api/rewardsDashboard/listEarnRedemp
// @desc    Get Earning & Redemption
// @access  Public
router.get("/listEarnRedemp", authenticateRoute, rewardsDashboard.listEarnRedemp);

// @route   GET api/rewardsDashboard/listPromoCodeRedemp
// @desc    Get Promo Code Redemption
// @access  Public
router.get("/listPromoCodeRedemp", authenticateRoute, rewardsDashboard.listPromoCodeRedemp);

// @route   GET api/rewardsDashboard/listTop5Member
// @desc    Get Top 5 Members
// @access  Public
router.get("/listTop5Member", authenticateRoute, rewardsDashboard.listTop10Member);


module.exports = router;