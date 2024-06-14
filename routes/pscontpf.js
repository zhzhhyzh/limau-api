const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const pscontpf = require("../controllers/pscontpf-controller");

// @route   GET api/pscontpf/detail
// @desc    Find Website Content
// @access  Private
router.get("/detail", authenticateRoute, pscontpf.findOne);

// @route   GET api/pscontpf/list
// @desc    List Website Content
// @access  Private
router.get("/list", authenticateRoute, pscontpf.list);

// @route   POST api/pscontpf/create
// @desc    Create Website Content
// @access  Private
router.post("/create", authenticateRoute, pscontpf.create);

// @route   POST api/pscontpf/delete
// @desc    Delete Website Content
// @access  Private
router.post("/delete", authenticateRoute, pscontpf.delete);

// @route   POST api/pscontpf/update
// @desc    Update Website Content
// @access  Private
router.post("/update", authenticateRoute, pscontpf.update);

// @route   POST api/pscontpf/update_document
// @desc    Update Website Content Document
// @access  Private
router.post("/update_document", authenticateRoute, pscontpf.update_document);

// @route   POST api/pscontpf/delete_document
// @desc    Update Website Content Document
// @access  Private
router.post("/delete_document", authenticateRoute, pscontpf.delete_document);

// @route   GET api/pscontpf/get_content
// @desc    Get Website Content
// @access  Private
router.get("/get_content", pscontpf.get_content);

module.exports = router;