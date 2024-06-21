const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const journey = require("../controllers/journey-controller");

// @route   POST api/journey/create_partner
// @desc    Create Business Partner
// @access  Private
router.post("/create_partner", authenticateRoute, journey.create_partner);

// @route   POST api/journey/create_vehicle
// @desc    Create Vehicle
// @access  Private
router.post("/create_vehicle", authenticateRoute, journey.create_vehicle);

// @route   POST api/journey/add_gap
// @desc    Add Gap Coverage
// @access  Private
router.post("/add_gap", authenticateRoute, journey.add_gap);

// @route   GET api/journey/gap_eligibility
// @desc    Check Gap Eligibility
// @access  Private
router.get("/gap_eligibility", authenticateRoute, journey.gap_eligibility);

// @route   GET api/journey/get_sum_insured
// @desc    Get Sum Insured
// @access  Private
router.get("/get_sum_insured", authenticateRoute, journey.veh_sum_insured);

// @route   GET api/journey/windscreen_sum_insured
// @desc    Get Windscreen Sum insured
// @access  Private
router.get("/windscreen_sum_insured", authenticateRoute, journey.windscreen_sum_insured);

// @route   GET api/journey/financed_by
// @desc    Get Financier List
// @access  Private
router.get("/financed_by", authenticateRoute, journey.financed_by);

// @route   GET api/journey/nationality
// @desc    Get Nationality
// @access  Private
router.get("/nationality", authenticateRoute, journey.nationality);

// @route   GET api/journey/get_effective_date
// @desc    Get Next Effective Date
// @access  Private
router.get("/get_effective_date", authenticateRoute, journey.get_effective_date);

// @route   GET api/journey/check_quotation_limit
// @desc    Check Quotation Limit
// @access  Private
router.get("/check_quotation_limit", authenticateRoute, journey.check_quotation_limit);

module.exports = router;