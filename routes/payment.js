const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const payment = require("../controllers/payment-controller");

// @route   GET api/payment/payment_history
// @desc    List Payment History
// @access  Private
router.get("/payment_history", authenticateRoute, payment.payment_history);

// @route   GET api/payment/upcoming_payment
// @desc    List Upcoming Payment
// @access  Private
router.get("/upcoming_payment", authenticateRoute, payment.upcoming_payment);


module.exports = router;