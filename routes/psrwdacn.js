const express = require('express');
const router = express.Router();
const authenticateRoute = require("../common/authenticate");

// -- Load Controller -- //
const psrwdacn = require("../controllers/psrwdacn-controller");

// @route   GET api/psrwdacn/detail
// @desc    Reward Account Detail
// @access  Private
router.get("/detail", authenticateRoute, psrwdacn.findOne);

// @route   GET api/psrwdacn/list
// @desc    List Reward Account
// @access  Private
router.get("/list", authenticateRoute, psrwdacn.list);

// @route   POST api/psrwdacn/create
// @desc    Create Reward Account
// @access  Private
router.post("/create", authenticateRoute, psrwdacn.create);

module.exports = router;