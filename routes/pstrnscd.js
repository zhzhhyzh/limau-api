const express = require('express');
const router = express.Router();
const _ = require("lodash");

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const pstrnscd = require("../controllers/pstrnscd-controller");

// @route   GET api/pstrnscd/list
// @desc    List Transaction Code
// @access  Private
router.get("/list", authenticateRoute, pstrnscd.list);

// @route   GET api/pstrnscd/detail
// @desc    Find Transaction Code
// @access  Private
router.get("/detail", authenticateRoute, pstrnscd.findOne);

// @route   POST api/pstrnscd/update
// @desc    Update Transaction Code
// @access  Private
router.post("/update", authenticateRoute, pstrnscd.update);

// @route   POST api/pstrnscd/create
// @desc    Create Transaction Code
// @access  Private
router.post("/create", authenticateRoute, pstrnscd.create);

// @route   POST api/pstrnscd/delete
// @desc    Delete Transaction Code
// @access  Private
router.post("/delete", authenticateRoute, pstrnscd.delete);

module.exports = router;