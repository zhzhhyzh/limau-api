const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
const authenticateOptional = require('../common/authenticate_optional');
// -- Load Controller -- //
const psemldtl = require("../controllers/psemldtl-controller");

// @route   GET api/psemldtl/find-one
// @desc    Find Email Leads Detail
// @access  Private
router.get("/detail", authenticateRoute, psemldtl.findOne);

// @route   GET api/psemldtl/list
// @desc    List Email Leads Detail
// @access  Private
router.get("/list", authenticateRoute, psemldtl.list);

// @route   POST api/psemldtl/create
// @desc    Create Email Leads Detail
// @access  Private
router.post("/create", authenticateOptional, psemldtl.create);
// @route   POST api/psemldtl/generateReport
// @desc    Create Email Leads Detail
// @access  Private
router.post("/generateReport", authenticateRoute, psemldtl.generateReport);

// // @route   POST api/psemldtl/delete
// // @desc    Email Leads Detail Delete
// // @access  Private
// router.post("/delete", authenticateRoute, psemldtl.delete);

// @route   POST api/psemldtl/update
// @desc    Email Leads Detail Update
// @access  Private
router.post("/update", authenticateRoute, psemldtl.update);

module.exports = router;