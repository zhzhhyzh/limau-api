const express = require('express');
const router = express.Router();
const authenticateRoute = require("../common/authenticate");

// -- Load Controller -- //
const psmbrbac = require("../controllers/psmbrbac-controller");

// @route   GET api/psmbrbac/list_account
// @desc    Member Cash Out Accounts
// @access  Private
router.get("/list_account", authenticateRoute, psmbrbac.list_account);

// @route   GET api/psmbrbac/account_detail
// @desc    View Member Cash Out Accounts
// @access  Private
router.get("/account_detail", authenticateRoute, psmbrbac.account_detail);

// @route   POST api/psmbrbac/add_account
// @desc    Add Member's Cash Out Account
// @access  Private
router.post("/add_account", authenticateRoute, psmbrbac.add_account);

// @route   POST api/psmbrbac/update_account
// @desc    Update Member's Cash Out Account
// @access  Private
// router.post("/update_account", authenticateRoute, psmbrbac.update_account);

// @route   POST api/psmbrbac/delete_account
// @desc    Delete Member's Cash Out Account
// @access  Private
router.post("/delete_account", authenticateRoute, psmbrbac.delete_account);

module.exports = router;