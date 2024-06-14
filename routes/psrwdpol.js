const express = require('express');
const router = express.Router();
const authenticateRoute = require("../common/authenticate");

// -- Load Controller -- //
// const cfmaster = require("../controllers/cfmaster-controller");
const psrwdpol = require("../controllers/psrwdpol-controller");

// @route   GET api/psrwdpol/list
// @desc    List Reward Policy
// @access  Private
router.get("/list", authenticateRoute, psrwdpol.list);
// @route   POST api/psrwdpol/create
// @desc    Create Reward Policy
// @access  Private
router.post("/create", authenticateRoute, psrwdpol.create);

module.exports = router;