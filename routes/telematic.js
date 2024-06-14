const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const telematic = require("../controllers/telematic-controller");

// @route   GET api/telematic/daily_stat
// @desc    Daily Driving Statistic
// @access  Private
router.get("/daily_stat", authenticateRoute, telematic.daily_stat);

// @route   GET api/telematic/acc_stat
// @desc    Accumulated Driving Statistic
// @access  Private
router.get("/acc_stat", authenticateRoute, telematic.acc_stat);

// @route   GET api/telematic/list_trip
// @desc    List Trips
// @access  Private
router.get("/list_trip", authenticateRoute, telematic.list_trip);

// @route   GET api/telematic/trip_detail
// @desc    Trip Details
// @access  Private
router.get("/trip_detail", authenticateRoute, telematic.trip_detail);

// @route   GET api/telematic/daily_score
// @desc    Daily Driving Score
// @access  Private
router.get("/daily_score", authenticateRoute, telematic.daily_score);

// @route   GET api/telematic/acc_score
// @desc    Accumulated Driving Score
// @access  Private
router.get("/acc_score", authenticateRoute, telematic.acc_score);

// @route   GET api/telematic/leaderboard
// @desc    User Leaderboard
// @access  Private
router.get("/leaderboard", authenticateRoute, telematic.leaderboard);

// @route   POST api/telematic/create_account
// @desc    Create Telematic Account
// @access  Private
router.post("/create_account", authenticateRoute, telematic.create_account);

module.exports = router;