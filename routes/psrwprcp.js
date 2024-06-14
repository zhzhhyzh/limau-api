const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psrwprcp = require("../controllers/psrwprcp-controller");

// @route   GET api/psrwprcp/find-one
// @desc    Find Communication Channel
// @access  Private
router.get("/detail", authenticateRoute, psrwprcp.findOne);

// @route   GET api/psrwprcp/list
// @desc    List Communication Channel
// @access  Private
router.get("/list", authenticateRoute, psrwprcp.list);

// @route   POST api/psrwprcp/create
// @desc    Create Communication Channel
// @access  Private
router.post("/create", authenticateRoute, psrwprcp.create);

// @route   POST api/psrwprcp/delete
// @desc    Communication Channel Delete
// @access  Private
router.post("/delete", authenticateRoute, psrwprcp.delete);

// @route   POST api/psrwprcp/update
// @desc    Communication Channel Update
// @access  Private
router.post("/update", authenticateRoute, psrwprcp.update);

// @route   GET api/psrwprcp/listRdmp
// @desc    List Communication Channel
// @access  Private
router.get("/listRdmp", authenticateRoute, psrwprcp.listRedemption);

module.exports = router;
