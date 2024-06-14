const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const psmbrveh = require("../controllers/psmbrveh-controller");

// @route   GET api/psmbrveh/find-one
// @desc    Find Vehicles
// @access  Private
router.get("/detail", authenticateRoute, psmbrveh.findOne);

// @route   GET api/psmbrveh/list
// @desc    List Vehicles
// @access  Private
router.get("/list", authenticateRoute, psmbrveh.list);

// @route   GET api/psmbrveh/list_quot
// @desc    List Quotations
// @access  Private
router.get("/list_quot", authenticateRoute, psmbrveh.list_quot);

// @route   GET api/psmbrveh/list_current_vehicles
// @desc    List Current Vehicles
// @access  Private
router.get("/list_current_vehicles", authenticateRoute, psmbrveh.list_current_vehicles);

// @route   GET api/psmbrveh/list_driver
// @desc    List Drivers
// @access  Private
router.get("/list_driver", authenticateRoute, psmbrveh.list_drivers);

// @route   GET api/psmbrveh/list_policy
// @desc    List Policy
// @access  Private
router.get("/list_policy", authenticateRoute, psmbrveh.list_policy);

// @route   GET api/psmbrveh/view_quot
// @desc    View Quotation
// @access  Private
router.get("/view_quot", authenticateRoute, psmbrveh.findQuotation);

// @route   GET api/psmbrveh/make_model
// @desc    Get Car make / model / year
// @access  Private
router.get("/make_model", authenticateRoute, psmbrveh.car_ddl);

// @route   GET api/psmbrveh/car_variant
// @desc    Get Car Variant
// @access  Private
router.get("/car_variant", authenticateRoute, psmbrveh.car_variant);

// @route   GET api/psmbrveh/state_ddl
// @desc    Get States
// @access  Private
router.get("/state_ddl", authenticateRoute, psmbrveh.state_ddl);

// @route   GET api/psmbrveh/country_ddl
// @desc    Get Countries
// @access  Private
router.get("/country_ddl", authenticateRoute, psmbrveh.country_ddl);

// @route   GET api/psmbrveh/get_vehicle_info
// @desc    Get Vehicle Information
// @access  Private
router.get("/get_vehicle_info", authenticateRoute, psmbrveh.get_vehicle_info);

// @route   GET api/psmbrveh/additional_perils
// @desc    List Vehicles
// @access  Private
router.get("/additional_perils", authenticateRoute, psmbrveh.get_additional);

// @route   POST api/psmbrveh/search_vehicle
// @desc    Search Vehicle
// @access  Private
router.post("/search_vehicle", authenticateRoute, psmbrveh.search_vehicle);

// @route   POST api/psmbrveh/create_vehicle
// @desc    Create Vehicle
// @access  Private
router.post("/create_vehicle", authenticateRoute, psmbrveh.create_vehicle);

// @route   POST api/psmbrveh/update_additional
// @desc    Update Vehicle Region / User ID Number
// @access  Private
router.post("/update_additional", authenticateRoute, psmbrveh.update_additional);

// @route   POST api/psmbrveh/gen_quotation
// @desc    Generate Quotation based on Vehicle
// @access  Private
router.post("/gen_quotation", authenticateRoute, psmbrveh.create_order);

// @route   POST api/psmbrveh/update_quotation
// @desc    Update Vehicle Quotation
// @access  Private
router.post("/update_quotation", authenticateRoute, psmbrveh.update_quotation);

// @route   POST api/psmbrveh/upd_quotation
// @desc    Update Quotation
// @access  Private
// router.post("/upd_quotation", authenticateRoute, psmbrveh.create_order);

// @route   POST api/psmbrveh/delete
// @desc    Vehicles Delete
// @access  Private
router.post("/delete", authenticateRoute, psmbrveh.delete);

// @route   POST api/psmbrveh/update_fav
// @desc    Vehicles Update Favourite Indicator
// @access  Private
router.post("/update_fav", authenticateRoute, psmbrveh.update_fav);

// @route   POST api/psmbrveh/update_color
// @desc    Vehicles Update Color
// @access  Private
router.post("/update_color", authenticateRoute, psmbrveh.update_color);

// @route   POST api/psmbrveh/tracking
// @desc    Vehicles Update Tracking Indicator On/Off
// @access  Private
router.post("/tracking", authenticateRoute, psmbrveh.tracking);

// @route   POST api/psmbrveh/add_gap
// @desc    Add Gap Coverage
// @access  Private
router.post("/add_gap", authenticateRoute, psmbrveh.add_gap);

// @route   POST api/psmbrveh/checkout
// @desc    Checkout
// @access  Private
router.post("/checkout", authenticateRoute, psmbrveh.get_pg_url);

// @route   POST api/psmbrveh/pay_later
// @desc    Pay Later
// @access  Private
router.post("/pay_later", authenticateRoute, psmbrveh.pay_later);

// @route   POST api/psmbrveh/complete_payment
// @desc    Complete Payment
// @access  Private
router.post("/complete_payment", psmbrveh.complete_payment);
router.get("/complete_payment", psmbrveh.complete_payment);

// @route   POST api/psmbrveh/add_maindriver
// @desc    Add Main Driver &/ Purchaser
// @access  Private
router.post("/add_maindriver", authenticateRoute, psmbrveh.add_maindriver);

// @route   POST api/psmbrveh/add_maindriver_only
// @desc    Add Main Driver
// @access  Private
router.post("/add_maindriver_only", authenticateRoute, psmbrveh.add_maindriver_only);

// @route   POST api/psmbrveh/update_additional_exist
// @desc    Update Existing Vehicle Additional Information
// @access  Private
router.post("/update_additional_exist", authenticateRoute, psmbrveh.update_additional_exist);

// @route   POST api/psmbrveh/create_vehicle_renew
// @desc    Create Vehicle (Renewal)
// @access  Private
router.post("/create_vehicle_renew", authenticateRoute, psmbrveh.create_vehicle_exist);

// @route   POST api/psmbrveh/ownership_transfer
// @desc    Ownership Transfer
// @access  Private
router.post("/ownership_transfer", authenticateRoute, psmbrveh.ownership_transfer);

// @route   POST api/psmbrveh/extension
// @desc    Vehicle Extension
// @access  Private
router.post("/extension", authenticateRoute, psmbrveh.extension);

// @route   POST api/psmbrveh/update_vehicle
// @desc    Convert Cover Notes to Policy
// @access  Private
router.post("/update_vehicle", authenticateRoute, psmbrveh.update_vehicle);

// @route   GET api/psmbrveh/topup
// @desc    Topup
// @access  Private
router.get("/topup", authenticateRoute, psmbrveh.topup);

// @route   GET api/psmbrveh/postcode
// @desc    Postcode
// @access  Private
router.get("/postcode", authenticateRoute, psmbrveh.postcode);
// @route   GET api/psmbrveh/request_add_vehicle
// @desc    Request Add Vehicle
// @access  Private
router.get("/request_add_vehicle", authenticateRoute, psmbrveh.request_add_vehicle);

module.exports = router;
