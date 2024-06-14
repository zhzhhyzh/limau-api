const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const pswtcmap = require("../controllers/pswtcmap-controller");

// @route   GET api/pswtcmap/find-one
// @desc    Find General Type
// @access  Private
router.get("/detail", authenticateRoute, pswtcmap.findOne);

// @route   GET api/pswtcmap/list
// @desc    List General Type
// @access  Private
router.get("/list", authenticateRoute, pswtcmap.list);

// @route   POST api/pswtcmap/create
// @desc    Create General Type
// @access  Private
router.post("/create", authenticateRoute, pswtcmap.create);

// @route   POST api/pswtcmap/delete
// @desc    General Type Delete
// @access  Private
router.post("/delete", authenticateRoute, pswtcmap.delete);

// @route   POST api/pswtcmap/update
// @desc    General Type Update
// @access  Private
router.post("/update", authenticateRoute, pswtcmap.update);

module.exports = router;
