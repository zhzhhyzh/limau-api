const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const rsa = require("../controllers/rsa-controller");

// @route   POST api/rsa/request
// @desc    Request Road Side Assistance
// @access  Private
router.post("/request", authenticateRoute, rsa.request);

// @route   POST api/rsa/status
// @desc    Get RSA Status
// @access  Private
router.post("/status", authenticateRoute, rsa.status);

// @route   POST api/rsa/cancel
// @desc    Cancel RSA
// @access  Private
router.post("/cancel", authenticateRoute, rsa.cancel);

// @route   POST api/rsa/rsa_type
// @desc    Get RSA Types
// @access  Private
router.get("/rsa_type", authenticateRoute, rsa.rsa_type);

// @route   POST api/rsa/trigger_sos
// @desc    Trigger RSA
// @access  Private
router.post("/trigger_sos", authenticateRoute, rsa.trigger_sos);

module.exports = router;