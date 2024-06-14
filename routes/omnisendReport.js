const express = require('express');
const router = express.Router();

// -- Load Model -- //
const reporting = require("../controllers/omnisendReport-controller");

// -- Load Common Functions -- //
const authenticateRoute = require('../common/authenticate');

// @route   GET api/omnisendReport/list
// @desc    List Omnisend Report
// @access  Private
router.get("/list", authenticateRoute, reporting.list);

// @route   POST api/omnisendReport/download
// @desc    Download Omnisend Report
// @access  Private
router.get("/download", authenticateRoute, reporting.download);

// @route   POST api/omnisendReport/caseReport
// @desc    Generate Omnisend Report
// @access  Private
router.post("/generate", authenticateRoute, reporting.generate);

module.exports = router;
