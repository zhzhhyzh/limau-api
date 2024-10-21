const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const vehicle = require("../controllers/vehicle-controller");

// @route   GET api/vehicle/list_vehicles
// @desc    List Vehicles
// @access  Private
router.get("/list_vehicles", authenticateRoute, vehicle.list_vehicles);

// @route   GET api/vehicle/list_vehicles_new
// @desc    List Vehicles
// @access  Private
router.get("/list_vehicles_new", authenticateRoute, vehicle.list_vehicles_new);

// @route   GET api/vehicle/view_vehicle
// @desc    View Vehicle
// @access  Private
router.get("/view_vehicle", authenticateRoute, vehicle.view_vehicle);

// @route   GET api/vehicle/view_vehicle_new
// @desc    View Vehicle
// @access  Private
router.get("/view_vehicle_new", authenticateRoute, vehicle.view_vehicle_new);

// @route   POST api/vehicle/update_vehicle
// @desc    Update Vehicle
// @access  Private
router.post("/update_vehicle", authenticateRoute, vehicle.update_vehicle);

// @route   POST api/vehicle/update_vehicle_additional
// @desc    Update Vehicle (Additional)
// @access  Private
router.post("/update_vehicle_additional", authenticateRoute, vehicle.update_vehicle_additional);

// @route   POST api/vehicle/update_additional
// @desc    Update Additional Coverage
// @access  Private
router.post("/update_additional", authenticateRoute, vehicle.update_additional);

// @route   POST api/vehicle/update_name
// @desc    Update Nick Name
// @access  Private
router.post("/update_name", authenticateRoute, vehicle.update_name);

// @route   POST api/vehicle/add_maindriver
// @desc    Add Main Driver
// @access  Private
router.post("/add_maindriver", authenticateRoute, vehicle.add_main_driver);

// @route   GET api/vehicle/get_pricing
// @desc    Get Quotation Price
// @access  Private
router.get("/get_pricing", authenticateRoute, vehicle.get_pricing);

// @route   GET api/vehicle/list_drivers
// @desc    Get Drivers
// @access  Private
router.get("/list_drivers", authenticateRoute, vehicle.list_main_driver);

// @route   POST api/vehicle/change_maindriver
// @desc    Change Main Driver
// @access  Private
router.post("/change_maindriver", authenticateRoute, vehicle.change_main_driver);

// @route   POST api/vehicle/add_mta
// @desc    Create Endorsement
// @access  Private
router.post("/add_mta", authenticateRoute, vehicle.create_endorsement);

// @route   GET api/vehicle/list_policy
// @desc    List Policies
// @access  Private
router.get("/list_policy", authenticateRoute, vehicle.list_policy);

// @route   GET api/vehicle/list_quotation
// @desc    List Quotations
// @access  Private
router.get("/list_quotation", authenticateRoute, vehicle.list_quotation);

// @route   GET api/vehicle/list_covernote
// @desc    List Cover Notes
// @access  Private
router.get("/list_covernote", authenticateRoute, vehicle.list_covernotes);

// @route   POST api/vehicle/archive_vehicle
// @desc    Archive Vehicle
// @access  Private
router.post("/archive_vehicle", authenticateRoute, vehicle.archive_vehicle);

// @route   POST api/vehicle/activate_covernote
// @desc    Activate Cover Note
// @access  Private
router.post("/activate_covernote", authenticateRoute, vehicle.activate_covernote);

// @route   POST api/vehicle/update_setting
// @desc    Update Quotation Setting
// @access  Private
router.post("/update_setting", authenticateRoute, vehicle.update_setting);

// @route   POST api/vehicle/upload_attachment
// @desc    Upload Attachment to Quotation
// @access  Private
router.post("/upload_attachment", authenticateRoute, vehicle.upload_attachment);

// @route   GET api/vehicle/list_document
// @desc    List Quotations
// @access  Private
router.get("/list_document", authenticateRoute, vehicle.get_document);

// @route   GET api/vehicle/get_quotation_risk
// @desc    Get Quotation's Risk
// @access  Private
router.get("/get_quotation_risk", authenticateRoute, vehicle.get_quotation_risk);

// @route   POST api/vehicle/policy_cancellation
// @desc    MTA Cancellation
// @access  Private
router.post("/policy_cancellation", authenticateRoute, vehicle.policy_cancellation);

// @route   GET api/vehicle/policy_detail
// @desc    Get Policy Detail
// @access  Private
router.get("/policy_detail", authenticateRoute, vehicle.policy_detail);

// @route   POST api/vehicle/update_autodebit
// @desc    Update Auto Debit for Policy
// @access  Private
router.post("/update_autodebit", authenticateRoute, vehicle.update_autodebit);

// @route   GET api/vehicle/autodebit_schedule
// @desc    List Auto Debit Schedule
// @access  Private
router.get("/autodebit_schedule", authenticateRoute, vehicle.autodebit_schedule);

// @route   GET api/vehicle/list_partners
// @desc    List Policy Related Partners
// @access  Private
router.get("/list_partners", authenticateRoute, vehicle.list_partners);

// @route   GET api/vehicle/vehicle_image
// @desc    Get Vehicle Image
// @access  Private
router.get("/vehicle_image", authenticateRoute, vehicle.get_vehicle_image);

// @route   GET api/vehicle/payment_history
// @desc    Get Payment History
// @access  Private
router.get("/payment_history", authenticateRoute, vehicle.payment_history);

// @route   POST api/vehicle/update_renewal
// @desc    Update Renwal for Policy
// @access  Private
router.post("/update_renewal", authenticateRoute, vehicle.update_renewal);

// @route   GET api/vehicle/get_quotation
// @desc    Get Policy's Quotation
// @access  Private
router.get("/get_quotation", authenticateRoute, vehicle.get_quotation);

// @route   GET api/vehicle/get_quotation_type
// @desc    Get Quotation Type
// @access  Private
router.get("/get_quotation_type", authenticateRoute, vehicle.get_quotation_type);

module.exports = router;