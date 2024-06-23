const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const chatbot = require("../controllers/chatbot-controller");

// @route   POST api/chatbot/generate
// @desc    Generate a chatbot session
// @access  Private
router.post("/generate", authenticateRoute, chatbot.generate);


module.exports = router;