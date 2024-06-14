const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psrwprdp = require("../controllers/psrwprdp-controller");

// @route   GET api/psrwprdp/find-one
// @desc    Find Communication Channel
// @access  Private
router.get("/detail", authenticateRoute, psrwprdp.findOne);

// @route   GET api/psrwprdp/list
// @desc    List Communication Channel
// @access  Private
router.get("/list", authenticateRoute, psrwprdp.list);

// @route   POST api/psrwprdp/create
// @desc    Create Communication Channel
// @access  Private
router.post("/create", authenticateRoute, psrwprdp.create);

// @route   POST api/psrwprdp/delete
// @desc    Communication Channel Delete
// @access  Private
router.post("/delete", authenticateRoute, psrwprdp.delete);

// @route   POST api/psrwprdp/update
// @desc    Communication Channel Update
// @access  Private
router.post("/update", authenticateRoute, psrwprdp.update);

module.exports = router;
