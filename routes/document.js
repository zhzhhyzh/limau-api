const express = require('express');
const { authenticate } = require('passport');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const document = require("../controllers/document-controller");

// Temporary Upload -- Start
// @route   GET api/document/detail
// @desc    Get Document
// @access  Public
router.get("/detail", document.detail);

// @route   POST api/document/upload
// @desc    Upload Document
// @access  Private
router.post("/upload", authenticateRoute, document.upload);

// @route   POST api/document/remove
// @desc    Remove Document
// @access  Private
router.post("/remove", authenticateRoute, document.remove);

// @route   POST api/document/bulk_upload
// @desc    Bulk Upload Documents
// @access  Private
router.post("/bulk_upload", authenticateRoute, document.bulk_upload);

// @route   POST api/document/download
// @desc    Download Document
// @access  Private
router.post("/download", authenticateRoute, document.download);

// Temporary Upload -- End

module.exports = router;