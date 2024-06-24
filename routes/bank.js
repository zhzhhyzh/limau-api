const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const bank = require("../controllers/bank-controller");

// @route   GET api/bank/list_accounts
// @desc    List Bank Accounts
// @access  Private
router.get("/list_accounts", authenticateRoute, bank.list_accounts);

// @route   GET api/bank/bank_list
// @desc    Bank Choices
// @access  Private
router.get("/bank_list", authenticateRoute, bank.bank_list);

// @route   POST api/bank/create_account
// @desc    Create Bank Account
// @access  Private
router.post("/create_account", authenticateRoute, bank.create_account);

// @route   POST api/bank/delete_account
// @desc    Delete Bank Account
// @access  Private
router.post("/delete_account", authenticateRoute, bank.delete_account);

// @route   POST api/bank/update_account
// @desc    Update Bank Account
// @access  Private
router.post("/update_account", authenticateRoute, bank.update_account);

module.exports = router;