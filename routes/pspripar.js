const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const pspripar = require("../controllers/pspripar-controller");

// @route   GET api/pspripar/find-one
// @desc    Find General Type
// @access  Private
router.get("/detail", authenticateRoute, pspripar.findOne);

// @route   GET api/pspripar/list
// @desc    List General Type
// @access  Private
router.get("/list", authenticateRoute, pspripar.list);

// @route   POST api/pspripar/create
// @desc    Create General Type
// @access  Private
router.post("/create", authenticateRoute, pspripar.create);

// @route   POST api/pspripar/delete
// @desc    General Type Delete
// @access  Private
router.post("/delete", authenticateRoute, pspripar.delete);

// @route   POST api/pspripar/update
// @desc    General Type Update
// @access  Private
router.post("/update", authenticateRoute, pspripar.update);

module.exports = router;