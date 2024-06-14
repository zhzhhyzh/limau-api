const express = require('express');
const router = express.Router();
const authenticateRoute = require("../common/authenticate");

// -- Load Controller -- //
// const cfmaster = require("../controllers/cfmaster-controller");
const psrwdpfl = require("../controllers/psrwdpfl-controller");

// @route   GET api/psrwdpfl/detail
// @desc    Reward Member Profile
// @access  Private
router.get("/detail", authenticateRoute, psrwdpfl.findOne);

// @route   GET api/psrwdpfl/detail
// @desc    Reward Member Profile
// @access  Private
router.get("/profiledetail", authenticateRoute, psrwdpfl.detail);

module.exports = router;