const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psrwdstp = require("../controllers/psrwdstp-controller");

// @route   GET api/psrwdstp/find-one
// @desc    Find Reward Drive Safe Tier
// @access  Private
router.get("/detail", authenticateRoute, psrwdstp.findOne);

// @route   GET api/psrwdstp/list
// @desc    List Reward Drive Safe Tier
// @access  Private
router.get("/list", authenticateRoute, psrwdstp.list);

// @route   POST api/psrwdstp/create
// @desc    Create Reward Drive Safe Tier
// @access  Private
router.post("/create", authenticateRoute, psrwdstp.create);

// @route   POST api/psrwdstp/delete
// @desc    Reward Drive Safe Tier Delete
// @access  Private
router.post("/delete", authenticateRoute, psrwdstp.delete);

// @route   POST api/psrwdstp/update
// @desc    Reward Drive Safe Tier Update
// @access  Private
router.post("/update", authenticateRoute, psrwdstp.update);

module.exports = router;
