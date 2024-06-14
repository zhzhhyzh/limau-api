const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
//const authenticateRoute = require('../common/authenticate');
const authenticateRoute = require('../common/authenticate');

// -- Load Controller -- //
const account = require("../controllers/account-controller");

// @route   GET api/account/detail
// @desc    Account Details
// @access  Private
router.get("/detail", authenticateRoute, account.account);

// @route   GET api/account/referral_information
// @desc    Referral Information
// @access  Private
router.get("/referral_information", authenticateRoute, account.referral_information);

// @route   GET api/account/expiring_credits
// @desc    Pending Expiring Credits
// @access  Private
router.get("/expiring_credits", authenticateRoute, account.expiring_credits);

// @route   GET api/account/list_transaction
// @desc    Transaction History
// @access  Private
router.get("/list_transaction", authenticateRoute, account.list_transaction);

module.exports = router;