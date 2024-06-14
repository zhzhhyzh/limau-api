const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psvehpar = require("../controllers/psvehpar-controller");

// @route   GET api/psvehpar/detail
// @desc    Find Vehicle Parameter
// @access  Private
router.get("/detail", authenticateRoute, psvehpar.findOne);

// @route   GET api/psvehpar/list
// @desc    List Vehicle Parameter
// @access  Private
router.get("/list", authenticateRoute, psvehpar.list);

// @route   POST api/psvehpar/create
// @desc    Create Vehicle Parameter
// @access  Private
router.post("/create", authenticateRoute, psvehpar.create);

// @route   POST api/psvehpar/delete
// @desc    Delete Vehicle Parameter
// @access  Private
router.post("/delete", authenticateRoute, psvehpar.delete);

// @route   POST api/psvehpar/update
// @desc    Update Vehicle Parameter
// @access  Private
router.post("/update", authenticateRoute, psvehpar.update);

module.exports = router;