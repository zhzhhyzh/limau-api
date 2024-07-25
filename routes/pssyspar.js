const express = require('express');
const router = express.Router();
const _ = require("lodash");

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const pssyspar = require("../controllers/pssyspar-controller");

// @route   GET api/pssyspar/detail
// @desc    System Parameter
// @access  Private
router.get('/detail', authenticateRoute, pssyspar.findOne);

// @route   GET api/pssyspar/update
// @desc    System Parameter
// @access  Private
router.post('/update', authenticateRoute, pssyspar.update);

module.exports = router;
