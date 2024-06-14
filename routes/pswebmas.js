const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const pswebmas = require("../controllers/pswebmas-controller");

// @route   GET api/pswebmas/detail
// @desc    Find Website Parameter
// @access  Private
router.get("/detail", authenticateRoute, pswebmas.findOne);

// @route   GET api/pswebmas/list
// @desc    List Website Parameter
// @access  Private
router.get("/list", authenticateRoute, pswebmas.list);

// @route   POST api/pswebmas/create
// @desc    Create Website Parameter
// @access  Private
router.post("/create", authenticateRoute, pswebmas.create);

// @route   POST api/pswebmas/delete
// @desc    Delete Website Parameter
// @access  Private
router.post("/delete", authenticateRoute, pswebmas.delete);

// @route   POST api/pswebmas/update
// @desc    Update Website Parameter
// @access  Private
router.post("/update", authenticateRoute, pswebmas.update);

module.exports = router;