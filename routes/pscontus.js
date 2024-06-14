const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
const authenticateOptional = require('../common/authenticate_optional');
// -- Load Controller -- //
const pscontus = require("../controllers/pscontus-controller");

// @route   GET api/pscontus/find-one
// @desc    Find General Type
// @access  Private
router.get("/detail", authenticateRoute, pscontus.findOne);

// @route   GET api/pscontus/list
// @desc    List General Type
// @access  Private
router.get("/list", authenticateRoute, pscontus.list);

// @route   POST api/pscontus/create
// @desc    Create General Type
// @access  Private
router.post("/create", authenticateOptional, pscontus.create);


// @route   POST api/pscontus/update
// @desc    General Type Update
// @access  Private
router.post("/update", authenticateRoute, pscontus.update);

// @route   POST api/pscontus/caseReport
// @desc    Generate Case Report
// @access  Private
router.post("/generate", authenticateRoute, pscontus.generate);


module.exports = router;
