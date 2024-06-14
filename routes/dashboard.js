const express = require('express');
const { authenticate } = require('passport');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');

// -- Load Controller -- //
const dashboard = require("../controllers/dashboard-controller");

// @route   GET api/dashboard/main
// @desc    Get Main Dashboard
// @access  Public
router.get("/main", authenticateRoute, dashboard.main);

// @route   GET api/dashboard/list_member_tier
// @desc    Get Notification Count (Cards)
// @access  Public
router.get("/listNotificationCount", authenticateRoute, dashboard.listNotificationCount);

// @route   GET api/dashboard/listSentAndClicked
// @desc    Get sent and clicked
// @access  Public
router.get("/listSentAndClicked", authenticateRoute, dashboard.listSentAndClicked);

// @route   GET api/dashboard/listSubscriberStatus
// @desc    Get Subscribers Status
// @access  Public
router.get("/listSubscriberStatus", authenticateRoute, dashboard.listSubscriberStatus);

// @route   GET api/dashboard/listTop5
// @desc    Get Top 5 Notifications
// @access  Public
router.get("/listTop5", authenticateRoute, dashboard.listTop5);


module.exports = router;