const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const notification = require("../controllers/notification-controller");

// @route   POST api/notification/callback
// @desc    Callback for AWS SNS
// @access  Private
router.post("/callback", notification.callback);

// @route   POST api/notification/heartbeat
// @desc    Callback for AWS SNS
// @access  Private
router.post("/heartbeat", notification.heartbeat);

module.exports = router;