const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psvchtag = require("../controllers/psvchtag-controller");

// @route   GET api/psvchtag/detail
// @desc    Get Untrack Schedule Detail
// @access  Private
router.get("/detail", authenticateRoute, psvchtag.findOne);

// @route   GET api/psvchtag/list
// @desc    List Untrack Schedule
// @access  Private
router.get("/list", authenticateRoute, psvchtag.list);

// @route   POST api/psvchtag/create
// @desc    Create Untrack Schedule
// @access  Private
router.post("/create", authenticateRoute, psvchtag.create);

// @route   POST api/psvchtag/update
// @desc    Update Untrack Schedule
// @access  Private
router.post("/update", authenticateRoute, psvchtag.update);

// @route   POST api/psvchtag/delete
// @desc    Delete Untrack Schedule
// @access  Private
router.post("/delete", authenticateRoute, psvchtag.delete);

module.exports = router;