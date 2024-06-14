const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const prnottrc = require("../controllers/prnottrc-controller");


// @route   GET api/prnottrc/list
// @desc    List Notification Test Receiver
// @access  Private
router.get("/list", authenticateRoute, prnottrc.list);

// @route   GET api/prnottrc/detail
// @desc    List Notification Test Receiver
// @access  Private
router.get("/detail", authenticateRoute, prnottrc.findOne);

// @route   POST api/prnottrc/create
// @desc    Create Notification Test Receiver
// @access  Private
router.post("/create", authenticateRoute, prnottrc.create);

// @route   POST api/prnottrc/update
// @desc    Update Notification Test Receiver
// @access  Private
router.post("/update", authenticateRoute, prnottrc.update);

// @route   POST api/prnottrc/delete
// @desc    Delete Notification Test Receiver
// @access  Private
router.post("/delete", authenticateRoute, prnottrc.delete);

// @route   POST api/prnottrc/test
// @desc    Test Notification 
// @access  Private
router.post("/test", authenticateRoute, prnottrc.test);

module.exports = router;