const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateOptional = require('../common/authenticate_optional');

// -- Load Controller -- //
const amla = require("../controllers/amla-controller");

// @route   GET api/amla/updateRisk
// @desc    Update Risk
// @access  Private
router.post("/updateRisk", authenticateOptional, amla.updateRisk);

module.exports = router;