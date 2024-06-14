const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
//const authenticateRoute = require('../common/authenticate');
const authenticateOptional = require('../common/authenticate_optional');

// -- Load Controller -- //
const datamart = require("../controllers/datamart-controller");


// @route   POST api/datamart/dataMartMaintenance
// @desc    Data Mart Maintenance
// @access  Private
router.post("/dataMartMaintenance", authenticateOptional, datamart.dataMartMaintenance);

module.exports = router;