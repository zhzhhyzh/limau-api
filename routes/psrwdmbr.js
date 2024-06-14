const express = require('express');
const router = express.Router();
const authenticateRoute = require("../common/authenticate");

// -- Load Controller -- //
// const cfmaster = require("../controllers/cfmaster-controller");
const psrwdmbr = require("../controllers/psrwdmbr-controller");

// @route   GET api/psrwdmbr/list
// @desc    List Reward Member
// @access  Private
router.get("/list", authenticateRoute, psrwdmbr.list);

// @route   GET api/psrwdmbr/findReferral
// @desc    Find Referral Member
// @access  Private
router.get("/findReferral", authenticateRoute, psrwdmbr.findReferral);

// @route   POST api/psrwdmbr/create
// @desc    Create Reward Member
// @access  Private
router.post("/create", authenticateRoute, psrwdmbr.create);

// @route   POST api/psrwdmbr/create
// @desc    Create Reward Member
// @access  Private
router.post("/update", authenticateRoute, psrwdmbr.update);

module.exports = router;