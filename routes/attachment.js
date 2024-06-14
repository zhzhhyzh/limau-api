const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const attachment = require("../controllers/attachment-controller");

// @route   GET api/attachment/list
// @desc    List Attachments
// @access  Private
router.get("/list", authenticateRoute, attachment.list_attachment);

module.exports = router;