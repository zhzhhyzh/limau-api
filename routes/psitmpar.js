const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psitmpar = require("../controllers/psitmpar-controller");

// @route   GET api/psitmpar/find-one
// @desc    Find General Type
// @access  Private
router.get("/detail", authenticateRoute, psitmpar.findOne);

// @route   GET api/psitmpar/list
// @desc    List General Type
// @access  Private
router.get("/list", authenticateRoute, psitmpar.list);

// @route   POST api/psitmpar/create
// @desc    Create General Type
// @access  Private
router.post("/create", authenticateRoute, psitmpar.create);

// @route   POST api/psitmpar/delete
// @desc    General Type Delete
// @access  Private
router.post("/delete", authenticateRoute, psitmpar.delete);

// @route   POST api/psitmpar/update
// @desc    General Type Update
// @access  Private
router.post("/update", authenticateRoute, psitmpar.update);

module.exports = router;