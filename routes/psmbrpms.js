const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psmbrpms = require("../controllers/psmbrpms-controller");

// @route   GET api/psmbrpms/list_change_history
// @desc    List Member Permission Setting History
// @access  Private
router.get("/list_change_history", authenticateRoute, psmbrpms.list_change_history);
// @route   GET api/psmbrpms/findOne
// @desc    Permission Detail (Member)
// @access  Private
router.get("/findOne", authenticateRoute, psmbrpms.findOne);

// @route   POST api/psmbrpms/update
// @desc    Update Member Permission Setting (Member)
// @access  Private
router.post("/update", authenticateRoute, psmbrpms.update);


module.exports = router;