const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const policy = require("../controllers/policy-controller");

// Quotation -- Start

// @route   GET api/policy/view_quot
// @desc    Find Quotation Details
// @access  Private
router.get("/view_quot", authenticateRoute, policy.viewQuot);

// @route   GET api/policy/list_quot
// @desc    List Quotations
// @access  Private
router.get("/list_quot", authenticateRoute, vehicle.listQuot);

// @route   POST api/policy/quotation
// @desc    Generate Quotation
// @access  Private
router.post("/quotation", authenticateRoute, vehicle.quotation);

// @route   POST api/policy/update_quot
// @desc    Update Quotation
// @access  Private
router.post("/update_quot", authenticateRoute, vehicle.updateQuot);

// Quotation -- End

// Invoice -- Start

// @route   GET api/policy/view_invoice
// @desc    Find Invoice Details
// @access  Private
router.get("/view_invoice", authenticateRoute, policy.viewInvoice);

// Invoice -- End

// Policy -- Start

// @route   GET api/policy/list
// @desc    List Policy
// @access  Private
router.get("/list", authenticateRoute, policy.list);

// @route   GET api/policy/detail
// @desc    View Policy Details
// @access  Private
router.get("/detail", authenticateRoute, policy.detail);

// Policy -- End

// Driver -- Start

// @route   GET api/policy/list_driver
// @desc    List Policy's Driver
// @access  Private
router.get("/list_driver", authenticateRoute, policy.listDriver);

// @route   GET api/policy/view_driver
// @desc    View Policy's Driver's Details
// @access  Private
router.get("/view_detail", authenticateRoute, policy.viewDriver);

// @route   GET api/policy/own_info
// @desc    View Policy's Owner's Details
// @access  Private
router.get("/own_info", authenticateRoute, policy.ownInfo);

// @route   POST api/policy/add_driver
// @desc    Add Driver
// @access  Private
router.post("/add_driver", authenticateRoute, vehicle.addDriver);

// @route   POST api/policy/upd_driver
// @desc    Update Driver
// @access  Private
router.post("/upd_driver", authenticateRoute, vehicle.updateDriver);

// @route   POST api/policy/del_driver
// @desc    Delete Driver
// @access  Private
router.post("/del_driver", authenticateRoute, vehicle.delDriver);

// Driver -- End

module.exports = router;