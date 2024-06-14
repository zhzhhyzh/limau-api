const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const pspshpar = require("../controllers/pspshpar-controller");

// @route   GET api/pspshpar/detail
// @desc    Find Push Notification Parameter
// @access  Private
router.get("/detail", authenticateRoute, pspshpar.findOne);

// @route   POST api/pspshpar/maintain
// @desc    Push Notification Parameter Maintenance
// @access  Private
router.post("/maintain", authenticateRoute, pspshpar.maintain);

module.exports = router;
