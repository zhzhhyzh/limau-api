const express = require('express');
const router = express.Router();

// -- Load Common Authentication -- //
const authenticateRoute = require('../common/authenticate');
// -- Load Controller -- //
const driver = require("../controllers/driver-controller");

// @route   GET api/driver/list_drivers
// @desc    Get Drivers
// @access  Private
router.get("/list_drivers", authenticateRoute, driver.list_main_driver);

// @route   GET api/driver/search_driver
// @desc    Search Driver
// @access  Private
router.get("/search_driver", authenticateRoute, driver.search_driver);

// @route   POST api/driver/default_main_driver
// @desc    Default Main Driver
// @access  Private
router.post("/default_main_driver", authenticateRoute, driver.default_main_driver);

// @route   POST api/driver/add_main_driver
// @desc    Add Main Driver
// @access  Private
router.post("/add_main_driver", authenticateRoute, driver.add_main_driver);

// @route   POST api/driver/change_main_driver
// @desc    Change Main Driver
// @access  Private
router.post("/change_main_driver", authenticateRoute, driver.change_main_driver);


module.exports = router;