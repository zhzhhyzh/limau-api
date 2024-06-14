const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');

// -- Load Controller -- //
const psmbrstp = require("../controllers/psmbrstp-controller");

// @route   GET api/psmbrstp/step_history_list
// @desc    Steps History List
// @access  Private
router.get("/step_history_list", authenticateRoute, psmbrstp.step_history_list);

// @route   GET api/psmbrstp/step_history_chart
// @desc    Steps History Chart
// @access  Private
router.get("/step_history_chart", authenticateRoute, psmbrstp.step_history_chart);

module.exports = router;