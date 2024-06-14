const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psrwdcrp = require("../controllers/psrwdcrp-controller");

// @route   GET api/psrwdcrp/detail
// @desc    Find Website Parameter
// @access  Private
router.get("/detail", authenticateRoute, psrwdcrp.findOne);

// @route   GET api/psrwdcrp/list
// @desc    List Website Parameter
// @access  Private
router.get("/list", authenticateRoute, psrwdcrp.list);

// @route   POST api/psrwdcrp/create
// @desc    Create Website Parameter
// @access  Private
router.post("/create", authenticateRoute, psrwdcrp.create);

// @route   POST api/psrwdcrp/delete
// @desc    Delete Website Parameter
// @access  Private
router.post("/delete", authenticateRoute, psrwdcrp.delete);

// @route   POST api/psrwdcrp/update
// @desc    Update Website Parameter
// @access  Private
router.post("/update", authenticateRoute, psrwdcrp.update);

module.exports = router;
