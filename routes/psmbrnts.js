const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psmbrnts = require("../controllers/psmbrnts-controller");

// @route   GET api/psmbrnts/list
// @desc    List Member Notification
// @access  Private
router.get("/list", authenticateRoute, psmbrnts.list);

// @route   POST api/psmbrnts/update
// @desc    Update Member Notification
// @access  Private
router.post("/update", authenticateRoute, psmbrnts.update);

module.exports = router;