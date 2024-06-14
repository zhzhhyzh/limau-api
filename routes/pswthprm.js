const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const pswthprm = require("../controllers/pswthprm-controller");

// @route   GET api/pswthprm/find-one
// @desc    Find General Type
// @access  Private
router.get("/detail", authenticateRoute, pswthprm.findOne);

// @route   POST api/pswthprm/update
// @desc    General Type Update
// @access  Private
router.post("/update", authenticateRoute, pswthprm.update);

module.exports = router;
