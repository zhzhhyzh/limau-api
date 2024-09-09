const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
const authenticateOptional = require('../common/authenticate_optional');

// -- Load Controller -- //
const cashout = require("../controllers/cashout-controller");

// @route   GET api/cashout/list_cashable
// @desc    List Cashable Balance By Policy
// @access  Private
router.get("/list_cashable", authenticateRoute, cashout.list_cashable);

// @route   POST api/cashout/request_cashout
// @desc    Request Cashout
// @access  Private
router.post("/request_cashout", authenticateRoute, cashout.request_cashout);

// @route   POST api/cashout/update_request
// @desc    Update Cashout Request
// @access  Private
router.post("/update_request", authenticateOptional, cashout.update_request);

// @route   POST api/cashout/cashout_report
// @desc    Update Cashout Request
// @access  Private
router.post("/cashout_report", authenticateRoute, cashout.cashout_report);

// @route   POST api/cashout/process_report
// @desc    Process Cashout Request
// @access  Private
router.post("/process_report", authenticateRoute, cashout.process_report);

// @route   GET api/cashout/list_request
// @desc    List Cashout Requests
// @access  Private
router.get("/list_request", authenticateOptional, cashout.list_request);

// @route   GET api/cashout/list_report
// @desc    List Generated Cashout Reports
// @access  Private
router.get("/list_report", authenticateRoute, cashout.list_report);

// @route   GET api/cashout/list_cashout_request
// @desc    List Cashout Requests
// @access  Private
router.get("/list_cashout_request", authenticateRoute, cashout.list_cashout_request);

module.exports = router;