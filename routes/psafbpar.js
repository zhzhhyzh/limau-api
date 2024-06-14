const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psafbpar = require("../controllers/psafbpar-controller");

// @route   GET api/psafbpar/find-one
// @desc    Find Affect Balance Parameter
// @access  Private
router.get("/detail", authenticateRoute, psafbpar.findOne);

// @route   GET api/psafbpar/list
// @desc    List Affect Balance Parameter
// @access  Private
router.get("/list", authenticateRoute, psafbpar.list);

// @route   POST api/psafbpar/create
// @desc    Create Affect Balance Parameter
// @access  Private
router.post("/create", authenticateRoute, psafbpar.create);

// @route   POST api/psafbpar/delete
// @desc    Affect Balance Parameter Delete
// @access  Private
router.post("/delete", authenticateRoute, psafbpar.delete);

// @route   POST api/psafbpar/update
// @desc    Affect Balance Parameter Update
// @access  Private
router.post("/update", authenticateRoute, psafbpar.update);

module.exports = router;
