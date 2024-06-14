const express = require('express');
const router = express.Router();
const _ = require("lodash");

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psmbrprf = require("../controllers/psmbrprf-controller");

// @route   GET api/psmbrprf/list
// @desc    List Member Profile
// @access  Private
router.get("/list", authenticateRoute, psmbrprf.list);

// @route   GET api/psmbrprf/detail
// @desc    Find Member Profile
// @access  Private
router.get("/detail", authenticateRoute, psmbrprf.findOne);

// @route   POST api/psmbrprf/update
// @desc    Update Member Profile ( Admin )
// @access  Private
router.post("/update", authenticateRoute, psmbrprf.update);

// @route   POST api/psmbrprf/delete
// @desc    Delete Member Profile
// @access  Private
router.post("/delete", authenticateRoute, psmbrprf.delete);

// @route   GET api/psmbrprf/check_exist
// @desc    Check Member Existence
// @access  Public
router.get("/check_exist", psmbrprf.check_exist);

// @route   POST api/psmbrprf/register
// @desc    Register
// @access  Public
router.post("/register", psmbrprf.register);

// @route   POST api/psmbrprf/update_profile
// @desc    Update Member Profile ( Member )
// @access  Private
router.post("/update_profile", authenticateRoute, psmbrprf.update_profile);

// @route   GET api/psmbrprf/profile
// @desc    Show Member Profile ( Member )
// @access  Private
router.get("/profile", authenticateRoute, psmbrprf.profile);

// @route   POST api/psmbrprf/home
// @desc    Member home
// @access  Private
router.post("/home", authenticateRoute, psmbrprf.home);

// @route   POST api/psmbrprf/change_phone
// @desc    Update Member Phone Number
// @access  Private
router.post("/change_phone", authenticateRoute, psmbrprf.change_phone);

// @route   GET api/psmbrprf/my_notifications
// @desc    Get My Notifications
// @access  Private
router.get("/my_notifications", authenticateRoute, psmbrprf.my_notifications);

// @route   POST api/psmbrprf/read_all
// @desc    Update All Notification Read STatus
// @access  Private
router.post("/read_all", authenticateRoute, psmbrprf.read_all);

// @route   POST api/psmbrprf/notification_detail
// @desc    Get Notification Detail
// @access  Private
router.post("/notification_detail", authenticateRoute, psmbrprf.notification_detail);

// @route   GET api/psmbrprf/step_history
// @desc    Get Step History
// @access  Private
router.get("/step_history", authenticateRoute, psmbrprf.step_history);

// @route   POST api/psmbrprf/step_history
// @desc    Update Step
// @access  Private
router.post("/update_step", authenticateRoute, psmbrprf.update_step);

// @route   POST api/psmbrprf/remove_data
// @desc    Remove User Data
// @access  Private
router.post("/remove_data", authenticateRoute, psmbrprf.request_purge);

// @route   POST api/psmbrprf/remove_status
// @desc    Get Remove User Data Request Status
// @access  Private
router.get("/remove_status", authenticateRoute, psmbrprf.purge_detail);

// @route   POST api/psmbrprf/member_info
// @desc    Get Member Info
// @access  Private
router.get("/member_info", psmbrprf.member_info);

// @route   GET api/psmbrprf/find_referral
// @desc    Find Referral by Code
// @access  Private
router.get("/find_referral", authenticateRoute, psmbrprf.find_referral);

// @route   POST api/psmbrprf/update_referral
// @desc    Update Referral
// @access  Private
router.post("/update_referral", authenticateRoute, psmbrprf.update_referral);

// @route   GET api/psmbrprf/get_request
// @desc    Find Pending Approval Request
// @access  Private
router.get("/get_request", authenticateRoute, psmbrprf.get_request);

// @route   POST api/psmbrprf/approve_request
// @desc    Approve / Reject Request
// @access  Private
router.post("/approve_request", authenticateRoute, psmbrprf.approve_request);

// @route   POST api/psmbrprf/update_subscription
// @desc    Update Onesignal Subscription
// @access  Private
router.post("/update_subscription", authenticateRoute, psmbrprf.update_subscription);

// @route   GET api/psmbrprf/referral_message
// @desc    Find Referral Message
// @access  Private
router.get("/referral_message", authenticateRoute, psmbrprf.get_referral_message);

module.exports = router;