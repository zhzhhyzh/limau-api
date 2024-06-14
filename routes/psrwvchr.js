const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psrwvchr = require("../controllers/psrwvchr-controller");

// @route   POST api/psrwvchr/apply_code
// @desc    Apply Promo Code
// @access  Private
router.post("/apply_code", authenticateRoute, psrwvchr.apply_code);

module.exports = router;
