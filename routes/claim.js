const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const claim = require("../controllers/claim-controller");

// @route   GET api/claim/get_claim_list_status
// @desc    Get Claim Status
// @access  Private
router.get("/get_claim_list_status", authenticateRoute, claim.get_claim_list_status);

// @route   GET api/claim/list_rsa
// @desc    Get RSA List
// @access  Private
router.get("/list_rsa", authenticateRoute, claim.list_rsa);

// @route   GET api/claim/check_claim_eligibility
// @desc    Check Claim Eligibility
// @access  Private
router.post("/check_claim_eligibility", authenticateRoute, claim.check_claim_eligibility);

// @route   GET api/claim/create_claim
// @desc    Create Claim
// @access  Private
router.post("/create_claim", authenticateRoute, claim.create_claim);

// @route   GET api/claim/list_repairers
// @desc    Get Repairers List
// @access  Private
router.get("/list_repairers", authenticateRoute, claim.list_repairers);

// @route   GET api/claim/check_incident_type
// @desc    Check Claim Incident Type
// @access  Private
router.post("/check_incident_type", authenticateRoute, claim.check_incident_type);

// @route   GET api/claim/list_claim_progress
// @desc    Get Claim Progress
// @access  Private
router.get("/list_claim_progress", authenticateRoute, claim.list_claim_progress);

// @route   GET api/claim/claim_type_ddl
// @desc    Get Claim Type
// @access  Private
router.get("/claim_type_ddl", authenticateRoute, claim.claim_type_ddl);

module.exports = router;