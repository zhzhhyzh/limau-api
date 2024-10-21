const express = require('express');
const router = express.Router();
const authenticateRoute = require("../common/authenticate");

// -- Load Controller -- //
const psmbrrwd = require("../controllers/psmbrrwd-controller");

// @route   GET api/psmbrrwd/summary
// @desc    Member Reward Summary
// @access  Private
router.get("/summary", authenticateRoute, psmbrrwd.summary);

// @route   GET api/psmbrrwd/list_transaction
// @desc    List Member Account's Transaction
// @access  Private
router.get("/list_transaction", authenticateRoute, psmbrrwd.list_transaction);

// @route   GET api/psrwdacn/earned_credits
// @desc    Member Account's Earned Credits
// @access  Private
router.get("/earned_credits", authenticateRoute, psmbrrwd.earned_credits);

// @route   GET api/psrwdacn/pending_credits
// @desc    Member Account's Earned Credits
// @access  Private
router.get("/pending_credits", authenticateRoute, psmbrrwd.pending_credits);

// @route   POST api/psrwdacn/notify_pending
// @desc    Notify Referee to Buy Policy
// @access  Private
router.post("/notify_pending", authenticateRoute, psmbrrwd.notify_pending);

// @route   GET api/psrwdacn/misc_messages
// @desc    Notify Referee to Buy Policy
// @access  Private
// router.post("/misc_messages", authenticateRoute, psmbrrwd.misc_messages);

// @route   GET api/psrwdacn/available_credits
// @desc    Member Available Credits
// @access  Private
router.get("/available_credits", authenticateRoute, psmbrrwd.available_credits);

module.exports = router;