const express = require('express');
const router = express.Router();
const authenticateRoute = require("../common/authenticate");

// -- Load Controller -- //
// const cfmaster = require("../controllers/cfmaster-controller");
const psrwdtrx = require("../controllers/psrwdtrx-controller");

// @route   GET api/psrwdtrx/list
// @desc    List Reward Transaction
// @access  Private
router.get("/list", authenticateRoute, psrwdtrx.list2);
// @route   GET api/psrwdtrx/expiringCredits
// @desc    List Expiring Credits
// @access  Private
router.get("/expiringCredits", authenticateRoute, psrwdtrx.expiringCredits);
// @route   POST api/psrwdtrx/raise
// @desc    Raise Create Transaction Request
// @access  Private
router.post("/raise", authenticateRoute, psrwdtrx.raise);
// @route   POST api/psrwdtrx/create
// @desc    Create Reward Transaction
// @access  Private
router.post("/create", authenticateRoute, psrwdtrx.create);
// @route   POST api/psrwdtrx/reject
// @desc    Create Reward Transaction
// @access  Private
router.post("/reject", authenticateRoute, psrwdtrx.reject);

module.exports = router;