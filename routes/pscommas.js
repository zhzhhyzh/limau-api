const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const pscommas = require("../controllers/pscommas-controller");

// @route   GET api/pscommas/detail
// @desc    Find Company Parameter
// @access  Private
router.get("/detail", authenticateRoute, pscommas.findOne);

// @route   GET api/pscommas/list
// @desc    List Company Parameter
// @access  Private
router.get("/list", authenticateRoute, pscommas.list);

// @route   POST api/pscommas/create
// @desc    Create Company Parameter
// @access  Private
router.post("/create", authenticateRoute, pscommas.create);

// @route   POST api/pscommas/delete
// @desc    Delete Company Parameter
// @access  Private
router.post("/delete", authenticateRoute, pscommas.delete);

// @route   POST api/pscommas/update
// @desc    Update Company Parameter
// @access  Private
router.post("/update", authenticateRoute, pscommas.update);

// @route   GET api/pscommas/myCompany
// @desc    Find My Company
// @access  Private
router.get("/myCompany", authenticateRoute, pscommas.myCompany);
module.exports = router;