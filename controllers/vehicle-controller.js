// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs");
const FormData = require('form-data');

// Table File
const psmbrprf = db.psmbrprf;
const psmbrveh = db.psmbrveh;
const psvehpar = db.psvehpar;
const psmbrvsc = db.psmbrvsc;
const psmbrvmd = db.psmbrvmd;
const psmbrrqt = db.psmbrrqt;
const psveharc = db.psveharc;
const psmbrdnm = db.psmbrdnm;
const psusrprf = db.psusrprf;
const psdocmas = db.psdocmas;
const psmbrads = db.psmbrads;
const psrwdpol = db.psrwdpol;

// Common Function
const Op = db.Sequelize.Op;
const sequelize = db.Sequelize;
const returnError = require("../common/error");
const returnSuccess = require("../common/success");
const returnSuccessMessage = require("../common/successMessage");
const common = require("../common/common");
const general = require("../common/general");
const connection = require("../common/db");
const rewards_common = require("../common/rewards-common");
const claim_common = require("../common/claim-common");
const vehicle_common = require("../common/vehicle-common");
const file_common = require("../common/file-common");

// Input Validation

// Constant
const i2goConfig = require("../constant/i2goConfig");
const telematicConfig = require("../constant/telematicConfig");
const constant = require("../constant/generalConfig");

exports.list_vehicles = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let get_orders_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_vehicles.url;
  get_orders_url = get_orders_url.replace("{{user}}", req.user.psmbrpid);

  let orders = await common
    .getAPI(get_orders_url, {}, headers_i2go, req.user.psmbruid, "C", false)
    .catch((err) => {
      console.log(
        "Get Vehicle Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

  if (!orders || _.isEmpty(orders))
    return returnSuccess(200, { total: 0, data: [] }, res);
  else {
    // Get Quotation
    let newRows = [];
    for (var i = 0; i < orders.length; i++) {
      let order = orders[i];
      // Skip GAP
      if (order.number.indexOf("GAP") < 0) {
        if (order.item && order.item.isRemoved) continue;

        let vehicle_name = await getVehicle_field(
          order.item.attributes,
          "app_vehicle"
        );
        let veh_make = await getVehicle_field(order.item.attributes, "make");
        let veh_model = await getVehicle_field(order.item.attributes, "model");
        let veh_year = await getVehicle_field(
          order.item.attributes,
          "year_of_manufacture"
        );
        let veh_description = veh_make + " " + veh_model + " " + veh_year;
        let veh_no = await getVehicle_field(
          order.item.attributes,
          "vehicle_registration_number"
        );

        // let id = order.href.split("incomplete-orders/")[1];
        // id = id.replace("/", "");
        let quotation_obj = "";
        let vehicle_obj = "";
        let order_id = "";
        let vehicle_id = "";
        let version_id = "";
        if (order.href.indexOf("incomplete-orders/") > 0) {
          order_id = order.href.split("incomplete-orders/")[1];
          order_id = order_id.replace("/", "");
          vehicle_obj = order.item;
          // vehicle_id = order.item.self.id;
        } else if (order.href.indexOf("policy-service/versions/") > 0) {
          version_id = order.href.split("policy-service/versions/")[1];
          version_id = version_id.replace("/", "");
        }

        // Get Local Vehicle
        let vehicle = await psmbrveh.findOne({
          where: {
            // psmbruid: req.user.psmbruid,
            psvehnme: vehicle_name,
          },
          raw: true,
          attributes: [
            "psvehfav",
            "psvehact",
            "psvehbtp",
            "psvehclr",
            "psvehnnm",
          ],
        });

        if (vehicle) {
          // Get Vehicle Image
          let veh_img = await psvehpar.findOne({
            where: {
              psbdytyp: vehicle.psvehbtp,
              psbdyclr: vehicle.psvehclr,
            },
            raw: true,
          });

          if (!veh_img) {
            veh_img = await psvehpar.findOne({
              where: {
                psbdytyp: vehicle.psvehbtp,
                psbdyclr: "BLK",
              },
              raw: true,
            });
          }

          if (veh_img) {
            vehicle.image = veh_img.psdocfnm;
            vehicle.image_url = await file_common.generateS3URL(veh_img.psdocfnm, false).catch(err => { return "" });;
            vehicle.color_codes = veh_img.psclrcde.split(",");
            vehicle.color = veh_img.psbdyclr;
          } else {
            vehicle.image = "";
            vehicle.color = "BLK";
            vehicle.color_codes = ["#000000", "#4D4D4D"];
          }
        } else {
          if (!version_id) continue;

          let policy = await vehicle_common.get_policy_information(headers_i2go, version_id, true, true, true, req.user.psmbruid).catch(err => {
            return "";
          });

          if (!policy || _.isEmpty(policy)) continue;
          else {
            quotation_obj = policy.order;
            order_id = policy.order.self.id;
            vehicle_id = policy.vehicle.self.id;
            vehicle_obj = policy.vehicle;
          }

          // Check Existing UUID
          let vehicle_app_name = "";
          let existing_vehicle = await psmbrveh.findOne({
            where: {
              psmbrvid: vehicle_id
            }, raw: true
          });
          if (existing_vehicle) vehicle_app_name = existing_vehicle.psvehnme;

          // Patch Back the Vehicle Information
          vehicle = await vehicle_common.create_vehicle_object(vehicle_obj, quotation_obj.holder.id, req.user.psmbruid, order_id, headers_i2go, vehicle_app_name);
          if (!vehicle) {
            let veh_img = await psvehpar.findOne({
              where: {
                psbdytyp: "OTH",
                psbdyclr: "BLK",
              }, raw: true,
            });

            if (veh_img) {
              vehicle.image = veh_img.psdocfnm;
              vehicle.image_url = await file_common.generateS3URL(veh_img.psdocfnm, false).catch(err => { return "" });;
              vehicle.color_codes = veh_img.psclrcde.split(",");
              vehicle.color = veh_img.psbdyclr;
            } else {
              vehicle.image = "";
              vehicle.color = "BLK";
              vehicle.color_codes = ["#000000", "#4D4D4D"];
            }
          }
        }

        newRows.push({
          order_type: order.type,
          order_id: order_id,
          vehicle_id: vehicle_id,
          version_id: version_id,
          veh_no: veh_no,
          psvehcpl: veh_no,
          status: order.type == "Quotation" ? !_.isNaN(parseFloat(order.amount)) ? "R" : "P" : "C", // R - Quoted, P - Processing, C - Completed
          amount: await format_decimalToFixed(order.amount), // Quotation Amount
          nextRenewal: order.nextRenewalDate, // Policy Next Renewal Date
          vehicle_nickname: vehicle.psvehnnm
            ? vehicle.psvehnnm
            : vehicle_name, // Nick Name - New Field
          vehicle_description: veh_description,
          vehicle_image: vehicle.image_url,
          vehicle_color: vehicle.color_codes,
          color: vehicle.color,
          veh_style: vehicle.psvehbtp,
          isFavourite: member.psmbrfav == version_id ? "Y" : "N",
          isActive: vehicle.psvehact,
          position: await assign_position(order.type) // For Sorting Purpose only
        });
      }
    }

    // Sorting
    newRows = newRows.sort((a, b) => {
      // Sort by Type (Ascending since P is before Q)
      if (a.position > b.position) return 1;
      if (a.position < b.position) return -1;

      // Sort by isActive (Descending since N is before Y)
      if (a.isActive > b.isActive) return -1;
      if (a.isActive < b.isActive) return 1;

      // Sort by isFavourite (Descending since N is before Y)
      if (a.isFavourite > b.isFavourite) return -1;
      if (a.isFavourite < b.isFavourite) return 1;

      return 0;
    });

    return returnSuccess(200, { data: newRows }, res);
  }
};

exports.list_vehicles_new = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let get_orders_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_vehicles.url;
  get_orders_url = get_orders_url.replace("{{user}}", req.user.psmbrpid);

  let orders = await common
    .getAPI(get_orders_url, {}, headers_i2go, req.user.psmbruid, "C", false)
    .catch((err) => {
      console.log(
        "Get Vehicle Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

  if (!orders || _.isEmpty(orders))
    return returnSuccess(200, { total: 0, data: [] }, res);
  else {
    // Get Quotation
    let newRows = await vehicle_common.group_vehicle(orders);

    let formatted = [];
    for (var i = 0; i < newRows.length; i++) {
      let obj = newRows[i];

      // Removed Vehicle, no need to process
      if (obj.vehicle.isRemoved) continue;

      // Format Vehicle Details
      let vehicle_name = await getVehicle_field(obj.vehicle.attributes, "app_vehicle");
      let veh_make = await getVehicle_field(obj.vehicle.attributes, "make");
      let veh_model = await getVehicle_field(obj.vehicle.attributes, "model");
      let veh_year = await getVehicle_field(obj.vehicle.attributes, "year_of_manufacture");

      let veh_description = veh_make + " " + veh_model + " " + veh_year;
      let veh_no = await getVehicle_field(obj.vehicle.attributes, "vehicle_registration_number");

      // Get Local Vehicle
      let vehicle = false;
      if (vehicle_name && !_.isEmpty('' + vehicle_name)) {
        vehicle = await psmbrveh.findOne({
          where: {
            psvehnme: vehicle_name
          },
          raw: true,
          attributes: [
            "psvehfav",
            "psvehact",
            "psvehbtp",
            "psvehclr",
            "psvehnnm",
          ],
        });
      }

      let vehicle_id = "";
      if (!vehicle) {
        //if (!obj.version_id && _.isEmpty('' + obj.version_id)) continue;
        // Patch back the vehicle
        let quotation_obj = {};
        let order_id = "";
        let vehicle_obj = {};
        let policy = "";
        let quotation = "";
        if (obj.version_id && !_.isEmpty('' + obj.version_id)) {
          policy = await vehicle_common.get_policy_information(headers_i2go, obj.version_id, true, true, true, req.user.psmbruid).catch(err => {
            return "";
          });
        } else {
          // Check if Able to get Quotation instead
          quotation = await vehicle_common.get_quotation_information(headers_i2go, obj.order_id, req.user.psmbruid);
        }

        if (!policy || _.isEmpty(policy)) {
          if (!quotation || _.isEmpty(quotation)) continue;
          else {
            // Use Order Instead
            quotation_obj = quotation;
            order_id = obj.order_id;
            vehicle_id = quotation.items[0].self.id;
            vehicle_obj = quotation.items[0];
          }
        } else {
          quotation_obj = policy.order;
          order_id = policy.order.self.id;
          vehicle_id = policy.vehicle.self.id;
          vehicle_obj = policy.vehicle;
        }

        // Check Existing UUID
        let vehicle_app_name = "";
        let existing_vehicle = await psmbrveh.findOne({
          where: {
            psmbrvid: vehicle_id
          }, raw: true
        });
        if (existing_vehicle) vehicle_app_name = existing_vehicle.psvehnme;

        // Patch Back the Vehicle Information
        vehicle = await vehicle_common.create_vehicle_object(vehicle_obj, quotation_obj.holder.id, req.user.psmbruid, order_id, headers_i2go, vehicle_app_name);
      }
      else vehicle_id = vehicle.psmbrvid;

      // Get Images
      let veh_img = await psvehpar.findOne({
        where: {
          psbdytyp: vehicle.psvehbtp,
          psbdyclr: vehicle.psvehclr,
        },
        raw: true,
      });

      if (!veh_img) {
        veh_img = await psvehpar.findOne({
          where: {
            psbdytyp: vehicle.psvehbtp,
            psbdyclr: "BLK",
          },
          raw: true,
        });
      }

      if (veh_img) {
        vehicle.image = veh_img.psdocfnm;
        vehicle.image_url = await file_common.generateS3URL(veh_img.psdocfnm, false).catch(err => { return "" });;
        vehicle.color_codes = veh_img.psclrcde.split(",");
        vehicle.color = veh_img.psbdyclr;
      } else {
        vehicle.image = "";
        vehicle.color = "BLK";
        vehicle.color_codes = ["#000000", "#4D4D4D"];
      }

      let type = "";
      if (obj.type == 'Quotation')
        type = await quotation_type_by_id(obj.order_id, headers_i2go, req.user.psmbruid).catch(err => {
          return "";
        });
      else {
        if (obj.number.indexOf("LMI-MT") >= 0) type = 'Motor'
        else type = 'GAP'
      }

      formatted.push({
        order_type: obj.type,
        order_id: obj.order_id,
        vehicle_id: obj.vehicle_id,
        version_id: obj.version_id,
        veh_no: veh_no,
        psvehcpl: veh_no,
        status: obj.type == "Quotation" ? !_.isNaN(parseFloat(obj.amount)) && parseFloat(obj.amount) > 0 ? "R" : "P" : "C", // R - Quoted, P - Processing, C - Completed
        amount: await format_decimalToFixed(obj.amount), // Quotation Amount
        nextRenewal: obj.nextRenewalDate, // Policy Next Renewal Date
        vehicle_nickname: vehicle.psvehnnm
          ? vehicle.psvehnnm
          : vehicle_name, // Nick Name - New Field
        vehicle_description: veh_description,
        vehicle_image: vehicle.image_url,
        vehicle_color: vehicle.color_codes,
        color: vehicle.color,
        veh_style: vehicle.psvehbtp,
        isFavourite: member.psmbrfav == obj.version_id ? "Y" : "N",
        isActive: vehicle.psvehact,
        // position: obj.position,
        id: obj.grouped_vehicle,
        id_type: obj.id_type,
        position: await assign_position(obj.type),
        quotation_type: type,
        number: obj.number
      });
    }

    // Sorting
    formatted = formatted.sort((a, b) => {
      // Sort by Position (Ascending since P is before Q)
      if (a.position !== b.position) {
        return a.position - b.position;
      }

      // Sort by isActive (Descending since N is before Y)
      if (a.isActive !== b.isActive) {
        return a.isActive === "Y" ? -1 : 1;
      }

      // Sort by isFavourite (Descending since N is before Y)
      if (a.isFavourite !== b.isFavourite) {
        return a.isFavourite === "Y" ? -1 : 1;
      }
      return 0;
    });

    return returnSuccess(200, { data: formatted }, res);
  }
};

exports.update_vehicle = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let order_id = req.body.order_id ? req.body.order_id : "";
  if (!order_id || _.isEmpty(order_id))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let veh_chassis = req.body.veh_chassis ? req.body.veh_chassis : "";
  let veh_engine = req.body.veh_engine ? req.body.veh_engine : "";
  let financed_by = req.body.financed_by ? req.body.financed_by : "";

  let err_ind = false;
  let errors = {};
  if (!veh_chassis || _.isEmpty(veh_chassis)) {
    err_ind = true;
    errors.veh_chassis = "FIELDISREQUIRED";
  }
  if (!veh_engine || _.isEmpty(veh_engine)) {
    err_ind = true;
    errors.veh_engine = "FIELDISREQUIRED";
  }
  if (!financed_by || _.isEmpty(financed_by)) {
    err_ind = true;
    errors.financed_by = "FIELDISREQUIRED";
  }
  if (err_ind) return returnError(req, 400, errors, res);

  // Get Quotation Information
  let quotation_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
  quotation_url = quotation_url.replace("{{incompleteOrderID}}", order_id);
  let quotation = await common
    .getAPI(quotation_url, {}, headers_i2go, req.user.psmbruid, "C")
    .catch((err) => {
      console.log(
        "Get Quotation Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });
  if (!quotation || _.isEmpty(quotation))
    return returnError(req, 500, "NORECORDFOUND", res);

  let vehicle_i2go = quotation.items[0];

  if (!vehicle_i2go) {
    console.log("i2go item Not Found")
    return returnError(req, 500, "NORECORDFOUND", res);
  }
  let body = vehicle_i2go.attributes;
  let body_chassis = await getVehicle_field(body, "chassis_number", false);
  let body_engine = await getVehicle_field(body, "engine_number", false);
  let body_financed = await getVehicle_field(body, "financed_by", false);
  let vehicle_name = await getVehicle_field(body, "app_vehicle", false);

  let vehicle = await psmbrveh.findOne({
    where: {
      psvehnme: vehicle_name
    }, raw: true
  });
  if (!vehicle) {
    console.log("Member Vehicle Not Found?");
    return returnError(req, 500, "NORECORDFOUND", res);
  }

  // Format Vehicle Body
  if (veh_chassis && !_.isEmpty(veh_chassis) && veh_chassis != body_chassis) {
    body = await updVehicle_field(
      body,
      "chassis_number",
      "Chassis Number",
      veh_chassis,
      veh_chassis
    );
  }

  if (veh_engine && !_.isEmpty(veh_engine) && veh_engine != body_engine) {
    body = await updVehicle_field(
      body,
      "engine_number",
      "Engine Number",
      veh_engine,
      veh_engine
    );
  }

  if (financed_by && !_.isEmpty(financed_by) && financed_by != body_financed) {
    body = await updVehicle_field(
      body,
      "financed_by",
      "Financed By",
      financed_by,
      financed_by
    );
  }

  // Format Patch Vehicle Path
  let patch_vehicle_path =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
  patch_vehicle_path = patch_vehicle_path.replace(
    "{{vehicle}}",
    vehicle_i2go.self.id
  );

  // Trigger Patch Vehicle
  await common
    .postAPI(
      patch_vehicle_path,
      { attributes: body },
      headers_i2go,
      req.user.psmbruid,
      "C",
      "A"
    )
    .catch((err) => {
      console.log(
        "Patch Vehicle Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });

  let update_vehicle_option = {};
  if (veh_chassis && !_.isEmpty(veh_chassis)) update_vehicle_option.psvehchs = veh_chassis;

  await psmbrveh.update(update_vehicle_option, {
    where: {
      id: vehicle.id
    }
  });

  return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
}

exports.update_vehicle_additional = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let order_id = req.body.order_id ? req.body.order_id : "";
  if (!order_id || _.isEmpty(order_id))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let sum_insured = req.body.sum_insured ? req.body.sum_insured : 0;
  let veh_make = req.body.veh_make ? req.body.veh_make : "";
  let veh_model = req.body.veh_model ? req.body.veh_model : "";
  let veh_variant = req.body.veh_variant ? req.body.veh_variant : "";
  let veh_year = req.body.veh_year ? req.body.veh_year : 0;
  let veh_postcode = req.body.veh_postcode ? req.body.veh_postcode : "";
  let veh_seat = req.body.veh_seat ? req.body.veh_seat : 0;
  let veh_from_date = req.body.veh_from_date ? req.body.veh_from_date : "";
  let veh_nvic = req.body.veh_nvic ? req.body.veh_nvic : "";
  let veh_to_date = req.body.veh_to_date ? req.body.veh_to_date : "";

  // Get Quotation Information
  let quotation_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
  quotation_url = quotation_url.replace("{{incompleteOrderID}}", order_id);
  let quotation = await common
    .getAPI(quotation_url, {}, headers_i2go, req.user.psmbruid, "C")
    .catch((err) => {
      console.log(
        "Get Quotation Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });
  if (!quotation || _.isEmpty(quotation))
    return returnError(req, 500, "NORECORDFOUND", res);

  let vehicle_i2go = quotation.items[0];

  if (!vehicle_i2go) {
    console.log("i2go item Not Found")
    return returnError(req, 500, "NORECORDFOUND", res);
  }
  let body = vehicle_i2go.attributes;
  let vehicle_name = await getVehicle_field(body, "app_vehicle", false);
  let body_sum_insured = await getVehicle_field(body, "sum_insured_adjusted", false);
  let body_make = await getVehicle_field(body, "make", false);
  let body_model = await getVehicle_field(body, "model", false);
  let body_variant = await getVehicle_field(body, "variant", false);
  let body_year = await getVehicle_field(body, "year_of_manufacture", false);
  let body_postcode = await getVehicle_field(body, "vehicle_used_location_postcode", false);
  let body_seat = await getVehicle_field(body, "seat_capacity", false);
  // let body_nvic = await getVehicle_field(body, "ism_nvic", false);
  let body_from_date = quotation.startDate;
  let re_rate_ind = false;

  let vehicle = await psmbrveh.findOne({
    where: {
      psvehnme: vehicle_name
    }, raw: true
  });
  if (!vehicle) {
    console.log("Member Vehicle Not Found?");
    return returnError(req, 500, "NORECORDFOUND", res);
  }

  // Check Update Vehicle Related Field
  let update_description = false;
  if (sum_insured && sum_insured > 0 && sum_insured != body_sum_insured) {
    re_rate_ind = true;
    body = await updVehicle_field(
      body,
      "sum_insured_adjusted",
      "Sum Insured Adjusted",
      parseFloat(sum_insured),
      sum_insured
    );
  }

  if (veh_make && !_.isEmpty(veh_make) && veh_make != body_make) {
    body = await updVehicle_field(
      body,
      "make",
      "Make",
      veh_make,
      veh_make
    );
  }

  if (veh_model && !_.isEmpty(veh_model) && veh_model != body_model) {
    body = await updVehicle_field(
      body,
      "model",
      "Model",
      veh_model,
      veh_model
    );
  }

  if (veh_variant && !_.isEmpty(veh_variant) && veh_variant != body_variant) {
    body = await updVehicle_field(
      body,
      "variant",
      "Variant",
      veh_variant,
      veh_variant
    );
    update_description = true;
  }

  if (update_description) {
    re_rate_ind = true;
    if (!veh_nvic || _.isEmpty(veh_nvic)) {
      return returnError(req, 400, { veh_nvic: "FIELDISREQUIRED" }, res);
    }

    body = await updVehicle_field(
      body,
      "model_description",
      "Model Description",
      veh_variant,
      veh_variant
    );

    body = await updVehicle_field(
      body,
      "ism_nvic",
      "ISM NVIC",
      veh_nvic,
      veh_nvic
    );

    // Get Vehicle CC
    let get_details_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_style.url;
    get_details_url = get_details_url.replace("{{nvic}}", veh_nvic);
    let veh_data = await common.getAPI(get_details_url, {}, headers_i2go, req.user.psmbruid, "C").catch(err => {
      console.log("Get Vehicle CC Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
      error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
      return "";
    });

    if (veh_data && !_.isEmpty(veh_data)) {
      veh_style = veh_data[0].extraData.style;
      veh_style = await body_mapping(veh_style);

      body = await updVehicle_field(
        body,
        "cubic_capacity",
        "Unit of Measure (Cubic Capacity)",
        veh_data[0].extraData.cc,
        veh_data[0].extraData.cc
      );

      body = await updVehicle_field(
        body,
        "body_type",
        "Body Type",
        veh_data[0].extraData.bodyTypeGroup,
        veh_data[0].extraData.bodyTypeGroup
      );
    } else return returnError(req, 400, { veh_nvic: "INVALIDDATAVALUE" }, res);
  }

  if (veh_year && veh_year != 0 && veh_year != body_year) {
    body = await updVehicle_field(
      body,
      "year_of_manufacture",
      "Year of Manufacture",
      veh_year,
      veh_year
    );
  }

  if (veh_postcode && !_.isEmpty(veh_postcode) && veh_postcode != body_postcode) {
    body = await updVehicle_field(
      body,
      "vehicle_used_location_postcode",
      "Vehicle Used Location Postcode",
      veh_postcode,
      veh_postcode
    );
  }

  if (veh_seat && !_.isEmpty(veh_seat) && veh_seat != body_seat) {
    body = await updVehicle_field(
      body,
      "seat_capacity",
      "Seat Capacity",
      veh_seat,
      veh_seat
    );
  }

  // Format Patch Vehicle Path
  let patch_vehicle_path =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
  patch_vehicle_path = patch_vehicle_path.replace(
    "{{vehicle}}",
    vehicle_i2go.self.id
  );

  // Trigger Patch Vehicle
  await common
    .postAPI(
      patch_vehicle_path,
      { attributes: body },
      headers_i2go,
      req.user.psmbruid,
      "C",
      "A"
    )
    .catch((err) => {
      console.log(
        "Patch Vehicle Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });

  let update_vehicle_option = {};
  // if (veh_chassis && !_.isEmpty(veh_chassis)) update_vehicle_option.psvehchs = veh_chassis;

  if (veh_from_date && !_.isEmpty('' + veh_from_date)) {
    if (!veh_to_date && _.isEmpty('' + veh_to_date)) {
      return returnError(req, 400, { veh_to_date: "FIELDISREQUIRED" }, res);
    }

    // Check If need to Update Quotation
    let from = new Date(veh_from_date);
    from.setHours(0, 0, 0, 0);
    let body_from = new Date(body_from_date);
    body_from.setHours(0, 0, 0, 0);

    let to = new Date(veh_to_date);
    if (from.getTime() != body_from.getTime()) {
      re_rate_ind = true;
      // Patch Order
      let patch_order_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_incomplete_patch.url;
      patch_order_url = patch_order_url.replace("{{incompleteOrderID}}", order_id);

      let patch_order = await common.postAPI(patch_order_url,
        {
          startDate: from.getFullYear() + "-" + _.padStart(from.getMonth() + 1, 2, '0') + "-" + _.padStart(from.getDate(), 2, '0'),
          endDate: to.getFullYear() + "-" + _.padStart(to.getMonth() + 1, 2, '0') + "-" + _.padStart(to.getDate(), 2, '0'),
        },
        headers_i2go, req.user.psmbruid, "C", "A").catch(err => {
          console.log("Patch Incomplete Order Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
          return false;
        });
      if (!patch_order) return returnError(req, 500, "UNEXPECTEDERROR", res);
    }
  }

  if (re_rate_ind) {
    let rate_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_incomplete_rate.url;
    rate_path = rate_path.replace("{{incompleteOrderID}}", order_id);
    await common.postAPI(rate_path, {
      "checkBusinessRules": false,
      "createNewVersion": false,
      "endorsementNote": false,
      "isMta": false,
      "saveToDb": true,
      "step": 0,
    }, headers_i2go, "C", req.user.psmbruid, "U").then(async () => { });
  }
  await psmbrveh.update(update_vehicle_option, {
    where: {
      id: vehicle.id
    }
  });

  return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
}

exports.update_additional = async (req, res) => {
  let order_id = req.body.order_id ? req.body.order_id : "";
  if (!order_id || _.isEmpty(order_id))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);
  let plan = req.body.plan ? req.body.plan : "";
  if (!plan || _.isEmpty(plan))
    return returnError(req, 500, "PLANISREQUIRED", res);
  else if (plan != "M" && plan != "Y")
    return returnError(req, 500, "INVALIDPLAN", res);

  let auto_debit = req.body.auto_debit ? req.body.auto_debit : "N";
  if (auto_debit != "N" && auto_debit != "Y")
    return returnError(req, 400, { auto_debit: "INVALIDDATAVALUE" }, res);

  let auto_renewal = req.body.auto_renewal ? req.body.auto_renewal : "N";
  if (auto_renewal != "N" && auto_renewal != "Y")
    return returnError(req, 400, { auto_renewal: "INVALIDDATAVALUE" }, res);

  let utilize_credit = req.body.utilize_credit ? req.body.utilize_credit : "N";
  if (utilize_credit != "N" && utilize_credit != "Y")
    return returnError(req, 400, { utilize_credit: "INVALIDDATAVALUE" }, res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let quotation_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
  quotation_url = quotation_url.replace("{{incompleteOrderID}}", order_id);
  let quotation = await common
    .getAPI(quotation_url, {}, headers_i2go, req.user.psmbruid, "C")
    .catch((err) => {
      console.log(
        "Get Quotation Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });
  if (!quotation || _.isEmpty(quotation))
    return returnError(req, 500, "NORECORDFOUND", res);
  let vehicle_i2go = quotation.items[0];
  let body = vehicle_i2go.attributes;

  // Format Additional Perils
  let additional_items = await additional_perils(
    headers_i2go,
    req.user.psusrunm,
    false,
    true
  ).catch((err) => {
    console.log(
      "Create Vehicle Get Additional Perils Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });

  if (additional_items && !_.isEmpty(additional_items)) {
    // Add Additional Perils into Patch Body
    for (var i = 0; i < additional_items.length; i++) {
      let obj = additional_items[i];
      if (obj.key == "guaranteed_asset_protection") {
        // Check User Option
        let option_gap = req.body.guaranteed_asset_protection;
        let option_coverage = parseInt(req.body.gap_coverage);
        let option_sum_insured = parseFloat(req.body.gap_sum_insured);

        if (option_gap == "Y") {
          body = await updVehicle_field(body, obj.key, obj.name, true, "Yes");
          body = await updVehicle_field(
            body,
            "gap_coverage",
            "Gap Coverage",
            option_coverage,
            option_coverage
          );
          body = await updVehicle_field(
            body,
            "original_vehicle_selling_price",
            "Original Vehicle Selling Price",
            option_sum_insured,
            option_sum_insured
          );
        } else {
          body = await updVehicle_field(body, obj.key, obj.name, false, "no");
          body = await updVehicle_field(
            body,
            "gap_coverage",
            "Gap Coverage",
            0,
            "0"
          );
          body = await updVehicle_field(
            body,
            "original_vehicle_selling_price",
            "Original Vehicle Selling Price",
            0,
            "0"
          );
        }
      } else if (obj.key == "windscreen") {
        let option = req.body.windscreen;
        let option_sum_insured = req.body.windscreen_sum_insured;
        if (option == "Y") {
          body = await updVehicle_field(body, obj.key, obj.name, true, "Yes");
          body = await updVehicle_field(
            body,
            "windscreen_sum_insured",
            "windscreen_sum_insured",
            parseFloat(option_sum_insured),
            option_sum_insured
          );
        } else {
          body = await updVehicle_field(body, obj.key, obj.name, false, "No");
          body = await updVehicle_field(
            body,
            "windscreen_sum_insured",
            "windscreen_sum_insured",
            0,
            "0"
          );
        }
      } else {
        // Check User Option
        let option = req.body[obj.key];
        if (option == "Y")
          body = await updVehicle_field(body, obj.key, obj.name, true, "Yes");
        else
          body = await updVehicle_field(body, obj.key, obj.name, false, "No");
      }
    }
  }

  if (!req.body.road_tax && _.isEmpty(req.body.road_tax))
    return returnError(req, 400, { road_tax: "FIELDISREQUIRED" }, res);
  else if (req.body.road_tax != "Y" && req.body.road_tax != "N")
    return returnError(req, 400, { road_tax: "FIELDISREQUIRED" }, res);

  if (req.body.road_tax == "Y") {
    if (!req.body.road_tax_month || _.isEmpty('' + req.body.road_tax_month))
      return returnError(req, 400, { road_tax_month: "FIELDISREQUIRED" }, res);
    else if (
      req.body.road_tax_month != "12" &&
      req.body.road_tax_month != 12 &&
      req.body.road_tax_month != "6" &&
      req.body.road_tax_month != 6
    )
      return returnError(req, 400, { road_tax_month: "INVALIDDATAVALUE" }, res);

    // Update Road Tax
    if (req.body.road_tax_month == 12 || req.body.road_tax_month == "12") {
      body = await updVehicle_field(
        body,
        "road_tax_six_months",
        "Road Tax (6 months)",
        false,
        "No"
      );
      body = await updVehicle_field(
        body,
        "road_tax_one_year",
        "Road Tax (1 year)",
        true,
        "Yes"
      );
    } else {
      body = await updVehicle_field(
        body,
        "road_tax_six_months",
        "Road Tax (6 months)",
        true,
        "Yes"
      );
      body = await updVehicle_field(
        body,
        "road_tax_one_year",
        "Road Tax (1 year)",
        false,
        "No"
      );
    }

    // Update Road Tax Addresses
    let formatted_address = req.body.addr_line1;
    if (req.body.addr_line2 && !_.isEmpty(req.body.addr_line2)) formatted_address = formatted_address + " " + req.body.addr_line2;
    if (req.body.addr_state && !_.isEmpty('' + req.body.addr_state)) formatted_address = formatted_address + " " + req.body.addr_state;
    if (req.body.city && !_.isEmpty('' + req.body.city)) formatted_address = formatted_address + " " + req.body.city;
    if (req.body.postal_code && !_.isEmpty('' + req.body.postal_code)) formatted_address = formatted_address + " " + req.body.postal_code;

    body = await updVehicle_field(body, "road_tax_address", "Road Tax Address", {
      line1: req.body.addr_line1,
      line2: req.body.addr_line2 ? req.body.addr_line2 : "",
      state: req.body.addr_state ? req.body.addr_state : "",
      city: req.body.addr_city ? req.body.addr_city : "",
      country: req.body.addr_country ? req.body.addr_country : "",
      postal_code: req.body.addr_postal_code ? req.body.addr_postal_code : ""
    }, formatted_address);

  } else {
    body = await updVehicle_field(
      body,
      "road_tax_six_months",
      "Road Tax (6 months)",
      false,
      "No"
    );
    body = await updVehicle_field(
      body,
      "road_tax_one_year",
      "Road Tax (1 year)",
      false,
      "No"
    );
  }

  // Trigger Patch Vehicle
  let patch_vehicle_path =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
  patch_vehicle_path = patch_vehicle_path.replace(
    "{{vehicle}}",
    vehicle_i2go.self.id
  );

  await common
    .postAPI(
      patch_vehicle_path,
      { attributes: body },
      headers_i2go,
      req.user.psmbruid,
      "C",
      "A"
    )
    .catch((err) => {
      console.log(
        "Patch Vehicle Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });

  // Check Payment Scheme
  if (plan == "Y") plan = "Yearly";
  else if (plan == "M") plan = "Monthly";

  let recurring = false;
  //await getVehicle_field(quotation.attributes ?)
  if (quotation.attributes && quotation.attributes.length > 0) {
    recurring = await getVehicle_field(quotation.attributes, "auto_debit", false);
    if (!recurring || _.isEmpty('' + recurring)) recurring = false;
  }
  if (recurring) recurring = "Y";
  else recurring = "N";

  let auto_renew = false;
  //await getVehicle_field(quotation.attributes ?)
  if (quotation.attributes && quotation.attributes.length > 0) {
    auto_renew = await getVehicle_field(quotation.attributes, "auto_renewal", false);
    if (!auto_renew || _.isEmpty('' + auto_renew)) auto_renew = false;
  }
  if (auto_renew) auto_renew = "Y";
  else auto_renew = "N";

  let use_credit = false;
  if (quotation.attributes && quotation.attributes.length > 0) {
    use_credit = await getVehicle_field(quotation.attributes, "utilize_credit", false);
    if (!use_credit || _.isEmpty('' + use_credit)) use_credit = false;
  }
  if (use_credit) use_credit = "Y";
  else use_credit = "N";

  if (quotation.paymentScheme != plan || recurring != auto_debit || auto_renew != auto_renewal || use_credit != utilize_credit) {
    // Trigger Patch Incomplete Order
    let patch_order_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_incomplete_patch.url;
    patch_order_url = patch_order_url.replace(
      "{{incompleteOrderID}}",
      order_id
    );
    let option = {};

    if (quotation.paymentScheme != plan) {
      option.paymentScheme = plan,
        option.recurrenceScheme = plan
    }

    if (recurring != auto_debit || auto_renew != auto_renewal || use_credit != utilize_credit) {
      option.attributes = [
        {
          "key": "auto_debit",
          "value": auto_debit == 'Y' ? true : false,
          "key_display": "Auto Debit",
          "value_display": auto_debit == 'Y' ? "Yes" : "No"
        },
        {
          "key": "auto_renewal",
          "value": auto_renewal == 'Y' ? true : false,
          "key_display": "Next Cycle Auto Renewal",
          "value_display": auto_renewal == 'Y' ? "Yes" : "No"
        },
        {
          "key": "utilize_credit",
          "value": utilize_credit == 'Y' ? true : false,
          "key_display": "Utilize Credits",
          "value_display": utilize_credit == 'Y' ? "Yes" : "No"
        },
      ]
    }

    let patch_order = await common
      .postAPI(
        patch_order_url,
        option,
        headers_i2go,
        req.user.psmbruid,
        "C",
        "A"
      )
      .catch((err) => {
        console.log(
          "Patch Incomplete Order Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return false;
      });
    if (!patch_order) return returnError(req, 500, "UNEXPECTEDERROR", res);
  }

  // Trigger Patch Rate API
  let rate_path =
    process.env.I2GO_BASE_URL + i2goConfig.i2go_incomplete_rate.url;
  rate_path = rate_path.replace("{{incompleteOrderID}}", order_id);
  await common
    .postAPI(
      rate_path,
      {
        checkBusinessRules: true,
        createNewVersion: false,
        endorsementNote: false,
        isMta: false,
        saveToDb: true,
        step: 0,
      },
      headers_i2go,
      "C",
      req.user.psmbruid,
      "U"
    )
    .then(async () => {
      return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    })
    .catch((err) => {
      // console.log("Rate incomplete order error", err);
      console.log(
        "Rate incomplete order error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

exports.view_vehicle = async (req, res) => {
  let version_id = req.query.version_id ? req.query.version_id : "";
  let order_id = req.query.order_id ? req.query.order_id : "";

  if (!version_id || _.isEmpty(version_id)) {
    if (!order_id || _.isEmpty(order_id)) {
      return returnError(req, 500, "RECORDIDISREQUIRED", res);
    }
  }

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let quotation = "";
  let quotation_start = "";
  let quotation_end = "";
  let quotation_vehicle = "";
  if (!version_id) {
    // Get Policy Version by Quotation
    let quotation_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
    quotation_url = quotation_url.replace("{{incompleteOrderID}}", order_id);
    quotation = await common
      .getAPI(quotation_url, {}, headers_i2go, req.user.psmbruid, "C", true)
      .catch((err) => {
        console.log(
          "Get Quotation Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });
    if (!quotation || _.isEmpty(quotation))
      return returnError(req, 500, "NORECORDFOUND", res);
    else {
      version_id = quotation.policyVersion.id;
      quotation_vehicle = quotation.items[0];
      quotation_start = quotation.startDate;
      quotation_end = quotation.endDate;
    }
  }

  // Get Policy Information
  let policy_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
  policy_url = policy_url.replace("{{versionID}}", version_id);
  // policy_url = policy_url.replace("?expand=policy", "");

  let policy = await common
    .getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C", true)
    .catch((err) => {
      console.log(
        "Get Policy Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });
  if (!policy) return returnError(req, 500, "NORECORDFOUND", res);
  if (!order_id) order_id = policy.incompleteOrder.id;

  if (!quotation_vehicle || _.isEmpty(quotation_vehicle)) {
    // Get Item Information
    let url = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
    url = url.replace("{{vehicle}}", policy.items[0].id);

    quotation_vehicle = await common
      .getAPI(url, {}, headers_i2go, req.user.psusrunm, "C", true).catch((err) => {
        console.log("Get Vehicle Details Error", err);
        return returnError(req, 500, "NORECORDFOUND", res);
      });
  }

  if (quotation_vehicle) {
    let vehicle = await vehicle_mapping(quotation_vehicle.attributes);
    if (member.psmbrfav == version_id) vehicle.favourite = "Y";
    else vehicle.favourite = 'N';

    vehicle.vehicle_id = quotation_vehicle.self.id;
    vehicle.version_id = version_id;
    vehicle.model_description =
      vehicle.veh_make_dsc + " " + vehicle.veh_model_dsc;
    vehicle.vehicle_name = await getVehicle_field(
      quotation_vehicle.attributes,
      "app_vehicle"
    );
    if (quotation && !_.isEmpty(quotation)) {
      vehicle.auto_debit = await getVehicle_field(quotation.attributes, "auto_debit");
    } else vehicle.auto_debit = "N"
    vehicle.sum_insured = await format_decimalToFixed(
      await getVehicle_field(quotation_vehicle.attributes, "sum_insured_adjusted")
    );
    vehicle.purpose_description = await getVehicle_display(
      quotation_vehicle.attributes,
      "reason"
    );
    vehicle.usage_description = await getVehicle_display(
      quotation_vehicle.attributes,
      "type_of_use"
    );
    vehicle.veh_seat = await getVehicle_field(
      quotation_vehicle.attributes,
      "seat_capacity"
    )
    vehicle.veh_postcode = await getVehicle_field(
      quotation_vehicle.attributes,
      "vehicle_used_location_postcode"
    )
    vehicle.veh_ncd = await getVehicle_field(
      quotation_vehicle.attributes,
      "curr_ncd_level"
    )
    // Get Vehicle NCD Percentage
    if (vehicle.veh_ncd > 0) {
      let get_ncd_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_ncd_percentage.url;
      get_ncd_url = get_ncd_url.replace("{{key}}", vehicle.veh_ncd && vehicle.veh_ncd > 5 ? 5 : vehicle.veh_ncd);
      let ncd = await common.getAPI(get_ncd_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
        return "";
      });
      if (ncd && ncd.length > 0 && !_.isEmpty(ncd)) vehicle.veh_ncd = ncd[0].value;
      else vehicle.veh_ncd = 0;
    } else vehicle.veh_ncd = 0;

    vehicle.insured_date = policy.startDate;
    vehicle.expired_date = policy.endDate;
    vehicle.policy_number = policy.policy.number;
    vehicle.status = policy.policy.status == 'Active' ? "C" : "I";
    vehicle.status_desc = policy.policy.status;

    // Get Vehicle Object
    let veh = await psmbrveh.findOne({
      where: {
        psvehnme: vehicle.vehicle_name,
      },
      raw: true,
    });
    if (veh)
      vehicle.nick_name = veh.psvehnnm
        ? veh.psvehnnm
        : vehicle.vehicle_name;
    else {
      vehicle.nick_name = vehicle.vehicle_name;
      veh = {
        psvehfav: "N",
        psvehclr: "BLK",
        psvehact: "Y",
        psvehbtp: "SDN",
      };
    }

    // Get List of Related BPs
    let bps_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_list.url;
    bps_url = bps_url.replace("{{versionID}}", version_id);
    bps_url = bps_url.replace("{{relationID}}", "");

    let bps = await common.getAPI(
      bps_url,
      {},
      headers_i2go,
      req.user.psmbruid,
      "C",
      true
    ).catch((err) => {
      console.log(
        "Get BPs Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return [];
    });

    let bp_arr = [];
    for (var i = 0; i < bps.length; i++) {
      let nickname = await psmbrdnm.findOne({
        where: {
          psmbruid: req.user.psmbruid,
          psmdruid: bps[i].linkedBusinessPartner.self.id
        }, raw: true
      })

      bp_arr.push({
        bp_id: bps[i].linkedBusinessPartner.self.id,
        bp_name: bps[i].linkedBusinessPartner.fullName,
        relationship: bps[i].relationshipType.id,
        nick_name: nickname ? nickname.psmbrnnm : ""
      })
    }

    let get_relationship_types =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
    get_relationship_types = get_relationship_types.replace("{{RELATION}}", "");

    let relationships = await common.getAPI(
      get_relationship_types,
      {},
      headers_i2go,
      req.user.psmbruid,
      "C",
      true
    ).catch((err) => {
      console.log(
        "Get Relationship Type Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return [];
    });
    let type_arr = [];
    for (var i = 0; i < relationships.length; i++) {
      type_arr.push({
        id: relationships[i].self.id,
        type: relationships[i].code,
      });
    }

    let related_bp = bp_arr.map(bp => {
      let matchedItem = type_arr.find(type => type.id === bp.relationship);
      return matchedItem ? { ...bp, ...matchedItem } : bp;
    });

    let purchaser = related_bp.filter(item => item.type === "PURCH");
    purchaser = purchaser.length > 0 ? purchaser[0] : "";
    if (purchaser && !_.isEmpty(purchaser)) {
      vehicle.purchaser_id = purchaser.bp_id;
      vehicle.purchaser_name = purchaser.bp_name;
    } else {
      vehicle.purchaser_id = "";
      vehicle.purchaser_name = "";
    }

    let maindriver = related_bp.filter(item => item.type === "MAINDRV");
    maindriver = maindriver.length > 0 ? maindriver[0] : "";
    if (maindriver && !_.isEmpty(maindriver)) {
      vehicle.maindriver_id = maindriver.bp_id;
      vehicle.maindriver_name = maindriver.nick_name; //maindriver.bp_name;
    } else {
      vehicle.maindriver_id = "";
      vehicle.maindriver_name = "";
    }

    // Get Policy Holder
    let holder_id = policy.policy.holder.id;
    if (holder_id && !_.isEmpty(holder_id)) {
      // Get Policy Holder Information
      let holder_url =
        process.env.I2GO_BASE_URL +
        "" +
        i2goConfig.i2go_driver_detail_specific.url;
      holder_url = holder_url.replace("{{partnerID}}", holder_id);

      let holder = await common
        .getAPI(holder_url, {}, headers_i2go, req.user.psmbruid, "C", true)
        .catch((err) => {
          console.log(
            "Get Holder Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return "";
        });
      if (holder && !_.isEmpty(holder)) {
        vehicle.holder_id = holder_id;
        vehicle.holder_name = holder.fullName;
      } else {
        vehicle.holder_id = holder_id;
        vehicle.holder_name = "";
      }
    } else {
      vehicle.holder_id = holder_id;
      vehicle.holder_name = "";
    }

    vehicle.id = quotation_vehicle.self.id;
    vehicle.createdAt = quotation_vehicle.createdAt;

    // vehicle.favourite = veh.psvehfav;
    vehicle.color = veh.psvehclr;
    vehicle.active = veh.psvehact;
    vehicle.veh_style = veh.psvehbtp;

    // Get Vehicle Image
    let veh_img = await psvehpar.findOne({
      where: {
        psbdytyp: veh.psvehbtp,
        psbdyclr: veh.psvehclr,
      },
      raw: true,
    });
    if (!veh_img) {
      veh_img = await psvehpar.findOne({
        where: {
          psbdytyp: veh.psvehbtp,
          psbdyclr: "BLK",
        },
        raw: true,
      });
    }
    if (veh_img) {
      vehicle.image = veh_img.psdocfnm;
      vehicle.image_url = await file_common.generateS3URL(veh_img.psdocfnm, false).catch(err => { return "" });
      vehicle.color_codes = veh_img.psclrcde.split(",");
      vehicle.color = veh_img.psbdyclr;
    } else vehicle.image = "";

    // Get Vehicle Pricing Information
    //if (policy.recurrenceScheme == "Monthly") {
    let vehicle_pricing = await vehicle_common.get_quotation_pricing(headers_i2go, order_id);
    if (policy.recurrenceScheme == 'Yearly') vehicle_pricing = vehicle_pricing.yearly;
    else vehicle_pricing = vehicle_pricing.monthly;

    if (vehicle_pricing && !_.isEmpty(vehicle_pricing)) {
      let premium = await format_decimalToFixed(
        vehicle_pricing.payable
      );

      vehicle.premium = premium;
      vehicle.payment_mode = policy.recurrenceScheme;
      if (policy.recurrenceScheme == 'Yearly') {
        vehicle.first_payment = await format_decimalToFixed(vehicle_pricing.totalPayable);
        vehicle.payment_balance = "0.00";
        vehicle.next_payment = "";
      } else {
        vehicle.first_payment = await format_decimalToFixed(vehicle_pricing.firstMonth);

        // Get Upcoming Payment
        let upcoming_payment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_upcoming_payment.url;
        upcoming_payment_url = upcoming_payment_url.replace("{{policy_number}}", policy.policy.number);

        let upcoming_payment = await common.getAPI(upcoming_payment_url, {}, headers_i2go, req.user.psmbruid, 'C', true).catch(err => {
          console.log(
            "Get Upcoming Payment Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return "";
        });
        upcoming_payment = upcoming_payment.payments;
        if (upcoming_payment && upcoming_payment.length > 0) {
          upcoming_payment = upcoming_payment[0];
          let remaining_term = parseInt(upcoming_payment.remaining_term);
          let remaining_balance = parseFloat(upcoming_payment.amount) * parseInt(upcoming_payment.remaining_term);

          vehicle.payment_balance = remaining_balance;
          vehicle.next_payment = await common.formatDate(new Date(), '-', "YMD");
          vehicle.terms = _.padStart(12 - remaining_term, 2, '0') + "/12";
        } else {
          vehicle.payment_balance = "0.00";
          vehicle.next_payment = await common.formatDate(new Date(), '-', "YMD");
          vehicle.terms = "01/12";
        }
      }
    } else {
      vehicle.premium = "0.00";
      vehicle.third_party = "0.00";
      vehicle.odft = "0.00";
    }

    // Get Referred Risk
    if (quotation.status == 'Referral' && policy.referral.length > 0) {
      vehicle.referred = true;
      vehicle.referred_reason = policy.referral[0].reason;
    } else {
      vehicle.referred = false;
      vehicle.referred_reason = "";
    }

    // Format Benefits
    let gap = await getVehicle_field(
      quotation_vehicle.attributes,
      "guaranteed_asset_protection"
    );
    let gap_coverage = await getVehicle_field(
      quotation_vehicle.attributes,
      "gap_coverage"
    );
    let gap_sum_insured = await getVehicle_field(
      quotation_vehicle.attributes,
      "original_vehicle_selling_price"
    );
    let windscreen = await getVehicle_field(quotation_vehicle.attributes, "windscreen");
    let windscreen_sum_insured = await getVehicle_field(
      quotation_vehicle.attributes,
      "windscreen_sum_insured"
    );
    let llp = await getVehicle_field(quotation_vehicle.attributes, "llp");
    let special_perils = await getVehicle_field(
      quotation_vehicle.attributes,
      "special_perils"
    );
    let ice = await getVehicle_field(
      quotation_vehicle.attributes,
      "ice_bundled_benefits"
    );
    let motorist_personal_accident = await getVehicle_field(
      quotation_vehicle.attributes,
      "motorist_personal_accident"
    );
    let rsa_unlimited = await getVehicle_field(
      quotation_vehicle.attributes,
      "roadside_assistance_unlimited"
    );
    let srnc_commotion = await getVehicle_field(
      quotation_vehicle.attributes,
      "strikes_riots_and_civil_commotion"
    );
    let sm_roadTax = await getVehicle_field(
      quotation_vehicle.attributes,
      "road_tax_six_months"
    );
    let oy_roadTax = await getVehicle_field(
      quotation_vehicle.attributes,
      "road_tax_one_year"
    );

    let policy_benefits = {};

    if (ice) policy_benefits.ice_bundled_benefits = "PER SCHEDULE";
    else policy_benefits.ice_bundled_benefits = "";
    if (windscreen) policy_benefits.windscreen = await format_decimalToFixed(windscreen_sum_insured);
    else policy_benefits.windscreen = "0.00";
    if (special_perils) policy_benefits.special_perils = vehicle.sum_insured;
    if (gap) policy_benefits.gap_sum_insured = await format_decimalToFixed(gap_sum_insured);
    if (rsa_unlimited) policy_benefits.roadside_assistance_unlimited = "UNLIMITED";
    if (motorist_personal_accident) policy_benefits.motorist_personal_accident = await format_decimalToFixed(20000);
    if (llp) policy_benefits.llp = "PER SCHEDULE";
    if (sm_roadTax || oy_roadTax) {
      policy_benefits.road_tax = "Y";
      policy_benefits.road_tax_month = sm_roadTax ? "6" : "12"
    }


    let benefits = {
      guaranteed_asset_protection: gap == true ? "Y" : "N",
      gap_coverage:
        gap == true ? await format_decimalToFixed(gap_coverage) : "0.00",
      gap_sum_insured:
        gap == true ? await format_decimalToFixed(gap_sum_insured) : "0.00",
      windscreen: windscreen == true ? "Y" : "N",
      windscreen_sum_insured:
        windscreen == true
          ? await format_decimalToFixed(windscreen_sum_insured)
          : "0.00",
      llp: llp == true ? "Y" : "N",
      special_perils: special_perils == true ? "Y" : "N",
      ice_bundled_benefits: ice == true ? "Y" : "N",
      motorist_personal_accident:
        motorist_personal_accident == true ? "Y" : "N",
      roadside_assistance_unlimited: rsa_unlimited == true ? "Y" : "N",
      strikes_riots_and_civil_commotion: srnc_commotion == true ? "Y" : "N",
      road_tax: sm_roadTax == true || oy_roadTax == true ? "Y" : "N",
      road_tax_month:
        sm_roadTax == true || oy_roadTax == true
          ? oy_roadTax == true
            ? "12"
            : "6"
          : "0",
    };

    vehicle.benefits = benefits;
    vehicle.policy_benefits = policy_benefits;

    vehicle.order_id = order_id && !_.isEmpty(order_id) ? order_id : policy.incompleteOrder.id;

    if (quotation_start && !_.isEmpty(quotation_start)) {
      vehicle.veh_from_date = quotation_start;
      vehicle.veh_to_date = quotation_end;
    } else {
      vehicle.veh_from_date = vehicle.insured_date;
      vehicle.veh_to_date = vehicle.expired_date;
    }

    // Check Claim Status
    let claims = await claim_common.checkClaim(member.psmbruid, version_id, headers_i2go).catch(err => {
      return false;
    });

    if (claims) vehicle.claims = claims && claims.claimStatusHistory ? claims.claimStatusHistory : [];
    else vehicle.claims = [];

    return returnSuccess(200, vehicle, res);
  } else return returnError(req, 500, "NORECORDFOUND", res);
};

exports.view_vehicle_backup = async (req, res) => {
  let id = req.query.id ? req.query.id : [];

  if (!id || _.isEmpty(id) || id.length < 1) {
    return returnError(req, 500, "RECORDIDISREQUIRED", res);
  }

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let policies = [];
  for (var i = 0; i < id.length; i++) {
    let obj = id[i];

    let quotation_start = "";
    let quotation_end = "";
    let version_id = obj.version_id;
    let order_id = obj.order_id;
    if ((!version_id || _.isEmpty('' + version_id)) && (!order_id || _.isEmpty('' + order_id))) continue;

    if (!version_id || _.isEmpty('' + version_id)) {
      // Get Policy Version by Quotation
      let quotation_url =
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
      quotation_url = quotation_url.replace("{{incompleteOrderID}}", order_id);
      let quotation = await common
        .getAPI(quotation_url, {}, headers_i2go, req.user.psmbruid, "C", true)
        .catch((err) => {
          console.log(
            "Get Quotation Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return "";
        });
      if (!quotation || _.isEmpty(quotation)) continue;
      else {
        version_id = quotation.policyVersion.id;
      }
    } else version_id = obj.version_id;

    // Get Policy Information
    let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, true, true, req.user.psmbruid).catch(err => {
      return "";
    });

    if (!policy_information || _.isEmpty(policy_information)) continue;

    let policy = policy_information.policy;
    let quotation = policy_information.order;
    let vehicle_obj = policy_information.vehicle;

    if (!policy) continue;
    if (!order_id) order_id = quotation.self.id;

    if (vehicle_obj) {
      let vehicle = await vehicle_mapping(vehicle_obj.attributes);
      if (member.psmbrfav == version_id) vehicle.favourite = "Y";
      else vehicle.favourite = 'N';

      vehicle.vehicle_id = vehicle_obj.self.id;
      vehicle.version_id = version_id;
      vehicle.model_description =
        vehicle.veh_make_dsc + " " + vehicle.veh_model_dsc;
      vehicle.vehicle_name = await getVehicle_field(
        vehicle_obj.attributes,
        "app_vehicle"
      );
      if (quotation && !_.isEmpty(quotation)) {
        vehicle.auto_debit = await getVehicle_field(quotation.attributes, "auto_debit");
      } else vehicle.auto_debit = "N"
      vehicle.sum_insured = await format_decimalToFixed(
        await getVehicle_field(vehicle_obj.attributes, "sum_insured_adjusted")
      );
      vehicle.purpose_description = await getVehicle_display(
        vehicle_obj.attributes,
        "reason"
      );
      vehicle.usage_description = await getVehicle_display(
        vehicle_obj.attributes,
        "type_of_use"
      );
      vehicle.veh_seat = await getVehicle_field(
        vehicle_obj.attributes,
        "seat_capacity"
      )
      vehicle.veh_postcode = await getVehicle_field(
        vehicle_obj.attributes,
        "vehicle_used_location_postcode"
      )
      vehicle.veh_ncd = await getVehicle_field(
        vehicle_obj.attributes,
        "curr_ncd_level"
      )
      // Get Vehicle NCD Percentage
      if (vehicle.veh_ncd > 0) {
        let get_ncd_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_ncd_percentage.url;
        get_ncd_url = get_ncd_url.replace("{{key}}", vehicle.veh_ncd && vehicle.veh_ncd > 5 ? 5 : vehicle.veh_ncd);
        let ncd = await common.getAPI(get_ncd_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
          return "";
        });
        if (ncd && ncd.length > 0 && !_.isEmpty(ncd)) vehicle.veh_ncd = ncd[0].value;
        else vehicle.veh_ncd = 0;
      } else vehicle.veh_ncd = 0;

      vehicle.insured_date = policy_information.startDate;
      vehicle.expired_date = policy_information.endDate;
      vehicle.policy_number = policy.number;
      vehicle.status = policy.status == 'Active' ? "C" : "I";
      vehicle.status_desc = policy.status;

      // Get Vehicle Object
      let veh = await psmbrveh.findOne({
        where: {
          psvehnme: vehicle.vehicle_name,
        },
        raw: true,
      });
      if (veh)
        vehicle.nick_name = veh.psvehnnm
          ? veh.psvehnnm
          : vehicle.vehicle_name;
      else {
        vehicle.nick_name = vehicle.vehicle_name;
        veh = {
          psvehfav: "N",
          psvehclr: "BLK",
          psvehact: "Y",
          psvehbtp: "SDN",
        };
      }

      // Get List of Related BPs
      let bps_url =
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_list.url;
      bps_url = bps_url.replace("{{versionID}}", version_id);
      bps_url = bps_url.replace("{{relationID}}", "");

      let bps = await common.getAPI(
        bps_url,
        {},
        headers_i2go,
        req.user.psmbruid,
        "C",
        true
      ).catch((err) => {
        console.log(
          "Get BPs Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return [];
      });

      let bp_arr = [];
      for (var j = 0; j < bps.length; j++) {
        let nickname = await psmbrdnm.findOne({
          where: {
            psmbruid: req.user.psmbruid,
            psmdruid: bps[j].linkedBusinessPartner.self.id
          }, raw: true
        })

        bp_arr.push({
          bp_id: bps[j].linkedBusinessPartner.self.id,
          bp_name: bps[j].linkedBusinessPartner.fullName,
          relationship: bps[j].relationshipType.id,
          nick_name: nickname ? nickname.psmbrnnm : ""
        })
      }

      let get_relationship_types =
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
      get_relationship_types = get_relationship_types.replace("{{RELATION}}", "");

      let relationships = await common.getAPI(
        get_relationship_types,
        {},
        headers_i2go,
        req.user.psmbruid,
        "C",
        true
      ).catch((err) => {
        console.log(
          "Get Relationship Type Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return [];
      });
      let type_arr = [];
      for (var j = 0; j < relationships.length; j++) {
        type_arr.push({
          id: relationships[j].self.id,
          type: relationships[j].code,
        });
      }

      let related_bp = bp_arr.map(bp => {
        let matchedItem = type_arr.find(type => type.id === bp.relationship);
        return matchedItem ? { ...bp, ...matchedItem } : bp;
      });

      let purchaser = related_bp.filter(item => item.type === "PURCH");
      purchaser = purchaser.length > 0 ? purchaser[0] : "";
      if (purchaser && !_.isEmpty(purchaser)) {
        vehicle.purchaser_id = purchaser.bp_id;
        vehicle.purchaser_name = purchaser.bp_name;
      } else {
        vehicle.purchaser_id = "";
        vehicle.purchaser_name = "";
      }

      let maindriver = related_bp.filter(item => item.type === "MAINDRV");
      maindriver = maindriver.length > 0 ? maindriver[0] : "";
      if (maindriver && !_.isEmpty(maindriver)) {
        vehicle.maindriver_id = maindriver.bp_id;
        vehicle.maindriver_name = maindriver.nick_name; //maindriver.bp_name;
      } else {
        vehicle.maindriver_id = "";
        vehicle.maindriver_name = "";
      }

      // Get Policy Holder
      let holder_id = policy.holder.id;
      if (holder_id && !_.isEmpty(holder_id)) {
        // Get Policy Holder Information
        let holder_url =
          process.env.I2GO_BASE_URL +
          "" +
          i2goConfig.i2go_driver_detail_specific.url;
        holder_url = holder_url.replace("{{partnerID}}", holder_id);

        let holder = await common
          .getAPI(holder_url, {}, headers_i2go, req.user.psmbruid, "C", true)
          .catch((err) => {
            console.log(
              "Get Holder Error",
              err && err.response
                ? err.response.data
                  ? err.response.data
                  : err.response
                : err
            );
            return "";
          });
        if (holder && !_.isEmpty(holder)) {
          vehicle.holder_id = holder_id;
          vehicle.holder_name = holder.fullName;
        } else {
          vehicle.holder_id = holder_id;
          vehicle.holder_name = "";
        }
      } else {
        vehicle.holder_id = holder_id;
        vehicle.holder_name = "";
      }

      vehicle.id = vehicle_obj.self.id;
      vehicle.createdAt = vehicle_obj.createdAt;

      // vehicle.favourite = veh.psvehfav;
      vehicle.color = veh.psvehclr;
      vehicle.active = veh.psvehact;
      vehicle.veh_style = veh.psvehbtp;

      // Get Vehicle Image
      let veh_img = await psvehpar.findOne({
        where: {
          psbdytyp: veh.psvehbtp,
          psbdyclr: veh.psvehclr,
        },
        raw: true,
      });
      if (!veh_img) {
        veh_img = await psvehpar.findOne({
          where: {
            psbdytyp: veh.psvehbtp,
            psbdyclr: "BLK",
          },
          raw: true,
        });
      }
      if (veh_img) {
        vehicle.image = veh_img.psdocfnm;
        vehicle.image_url = await file_common.generateS3URL(veh_img.psdocfnm, false).catch(err => { return "" });
        vehicle.color_codes = veh_img.psclrcde.split(",");
        vehicle.color = veh_img.psbdyclr;
      } else vehicle.image = "";

      // Get Vehicle Pricing Information
      //if (policy.recurrenceScheme == "Monthly") {
      let vehicle_pricing = await vehicle_common.get_quotation_pricing(headers_i2go, order_id);
      if (policy.recurrenceScheme == 'Yearly') vehicle_pricing = vehicle_pricing.yearly;
      else vehicle_pricing = vehicle_pricing.monthly;

      if (vehicle_pricing && !_.isEmpty(vehicle_pricing)) {
        let premium = await format_decimalToFixed(
          vehicle_pricing.payable
        );

        vehicle.premium = premium;
        vehicle.payment_mode = policy.recurrenceScheme;
        if (policy.recurrenceScheme == 'Yearly') {
          vehicle.first_payment = await format_decimalToFixed(vehicle_pricing.totalPayable);
          vehicle.payment_balance = "0.00";
          vehicle.next_payment = "";
        } else {
          vehicle.first_payment = await format_decimalToFixed(vehicle_pricing.firstMonth);

          // Get Upcoming Payment
          let upcoming_payment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_upcoming_payment.url;
          upcoming_payment_url = upcoming_payment_url.replace("{{user}}", member.psmbrpid);

          let upcoming_payment = await common.getAPI(upcoming_payment_url, {}, headers_i2go, req.user.psmbruid, 'C', true).catch(err => {
            console.log(
              "Get Upcoming Payment Error",
              err && err.response
                ? err.response.data
                  ? err.response.data
                  : err.response
                : err
            );
            return "";
          });
          upcoming_payment = upcoming_payment.payments;
          if (upcoming_payment && upcoming_payment.length > 0) {
            upcoming_payment = upcoming_payment[0];
            let remaining_term = parseInt(upcoming_payment.remaining_term);
            let remaining_balance = parseFloat(upcoming_payment.amount) * parseInt(upcoming_payment.remaining_term);

            vehicle.payment_balance = remaining_balance;
            vehicle.next_payment = await common.formatDate(new Date(), '-', "YMD");
            vehicle.terms = _.padStart(12 - remaining_term, 2, '0') + "/12";
          } else {
            vehicle.payment_balance = "0.00";
            vehicle.next_payment = await common.formatDate(new Date(), '-', "YMD");
            vehicle.terms = "01/12";
          }
        }
      } else {
        vehicle.premium = "0.00";
        vehicle.third_party = "0.00";
        vehicle.odft = "0.00";
      }

      // Get Referred Risk
      if (quotation.status == 'Referral' && policy.referral.length > 0) {
        vehicle.referred = true;
        vehicle.referred_reason = policy.referral[0].reason;
      } else {
        vehicle.referred = false;
        vehicle.referred_reason = "";
      }

      // Format Benefits
      let gap = await getVehicle_field(
        vehicle_obj.attributes,
        "guaranteed_asset_protection"
      );
      let gap_coverage = await getVehicle_field(
        vehicle_obj.attributes,
        "gap_coverage"
      );
      let gap_sum_insured = await getVehicle_field(
        vehicle_obj.attributes,
        "original_vehicle_selling_price"
      );
      let windscreen = await getVehicle_field(vehicle_obj.attributes, "windscreen");
      let windscreen_sum_insured = await getVehicle_field(
        vehicle_obj.attributes,
        "windscreen_sum_insured"
      );
      let llp = await getVehicle_field(vehicle_obj.attributes, "llp");
      let special_perils = await getVehicle_field(
        vehicle_obj.attributes,
        "special_perils"
      );
      let ice = await getVehicle_field(
        vehicle_obj.attributes,
        "ice_bundled_benefits"
      );
      let motorist_personal_accident = await getVehicle_field(
        vehicle_obj.attributes,
        "motorist_personal_accident"
      );
      let rsa_unlimited = await getVehicle_field(
        vehicle_obj.attributes,
        "roadside_assistance_unlimited"
      );
      let srnc_commotion = await getVehicle_field(
        vehicle_obj.attributes,
        "strikes_riots_and_civil_commotion"
      );
      let sm_roadTax = await getVehicle_field(
        vehicle_obj.attributes,
        "road_tax_six_months"
      );
      let oy_roadTax = await getVehicle_field(
        vehicle_obj.attributes,
        "road_tax_one_year"
      );

      let policy_benefits = {};

      if (ice) policy_benefits.ice_bundled_benefits = "PER SCHEDULE";
      else policy_benefits.ice_bundled_benefits = "";
      if (windscreen) policy_benefits.windscreen = await format_decimalToFixed(windscreen_sum_insured);
      else policy_benefits.windscreen = "0.00";
      if (special_perils) policy_benefits.special_perils = vehicle.sum_insured;
      if (gap) policy_benefits.gap_sum_insured = await format_decimalToFixed(gap_sum_insured);
      if (rsa_unlimited) policy_benefits.roadside_assistance_unlimited = "UNLIMITED";
      if (motorist_personal_accident) policy_benefits.motorist_personal_accident = await format_decimalToFixed(20000);
      if (llp) policy_benefits.llp = "PER SCHEDULE";
      if (sm_roadTax || oy_roadTax) {
        policy_benefits.road_tax = "Y";
        policy_benefits.road_tax_month = sm_roadTax ? "6" : "12"
      }


      let benefits = {
        guaranteed_asset_protection: gap == true ? "Y" : "N",
        gap_coverage:
          gap == true ? await format_decimalToFixed(gap_coverage) : "0.00",
        gap_sum_insured:
          gap == true ? await format_decimalToFixed(gap_sum_insured) : "0.00",
        windscreen: windscreen == true ? "Y" : "N",
        windscreen_sum_insured:
          windscreen == true
            ? await format_decimalToFixed(windscreen_sum_insured)
            : "0.00",
        llp: llp == true ? "Y" : "N",
        special_perils: special_perils == true ? "Y" : "N",
        ice_bundled_benefits: ice == true ? "Y" : "N",
        motorist_personal_accident:
          motorist_personal_accident == true ? "Y" : "N",
        roadside_assistance_unlimited: rsa_unlimited == true ? "Y" : "N",
        strikes_riots_and_civil_commotion: srnc_commotion == true ? "Y" : "N",
        road_tax: sm_roadTax == true || oy_roadTax == true ? "Y" : "N",
        road_tax_month:
          sm_roadTax == true || oy_roadTax == true
            ? oy_roadTax == true
              ? "12"
              : "6"
            : "0",
      };

      vehicle.benefits = benefits;
      vehicle.policy_benefits = policy_benefits;
      vehicle.order_id = order_id;

      if (quotation_start && !_.isEmpty(quotation_start)) {
        vehicle.veh_from_date = quotation_start;
        vehicle.veh_to_date = quotation_end;
      } else {
        vehicle.veh_from_date = vehicle.insured_date;
        vehicle.veh_to_date = vehicle.expired_date;
      }

      // Check Claim Status
      let claims = await claim_common.checkClaim(member.psmbruid, version_id, headers_i2go).catch(err => {
        return false;
      });

      if (claims) vehicle.claims = claims && claims.claimStatusHistory ? claims.claimStatusHistory : [];
      else vehicle.claims = [];

      policies.push(vehicle);
    } else continue;
  }

  return returnSuccess(200, { data: policies }, res);
};

exports.view_vehicle_new = async (req, res) => {
  let id = req.query.id ? req.query.id : [];

  if (!id || _.isEmpty(id) || id.length < 1) {
    return returnError(req, 500, "RECORDIDISREQUIRED", res);
  }

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let policies = [];
  let vehicle_obj = "";
  let quotations = [];
  let vehicle = {};
  let current_type = "";
  let policy_obj = {};
  for (var i = 0; i < id.length; i++) {
    let obj = id[i];

    let quotation_start = "";
    let quotation_end = "";
    let version_id = obj.version_id;
    let order_id = obj.order_id;
    if (i == 0 && version_id && !_.isEmpty('' + version_id) && current_type == "") current_type = "P";
    else if (i == 0 && order_id && !_.isEmpty('' + order_id) && current_type == "") current_type = 'Q';

    if ((!version_id || _.isEmpty('' + version_id)) && (!order_id || _.isEmpty('' + order_id))) continue;

    if (!version_id || _.isEmpty('' + version_id)) {
      // Get Policy Version by Quotation
      let quotation_url =
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
      quotation_url = quotation_url.replace("{{incompleteOrderID}}", order_id);
      let quotation = await common
        .getAPI(quotation_url, {}, headers_i2go, req.user.psmbruid, "C", true)
        .catch((err) => {
          console.log(
            "Get Quotation Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return "";
        });
      if (!quotation || _.isEmpty(quotation)) continue;
      else {
        version_id = quotation.policyVersion.id;
      }
    } else version_id = obj.version_id;

    // Get Policy Information
    let policy_information = "";

    if (!vehicle_obj || _.isEmpty('' + vehicle_obj))
      policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, true, true, req.user.psmbruid).catch(err => {
        return "";
      });
    else
      policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, false, true, req.user.psmbruid).catch(err => {
        return "";
      });

    if (!policy_information || _.isEmpty(policy_information)) continue;

    let policy = policy_information.policy;
    let quotation = policy_information.order;
    // if (!vehicle || _.isEmpty('' + vehicle))
    //   vehicle_obj = policy_information.vehicle;

    if (!policy) continue;
    if (!order_id) order_id = quotation.self.id;

    // Vehicle Information
    if (!vehicle_obj || _.isEmpty(vehicle_obj) && policy_information.vehicle && !_.isEmpty('' + policy_information.vehicle)) {
      vehicle_obj = policy_information.vehicle;

      vehicle = await vehicle_mapping(vehicle_obj.attributes);
      if (member.psmbrfav == version_id) vehicle.favourite = "Y";
      else vehicle.favourite = 'N';


      vehicle.version_id = version_id;
      vehicle.model_description =
        vehicle.veh_make_dsc + " " + vehicle.veh_model_dsc;
      vehicle.vehicle_name = await getVehicle_field(
        vehicle_obj.attributes,
        "app_vehicle"
      );
      vehicle.vehicle_id = vehicle.vehicle_name;
      vehicle.veh_ncd = await getVehicle_field(
        vehicle_obj.attributes,
        "curr_ncd_level"
      )
      vehicle.veh_seat = await getVehicle_field(
        vehicle_obj.attributes,
        "seat_capacity"
      )
      // Get Vehicle NCD Percentage
      if (vehicle.veh_ncd > 0) {
        let get_ncd_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_ncd_percentage.url;
        get_ncd_url = get_ncd_url.replace("{{key}}", vehicle.veh_ncd && vehicle.veh_ncd > 5 ? 5 : vehicle.veh_ncd);
        let ncd = await common.getAPI(get_ncd_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
          return "";
        });
        if (ncd && ncd.length > 0 && !_.isEmpty(ncd)) vehicle.veh_ncd = ncd[0].value;
        else vehicle.veh_ncd = 0;
      } else vehicle.veh_ncd = 0;

      // Get Vehicle Object
      let veh = await psmbrveh.findOne({
        where: {
          psvehnme: vehicle.vehicle_name,
        },
        raw: true,
      });
      if (veh)
        vehicle.nick_name = veh.psvehnnm
          ? veh.psvehnnm
          : vehicle.vehicle_name;
      else {
        vehicle.nick_name = vehicle.vehicle_name;
        veh = {
          psvehfav: "N",
          psvehclr: "BLK",
          psvehact: "Y",
          psvehbtp: "SDN",
        };
      }

      vehicle.id = vehicle_obj.self.id;
      vehicle.createdAt = vehicle_obj.createdAt;

      // vehicle.favourite = veh.psvehfav;
      vehicle.color = veh.psvehclr;
      vehicle.active = veh.psvehact;
      vehicle.veh_style = veh.psvehbtp;
    }

    if (vehicle_obj && !_.isEmpty(vehicle_obj)) {
      let new_vehicle = { ...vehicle };
      // Policy Information
      if (quotation && !_.isEmpty(quotation)) {
        new_vehicle.auto_debit = await getVehicle_field(quotation.attributes, "auto_debit");
        new_vehicle.auto_debit = new_vehicle.auto_debit ? "Y" : "N"
      } else new_vehicle.auto_debit = "N"

      new_vehicle.sum_insured = await format_decimalToFixed(
        await getVehicle_field(vehicle_obj.attributes, "sum_insured_adjusted")
      );

      new_vehicle.insured_date = policy_information.version.startDate;
      new_vehicle.expired_date = policy_information.version.endDate;
      new_vehicle.policy_number = policy.number;
      new_vehicle.status = policy.status == 'Active' ? "C" : "I";
      new_vehicle.status_desc = policy.status;

      // Get Vehicle Pricing Information
      //if (policy.recurrenceScheme == "Monthly") {
      let vehicle_pricing = await vehicle_common.get_quotation_pricing(headers_i2go, order_id);
      if (policy_information.version.recurrenceScheme == 'Yearly') vehicle_pricing = vehicle_pricing.yearly;
      else vehicle_pricing = vehicle_pricing.monthly;

      if (vehicle_pricing && !_.isEmpty(vehicle_pricing)) {
        let premium = await format_decimalToFixed(
          vehicle_pricing.payable
        );

        new_vehicle.premium = premium;
        new_vehicle.payment_mode = policy_information.version.recurrenceScheme;
        if (policy_information.version.recurrenceScheme == 'Yearly') {
          new_vehicle.first_payment = await format_decimalToFixed(vehicle_pricing.totalPayable);
          new_vehicle.payment_balance = "0.00";
          new_vehicle.next_payment = "";
        } else {
          new_vehicle.first_payment = await format_decimalToFixed(vehicle_pricing.firstMonth);

          // Get Upcoming Payment
          let upcoming_payment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_upcoming_payment.url;
          upcoming_payment_url = upcoming_payment_url.replace("{{policy_number}}", policy.number);

          let upcoming_payment = await common.getAPI(upcoming_payment_url, {}, headers_i2go, req.user.psmbruid, 'C', true).catch(err => {
            console.log(
              "Get Upcoming Payment Error",
              err && err.response
                ? err.response.data
                  ? err.response.data
                  : err.response
                : err
            );
            return "";
          });
          upcoming_payment = upcoming_payment.payments;
          if (upcoming_payment && upcoming_payment.length > 0) {
            for (var i = 0; i < upcoming_payment.length; i++) {
              let pymt = upcoming_payment[i];

              if (pymt.paymentType == 'Recurring') {
                upcoming_payment = pymt;
                break;
              }
            }
            // upcoming_payment = upcoming_payment[0];
            let remaining_term = parseInt(upcoming_payment.remainingTerm);
            let remaining_balance = parseFloat(upcoming_payment.amount) * parseInt(remaining_term);

            new_vehicle.payment_balance = await format_decimalToFixed(remaining_balance);
            new_vehicle.next_payment = await common.formatDate(new Date(upcoming_payment.upcomingPaymentDate), '-', "YMD");
            new_vehicle.terms = _.padStart(12 - remaining_term, 2, '0') + "/12";
          } else {
            new_vehicle.payment_balance = "0.00";
            new_vehicle.next_payment = "-";//await common.formatDate(new Date(), '-', "YMD");
            new_vehicle.terms = "01/12";
          }
        }
      } else {
        new_vehicle.premium = "0.00";
        new_vehicle.third_party = "0.00";
        new_vehicle.odft = "0.00";
      }

      // Get Referred Risk
      if (quotation.status == 'Referral' && policy.referral && policy.referral.length > 0) {
        new_vehicle.referred = true;
        new_vehicle.referred_reason = policy.referral[0].reason;
      } else {
        new_vehicle.referred = false;
        new_vehicle.referred_reason = "";
      }

      // Format Benefits
      let gap = await getVehicle_field(
        vehicle_obj.attributes,
        "guaranteed_asset_protection"
      );
      let gap_coverage = await getVehicle_field(
        vehicle_obj.attributes,
        "gap_coverage"
      );
      let gap_sum_insured = await getVehicle_field(
        vehicle_obj.attributes,
        "original_vehicle_selling_price"
      );
      let windscreen = await getVehicle_field(vehicle_obj.attributes, "windscreen");
      let windscreen_sum_insured = await getVehicle_field(
        vehicle_obj.attributes,
        "windscreen_sum_insured"
      );
      let llp = await getVehicle_field(vehicle_obj.attributes, "llp");
      let special_perils = await getVehicle_field(
        vehicle_obj.attributes,
        "special_perils"
      );
      let ice = await getVehicle_field(
        vehicle_obj.attributes,
        "ice_bundled_benefits"
      );
      let motorist_personal_accident = await getVehicle_field(
        vehicle_obj.attributes,
        "motorist_personal_accident"
      );
      let rsa_unlimited = await getVehicle_field(
        vehicle_obj.attributes,
        "roadside_assistance_unlimited"
      );
      let srnc_commotion = await getVehicle_field(
        vehicle_obj.attributes,
        "strikes_riots_and_civil_commotion"
      );
      let sm_roadTax = await getVehicle_field(
        vehicle_obj.attributes,
        "road_tax_six_months"
      );
      let oy_roadTax = await getVehicle_field(
        vehicle_obj.attributes,
        "road_tax_one_year"
      );

      let policy_benefits = {};

      if (ice) policy_benefits.ice_bundled_benefits = "PER SCHEDULE";
      else policy_benefits.ice_bundled_benefits = "";
      if (windscreen) policy_benefits.windscreen = await format_decimalToFixed(windscreen_sum_insured);
      else policy_benefits.windscreen = "0.00";
      if (special_perils) policy_benefits.special_perils = new_vehicle.sum_insured;
      if (gap) policy_benefits.guaranteed_asset_protection = await format_decimalToFixed(gap_sum_insured);
      if (rsa_unlimited) policy_benefits.roadside_assistance_unlimited = "UNLIMITED";
      if (motorist_personal_accident) policy_benefits.motorist_personal_accident = await format_decimalToFixed(20000);
      if (llp) policy_benefits.llp = "PER SCHEDULE";
      if (sm_roadTax || oy_roadTax) {
        policy_benefits.road_tax = "Y";
        policy_benefits.road_tax_month = sm_roadTax ? "6" : "12"
      }


      let benefits = {
        guaranteed_asset_protection: gap == true ? "Y" : "N",
        gap_coverage:
          gap == true ? await format_decimalToFixed(gap_coverage) : "0.00",
        gap_sum_insured:
          gap == true ? await format_decimalToFixed(gap_sum_insured) : "0.00",
        windscreen: windscreen == true ? "Y" : "N",
        windscreen_sum_insured:
          windscreen == true
            ? await format_decimalToFixed(windscreen_sum_insured)
            : "0.00",
        llp: llp == true ? "Y" : "N",
        special_perils: special_perils == true ? "Y" : "N",
        ice_bundled_benefits: ice == true ? "Y" : "N",
        motorist_personal_accident:
          motorist_personal_accident == true ? "Y" : "N",
        roadside_assistance_unlimited: rsa_unlimited == true ? "Y" : "N",
        strikes_riots_and_civil_commotion: srnc_commotion == true ? "Y" : "N",
        road_tax: sm_roadTax == true || oy_roadTax == true ? "Y" : "N",
        road_tax_month:
          sm_roadTax == true || oy_roadTax == true
            ? oy_roadTax == true
              ? "12"
              : "6"
            : "0",
      };

      new_vehicle.benefits = benefits;
      new_vehicle.policy_benefits = policy_benefits;
      new_vehicle.order_id = order_id;

      if (quotation_start && !_.isEmpty(quotation_start)) {
        new_vehicle.veh_from_date = quotation_start;
        new_vehicle.veh_to_date = quotation_end;
      } else {
        new_vehicle.veh_from_date = new_vehicle.insured_date;
        new_vehicle.veh_to_date = new_vehicle.expired_date;
      }

      // Check Claim Status
      let claims = await claim_common.checkClaim(member.psmbruid, version_id, headers_i2go).catch(err => {
        return false;
      });

      if (claims) new_vehicle.claims = claims && claims.data ? claims.data : [];
      else new_vehicle.claims = [];

      if (new_vehicle.claims && new_vehicle.claims.length > 0) new_vehicle.claims = new_vehicle.claims[0];
      if (new_vehicle.claims &&
        !_.isEmpty(new_vehicle.claims) &&
        new_vehicle.claims.claimStatusHistory &&
        !_.isEmpty('' + new_vehicle.claims.claimStatusHistory)) new_vehicle.claims = new_vehicle.claims.claimStatusHistory

      new_vehicle.veh_postcode = await getVehicle_field(
        vehicle_obj.attributes,
        "vehicle_used_location_postcode"
      );

      // Check Auto Debit Off Schedule
      let existing_schedule = await psmbrads.findOne({
        where: {
          psadssts: "Y",
          psvehpol: policy.self.id
        }, raw: true
      });

      if (existing_schedule)
        new_vehicle.off_autodebit_schedule = {
          psadsfrd: existing_schedule.psadsfrd,
          psadstrd: existing_schedule.psadstrd,
        }

      // Check Next Cycle Auto Renewal
      let renewal = await getVehicle_field(quotation.attributes, "auto_renewal", false);
      if (!renewal || _.isEmpty('' + renewal)) renewal = false;
      if (renewal) new_vehicle.auto_renewal = "Y"
      else new_vehicle.auto_renewal = 'N'

      if (new_vehicle.policy_number.indexOf("LMI-MT") >= 0) {
        policy_obj = new_vehicle;
        policy_obj.policy_id = policy.self.id
      }
      policies.push(new_vehicle);
    } else continue;
  }

  if (policy_obj) {
    // Get Quotations
    quotations = await vehicle_common.get_quotation(headers_i2go, policy_obj.vehicle_name, policy_obj.policy_number, policy_obj.policy_id, member.psmbrpid, req.user.psmbruid, true);
  }

  return returnSuccess(200, { data: policies, quotations }, res);
};

exports.list_partners = async (req, res) => {
  let version_id = req.query.version_id ? req.query.version_id : "";
  if (!version_id || _.isEmpty('' + version_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  // Get Policy Information
  let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, false, false, req.user.psmbruid).catch(err => {
    console.log(
      "Get Policy Information Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });
  if (!policy_information || _.isEmpty(policy_information)) return returnSuccess(200, {
    purchaser_id: "",
    purchaser_name: "",
    maindriver_id: "",
    maindriver_name: "",
    holder_id: "",
    holder_name: ""
  }, res);

  // Get List of Related BPs
  let bps_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_list.url;
  bps_url = bps_url.replace("{{versionID}}", version_id);
  bps_url = bps_url.replace("{{relationID}}", "");

  let bps = await common.getAPI(
    bps_url,
    {},
    headers_i2go,
    req.user.psmbruid,
    "C",
    true
  ).catch((err) => {
    console.log(
      "Get BPs Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return [];
  });

  let bp_arr = [];
  for (var j = 0; j < bps.length; j++) {
    let nickname = await psmbrdnm.findOne({
      where: {
        psmbruid: req.user.psmbruid,
        psmdruid: bps[j].linkedBusinessPartner.self.id
      }, raw: true
    })

    bp_arr.push({
      bp_id: bps[j].linkedBusinessPartner.self.id,
      bp_name: bps[j].linkedBusinessPartner.fullName,
      relationship: bps[j].relationshipType.id,
      nick_name: nickname ? nickname.psmbrnnm : ""
    })
  }

  let get_relationship_types =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
  get_relationship_types = get_relationship_types.replace("{{RELATION}}", "");

  let relationships = await common.getAPI(
    get_relationship_types,
    {},
    headers_i2go,
    req.user.psmbruid,
    "C",
    true
  ).catch((err) => {
    console.log(
      "Get Relationship Type Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return [];
  });
  let type_arr = [];
  for (var j = 0; j < relationships.length; j++) {
    type_arr.push({
      id: relationships[j].self.id,
      type: relationships[j].code,
    });
  }

  let related_bp = bp_arr.map(bp => {
    let matchedItem = type_arr.find(type => type.id === bp.relationship);
    return matchedItem ? { ...bp, ...matchedItem } : bp;
  });

  let partner = {};

  let purchaser = related_bp.filter(item => item.type === "PURCH");
  purchaser = purchaser.length > 0 ? purchaser[0] : "";
  if (purchaser && !_.isEmpty(purchaser)) {
    partner.purchaser_id = purchaser.bp_id;
    partner.purchaser_name = purchaser.bp_name;
  } else {
    partner.purchaser_id = "";
    partner.purchaser_name = "";
  }

  let maindriver = related_bp.filter(item => item.type === "MAINDRV");
  maindriver = maindriver.length > 0 ? maindriver[0] : "";
  if (maindriver && !_.isEmpty(maindriver)) {
    partner.maindriver_id = maindriver.bp_id;
    partner.maindriver_name = maindriver.nick_name; //maindriver.bp_name;
  } else {
    partner.maindriver_id = "";
    partner.maindriver_name = "";
  }

  // Get Policy Holder
  let holder_id = policy_information.policy.holder.id;
  if (holder_id && !_.isEmpty(holder_id)) {
    // Get Policy Holder Information
    let holder_url =
      process.env.I2GO_BASE_URL +
      "" +
      i2goConfig.i2go_driver_detail_specific.url;
    holder_url = holder_url.replace("{{partnerID}}", holder_id);

    let holder = await common
      .getAPI(holder_url, {}, headers_i2go, req.user.psmbruid, "C", true)
      .catch((err) => {
        console.log(
          "Get Holder Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });
    if (holder && !_.isEmpty(holder)) {
      partner.holder_id = holder_id;
      partner.holder_name = holder.fullName;
    } else {
      partner.holder_id = holder_id;
      partner.holder_name = "";
    }
  } else {
    partner.holder_id = holder_id;
    partner.holder_name = "";
  }

  return returnSuccess(200, partner, res);
}

exports.get_vehicle_image = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let version_id = req.query.version_id ? req.query.version_id : "";
  let order_id = req.query.order_id ? req.query.order_id : "";
  if (!version_id || _.isEmpty('' + version_id)) {
    if (!order_id || _.isEmpty('' + order_id))
      return returnError(req, 500, "RECORDIDISREQUIRED", res);
    else {
      // Get Version ID by using Order ID
      let quotation = await vehicle_common.get_quotation_information(headers_i2go, order_id, req.user.psmbruid).catch(err => {
        console.log(
          "Get Quotation Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });
      if (!quotation || _.isEmpty(quotation))
        version_id = false;
      else version_id = quotation.policyVersion.id
    }
  }

  // Get Policy Information
  let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, false, true, false, req.user.psmbruid).catch(err => {
    console.log(
      "Get Policy Information Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });

  let vehicle = {};
  if (!policy_information || _.isEmpty(policy_information)) {
    vehicle = {
      psvehfav: "N",
      psvehclr: "BLK",
      psvehact: "Y",
      psvehbtp: "SDN",
      psvehnnm: ""
    }
  } else {
    let vehicle_name = await getVehicle_field(policy_information.vehicle.attributes, "app_vehicle");
    if (!vehicle_name || _.isEmpty('' + vehicle_name)) {
      vehicle = {
        "psvehfav": "N",
        "psvehact": "Y",
        "psvehbtp": "SDN",
        "psvehclr": "BLK",
        "psvehnnm": "NA",
      }
    } else {
      // Get Local Vehicle
      vehicle = await psmbrveh.findOne({
        where: {
          psvehnme: vehicle_name
        },
        raw: true,
        attributes: [
          "psvehfav",
          "psvehact",
          "psvehbtp",
          "psvehclr",
          "psvehnnm",
        ],
      });
    }

    // Get Vehicle Image
    let veh_img = await psvehpar.findOne({
      where: {
        psbdytyp: vehicle.psvehbtp,
        psbdyclr: vehicle.psvehclr,
      },
      raw: true,
    });

    if (!veh_img) {
      veh_img = await psvehpar.findOne({
        where: {
          psbdytyp: vehicle.psvehbtp,
          psbdyclr: "BLK",
        },
        raw: true,
      });
    }
    if (veh_img) {
      vehicle.image = veh_img.psdocfnm;
      vehicle.image_url = await file_common.generateS3URL(veh_img.psdocfnm, false).catch(err => { return "" });
      vehicle.color_codes = veh_img.psclrcde.split(",");
      vehicle.color = veh_img.psbdyclr;
    } else {
      vehicle.image = "";
    }

  }

  return returnSuccess(200, vehicle, res);
}

exports.get_pricing = async (req, res) => {
  let order_id = req.query.order_id ? req.query.order_id : "";

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let quotation_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
  quotation_url = quotation_url.replace("{{incompleteOrderID}}", order_id);
  let quotation = await common
    .getAPI(quotation_url, {}, headers_i2go, req.user.psmbruid, "C")
    .catch((err) => {
      console.log(
        "Get Quotation Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

  if (!quotation || _.isEmpty(quotation))
    return returnError(req, 500, "NORECORDFOUND", res);
  else if (quotation.progress != '80' && quotation.progress != '100') {
    // Format Benefits
    let gap = await getVehicle_field(
      quotation.items[0].attributes,
      "guaranteed_asset_protection"
    );
    let gap_coverage = await getVehicle_field(
      quotation.items[0].attributes,
      "gap_coverage"
    );
    let gap_sum_insured = await getVehicle_field(
      quotation.items[0].attributes,
      "original_vehicle_selling_price"
    );
    let windscreen = await getVehicle_field(
      quotation.items[0].attributes,
      "windscreen"
    );
    let windscreen_sum_insured = await getVehicle_field(
      quotation.items[0].attributes,
      "windscreen_sum_insured"
    );
    // let windscreen_claim = await getVehicle_field(quotation.items[0].attributes, "windscreen_claim");
    let llp = await getVehicle_field(quotation.items[0].attributes, "llp");
    let special_perils = await getVehicle_field(
      quotation.items[0].attributes,
      "special_perils"
    );
    let ice = await getVehicle_field(
      quotation.items[0].attributes,
      "ice_bundled_benefits"
    );
    let motorist_personal_accident = await getVehicle_field(
      quotation.items[0].attributes,
      "motorist_personal_accident"
    );
    let rsa_unlimited = await getVehicle_field(
      quotation.items[0].attributes,
      "roadside_assistance_unlimited"
    );
    let srnc_commotion = await getVehicle_field(
      quotation.items[0].attributes,
      "strikes_riots_and_civil_commotion"
    );
    let sm_roadTax = await getVehicle_field(
      quotation.items[0].attributes,
      "road_tax_six_months"
    );
    let oy_roadTax = await getVehicle_field(
      quotation.items[0].attributes,
      "road_tax_one_year"
    );
    let sum_insured = await getVehicle_field(
      quotation.items[0].attributes,
      "sum_insured_adjusted"
    );
    let financed_by = await getVehicle_field(
      quotation.items[0].attributes,
      "financed_by"
    );
    let veh_nvic = await getVehicle_field(
      quotation.items[0].attributes,
      "ism_nvic"
    );
    let veh_reason = await getVehicle_field(
      quotation.items[0].attributes,
      "reason"
    );

    // Get Windscreen Recommended Sum Insured
    let get_windscreen_sum_insured_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_ws_sum_insured.url;
    get_windscreen_sum_insured_url = get_windscreen_sum_insured_url.replace(
      "{{nvic}}",
      veh_nvic
    );
    let ws_sum_insured = await common
      .getAPI(
        get_windscreen_sum_insured_url,
        {},
        headers_i2go,
        req.user.psmbruid,
        "C",
        true
      )
      .catch((err) => {
        console.log(
          "Get Sum Insured Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });
    let rec_ws_sum_insured = 0;
    let rec_ws_sum_insured_desc = "0.00";

    if (ws_sum_insured.length > 0) {
      rec_ws_sum_insured = ws_sum_insured[0].extraData.windscreen;
      rec_ws_sum_insured_desc = await common
        .formatDecimal(ws_sum_insured[0].extraData.windscreen)
        .catch((err) => {
          return ws_sum_insured[0].extraData.windscreen;
        });
    }

    let benefits = {
      guaranteed_asset_protection: gap == true ? "Y" : "N",
      gap_coverage:
        gap == true ? await format_decimalToFixed(gap_coverage) : "0.00",
      gap_sum_insured:
        gap == true ? await format_decimalToFixed(gap_sum_insured) : "0.00",
      windscreen: windscreen == true ? "Y" : "N",
      windscreen_sum_insured:
        windscreen == true
          ? await format_decimalToFixed(windscreen_sum_insured)
          : "0.00",
      //            windscreen_claim: windscreen == true ? await format_decimalToFixed(windscreen_claim) : "0.00",
      windscreen_rec_sum: rec_ws_sum_insured_desc,
      llp: llp == true ? "Y" : "N",
      special_perils: special_perils == true ? "Y" : "N",
      ice_bundled_benefits: ice == true ? "Y" : "N",
      motorist_personal_accident:
        motorist_personal_accident == true ? "Y" : "N",
      roadside_assistance_unlimited: rsa_unlimited == true ? "Y" : "N",
      strikes_riots_and_civil_commotion: srnc_commotion == true ? "Y" : "N",
      road_tax: sm_roadTax == true || oy_roadTax == true ? "Y" : "N",
      road_tax_month:
        sm_roadTax == true || oy_roadTax == true
          ? oy_roadTax == true
            ? "12"
            : "6"
          : "0",
    };

    // Check Auto Debit Indicator
    let recurring = "";
    if (quotation.attributes && quotation.attributes.length > 0) {
      recurring = await getVehicle_field(quotation.attributes, "auto_debit", false);
      recurring = recurring ? "Y" : "N";
    }
    let renewal = "";
    if (quotation.attributes && quotation.attributes.length > 0) {
      renewal = await getVehicle_field(quotation.attributes, "auto_renewal", false);
      renewal = renewal ? "Y" : "N";
    }
    let utilize_credit = "";
    if (quotation.attributes && quotation.attributes.length > 0) {
      utilize_credit = await getVehicle_field(quotation.attributes, "utilize_credit", false);
      utilize_credit = utilize_credit ? "Y" : "N";
    }

    let credit_balance = 0;
    if (utilize_credit == 'Y') {
      // Get Available Credits to Offset the Bill
      let rewards_member = await psrwdmbr.findOne({
        where: {
          psrwluid: member.psmbruid
        }, raw: true
      })
      if (rewards_member) {
        credit_balance = await rewards_common.balance_inquiry(rewards_member);
      } else credit_balance = 0;
    }

    let yearly = {
      basic: "0.00",
      thirdParty: "0.00",
      roadTax: "0.00",
      roadTaxSC: "0.00",
      grossPayment: "0.00",
      sst: "0.00",
      sstFactor: "0.00",
      ncd: "0.00",
      ncdFactor: "0.00",
      stampDuty: "0.00",
      total: "0.00",
      payable: "0.00",
      benefits: "0.00",
      total_premium: "0.00",
      premium_before_ncd: "0.00",
      before_discount: "0.00"
    };
    let monthly = {
      basic: "0.00",
      thirdParty: "0.00",
      roadTax: "0.00",
      roadTaxSC: "0.00",
      grossPayment: "0.00",
      sst: "0.00",
      sstFactor: "0.00",
      ncd: "0.00",
      ncdFactor: "0.00",
      stampDuty: "0.00",
      total: "0.00",
      payable: "0.00",
      benefits: "0.00",
      total_premium: "0.00",
      premium_before_ncd: "0.00",
      before_discount: "0.00"
    };

    // Format Next Payment Date
    let next_payment_date = new Date(quotation.startDate);
    next_payment_date.setMonth(next_payment_date.getMonth() + 1);

    let quotation_obj = {
      vehicle_id: quotation.items[0].self.id,
      version_id: quotation.policyVersion.id,
      number: quotation.number,
      status: quotation.status,
      totalPayableAmount: "0.00",
      sum_insured: await format_decimalToFixed(sum_insured),
      createdAt: quotation.createdAt,
      benefits: benefits,
      yearly: yearly,
      monthly: monthly,
      financed_by: financed_by,
      effective_date: await common.formatDate(next_payment_date, "-", "YMD"),
      veh_reason: veh_reason,
      auto_debit: _.isEmpty(recurring) ? "N" : recurring,
      renewal: _.isEmpty(renewal) ? "N" : renewal,
      utilize_credit: _.isEmpty(utilize_credit) ? "N" : utilize_credit,
      available_credit: credit_balance ? await format_decimalToFixed(sum_insured) : "0.00",
      plan: quotation.paymentScheme == 'Monthly' ? "M" : "Y"
    };

    return returnSuccess(200, quotation_obj, res);
  } else {
    // Get Pricing Information
    let price_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_quotation_price.url;
    price_url = price_url.replace("{{incompleteOrderID}}", order_id);

    let pricing = await common
      .getAPI(price_url, {}, headers_i2go, req.user.psmbruid, "C", true)
      .catch((err) => {
        console.log(
          "Get Pricing Breakdown Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });
    if (!pricing || _.isEmpty(pricing))
      return returnError(req, 500, "NORECORDFOUND", res);
    else {
      // Format Yearly Pricing Amount & Benefits
      let yearlyBenefits = pricing && pricing.yearly && pricing.yearly.benefits ? pricing.yearly.benefits : {};

      Object.keys(yearlyBenefits).forEach(async (key) => {
        yearlyBenefits[key] = await format_decimalToFixed(yearlyBenefits[key]);
      });
      let yearly = {};
      if (pricing && pricing.yearly) {
        yearly = {
          basic: pricing.yearly.beforeDiscount ? await format_decimalToFixed(pricing.yearly.beforeDiscount) : "0.00",
          thirdParty: pricing.yearly.basicTp ? await format_decimalToFixed(pricing.yearly.basicTp) : "0.00",
          roadTax: pricing.yearly.roadTax ? await format_decimalToFixed(pricing.yearly.roadTax) : "0.00",
          roadTaxSC: pricing.yearly.serviceCharge ? await format_decimalToFixed(pricing.yearly.serviceCharge) : "0.00",
          grossPayment: pricing.yearly.gross ? await format_decimalToFixed(pricing.yearly.gross) : "0.00",
          sst: pricing.yearly.salesServiceTax ? await format_decimalToFixed(pricing.yearly.salesServiceTax) : "0.00",
          sstFactor: pricing.yearly.sstPercentage ? await format_decimalToFixed(pricing.yearly.sstPercentage) : "0.00",
          ncd: pricing.yearly.ncdBenefit ? await format_decimalToFixed(pricing.yearly.ncdBenefit) : "0.00",
          ncdFactor: pricing.yearly.ncdPercentage ? await format_decimalToFixed(pricing.yearly.ncdPercentage) : "0.00",
          stampDuty: pricing.yearly.stampDuty ? await format_decimalToFixed(pricing.yearly.stampDuty) : "0.00",
          total: pricing.yearly.totalPayable ? await format_decimalToFixed(pricing.yearly.totalPayable) : "0.00",
          payable: pricing.yearly.payable ? await format_decimalToFixed(pricing.yearly.payable) : "0.00",
          benefits: yearlyBenefits ? yearlyBenefits : {},
          total_premium: pricing.yearly.totalPayable ? await format_decimalToFixed(parseFloat(pricing.yearly.totalPayable)) : "0.00",
          premium_before_ncd: pricing.yearly.grossBeforeNcd ? await format_decimalToFixed(parseFloat(pricing.yearly.grossBeforeNcd)) : "0.00",
          before_discount: pricing.monthly.totalPayable ? await format_decimalToFixed(pricing.monthly.totalPayable) : "0.00",
          premium_discount: pricing.yearly.discount ? await format_decimalToFixed((pricing.yearly.discount * 1)) : "0.00",
        };
      }

      // Format Monthly Pricing Amount & Benefits
      let monthlyBenefits = pricing && pricing.monthly && pricing.monthly.benefits ? pricing.monthly.benefits : {};

      Object.keys(monthlyBenefits).forEach(async (key) => {
        monthlyBenefits[key] = await format_decimalToFixed(monthlyBenefits[key]);
      });
      let monthly = {};
      if (pricing && pricing.monthly) {
        monthly = {
          basic: pricing.monthly.beforeDiscount ? await format_decimalToFixed(pricing.monthly.beforeDiscount) : "0.00",
          thirdParty: pricing.monthly.basicTp ? await format_decimalToFixed(pricing.monthly.basicTp) : "0.00",
          roadTax: pricing.monthly.roadTax ? await format_decimalToFixed(pricing.monthly.roadTax) : "0.00",
          roadTaxSC: pricing.monthly.serviceCharge ? await format_decimalToFixed(pricing.monthly.serviceCharge) : "0.00",
          grossPayment: pricing.monthly.gross ? await format_decimalToFixed(pricing.monthly.gross) : "0.00",
          sst: pricing.monthly.salesServiceTax ? await format_decimalToFixed(pricing.monthly.salesServiceTax) : "0.00",
          sstFactor: pricing.monthly.sstPercentage ? await format_decimalToFixed(pricing.monthly.sstPercentage) : "0.00",
          ncd: pricing.monthly.ncdBenefit ? await format_decimalToFixed(pricing.monthly.ncdBenefit) : "0.00",
          ncdFactor: pricing.monthly.ncdPercentage ? await format_decimalToFixed(pricing.monthly.ncdPercentage) : "0.00",
          stampDuty: pricing.monthly.stampDuty ? await format_decimalToFixed(pricing.monthly.stampDuty) : "0.00",
          total: pricing.monthly.totalPayable ? await format_decimalToFixed(pricing.monthly.totalPayable) : "0.00",
          payable: pricing.monthly.payable ? await format_decimalToFixed(pricing.monthly.payable) : "0.00",
          benefits: monthlyBenefits ? monthlyBenefits : {},
          firstMonth: pricing.monthly.firstMonth ? await format_decimalToFixed(
            pricing.monthly.firstMonth
          ) : "0.00",
          subMonth: pricing.monthly.subsequentMonth ? await format_decimalToFixed(
            pricing.monthly.subsequentMonth
          ) : "0.00",
          total_premium: pricing.monthly.totalPayable ? await format_decimalToFixed(parseFloat(pricing.monthly.totalPayable)) : "0.00",
          premium_before_ncd: pricing.monthly.grossBeforeNcd ? await format_decimalToFixed(parseFloat(pricing.monthly.grossBeforeNcd)) : "0.00",
          premium_discount: pricing.monthly.discount ? await format_decimalToFixed((Math.abs(pricing.monthly.discount))) : "0.00",
        };
      }

      let one_off = {};
      if (_.isEmpty(monthly) && _.isEmpty(yearly)) {
        // One Time Payment
        one_off = {
          basic: pricing.beforeDiscount ? await format_decimalToFixed(pricing.beforeDiscount) : "0.00",
          thirdParty: pricing.basicTp ? await format_decimalToFixed(pricing.basicTp) : "0.00",
          roadTax: pricing.roadTax ? await format_decimalToFixed(pricing.roadTax) : "0.00",
          roadTaxSC: pricing.serviceCharge ? await format_decimalToFixed(pricing.serviceCharge) : "0.00",
          grossPayment: pricing.gross ? await format_decimalToFixed(pricing.gross) : "0.00",
          sst: pricing.salesServiceTax ? await format_decimalToFixed(pricing.salesServiceTax) : "0.00",
          sstFactor: pricing.sstPercentage ? await format_decimalToFixed(pricing.sstPercentage) : "0.00",
          ncd: pricing.ncdBenefit ? await format_decimalToFixed(pricing.ncdBenefit) : "0.00",
          ncdFactor: pricing.ncdPercentage ? await format_decimalToFixed(pricing.ncdPercentage) : "0.00",
          stampDuty: pricing.stampDuty ? await format_decimalToFixed(pricing.stampDuty) : "0.00",
          total: pricing.totalPayable ? await format_decimalToFixed(pricing.totalPayable) : "0.00",
          payable: pricing.payable ? await format_decimalToFixed(pricing.payable) : "0.00",
          firstMonth: pricing.firstMonth ? await format_decimalToFixed(
            pricing.firstMonth
          ) : "0.00",
          subMonth: pricing.subsequentMonth ? await format_decimalToFixed(
            pricing.subsequentMonth
          ) : "0.00",
          total_premium: pricing.totalPayable ? await format_decimalToFixed(parseFloat(pricing.totalPayable)) : "0.00",
          premium_before_ncd: pricing.grossBeforeNcd ? await format_decimalToFixed(parseFloat(pricing.grossBeforeNcd)) : "0.00",
          premium_discount: pricing.discount ? await format_decimalToFixed((Math.abs(pricing.discount))) : "0.00",
        }
      }

      let sum_insured = await getVehicle_field(
        quotation.items[0].attributes,
        "sum_insured_adjusted"
      );
      let financed_by = await getVehicle_field(
        quotation.items[0].attributes,
        "financed_by"
      );
      let veh_nvic = await getVehicle_field(
        quotation.items[0].attributes,
        "ism_nvic"
      );
      let veh_reason = await getVehicle_display(
        quotation.items[0].attributes,
        "reason"
      );
      // Format Benefits
      let gap = await getVehicle_field(
        quotation.items[0].attributes,
        "guaranteed_asset_protection"
      );
      let gap_coverage = await getVehicle_field(
        quotation.items[0].attributes,
        "gap_coverage"
      );
      let gap_sum_insured = await getVehicle_field(
        quotation.items[0].attributes,
        "original_vehicle_selling_price"
      );
      let windscreen = await getVehicle_field(
        quotation.items[0].attributes,
        "windscreen"
      );
      let windscreen_sum_insured = await getVehicle_field(
        quotation.items[0].attributes,
        "windscreen_sum_insured"
      );
      // let windscreen_claim = await getVehicle_field(quotation.items[0].attributes, "windscreen_claim");
      let llp = await getVehicle_field(quotation.items[0].attributes, "llp");
      let special_perils = await getVehicle_field(
        quotation.items[0].attributes,
        "special_perils"
      );
      let ice = await getVehicle_field(
        quotation.items[0].attributes,
        "ice_bundled_benefits"
      );
      let motorist_personal_accident = await getVehicle_field(
        quotation.items[0].attributes,
        "motorist_personal_accident"
      );
      let rsa_unlimited = await getVehicle_field(
        quotation.items[0].attributes,
        "roadside_assistance_unlimited"
      );
      let srnc_commotion = await getVehicle_field(
        quotation.items[0].attributes,
        "strikes_riots_and_civil_commotion"
      );
      let sm_roadTax = await getVehicle_field(
        quotation.items[0].attributes,
        "road_tax_six_months"
      );
      let oy_roadTax = await getVehicle_field(
        quotation.items[0].attributes,
        "road_tax_one_year"
      );

      let benefits = {};
      let quot_type = await quotation_type(quotation);
      let upcoming_terms = "";
      let topup_response = {};
      let isTopup = false;
      if (quot_type == 'Motor') {
        // Get Windscreen Recommended Sum Insured
        let get_windscreen_sum_insured_url =
          process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_ws_sum_insured.url;
        get_windscreen_sum_insured_url = get_windscreen_sum_insured_url.replace(
          "{{nvic}}",
          veh_nvic
        );
        let ws_sum_insured = await common
          .getAPI(
            get_windscreen_sum_insured_url,
            {},
            headers_i2go,
            req.user.psmbruid,
            "C",
            true
          )
          .catch((err) => {
            console.log(
              "Get Sum Insured Error",
              err && err.response
                ? err.response.data
                  ? err.response.data
                  : err.response
                : err
            );
            return "";
          });
        let rec_ws_sum_insured = 0;
        let rec_ws_sum_insured_desc = "0.00";

        if (ws_sum_insured.length > 0) {
          rec_ws_sum_insured = ws_sum_insured[0].extraData.windscreen;
          rec_ws_sum_insured_desc = await common
            .formatDecimal(ws_sum_insured[0].extraData.windscreen)
            .catch((err) => {
              return ws_sum_insured[0].extraData.windscreen;
            });
        }

        benefits = {
          guaranteed_asset_protection: gap == true ? "Y" : "N",
          gap_coverage:
            gap == true ? await format_decimalToFixed(gap_coverage) : "0.00",
          gap_sum_insured:
            gap == true ? await format_decimalToFixed(gap_sum_insured) : "0.00",
          windscreen: windscreen == true ? "Y" : "N",
          windscreen_sum_insured:
            windscreen == true
              ? await format_decimalToFixed(windscreen_sum_insured)
              : "0.00",
          //            windscreen_claim: windscreen == true ? await format_decimalToFixed(windscreen_claim) : "0.00",
          windscreen_rec_sum: rec_ws_sum_insured_desc,
          llp: llp == true ? "Y" : "N",
          special_perils: special_perils == true ? "Y" : "N",
          ice_bundled_benefits: ice == true ? "Y" : "N",
          motorist_personal_accident:
            motorist_personal_accident == true ? "Y" : "N",
          roadside_assistance_unlimited: rsa_unlimited == true ? "Y" : "N",
          strikes_riots_and_civil_commotion: srnc_commotion == true ? "Y" : "N",
          road_tax: sm_roadTax == true || oy_roadTax == true ? "Y" : "N",
          road_tax_month:
            sm_roadTax == true || oy_roadTax == true
              ? oy_roadTax == true
                ? "12"
                : "6"
              : "0",
        };
      } else if (quot_type == 'GAP') {
        // Format Benefits
        benefits = {
          guaranteed_asset_protection: gap == true ? "Y" : "N",
          gap_coverage:
            gap == true ? await format_decimalToFixed(gap_coverage) : "0.00",
          gap_sum_insured:
            gap == true ? await format_decimalToFixed(gap_sum_insured) : "0.00",
        };
      } else if (quot_type == 'Recurring') {
        // Get MTA Terms
        if (quotation.policyVersion && quotation.policyVersion.id)
          upcoming_terms = await get_upcoming_payment(quotation.policyVersion.id, headers_i2go, req.user.psmbruid);

        // Call Topup API
        let topup_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_topup.url;
        topup_url = topup_url.replace("{{incompleteOrderID}}", order_id);

        let topup_resp = await common.getAPI(topup_url, {}, headers_i2go, member.psmbruid, 'C', true).catch(err => {
          console.log(
            "Get Topup Response Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return "";
        });

        if (topup_resp && !_.isEmpty('' + topup_resp)) {
          isTopup = true;
          topup_response.amount = topup_resp && topup_resp.Amount ? topup_resp.Amount : 0;
          topup_response.description = topup_resp && topup_resp.ProdDesc ? topup_resp.ProdDesc : "";
        }
      }
      /*else if (quot_type == 'MTA') {

      }*/

      // Check Auto Debit Indicator
      let recurring = "";
      if (quotation.attributes && quotation.attributes.length > 0) {
        recurring = await getVehicle_field(quotation.attributes, "auto_debit", false);
        if (!recurring || _.isEmpty('' + recurring)) recurring = false;
      }
      let renewal = "";
      if (quotation.attributes && quotation.attributes.length > 0) {
        renewal = await getVehicle_field(quotation.attributes, "auto_renewal", false);
        if (!renewal || _.isEmpty('' + renewal)) renewal = false;
      }
      let utilize_credit = "";
      if (quotation.attributes && quotation.attributes.length > 0) {
        utilize_credit = await getVehicle_field(quotation.attributes, "utilize_credit", false);
        if (!utilize_credit || _.isEmpty('' + utilize_credit)) utilize_credit = false;
      }

      let credit_balance = 0;
      if (utilize_credit == 'Y') {
        // Get Available Credits to Offset the Bill
        let rewards_member = await psrwdmbr.findOne({
          where: {
            psrwluid: member.psmbruid
          }, raw: true
        })
        if (rewards_member) {
          credit_balance = await rewards_common.balance_inquiry(rewards_member);
        } else credit_balance = 0;
      }

      // Format Next Payment Date
      let next_payment_date = new Date(quotation.startDate);
      next_payment_date.setMonth(next_payment_date.getMonth() + 1);

      let quotation_obj = {
        vehicle_id: quotation.items[0].self.id,
        version_id: quotation.policyVersion.id,
        number: quotation.number,
        status: quotation.status,
        totalPayableAmount: await format_decimalToFixed(
          quotation.totalPayableAmount
        ),
        sum_insured: await format_decimalToFixed(sum_insured),
        createdAt: quotation.createdAt,
        benefits: benefits,
        yearly: yearly,
        monthly: monthly,
        financed_by: financed_by,
        effective_date: await common.formatDate(next_payment_date, "-", "YMD"),
        veh_reason: veh_reason,
        auto_debit: recurring ? "Y" : "N",
        auto_renewal: renewal ? "Y" : "N",
        utilize_credit: utilize_credit ? "Y" : "N",
        available_credit: credit_balance ? await format_decimalToFixed(sum_insured) : "0.00",
        plan: quotation.paymentScheme == 'Monthly' ? "M" : "Y",
        current_terms: upcoming_terms,
        quotation_type: quot_type
      };

      if (isTopup) {
        quotation_obj.recurring_amount = await format_decimalToFixed(topup_response.amount);
        quotation_obj.recurring_description = topup_response.description;
      } else {
        quotation_obj.recurring_amount = "0.00";
        quotation_obj.recurring_description = "";
      }
      
      if (sm_roadTax || oy_roadTax) {
        if (quot_type == 'Motor') {
          // Format Road Tax Address
          let road_tax_address = await getVehicle_field(
            quotation.items[0].attributes,
            "road_tax_address"
          );
          if (!road_tax_address || _.isEmpty(road_tax_address)) {
            quotation_obj.benefits.road_tax_address = {
              line1: "",
              line2: "",
              state: "",
              city: "",
              country: "",
              postal_code: "",
            };
          } else quotation_obj.benefits.road_tax_address = road_tax_address;
        }
      } else {
        if (quot_type == 'Motor') {
          quotation_obj.benefits.road_tax_address = {
            line1: "",
            line2: "",
            state: "",
            city: "",
            country: "",
            postal_code: "",
          };
        }
      }

      // Check GAP Eligibility
      let get_gap_url =
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_gap_eligibility.url;
      let veh_year = await getVehicle_field(
        quotation.items[0].attributes,
        "year_of_manufacture",
        false
      );
      get_gap_url = get_gap_url.replace("{{manufacturerYear}}", veh_year);
      let gap_eligibility = await common
        .getAPI(get_gap_url, {}, headers_i2go, req.user.psmbruid, "C", true)
        .catch((err) => {
          console.log(
            "Get Gap Eligibility Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return "";
        });

      if (gap_eligibility && !_.isEmpty(gap_eligibility)) {
        quotation_obj.gap_eligible = gap_eligibility.eligible ? "Y" : "N";
        quotation_obj.gap_coverage = gap_eligibility.gapCoverage ? gap_eligibility.gapCoverage : [];
      } else {
        quotation_obj.gap_eligible = "N";
        quotation_obj.gap_coverage = [];
      }

      return returnSuccess(200, quotation_obj, res);
    }
  }
  //return returnError(req, 500, "INVALIDQUOT", res);
};

exports.update_name = async (req, res) => {
  let vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";
  let name = req.body.name ? req.body.name : "";
  if (!vehicle_id || _.isEmpty(vehicle_id))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);
  if (!name || _.isEmpty(name)) return returnError(req, 500, "NAMEISREQUIRED", res);

  let vehicle = await psmbrveh.findOne({
    where: {
      psvehnme: vehicle_id
    }, raw: true
  });
  if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);

  await psmbrveh
    .update(
      {
        psvehnnm: name,
      },
      {
        where: {
          id: vehicle.id,
        },
      }
    )
    .then(() => {
      return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    })
    .catch((err) => {
      console.log("Update Vehicle Error", err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
};

exports.list_main_driver = async (req, res) => {
  let version_id = req.query.version_id ? req.query.version_id : "";
  if (!version_id || _.isEmpty(version_id))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  // Get Policy Information
  let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, false, true, false, req.user.psmbruid).catch(err => {
    console.log(
      "Get Policy Information Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  })
  if (!policy_information || !policy_information.vehicle || _.isEmpty('' + policy_information.vehicle)) return returnSuccess(200, [], res);
  let vehicle = policy_information.vehicle;
  let vehicle_app_name = await vehicle_common.getVehicle_field(vehicle.attributes, "app_vehicle");
  if (!vehicle_app_name) {
    console.log("Vehicle no Name");
    return returnSuccess(200, [], res);
  }

  // Get List of Related BPs
  let bps_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_list.url;
  bps_url = bps_url.replace("{{versionID}}", version_id);
  bps_url = bps_url.replace("{{relationID}}", "");

  let bps = await common.getAPI(
    bps_url,
    {},
    headers_i2go,
    req.user.psmbruid,
    "C",
    true
  ).catch((err) => {
    console.log(
      "Get BPs Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return [];
  });

  let bp_arr = [];
  for (var i = 0; i < bps.length; i++) {
    // Get Nickname
    let nickname = await psmbrdnm.findOne({
      where: {
        psmbruid: req.user.psmbruid,
        psmdruid: bps[i].linkedBusinessPartner.self.id,
        psvehnme: vehicle_app_name,
      }, raw: true
    });

    bp_arr.push({
      relation_id: bps[i].self.id,
      bp_id: bps[i].linkedBusinessPartner.self.id,
      bp_name: bps[i].linkedBusinessPartner.fullName,
      relationship: bps[i].relationshipType.id,
      nick_name: nickname ? nickname.psmbrnnm : bps[i].linkedBusinessPartner.fullName,
      pending: nickname ? nickname.psdnmsts == 'Y' ? "N" : "Y" : "N"
    })
  }

  let get_relationship_types =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
  get_relationship_types = get_relationship_types.replace("{{RELATION}}", "");

  let relationships = await common.getAPI(
    get_relationship_types,
    {},
    headers_i2go,
    req.user.psmbruid,
    "C",
    true
  ).catch((err) => {
    console.log(
      "Get Relationship Type Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return [];
  });

  let type_arr = [];
  for (var i = 0; i < relationships.length; i++) {
    type_arr.push({
      id: relationships[i].self.id,
      type: relationships[i].code,
    });
  }

  let related_bp = bp_arr.map(bp => {
    let matchedItem = type_arr.find(type => type.id === bp.relationship);
    return matchedItem ? { ...bp, ...matchedItem } : bp;
  });

  let newRows = [];
  let main_driver = related_bp.filter(item => item.type === "MAINDRV");
  main_driver = main_driver.length > 0 ? main_driver[0] : "";
  if (main_driver && !_.isEmpty(main_driver)) {
    newRows.push({
      id: main_driver.relation_id,
      type: "Main Driver",
      partner_id: main_driver.bp_id,
      //name: main_driver.bp_name,
      name: main_driver.nick_name && !_.isEmpty(main_driver.nick_name) ? main_driver.nick_name : main_driver.bp_name,
      main_driver: "Y",
      pending: main_driver.pending
    });
  }

  let additional_driver = related_bp.filter(item => item.type === "ADDRV");
  for (var i = 0; i < additional_driver.length; i++) {
    let additional = additional_driver[i];
    newRows.push({
      id: additional.relation_id,
      type: "Additional Driver",
      partner_id: additional.bp_id,
      name: additional.nick_name && !_.isEmpty(additional.nick_name) ? additional.nick_name : additional.bp_name,
      // nickname: additional.bp_name,
      main_driver: "N",
    });
  }

  return returnSuccess(200, newRows, res);
};

exports.add_main_driver = async (req, res) => {
  let version_id = req.body.version_id ? req.body.version_id : "";
  if (!version_id || _.isEmpty(version_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let fullName = req.body.fullName ? req.body.fullName : "";
  let phoneNumber = req.body.phoneNumber ? "60" + req.body.phoneNumber : "";
  let skip = req.body.skip ? req.body.skip : "N";

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  // Get Policy Information
  let policy_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
  policy_url = policy_url.replace("{{versionID}}", version_id);
  // policy_url = policy_url.replace("?expand=policy", "");

  let policy = await common
    .getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C", true)
    .catch((err) => {
      console.log(
        "Get Policy Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });
  if (!policy) return returnError(req, 500, "NORECORDFOUND", res);

  // Get Vehicle Information  
  let vehicle_url = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
  vehicle_url = vehicle_url.replace('{{vehicle}}', policy.items[0].id);
  let vehicle = await common.getAPI(vehicle_url, {}, headers_i2go, req.user.psusrunm, 'C', true);
  if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);

  let veh_no = await getVehicle_field(vehicle.attributes, 'vehicle_registration_number');
  let veh_chassis = await getVehicle_field(vehicle.attributes, 'chassis_number');

  let partner_id = "";
  let main_driver = {};
  let userName = "";

  // Duplicate Check 
  let existing_bp = await psmbrvmd.findOne({
    where: {
      psmbrphn: req.body.phoneNumber
    }, raw: true
  });

  if (!existing_bp) {
    // Generate Unique User ID -- userName
    let next_sqn = await common.getNextRunning('BP')
    if (!next_sqn || _.isEmpty('' + next_sqn)) next_sqn = mbr_sqn;
    else next_sqn = "BP" + next_sqn;

    userName = next_sqn;
  } else {
    userName = existing_bp.psmbrunm
  }

  // Validate Input
  if (skip == "N") {
    let errors = {};
    let err_ind = false;
    if (!version_id || _.isEmpty(version_id)) {
      errors.policy_id = "FIELDISREQUIRED";
      err_ind = true;
    }

    if (!fullName || _.isEmpty(fullName)) {
      errors.fullName = "FIELDISREQUIRED";
      err_ind = true;
    }

    if (!phoneNumber || _.isEmpty(phoneNumber)) {
      errors.phoneNumber = "FIELDISREQUIRED";
      err_ind = true;
    }

    if (err_ind) return returnError(req, 400, errors, res);

    // Create Partner
    body = {
      fullName: fullName,
      userName: userName,
      phoneNumber: phoneNumber,
      gender: "Male",
      dob: "1900-01-01",
      maritalStatus: "Single",
      duplicateCheck: true,
      duplicateCheckFields: ["phone_mobile"],
      incrementEmail: false,
      skip_notifications: true
    };

    // Create BP
    let create_bp_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_regUser.url;
    let resp = await common
      .postAPI(create_bp_url, body, headers_i2go, req.user.psmbruid, "C")
      .catch((err) => {
        console.log(
          "Create BP Error",
          err && err.response ? err.response : err
        );
        console.log(
          "Create BP Error > More",
          err && err.response && err.response.data ? err.response.data : ""
        );
        return "";
      });

    // Validate Response to see if it is existing member
    if (resp.message == "User Fetched!") {
      // Existing Records
      main_driver = await psmbrvmd.findOne({
        where: {
          psmbrpid: resp.data.self.id
        }, raw: true
      });

      if (main_driver) {
        let app_member = await psmbrprf.findOne({
          where: {
            psmbrpid: resp.data.self.id
          }, raw: true
        });

        if (app_member && app_member.psmbruid != req.user.psmbruid) {
          // if (main_driver.psmbrsts != "A")
          //   return returnError(req, 500, "INVALIDUSER", res);

          // Check if Have Previously Pending request
          let previous = await psmbrrqt.findOne({
            where: {
              psmbruid: app_member.psmbruid,
              psrqttyp: "AD",
              psrqtmbr: req.user.psmbruid,
              psrqtkey: vehicle.self.id,
            },
            raw: true,
          });
          let resend = false;
          if (previous && previous.psrqtaut == "PEN") resend = true;

          // Check if need to create nickname profile 
          let nickname_profile = await psmbrdnm.findOne({
            where: {
              psmbruid: req.user.psmbruid,
              psmdruid: resp.data.self.id
            }, raw: true
          });
          if (!nickname_profile) {
            await psmbrdnm.create({
              psmbruid: req.user.psmbruid,
              psmdruid: resp.data.self.id,
              psmbrnme: resp.data.self.fullName,
              psmbrnnm: req.body.fullName
            })
          } else {
            await psmbrdnm.update({
              psmbrnme: resp.data.self.fullName,
              psmbrnnm: req.body.fullName
            }, {
              where: {
                id: nickname_profile.id
              }
            });
          }

          await common.writeRequestToMember(req.user.psmbruid, app_member, {
            type: "AD",
            remark: "",
            key: vehicle.self.id,
            ref: resend ? previous.psnotref : "",
            veh_no: veh_no && !_.isEmpty(veh_no) ? veh_no : veh_chassis,
          }, app_member.psmbrpln, resend, req.user.psmbruid).then(() => {
            return returnSuccess(200, "REQUESTSENT", res);
          }).catch(err => {
            // What to do? cant send push notification....
            console.log("Write Request Error", err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
          });

        } else if (app_member && app_member.psmbruid == req.user.psmbruid) {
          // Self Assign
          main_driver = app_member;
        } else {
          // Send Whatsapp Message to Invite Onboard
          await send_whatsapp(phoneNumber, veh_no && !_.isEmpty(veh_no) ? veh_no : veh_chassis);
        }
      } else {
        // Send Whatsapp Message to Invite Onboard
        await send_whatsapp(phoneNumber, veh_no && !_.isEmpty(veh_no) ? veh_no : veh_chassis);
      }
    } else {
      await psmbrvmd.create({
        psmbrpid: resp.data.self.id,
        psmbrunm: userName,
        psmbrpwd: resp.data.password,
        psmbrphn: phoneNumber,
        psmbrtyp: "MD",
        psmbrctp: "CUST"
      });

      await psmbrdnm.create({
        psmbruid: req.user.psmbruid,
        psmdruid: resp.data.self.id,
        psmbrnme: resp.data.self.fullName,
        psmbrnnm: req.body.fullName
      })

      temp_member_ind = true;
      main_driver = {
        psmbrphn: resp.data.phoneNumber,
        psmbreml: resp.data.email,
        psmbrpid: resp.data.self.id,
        psmbrnme: resp.data.fullName
      }

      // Send Whatsapp Message to Invite Onboard
      await send_whatsapp(phoneNumber, veh_no && !_.isEmpty(veh_no) ? veh_no : veh_chassis);
      // let template = await common.getTemplateInformation("SLS015").catch(err => { return ""; });
      // if (template && !_.isEmpty(template)) {
      //   let receivers = await common.formatReceiver(phoneNumber, "WAP");
      //   let members_with_lang = receivers.not_found;

      //   let toSend = await common.formatWhatsappRecvContent(members_with_lang, template, {});
      //   await common.infoBipWhatsapp(toSend, template, 'ADH', 'SYS', template.channel).catch(err => {
      //     console.log("Send Whatsapp Notification Error: ", err.response && err.response.data ? err.response.data : err.response);
      //   });
      // }
    }

    partner_id = resp.data.self.id;
  } else {
    partner_id = req.user.psmbrpid;
    // Set This Vehicle as Favourite Vehicle
    await psmbrprf.update({
      psmbrfav: version_id
    }, {
      where: {
        id: member.id
      }
    });
  }

  let new_main_driver = await psmbrvmd.findOne({
    where: {
      psmbrpid: partner_id
    }, raw: true
  });

  // Get Previous Main Driver
  let previous_main_driver = await get_main_driver(version_id, headers_i2go, req.user.psmbruid);

  // Connect to Policy
  let body_relation = {
    policyVersion: version_id,
    linkTo: partner_id,
  };

  await common
    .postAPI(
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_add.url,
      body_relation,
      headers_i2go,
      req.user.psmbruid,
      "C"
    )
    .catch((err) => {
      console.log(
        "Create Relationship error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });

  // Update GoRewards Policy Main Driver
  await rewards_common.md_maintenance(policy.policy.self.id, partner_id, "ADD").catch(err => {
    console.log("Add Main Driver to Rewards Policy Error", err);
  });

  // Check isFav
  // let defaultFav = await psmbrveh.findOne({
  //   where: {
  //     psmdruid: partner_id,
  //     // psvehfav: "Y"
  //   }, raw: true
  // });

  // let setFav = false;
  // if (!defaultFav) setFav = true;

  // Update psmbrveh Main Driver
  await psmbrveh.update({
    psmdruid: partner_id,
    // psvehfav: setFav ? "Y" : "N"
  }, {
    where: {
      psmbrvid: policy.items[0].id
    }
  });

  // De-activate Previous Driver Period tag
  if (previous_main_driver) {
    let previous = await psmbrprf.findOne({
      where: {
        psmbrpid: previous_main_driver
      }, raw: true, attributes: ['psmbrdid']
    });
    if (previous && !_.isEmpty(previous.psmbrdid)) {
      let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
      await common.postAPI(deactivate_url, {}, {
        accept: 'application/json',
        DeviceToken: previous.psmbrdid
      }, req.user.psmbruid, "C").catch(err => {
        console.log("Failed to Deactivate Previous Main Driver Tag", err);
      });
    }
  }

  // De-activate Current Driver Period tag
  if (new_main_driver && !_.isEmpty(new_main_driver.psmbrdid)) {
    let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
    await common.postAPI(deactivate_url, {}, {
      "accept": 'application/json',
      "DeviceToken": new_main_driver.psmbrdid
    }, req.user.psmbruid, "C").catch(err => {
      console.log("Failed to Deactivate Existing Main Driver Tag", err);
    });

    // Activate current Driver Period tag
    let activate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_activate_tag;
    await common.postAPI(activate_url, {
      Tag: policy.policy.number,
      Type: "UserApp"
    }, {
      "accept": 'application/json',
      "content-type": 'application/json',
      "DeviceToken": new_main_driver.psmbrdid
    }, req.user.psmbruid, "C").catch(err => {
      console.log("Failed to Activate Main Driver Tag", err);
    });
  }

  return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
}

exports.change_main_driver = async (req, res) => {
  let version_id = req.body.version_id ? req.body.version_id : "";
  if (!version_id || _.isEmpty(version_id))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);
  let partner_id = req.body.partner_id ? req.body.partner_id : "";
  if (!partner_id || _.isEmpty(partner_id))
    return returnError(req, 500, "RECORDIDISREQUIRED", res);
  let id = req.body.id ? req.body.id : "";

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  // Get Policy Information
  let policy_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
  policy_url = policy_url.replace("{{versionID}}", version_id);
  policy_url = policy_url.replace("?expand=policy", "");

  let policy = await common
    .getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C", true)
    .catch((err) => {
      console.log(
        "Get Policy Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });
  if (!policy) return returnError(req, 500, "NORECORDFOUND", res);

  // Get Main Driver Relation ID
  let get_maindriver_id =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
  get_maindriver_id = get_maindriver_id.replace("{{RELATION}}", "MAINDRV");
  let maindriver_id = await common
    .getAPI(get_maindriver_id, {}, headers_i2go, req.user.psmbruid, "C", true)
    .catch((err) => {
      console.log(
        "Get Main Driver Type Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

  // Get New Main Driver
  let new_main_driver = await psmbrvmd.findOne({
    where: {
      psmbrpid: partner_id
    }, raw: true
  });

  // Get Previous Main Driver
  let previous_main_driver = await get_main_driver(version_id, headers_i2go, req.user.psmbruid);

  // Get I2Go BP - LIMAU
  let main_driver = await psmbrvmd.findOne({
    where: {
      psmbrpid: partner_id,
    },
    raw: true,
  });

  if (!main_driver) {
    // Check Registered?
    let registered = await psusrprf.findOne({
      where: {
        psmbrpid: partner_id
      }, raw: true, attributes: ['psusrunm', 'psusrpwd']
    });

    // Get BP Information from I2Go
    let get_bp_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_getUserById.url;
    get_bp_url = get_bp_url.replace("{{partnerID}}", partner_id);
    let bp = await common.getAPI(get_bp_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
      console.log("Get BP error", err && err.response ? err.response.data ? err.response.data : err.response : err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });

    if (bp) {
      //Generate Unique User ID
      let next_sqn = await common.getNextRunning('BP')
      if (!next_sqn || _.isEmpty('' + next_sqn)) next_sqn = mbr_sqn;
      else next_sqn = "BP" + next_sqn;

      await psmbrvmd.create({
        psmbrpid: partner_id,
        psvmduid: next_sqn,
        psmbrunm: registered ? registered.psusrunm : "",
        psmbrpwd: registered ? registered.psusrpwd : "",
        psmbrphn: registered ? registered.psusrphn : bp.phoneMobile,
        psmbrreg: registered ? "Y" : "N",
        psmbrtyp: "MB",
        psmbrctp: "IND"
      });
    } else {
      console.log("Unable to find the BP from i2go System");
      return returnError(req, 500, "NORECORDFOUND", res);
    }
  }

  // Connect to Policy
  let body_relation = {
    policyVersion: version_id,
    linkTo: partner_id,
  };

  await common
    .postAPI(
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_add.url,
      body_relation,
      headers_i2go,
      req.user.psmbruid,
      "C"
    ).then(async () => {
      // Update GoRewards Main Driver
      await rewards_common.md_maintenance(policy.policy.id, partner_id, "UPD").catch(err => {
        console.log("Update GoRewards Main Driver Error", err);
      });

      // Update psmbrveh Main Driver
      await psmbrveh.update({
        psmdruid: partner_id
      }, {
        where: {
          psmbrvid: policy.items[0].id
        }
      });

      // Set Main Driver Favourite Vehicle
      let new_main_driver_profile = await psmbrprf.findOne({
        where: {
          psmbrpid: partner_id
        }, raw: true
      });
      if (new_main_driver_profile) {
        await psmbrprf.update({
          psmbrfav: version_id
        }, {
          where: {
            id: new_main_driver_profile.id
          }
        });
      }

      // De-activate Previous Driver Period tag
      if (previous_main_driver) {
        let previous = await psmbrprf.findOne({
          where: {
            psmbrpid: previous_main_driver
          }, raw: true, attributes: ['psmbrdid']
        });

        if (previous && !_.isEmpty(previous.psmbrdid)) {
          let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
          await common.postAPI(deactivate_url, {}, {
            accept: 'application/json',
            DeviceToken: previous.psmbrdid
          }, req.user.psmbruid, "C").catch(err => {
            console.log("Failed to Deactivate Previous Main Driver Tag", err);
          });
        }
      }

      if (new_main_driver && !_.isEmpty(new_main_driver.psmbrdid)) {
        // De-activate Current Driver Period tag
        let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
        await common.postAPI(deactivate_url, {}, {
          accept: 'application/json',
          DeviceToken: new_main_driver.psmbrdid
        }, req.user.psmbruid, "C").catch(err => {
          console.log("Failed to Deactivate Existing Main Driver Tag", err);
        });

        // Activate current Driver Period tag
        let activate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_activate_tag;
        await common.postAPI(activate_url, {
          Tag: policy.policy.number,
          Type: "UserApp"
        }, {
          "accept": 'application/json',
          "content-type": 'application/json',
          "DeviceToken": new_main_driver.psmbrdid
        }, req.user.psmbruid, "C").catch(err => {
          console.log("Failed to Activate Main Driver Tag", err);
        });
      }

      return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    }).catch(err => {
      console.log("Create Relationship error", err && err.response ? err.response.data ? err.response.data : err.response : err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    })

  // let change_driver_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_upd.url;
  // change_driver_url = change_driver_url.replace("{{policyPartnerRelationID}}", id);
  // await common.postAPI(
  //   change_driver_url,
  //   { relationshipType: maindriver_id[0].self.id }, headers_i2go,
  //   req.user.psmbruid, "C", "A").then(async () => {
  //     // Update GoRewards Main Driver
  //     await rewards_common.md_maintenance(policy.policy.id, partner_id, "UPD").catch(err => {
  //       console.log("Update GoRewards Main Driver Error", err);
  //     });

  //     // Update psmbrveh Main Driver
  //     await psmbrveh.update({
  //       psmdruid: partner_id
  //     }, {
  //       where: {
  //         psmbrvid: policy.items[0].id
  //       }
  //     });

  //     // Set Main Driver Favourite Vehicle
  //     let new_main_driver_profile = await psmbrprf.findOne({
  //       where: {
  //         psmbrpid: partner_id
  //       }, raw: true
  //     });
  //     if (new_main_driver_profile) {
  //       await psmbrprf.update({
  //         psmbrfav: version_id
  //       }, {
  //         where: {
  //           id: new_main_driver_profile.id
  //         }
  //       });
  //     }

  //     // De-activate Previous Driver Period tag
  //     if (previous_main_driver) {
  //       let previous = await psmbrprf.findOne({
  //         where: {
  //           psmbrpid: previous_main_driver
  //         }, raw: true, attributes: ['psmbrdid']
  //       });

  //       if (previous && !_.isEmpty(previous.psmbrdid)) {
  //         let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
  //         await common.postAPI(deactivate_url, {}, {
  //           accept: 'application/json',
  //           DeviceToken: previous.psmbrdid
  //         }, req.user.psmbruid, "C").catch(err => {
  //           console.log("Failed to Deactivate Previous Main Driver Tag", err);
  //         });
  //       }
  //     }

  //     if (new_main_driver && !_.isEmpty(new_main_driver.psmbrdid)) {
  //       // De-activate Current Driver Period tag
  //       let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
  //       await common.postAPI(deactivate_url, {}, {
  //         accept: 'application/json',
  //         DeviceToken: new_main_driver.psmbrdid
  //       }, req.user.psmbruid, "C").catch(err => {
  //         console.log("Failed to Deactivate Existing Main Driver Tag", err);
  //       });

  //       // Activate current Driver Period tag
  //       let activate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_activate_tag;
  //       await common.postAPI(activate_url, {
  //         Tag: policy.policy.number,
  //         Type: "UserApp"
  //       }, {
  //         "accept": 'application/json',
  //         "content-type": 'application/json',
  //         "DeviceToken": new_main_driver.psmbrdid
  //       }, req.user.psmbruid, "C").catch(err => {
  //         console.log("Failed to Activate Main Driver Tag", err);
  //       });
  //     }

  //     return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
  //   }).catch(err => {
  //     console.log("Create Relationship error", err && err.response ? err.response.data ? err.response.data : err.response : err);
  //     return returnError(req, 500, "UNEXPECTEDERROR", res);
  //   })
}

exports.create_endorsement = async (req, res) => {
  let version_id = req.body.version_id ? req.body.version_id : "";
  let type = req.body.type ? req.body.type : "POCL";

  // Extra Fields
  let start_date = req.body.start_date ? req.body.start_date : "";
  let end_date = req.body.end_date ? req.body.end_date : "";

  // Address Information
  let address_line1 = req.body.address_line1 ? req.body.address_line1 : "";
  let address_unit_no = req.body.address_unit_no
    ? req.body.address_unit_no
    : "";
  let address_building = req.body.address_building
    ? req.body.address_building
    : "";
  let address_city = req.body.address_city ? req.body.address_city : "";
  let address_postal_code = req.body.address_postal_code
    ? req.body.address_postal_code
    : "";
  let address_state = req.body.address_state ? req.body.address_state : "";
  let address_country = req.body.address_country
    ? req.body.address_country
    : "";

  // Policy Holder Information
  let holder_name = req.body.holder_name ? req.body.holder_name : "";

  // Profile Information
  let gender = req.body.gender ? req.body.gender : "";
  let marital_status = req.body.marital_status ? req.body.marital_status : "";
  let full_name = req.body.full_name ? req.body.full_name : "";
  let id_number = req.body.id_number ? req.body.id_number : "";

  // Vehicle Information
  let veh_make = req.body.veh_make ? req.body.veh_make : "";
  let veh_model = req.body.veh_model ? req.body.veh_model : "";
  let veh_variant = req.body.veh_variant ? req.body.veh_variant : "";
  let veh_year = req.body.veh_year ? req.body.veh_year : "";
  let veh_cc = req.body.veh_cc ? req.body.veh_cc : "";
  let veh_engine = req.body.veh_engine ? req.body.veh_engine : "";
  let veh_chassis = req.body.veh_chassis ? req.body.veh_chassis : "";
  let veh_seat_cap = req.body.veh_seat_cap ? req.body.veh_seat_cap : "";
  let financed_by = req.body.financed_by ? req.body.financed_by : "";
  let veh_usage = req.body.veh_usage ? req.body.veh_usage : "";
  let veh_period = req.body.veh_period ? req.body.veh_period : "";

  // Additional Perils
  let peril_type = req.body.peril_type ? req.body.peril_type : "";
  let windscreen_sum_insured = req.body.windscreen_sum_insured
    ? req.body.windscreen_sum_insured
    : 0;

  let road_tax = req.body.road_tax ? req.body.road_tax : "";
  let road_tax_month = req.body.road_tax_month ? req.body.road_tax_month : "";
  let gap = req.body.gap ? req.body.gap : "";
  let gap_coverage = req.body.gap_coverage ? req.body.gap_coverage : "";

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  // Get Policy Version Information
  let policy_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
  policy_url = policy_url.replace("{{versionID}}", version_id);
  policy_url = policy_url.replace("?expand=policy", "?expand=policy,items");

  let policy = await common
    .getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C", true)
    .catch((err) => {
      console.log(
        "Get Policy Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });
  if (!policy || _.isEmpty(policy))
    return returnError(req, 500, "NORECORDFOUND", res);
  let policy_id = policy.policy.self.id;
  let vehicle = policy.items[0];
  let customer_id = policy.policy.holder.id;
  let customer_href = policy.policy.holder.href;

  // Check Existing Draft
  if (type != 'POCL') {
    let get_draft_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_draft.url;
    get_draft_url = get_draft_url.replace("{{policyID}}", policy_id);
    let existing_draft = await common
      .getAPI(get_draft_url, {}, headers_i2go, req.user.psmbruid, "C", true)
      .catch((err) => {
        console.log(
          "Get Policy Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });
    if (existing_draft.length > 0) {
      existing_draft = existing_draft[0];
      // Check Existing Draft Status
      let incomplete_url =
        process.env.I2GO_BASE_URL + i2goConfig.i2go_quotation_detail.url;
      incomplete_url = incomplete_url.replace(
        "{{incompleteOrderID}}",
        existing_draft.incompleteOrder.id
      );

      let incompleteOrder = await common
        .getAPI(incomplete_url, {}, headers_i2go, req.user.psmbruid, "C")
        .catch((err) => {
          console.log("Get Incomplete Order Error", err);
          return "";
        });
      if (
        incompleteOrder.status != "paid" ||
        incompleteOrder.status != "rejected"
      )
        return returnError(req, 500, "MTADRAFTEXIST", res);
    }
  }

  // Format Today Date
  let today_date = new Date();
  let today_yyyy = today_date.getFullYear();
  let today_mm = today_date.getMonth() + 1;
  let today_dd = today_date.getDate();

  let draft_option = {
    skipRating: true,
    sendEmail: false,
    saveToDb: true,
    createAsDraft: true,
    endorsementNote: {
      key: "MTA APP",
    },
    startDate: today_yyyy + "-" + today_mm + "-" + today_dd, //"2024-02-16",
    createOfflineTransaction: false,
    attributes: [],
  };

  let policy_cancellation = false;
  if (type == "NCDI") {
    // Get i2go customer profile
    let get_bp_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_getUser.url;
    get_bp_url = get_bp_url.replace("{{partnerID}}", customer_id);

    let customer_i2go = await common
      .getAPI(get_bp_url, {}, headers_i2go, req.user.psmbruid, "C", true)
      .catch((err) => {
        console.log(
          "Get Customer Information Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });
    if (!customer_i2go || _.isEmpty(customer_i2go))
      return returnError(req, 400, { customer_id: "INVALIDDATAVALUE" }, res);

    let attributes = vehicle.attributes;
    veh_no = await getVehicle_field(attributes, "vehicle_registration_number");
    let prev_veh_no = await getVehicle_field(
      attributes,
      "previous_vehicle_registration_number"
    );
    let veh_chassis = await getVehicle_field(attributes, "chassis_number");
    let ncd_transfer = await getVehicle_field(attributes, "has_previous_ncd");
    let windscreen_sum_insured = await getVehicle_field(
      attributes,
      "windscreen_sum_insured"
    );

    // Get NCD Information
    let get_ncd_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_ncd_information.url;
    let get_ncd_body = {
      ins_code: 450,
      ref_no: "ENQ01",
      doctype: "ENQ",
      pre_veh_no: ncd_transfer == "Y" ? prev_veh_no : veh_no,
      id_no_1: customer_i2go.idNumber,
      cover_type: "3",
      veh_class: "02",
      veh_used: "1",
      cur_veh_no: veh_no && !_.isEmpty(veh_no) ? veh_no : "NA",
      cur_chassis_no: veh_chassis && !_.isEmpty(veh_chassis) ? veh_chassis : new Date().getTime(),
    };

    let ncd_information = await common
      .postAPI(get_ncd_url, get_ncd_body, headers_i2go, req.user.psmbruid, "C")
      .catch((err) => {
        console.log(
          "Get NCD Information Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });
    if (ncd_information && !_.isEmpty(ncd_information)) {
      ncd_information = ncd_information.data;
      let ncd_effective_date =
        ncd_information.curNcdEffDt.substring(0, 2) +
        "/" +
        ncd_information.curNcdEffDt.substring(2, 4) +
        "/" +
        ncd_information.curNcdEffDt.substring(4, 8);
      let ncd_expiry_date =
        ncd_information.curNcdExpDt.substring(0, 2) +
        "/" +
        ncd_information.curNcdExpDt.substring(2, 4) +
        "/" +
        ncd_information.curNcdExpDt.substring(4, 8);
      let next_ncd_effective_date =
        ncd_information.nxtNcdEffDt.substring(0, 2) +
        "/" +
        ncd_information.nxtNcdEffDt.substring(2, 4) +
        "/" +
        ncd_information.nxtNcdEffDt.substring(4, 8);

      // Get NCD %
      let get_ncd_perc_url =
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_ncd_percentage.url;
      get_ncd_perc_url = get_ncd_perc_url.replace(
        "{{key}}",
        ncd_information.curNcdLevel > 5 ? 5 : curNcdLevel
      );
      let ncd_percentage = await common
        .getAPI(
          get_ncd_perc_url,
          {},
          headers_i2go,
          req.user.psmbruid,
          "C",
          true
        )
        .catch((err) => {
          console.log(
            "Get NCD Percentage Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return "";
        });
      if (!ncd_percentage || ncd_percentage.length < 1) ncd_percentage = 0;
      else ncd_percentage = ncd_percentage[0].value;

      attributes = await updVehicle_field(
        attributes,
        "ncd_prev_veh_no",
        "NCD Previous Vehicle Registration Number",
        ncd_transfer == "Y" ? prev_veh_no : veh_no,
        ncd_transfer == "Y" ? prev_veh_no : veh_no
      );
      attributes = await updVehicle_field(
        attributes,
        "ncd_curr_veh_no",
        "NCD Current Vehicle Registration Number",
        veh_no,
        veh_no
      );
      attributes = await updVehicle_field(
        attributes,
        "ncd_percentage",
        "No Claim Discount (NCD)",
        ncd_percentage,
        ncd_percentage
      );
      attributes = await updVehicle_field(
        attributes,
        "ncd_vehicle_own_damage_claim",
        "NCD Vehicle Own Damage Claim",
        ncd_information.subResp["E003"] ? true : false,
        ncd_information.subResp["E003"] ? true : false
      );
      attributes = await updVehicle_field(
        attributes,
        "ncd_theft_claim",
        "NCD Theft Claim",
        ncd_information.respCode == "094" ? true : false,
        ncd_information.respCode == "094" ? true : false
      );
      attributes = await updVehicle_field(
        attributes,
        "next_ncd_effective_date",
        "Next NCD Effective Date",
        next_ncd_effective_date,
        next_ncd_effective_date
      );
      attributes = await updVehicle_field(
        attributes,
        "next_ncd_level",
        "Next NCD Level",
        nxtNcdLevel,
        nxtNcdLevel
      );
      attributes = await updVehicle_field(
        attributes,
        "curr_ncd_level",
        "Current NCD Level",
        curNcdLevel,
        curNcdLevel
      );
      attributes = await updVehicle_field(
        attributes,
        "cur_ncd_eff_dt",
        "Current NCD Effective Date",
        ncd_effective_date,
        ncd_effective_date
      );
      attributes = await updVehicle_field(
        attributes,
        "cur_ncd_exp_dt",
        "Current NCD Expiry Date",
        ncd_expiry_date,
        ncd_expiry_date
      );
      attributes = await updVehicle_field(
        attributes,
        "ncd_windscreen_sum_insured",
        "NCD Windscreen Sum Insured",
        windscreen_sum_insured,
        windscreen_sum_insured
      );
      attributes = await updVehicle_field(
        attributes,
        "ncd_windscreen_claim",
        "NCD Windscreen Claim",
        ncd_information.subResp["E004"] ? true : false,
        ncd_information.subResp["E004"] ? true : false
      );

      // Trigger Patch Vehicle
      let patch_vehicle_path =
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
      patch_vehicle_path = patch_vehicle_path.replace(
        "{{vehicle}}",
        vehicle.self.id
      );

      await common
        .postAPI(
          patch_vehicle_path,
          { attributes: attributes },
          headers_i2go,
          req.user.psmbruid,
          "C",
          "A"
        )
        .catch((err) => {
          console.log(
            "Patch Vehicle Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }

    draft_option.attributes.push({
      key: "mta_type",
      key_display: "MTA Type",
      value: "ncd_inclusion",
      value_display: "MTA NCD Inclusion",
    });
  } else if (type == "NCDE") {
    draft_option.attributes.push({
      key: "mta_type",
      key_display: "MTA Type",
      value: "ncd_exclusion",
      value_display: "NCD Withdrawal",
    });

    // Format Start Date
    let tempDate = new Date(start_date);
    let dateYYYY = tempDate.getFullYear();
    let dateMM = _.padStart(tempDate.getMonth() + 1, 2, "0");
    let dateDD = _.padStart(tempDate.getDate() + 1, 2, "0");
    draft_option.startDate = dateYYYY + "-" + dateMM + "-" + dateDD;

  } else if (type == "WSRI") {
    draft_option.attributes.push({
      key: "mta_type",
      key_display: "MTA Type",
      value: "windscreen_reinstatement",
      value_display: "Windscreen Reinstatement",
    });
  } else if (type == "ADPR") {
    draft_option.attributes.push({
      key: "mta_type",
      key_display: "MTA Type",
      value: "extra_benefits",
      value_display: "Inclusion Of Extra Benefits",
    });

    // Check if include / exclude Additional Perils
    let additional_items = await additional_perils(
      headers_i2go,
      req.user.psusrunm,
      true,
      true
    ).catch((err) => {
      console.log(
        "Create Vehicle Get Additional Perils Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

    let valid = false;
    valid = await check_peril_exist(additional_items, peril_type);
    if (!valid)
      return returnError(req, 400, { peril_type: "INVALIDDATAVALUE" }, res);
    let attributes = vehicle.attributes;

    let validate_documents = false;
    if (peril_type == "guaranteed_asset_protection") {
      // GAP
      if (!gap || _.isEmpty(gap))
        return returnError(req, 400, { gap: "FIELDISREQUIRED" }, res);

      if (gap == "Y") {
        if (!gap_coverage || _.isEmpty("" + gap_coverage))
          return returnError(
            req,
            400,
            { gap_coverage: "FIELDISREQUIRED" },
            res
          );
        else {
          let available_coverage = await check_peril_exist(
            additional_items,
            peril_type,
            true
          );
          available_coverage = available_coverage.gap_coverage.data;
          if (!available_coverage.includes(gap_coverage))
            return returnError(
              req,
              400,
              { gap_coverage: "INVALIDDATAVALUE" },
              res
            );
        }
        attributes = await updVehicle_field(
          attributes,
          "gap_coverage",
          "Gap Coverage",
          gap_coverage,
          gap_coverage
        );
        attributes = await updVehicle_field(
          attributes,
          "guaranteed_asset_protection",
          "Guaranteed Asset Protection (GAP)",
          true,
          "Yes"
        );
      } else if (gap == "N") {
        attributes = await updVehicle_field(
          attributes,
          "guaranteed_asset_protection",
          "Guaranteed Asset Protection (GAP)",
          false,
          "No"
        );
      } else return returnError(req, 400, { gap: "INVALIDDATAVALUE" }, res);
    } else if (peril_type == "windscreen") {
      // Windscreen
      if (!windscreen_sum_insured || _.isEmpty("" + windscreen_sum_insured))
        return returnError(
          req,
          400,
          { windscreen_sum_insured: "FIELDISREQUIRED" },
          res
        );
      else {
        let minimum_sum_amount = await check_peril_exist(
          additional_items,
          peril_type,
          true
        );
        minimum_sum_amount = minimum_sum_amount.windscreen_sum_insured.data;
        if (windscreen_sum_insured < minimum_sum_amount)
          return returnError(
            req,
            400,
            { windscreen_sum_insured: "INVALIDDATAVALUE" },
            res
          );
      }
      attributes = await updVehicle_field(
        attributes,
        "windscreen",
        "Windscreen",
        true,
        "Yes"
      );
      attributes = await updVehicle_field(
        attributes,
        "windscreen_sum_insured",
        "Windscreen Sum Insured",
        windscreen_sum_insured,
        windscreen_sum_insured
      );

      validate_documents = true;
    } else if (peril_type == "flood"
      || peril_type == "special_perils"
      || peril_type == "ice_bundled_benefits"
      || peril_type == "roadside_assistance_unlimited"
      || peril_type == "motorist_personal_accident" || peril_type == "llp") {
      validate_documents = true;
    } else if (peril_type == "roadtax") {
      // Road Tax
      if (!road_tax || _.isEmpty(road_tax))
        return returnError(req, 400, { road_tax: "FIELDISREQUIRED" }, res);
      if (road_tax == "Y") {
        if (!road_tax_month || _.isEmpty(road_tax_month))
          return returnError(
            req,
            400,
            { road_tax_month: "FIELDISREQUIRED" },
            res
          );
        else if (
          road_tax_month != "6" &&
          road_tax_month != 6 &&
          road_tax_month != "12" &&
          road_tax_month != 12
        )
          return returnError(
            req,
            400,
            { road_tax_month: "INVALIDDATAVALUE" },
            res
          );

        if (road_tax_month == "6") {
          body.attributes = await updVehicle_field(
            body.attributes,
            "road_tax_six_months",
            "Road Tax (6 months)",
            true,
            "Yes"
          );
          body.attributes = await updVehicle_field(
            body.attributes,
            "road_tax_one_year",
            "Road Tax (1 year)",
            false,
            "No"
          );
        } else {
          body.attributes = await updVehicle_field(
            body.attributes,
            "road_tax_six_months",
            "Road Tax (6 months)",
            false,
            "No"
          );
          body.attributes = await updVehicle_field(
            body.attributes,
            "road_tax_one_year",
            "Road Tax (1 year)",
            true,
            "Yes"
          );
        }
      } else {
        body.attributes = await updVehicle_field(
          body.attributes,
          "road_tax_six_months",
          "Road Tax (6 months)",
          false,
          "No"
        );
        body.attributes = await updVehicle_field(
          body.attributes,
          "road_tax_one_year",
          "Road Tax (1 year)",
          false,
          "No"
        );
      }
    } else
      return returnError(req, 400, { peril_type: "INVALIDDATAVALUE" }, res);

    if (validate_documents) {
      let errors = {};
      let err_ind = false;

      // Upload Document + Video (Optional)
      let car_left = req.body.car_left_document ? req.body.car_left_document : "";
      let car_left_doc = "";
      if (!car_left || _.isEmpty('' + car_left)) {
        err_ind = true;
        errors.car_left_document = "FIELDISREQUIRED";
      } else {
        // Find Document
        car_left_doc = await psdocmas.findOne({
          where: {
            psdocfnm: car_left
          }, raw: true
        });
        if (!car_left_doc) {
          err_ind = true;
          errors.car_left_document = "INVALIDDATAVALUE";
        }
      }

      let car_right = req.body.car_right_document ? req.body.car_right_document : "";
      let car_right_doc = "";
      if (!car_right || _.isEmpty('' + car_right)) {
        err_ind = true;
        errors.car_right_document = "FIELDISREQUIRED";
      } else {
        // Find Document
        car_right_doc = await psdocmas.findOne({
          where: {
            psdocfnm: car_right
          }, raw: true
        });
        if (!car_right_doc) {
          err_ind = true;
          errors.car_right_document = "INVALIDDATAVALUE";
        }
      }

      let car_front = req.body.car_front_document ? req.body.car_front_document : "";
      let car_front_doc = "";
      if (!car_front || _.isEmpty('' + car_front)) {
        err_ind = true;
        errors.car_front_document = "FIELDISREQUIRED";
      } else {
        // Find Document
        car_front_doc = await psdocmas.findOne({
          where: {
            psdocfnm: car_front
          }, raw: true
        });
        if (!car_front_doc) {
          err_ind = true;
          errors.car_front_document = "INVALIDDATAVALUE";
        }
      }

      let car_back = req.body.car_back_document ? req.body.car_back_document : "";
      let car_back_doc = "";
      if (!car_back || _.isEmpty('' + car_back)) {
        err_ind = true;
        errors.car_back_document = "FIELDISREQUIRED";
      } else {
        // Find Document
        car_back_doc = await psdocmas.findOne({
          where: {
            psdocfnm: car_back
          }, raw: true
        });
        if (!car_back_doc) {
          err_ind = true;
          errors.car_back_document = "INVALIDDATAVALUE";
        }
      }

      let car_odometer = req.body.car_odometer_document ? req.body.car_odometer_document : "";
      let car_odometer_doc = "";
      if (!car_back || _.isEmpty('' + car_odometer)) {
        err_ind = true;
        errors.car_odometer_document = "FIELDISREQUIRED";
      } else {
        // Find Document
        car_odometer_doc = await psdocmas.findOne({
          where: {
            psdocfnm: car_odometer
          }, raw: true
        });
        if (!car_odometer_doc) {
          err_ind = true;
          errors.car_odometer_document = "INVALIDDATAVALUE";
        }
      }

      let car_recording = req.body.car_recording_document ? req.body.car_recording_document : "";
      let car_recording_doc = "";
      if (car_back && !_.isEmpty('' + car_recording)) {
        // Find Document
        car_recording_doc = await psdocmas.findOne({
          where: {
            psdocfnm: car_recording
          }, raw: true
        });
        if (!car_recording_doc) {
          err_ind = true;
          errors.car_recording_document = "INVALIDDATAVALUE";
        }
      }

      if (err_ind) return returnError(req, 400, errors, res);

      // Attach Document to I2Go Policy Version
      // Attach Left Image
      let upload_left = await upload_document(car_left_doc, policy.self.href, headers_i2go, req.user.psmbruid, "Car_Left").catch(err => { return false });
      if (!upload_left) {
        console.log("Failed to upload Car Left Image")
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      }

      // Attach Right Image
      let upload_right = await upload_document(car_right_doc, policy.self.href, headers_i2go, req.user.psmbruid, "Car_Right").catch(err => { return false });
      if (!upload_right) {
        console.log("Failed to upload Car Left Image")
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      }

      // Attach Front Image
      let upload_front = await upload_document(car_front_doc, policy.self.href, headers_i2go, req.user.psmbruid, "Car_Front").catch(err => { return false });
      if (!upload_front) {
        console.log("Failed to upload Car Front Image")
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      }

      // Attach Back Image
      let upload_back = await upload_document(car_back_doc, policy.self.href, headers_i2go, req.user.psmbruid, "Car_Back").catch(err => { return false });
      if (!upload_back) {
        console.log("Failed to upload Car Back Image")
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      }

      // Attach Odometer Image
      let upload_odometer = await upload_document(car_odometer_doc, policy.self.href, headers_i2go, req.user.psmbruid, "Car_Odometer").catch(err => { return false });
      if (!upload_odometer) {
        console.log("Failed to upload Car Odometer Image")
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      }

      if (car_recording_doc && !_.isEmpty('' + car_recording_doc)) {
        // Attach Car Recording Image
        let upload_recording = await upload_document(car_recording_doc, policy.self.href, headers_i2go, req.user.psmbruid, "Car_Recording").catch(err => { return false });
        if (!upload_recording) {
          console.log("Failed to upload Car Recording Image")
          return returnError(req, 500, "UNEXPECTEDERROR", res);
        }
      }
    }

    // Trigger Patch Vehicle
    let patch_vehicle_path =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
    patch_vehicle_path = patch_vehicle_path.replace(
      "{{vehicle}}",
      vehicle.self.id
    );

    await common
      .postAPI(
        patch_vehicle_path,
        { attributes: attributes },
        headers_i2go,
        req.user.psmbruid,
        "C",
        "A"
      )
      .catch((err) => {
        console.log(
          "Patch Vehicle Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  } else if (type == "POAM") {
    // Validate Car Registration Card Document
    let reg_card = req.body.registration_card ? req.body.registration_card : "";
    let card_doc = "";
    if (!reg_card || _.isEmpty('' + reg_card)) return returnError(req, 400, { registration_card: "FIELDISREQUIRED" }, res);
    else {
      // Find Document
      card_doc = await psdocmas.findOne({
        where: {
          psdocfnm: reg_card
        }, raw: true
      });
      if (!card_doc) {
        return returnError(req, 400, { registration_card: "INVALIDDATAVALUE" }, res);
      }
    }

    // Attach ID
    let upload_reg_card = await upload_document(card_doc, policy.self.href, headers_i2go, req.user.psmbruid, "ID_Document").catch(err => { return false });
    if (!upload_reg_card) {
      console.log("Failed to upload ID Document")
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    }

    draft_option.attributes.push({
      key: "mta_type",
      key_display: "MTA Type",
      value: "policy_amendments",
      value_display: "Policy Amendments",
    });

    // Update Vehicle
    let attributes = vehicle.attributes;
    let car_make = await getVehicle_field(attributes, "make");
    let car_model = await getVehicle_field(attributes, "model");
    let car_variant = await getVehicle_field(attributes, "variant");
    let car_year = await getVehicle_field(attributes, "year_of_manufacture");
    let car_financed_by = await getVehicle_field(attributes, "financed_by");
    let car_usage = await getVehicle_field(attributes, "type_of_use");
    let car_cc = await getVehicle_field(attributes, "cubic_capacity");
    let car_engine = await getVehicle_field(attributes, "engine_number");
    let car_chassis = await getVehicle_field(attributes, "chassis_number");
    let car_seat = await getVehicle_field(attributes, "seat_capacity");

    if (veh_make && !_.isEmpty(veh_make) && veh_make != car_make)
      attributes = await updVehicle_field(
        attributes,
        "make",
        "Make",
        veh_make,
        veh_make
      );
    if (veh_model && !_.isEmpty(veh_model) && veh_model != car_model)
      attributes = await updVehicle_field(
        attributes,
        "model",
        "Model",
        veh_model,
        veh_model
      );
    if (veh_variant && !_.isEmpty(veh_variant) && veh_variant != car_variant)
      attributes = await updVehicle_field(
        attributes,
        "variant",
        "Variant",
        veh_variant,
        veh_variant
      );
    if (veh_year && !_.isEmpty(veh_year) && veh_year != car_year)
      attributes = await updVehicle_field(
        attributes,
        "year_of_manufacture",
        "Year of Manufacture",
        veh_year,
        veh_year
      );
    if (veh_cc && !_.isEmpty(veh_cc) && veh_cc != car_cc)
      attributes = await updVehicle_field(
        attributes,
        "cubic_capacity",
        "Unit of Measure (Cubic Capacity)",
        veh_cc,
        veh_cc
      );
    if (veh_engine && !_.isEmpty(veh_engine) && veh_engine != car_engine)
      attributes = await updVehicle_field(
        attributes,
        "engine_number",
        "Engine Number",
        veh_engine,
        veh_engine
      );
    if (veh_chassis && !_.isEmpty(veh_chassis) && veh_chassis != car_chassis)
      attributes = await updVehicle_field(
        attributes,
        "chassis_number",
        "Chassis Number",
        veh_chassis,
        veh_chassis
      );
    if (veh_seat_cap && !_.isEmpty(veh_seat_cap) && veh_seat_cap != car_seat)
      attributes = await updVehicle_field(
        attributes,
        "seat_capacity",
        "Seat Capacity",
        veh_seat_cap,
        veh_seat_cap
      );
    if (
      financed_by &&
      !_.isEmpty(financed_by) &&
      financed_by != car_financed_by
    )
      attributes = await updVehicle_field(
        attributes,
        "financed_by",
        "Financed By",
        financed_by,
        financed_by
      );
    if (veh_usage && !_.isEmpty(veh_usage) && veh_usage != car_usage)
      attributes = await updVehicle_field(
        attributes,
        "type_of_use",
        "Type of use",
        veh_usage,
        veh_usage == "private_individual" ? "Individual" : "Company"
      );

    // Format Patch Vehicle Path
    let patch_vehicle_path =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
    patch_vehicle_path = patch_vehicle_path.replace(
      "{{vehicle}}",
      vehicle.self.id
    );

    // Trigger Patch Vehicle
    await common
      .postAPI(
        patch_vehicle_path,
        { attributes: attributes },
        headers_i2go,
        req.user.psmbruid,
        "C",
        "A"
      )
      .catch((err) => {
        console.log(
          "Patch Vehicle Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  } else if (type == "POEX") {
    draft_option.attributes.push({
      key: "mta_type",
      key_display: "MTA Type",
      value: "extend_policy",
      value_display: "Policy Extension",
    });

    // Format End Date
    let tempDate = new Date(end_date);
    let dateYYYY = tempDate.getFullYear();
    let dateMM = _.padStart(tempDate.getMonth() + 1, 2, "0");
    let dateDD = _.padStart(tempDate.getDate() + 1, 2, "0");

    draft_option.attributes.push({
      key: "extension_end_date",
      key_display: "Extension End Date",
      value: dateYYYY + "-" + dateMM + "-" + dateDD,
      value_display: dateYYYY + "-" + dateMM + "-" + dateDD,
    });
  } else if (type == "EXTH") {
    draft_option.attributes.push({
      key: "mta_type",
      key_display: "MTA Type",
      value: "policy_ext_to_thai",
      value_display: "MTA Policy Extension To Thailand",
    });

    // Format Start Date
    let tempDate = new Date(start_date);
    let dateYYYY = tempDate.getFullYear();
    let dateMM = _.padStart(tempDate.getMonth() + 1, 2, "0");
    let dateDD = _.padStart(tempDate.getDate() + 1, 2, "0");

    draft_option.attributes.push({
      key: "thai_ext_start_date",
      key_display: "Thai Extension Start Date",
      value: dateYYYY + "-" + dateMM + "-" + dateDD,
      value_display: dateYYYY + "-" + dateMM + "-" + dateDD,
    });

    // Format End Date
    tempDate = new Date(end_date);
    dateYYYY = tempDate.getFullYear();
    dateMM = _.padStart(tempDate.getMonth() + 1, 2, "0");
    dateDD = _.padStart(tempDate.getDate() + 1, 2, "0");

    draft_option.attributes.push({
      key: "thai_ext_end_date",
      key_display: "Thai Extension End Date",
      value: dateYYYY + "-" + dateMM + "-" + dateDD,
      value_display: dateYYYY + "-" + dateMM + "-" + dateDD,
    });
  } else if (type == "ICSI") {
    let sum_insured = req.body.sum_insured ? req.body.sum_insured : 0;
    if (!sum_insured || _.isEmpty('' + sum_insured)) return returnError(req, 400, { sum_insured: "INVALIDDATAVALUE" }, res);

    draft_option.attributes.push({
      "key": "mta_type",
      "key_display": "MTA Type",
      "value": "policy_amendments",
      "value_display": "Policy Amendments"
    });

    let attributes = vehicle.attributes;
    attributes = await updVehicle_field(attributes, "sum_insured_adjusted", "Sum Insured Adjusted", req.body.sum_insured, req.body.sum_insured);

    // Trigger Patch Vehicle
    let patch_vehicle_path =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
    patch_vehicle_path = patch_vehicle_path.replace(
      "{{vehicle}}",
      vehicle.self.id
    );

    await common
      .postAPI(
        patch_vehicle_path,
        { attributes: attributes },
        headers_i2go,
        req.user.psmbruid,
        "C",
        "A"
      )
      .catch((err) => {
        console.log(
          "Patch Vehicle Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  } else if (type == 'PHAM') {
    // Get Address
    let get_address_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_listAddress.url;
    get_address_path = get_address_path.replace("{{user}}", customer_id);
    let address = await common.getAPI(get_address_path, "", headers_i2go, req.user.psmbruid, "C", true).catch(err => {
      console.log(
        "Get Policy Holder Address Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

    // Update Address
    let update_address_path = "";
    let update_address_type = "";
    let update_address = {};
    if (address_line1 && !_.isEmpty(address_line1)) {
      update_address.businessPartner = customer_href;
      update_address.isDefault = true;
      update_address.types = ["ADDR"];
      update_address.details.line1 = address_line1;
      update_address.details.unit_number = address_unit_no || "";
      update_address.details.building = address_building || "";
      update_address.details.city = address_city || "";
      update_address.details.postalCode = address_postal_code || "";
      update_address.details.state = address_state || "";
      update_address.details.country = address_country || "";

      if (!address) {
        // Create Address
        update_address_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_addAddress.url;
        update_address_type = "P";
      } else {
        // Patch Address
        update_address_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_updAddress.url;
        update_address_path = update_address_path.replace("{{addressID}}", address[0].self.id);
        update_address_type = "U";
      }

      let error = false;
      await common.postAPI(update_address_path, update_address, headers_i2go, req.user.psmbruid, "C", update_address_type).catch(err => {
        console.log(
          "Patch Policy Holder Address Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        error = true;
      })
      if (error) return returnError(req, 500, "UNEXPECTEDERROR", res);
    }

    if (holder_name && !_.isEmpty('' + holder_name)) {
      // Validate ID Card Document (SSM Document, IC Document, Passport Document)
      let id_document = req.body.id_document ? req.body.id_document : "";
      let id_doc = "";
      if (!id_document || _.isEmpty('' + id_document)) return returnError(req, 400, { id_document: "FIELDISREQUIRED" }, res);
      else {
        // Find Document
        id_doc = await psdocmas.findOne({
          where: {
            psdocfnm: id_document
          }, raw: true
        });
        if (!id_doc) {
          return returnError(req, 400, { id_document: "INVALIDDATAVALUE" }, res);
        }
      }

      // Attach ID
      let upload_reg_card = await upload_document(id_doc, policy.self.href, headers_i2go, req.user.psmbruid, "ID_Document").catch(err => { return false });
      if (!upload_reg_card) {
        console.log("Failed to upload ID Document")
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      }

      // Update Policy Holder
      let update_holder = {
        fullName: req.body.holder_name
      }

      // Format Patch Policy Holder Path
      let patch_vehicle_path =
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_patchUser.url;
      patch_vehicle_path = patch_vehicle_path.replace(
        "{{user}}",
        customer_id
      );

      // Trigger Patch Policy Holder
      let error = false;
      await common
        .postAPI(
          patch_vehicle_path,
          update_holder,
          headers_i2go,
          req.user.psmbruid,
          "C",
          "A"
        )
        .catch((err) => {
          console.log(
            "Patch Policy Holder Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          error = true;
        });
      if (error) return returnError(req, 500, "UNEXPECTEDERROR", res);
    }

    draft_option.attributes.push({
      key: "mta_type",
      key_display: "MTA Type",
      value: "policy_amendments",
      value_display: "Policy Amendments",
    });
  } else if (type == 'POCL') {
    policy_cancellation = true;
  }
  else return returnError(req, 400, { type: "INVALIDDATAVALUE" }, res);

  if (!policy_cancellation) {
    let url = "";
    if (existing_draft && existing_draft.length > 0) {
      // Preview MTA Draft - If Exist
      url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_preview_draft.url;
      url = url.replace("{{policyID}}", policy_id);

      // Add Existing Draft Option
      draft_option.existingDraft = existing_draft.self.id
    } else {
      // Create MTA Draft - If Not Exist
      url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_create_draft.url;
      url = url.replace("{{policyID}}", policy_id);
    }

    let draft = await common
      .postAPI(url, draft_option, headers_i2go, req.user.psmbruid, "C", "A")
      .catch((err) => {
        console.log(
          "Patch Draft / Preview Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });
    if (!draft || _.isEmpty(draft))
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    else {
      return returnSuccess(
        200,
        { order_id: draft && draft.endorsedIncompleteOrder && draft.endorsedIncompleteOrder.id ? draft.endorsedIncompleteOrder.id : "" },
        res
      );
    }
  } else {
    let cancellation_date = req.body.cancellation_date ? req.body.cancellation_date : "";
    let bank_id = req.body.bank_id ? req.body.bank_id : "";
    let id_document = req.body.id_document ? req.body.id_document : "";
    let signature_document = req.body.signature_document ? req.body.signature_document : "";

    let errors = {};
    let err_ind = false;
    if (!cancellation_date || _.isEmpty('' + cancellation_date)) {
      errors.cancellation_date = "FIELDISREQUIRED";
      err_ind = true;
    } else {
      let temp_date = new Date(cancellation_date);

      if (_.isNaN(temp_date.getTime())) {
        errors.cancellation_date = "INVALIDDATAVALUE"
        err_ind = true;
      }

      temp_date.setHours(23, 59, 59, 999);
      if (temp_date.getTime() < new Date().getTime()) {
        errors.cancellation_date = "PASTDATE"
        err_ind = true;
      }

      /*let policy_start = new Date(policy.startDate);
      policy_start.setHours(0, 0, 0, 0);
      let policy_end = new Date(policy.endDate);
      policy_end.setHours(23, 59, 59, 999);

      if (temp_date.getTime() < policy_start.getTime() || temp_date.getTime() > policy_end.getTime()) {
        err_ind = true;
        errors.cancellation_date = "INVALIDDATARANGE"
      }*/

      cancellation_date = _.padStart(temp_date.getDate(), 2, '0') + "/" + _.padStart(temp_date.getMonth() + 1, 2, '0') + "/" + temp_date.getFullYear();
    }

    let id_doc = "";
    if (!id_document || _.isEmpty('' + id_document)) {
      errors.id_document = "FIELDISREQUIRED";
      err_ind = true;
    } else {
      // Find Document
      id_doc = await psdocmas.findOne({
        where: {
          psdocfnm: id_document
        }, raw: true
      });
      if (!id_doc) {
        errors.id_document = "INVALIDDATAVALUE";
        err_ind = true;
      }
    }

    let signature_doc = "";
    if (!signature_document || _.isEmpty('' + signature_document)) {
      errors.signature_document = "FIELDISREQUIRED";
      err_ind = true;
    } else {
      // Find Document
      signature_doc = await psdocmas.findOne({
        where: {
          psdocfnm: signature_document
        }, raw: true
      });
      if (!signature_doc) {
        errors.signature_document = "INVALIDDATAVALUE";
        err_ind = true;
      }
    }

    if (!bank_id || _.isEmpty('' + bank_id)) {
      err_ind = true;
      errors.bank_id = "FIELDISREQUIRED"
    }

    if (err_ind) return returnError(req, 400, errors, res);

    // Attach ID
    let upload_id = await upload_document(id_doc, policy.self.href, headers_i2go, req.user.psmbruid, "ID_Document").catch(err => { return false });
    if (!upload_id) {
      console.log("Failed to upload ID Document")
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    }

    // Attach Signature
    let upload_signature = await upload_document(signature_doc, policy.self.href, headers_i2go, req.user.psmbruid, "Signature").catch(err => { return false });
    if (!upload_signature) {
      console.log("Failed to upload Signature Document")
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    }

    // Create Cancellation Request
    let cancellation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_cancellation.url;
    cancellation_url = cancellation_url.replace("{{policyID}}", policy_id);

    let cancellation_body = {
      "submit": true,
      "overrides": {
        "cancellation_type": "cancel_with_refund", // Get from Cancellation Reason choices API
        "cancellation_date": cancellation_date, // cancellation date. Can be today or future date.
        "status_note": "Cancel With Refund", // Get from Cancellation Reason choices API
        "undo_future_cancellation": false
      }
    }

    await common.postAPI(cancellation_url, cancellation_body, headers_i2go, req.user.psmbruid, "C", "D").then(() => {
      // Get Refund Amount
      return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    }).catch(err => {
      let error_msg =
        err && err.response && err.response.data ?
          err.response.data.nonFieldErrors && err.response.data.nonFieldErrors.length > 0 ? err.response.data.nonFieldErrors[0] : err.response.data
          : "";
      return returnError(req, 500, "", res, "I2GOERROR", error_msg);
    });
  }
};

exports.list_policy = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let get_orders_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_vehicles.url;
  get_orders_url = get_orders_url.replace("{{user}}", req.user.psmbrpid);

  let orders = await common
    .getAPI(get_orders_url, {}, headers_i2go, req.user.psmbruid, "C", false)
    .catch((err) => {
      console.log(
        "Get Vehicle Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

  let policies = [];
  // Filtered Out the policy first
  for (var i = 0; i < orders.length; i++) {
    let order = orders[i];
    if (order.type == 'Policy') policies.push(order);
  }
  let new_orders = await vehicle_common.group_vehicle(policies, headers_i2go, req.user.psmbruid);

  let formatted = [];
  for (var i = 0; i < new_orders.length; i++) {
    let obj = new_orders[i];

    // Format Vehicle Details
    let vehicle_name = await getVehicle_field(obj.vehicle.attributes, "app_vehicle");
    let veh_make = await getVehicle_field(obj.vehicle.attributes, "make");
    let veh_model = await getVehicle_field(obj.vehicle.attributes, "model");
    let veh_year = await getVehicle_field(obj.vehicle.attributes, "year_of_manufacture");

    let veh_description = veh_make + " " + veh_model + " " + veh_year;
    let veh_no = await getVehicle_field(obj.vehicle.attributes, "vehicle_registration_number");

    // Get Local Vehicle
    let vehicle = await psmbrveh.findOne({
      where: {
        psvehnme: vehicle_name
      },
      raw: true,
      attributes: [
        "psvehfav",
        "psvehact",
        "psvehbtp",
        "psvehclr",
        "psvehnnm",
      ],
    });

    // Check Claim Status
    let claims = await claim_common.checkClaim(member.psmbruid, obj.version_id, headers_i2go).catch(err => {
      return false;
    });

    if (claims) {
      obj.claims = claims && claims.data ? claims.data : [];
      obj.hotline = claims && claims.hotline ? claims.hotline : "";
    }
    else {
      obj.claims = [];
      obj.hotline = "";
    }

    formatted.push({
      order_type: obj.type,
      order_id: obj.order_id,
      vehicle_id: obj.vehicle_id,
      veh_id: obj.vehicle_id,
      version_id: obj.version_id,
      veh_no: veh_no,
      psvehcpl: veh_no,
      nextRenewal: obj.nextRenewalDate, // Policy Next Renewal Date
      vehicle_nickname: vehicle && vehicle.psvehnnm
        ? vehicle.psvehnnm
        : vehicle_name, // Nick Name - New Field
      vehicle_description: veh_description,
      isFavourite: member.psmbrfav == obj.version_id ? "Y" : "N",
      isActive: vehicle.psvehact,
      position: obj.position,
      id: obj.grouped_vehicle,
      start_date: obj.policy_start,
      end_date: obj.policy_end,
      policy_number: obj.number,
      claim: obj.claims,
      hotline: obj.hotline,
      customer_id: obj.holder_id ? obj.holder_id : ""
    });
  }

  return returnSuccess(200, { data: formatted }, res);
};

exports.list_quotation = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let get_orders_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_vehicles.url;
  get_orders_url = get_orders_url.replace("{{user}}", req.user.psmbrpid);

  let orders = await common
    .getAPI(get_orders_url, {}, headers_i2go, req.user.psmbruid, "C", false)
    .catch((err) => {
      console.log(
        "Get Vehicle Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

  let quotations = [];
  for (var i = 0; i < orders.length; i++) {
    let order = orders[i];
    if (order.type == "Quotation") {
      // Get Policy Version
      let order_id = "";
      order_id = order.href.split("/policy-service/incomplete-orders/")[1];
      order_id = order_id.replace("/", "");

      let veh_no = await getVehicle_field(
        order.item.attributes,
        "vehicle_registration_number"
      );
      let veh_description = await getVehicle_field(
        order.item.attributes,
        "model_description"
      );
      let veh_make = await getVehicle_field(order.item.attributes, "make");
      let veh_model = await getVehicle_field(order.item.attributes, "model");
      let veh_variant = await getVehicle_field(
        order.item.attributes,
        "variant"
      );
      let veh_year = await getVehicle_field(
        order.item.attributes,
        "year_of_manufacture"
      );
      let vehicle_name = await getVehicle_field(
        order.item.attributes,
        "app_vehicle"
      );

      let vehicle = await psmbrveh.findOne({
        where: {
          psmbruid: req.user.psmbruid,
          psvehnme: vehicle_name,
        },
        raw: true,
        attributes: [
          "id"
        ],
      });

      if (vehicle && !order.item.isRemoved) {
        // Get Quotation Details
        let get_quot_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
        get_quot_url = get_quot_url.replace("{{incompleteOrderID}}", order_id);
        get_quot_url = get_quot_url.replace("/?expand=items,policy", "");

        let quot_obj = await common.getAPI(get_quot_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
          console.log(
            "Get Quotation Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return "";
        });
        if (quot_obj && !_.isEmpty(quot_obj)) {
          let type = await quotation_type(quot_obj).catch(err => {
            return "";
          });
          quotations.push({
            order_id: order_id,
            quotation_number: order.number,
            policy_status: quot_obj.status,
            start_date: quot_obj.startDate,
            end_date: quot_obj.endDate,
            veh_no: veh_no,
            veh_description: veh_description,
            veh_make: veh_make,
            veh_model: veh_model,
            veh_variant: veh_variant,
            veh_year: veh_year,
            veh_long_description: veh_make + " " + veh_model + " " + veh_variant + " " + veh_year,
            quotation_type: type
          });
        }
      }
    }
  }
  return returnSuccess(200, { data: quotations }, res);
};

exports.list_covernotes = async (req, res) => {
  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let get_orders_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_vehicles.url;
  get_orders_url = get_orders_url.replace("{{user}}", req.user.psmbrpid);

  let orders = await common
    .getAPI(get_orders_url, {}, headers_i2go, req.user.psmbruid, "C", false)
    .catch((err) => {
      console.log(
        "Get Vehicle Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

  let cover_notes = [];
  for (var i = 0; i < orders.length; i++) {
    let order = orders[i];
    if (order.type == "CoverNote") {
      // Get Policy Version
      let version_id = "";
      version_id = order.href.split("policy-service/versions/")[1];
      version_id = version_id.replace("/", "");

      let veh_no = await getVehicle_field(
        order.item.attributes,
        "vehicle_registration_number"
      );
      let veh_description = await getVehicle_field(
        order.item.attributes,
        "model_description"
      );
      let veh_make = await getVehicle_field(order.item.attributes, "make");
      let veh_model = await getVehicle_field(order.item.attributes, "model");
      let veh_variant = await getVehicle_field(
        order.item.attributes,
        "variant"
      );
      let veh_year = await getVehicle_field(
        order.item.attributes,
        "year_of_manufacture"
      );
      let vehicle_name = await getVehicle_field(
        order.item.attributes,
        "app_vehicle"
      );
      let roadTaxOneYear = await getVehicle_field(
        order.item.attributes,
        "road_tax_one_year"
      );
      let roadTaxSixMonth = await getVehicle_field(
        order.item.attributes,
        "road_tax_six_months"
      );

      let vehicle = await psmbrveh.findOne({
        where: {
          psmbruid: req.user.psmbruid,
          psvehnme: vehicle_name,
        },
        raw: true,
        attributes: [
          "id"
        ],
      });

      if (vehicle) {
        let policy_url =
          process.env.I2GO_BASE_URL +
          "" +
          i2goConfig.i2go_policy_version_detail.url;
        policy_url = policy_url.replace("{{versionID}}", version_id);

        let policy = await common
          .getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C", true)
          .catch((err) => {
            console.log(
              "Get Policy Error",
              err && err.response
                ? err.response.data
                  ? err.response.data
                  : err.response
                : err
            );
            return "";
          });

        cover_notes.push({
          version_id: version_id,
          covernote_number: order.number,
          order_id: policy.incompleteOrder.id,
          policy_id: policy.policy.self.id,
          policy_number: policy.policy.number,
          policy_status: policy.policy.status,
          start_date: policy.startDate,
          end_date: policy.endDate,
          veh_no: veh_no,
          veh_description: veh_description,
          veh_make: veh_make,
          veh_model: veh_model,
          veh_variant: veh_variant,
          veh_year: veh_year,
          veh_short_description: veh_make + " " + veh_model + " " + veh_year,
          road_tax: roadTaxOneYear || roadTaxSixMonth ? "Y" : "N",
          road_tax_month: roadTaxOneYear ? 12 : 6
        });
      }
    }
  }
  return returnSuccess(200, { data: cover_notes }, res);
};

exports.archive_vehicle = async (req, res) => {
  if (!req.body.vehicle_id)
    return returnError(req, 400, { vehicle_id: "FIELDISREQUIRED" }, res);
  else {
    let member = await psmbrprf.findOne({
      where: {
        psmbruid: req.user.psmbruid,
      },
      raw: true,
    });
    if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

    const headers_i2go = {
      "Content-Type": "application/json",
      Authorization: "i2go-id " + member.psmbrptk,
    };

    let vehicle = await psmbrveh.findOne({
      where: { psvehnme: req.body.vehicle_id },
      raw: true,
    });
    if (!vehicle) {
      // Get Vehicle
      let get_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
      get_vehicle_path = get_vehicle_path.replace("{{vehicle}}", req.body.vehicle_id);
      let vehicle_i2go = await common.getAPI(get_vehicle_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
        console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
        return "";
      });
      if (!vehicle_i2go || _.isEmpty(vehicle_i2go)) {
        console.log("i2go item Not Found")
        return returnError(req, 500, "NORECORDFOUND", res);
      }

      // Get Fields
      let vehicle_id = await getVehicle_field(vehicle_i2go.attributes, "app_vehicle", false);
      if (vehicle_id && !_.isEmpty(vehicle_id)) {
        vehicle = await psmbrveh.findOne({
          where: { psvehnme: vehicle_id },
          raw: true,
        });
      }

      if (!vehicle)
        return returnError(req, 500, "NORECORDFOUND", res);
    }

    // Check I2go Policy is Active or not
    let policy = await vehicle_common.get_policy_information(headers_i2go, "", true, false, false, req.user.psmbruid, vehicle.psmbriid);
    if (policy.policy && !_.isEmpty(policy.policy.status)) {
      if (policy.policy.status != 'Active') return returnError(req, 500, "POLICYISACTIVE", res);
    }

    // Trigger i2go to set isRemoved = true
    let patch_vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
    patch_vehicle_url = patch_vehicle_url.replace("{{vehicle}}", vehicle.psmbrvid);

    await common.postAPI(patch_vehicle_url, { isRemoved: true }, headers_i2go, req.user.psmbruid, "C", "A").then(async () => {
      await psmbrveh
        .destroy({
          where: { id: vehicle.id }
        })
        .then(async () => {
          if (vehicle.psmbrvid == member.psmbrfav) {
            await psmbrprf.update({
              psmbrfav: ""
            }, {
              where: {
                id: member.id
              }
            });
          }
          return returnSuccessMessage(req, 200, "RECORDDELETED", res);
        })
        .catch(async err => {
          console.log(err)
          return returnError(req, 500, "UNEXPECTEDERROR", res)
        })
    }).catch(err => {
      console.log(
        "Patch Vehicle Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );

      return returnError(req, 500, "", res, "I2GOERROR", err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err);
    });
  }
};

exports.activate_covernote = async (req, res) => {
  let version_id = req.body.version_id ? req.body.version_id : "";
  let vehRegNo = req.body.veh_no ? req.body.veh_no : "";

  let roadTax = req.body.road_tax ? req.body.road_tax : "";
  let roadTaxSdate = req.body.road_tax_start ? req.body.road_tax_start : "";
  let roadTaxEdate = req.body.road_tax_end ? req.body.road_tax_end : "";

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  // Get Policy Information
  let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, false, true, false, req.user.psmbruid).catch(err => {
    console.log(
      "Get Policy Information Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });
  // let policy = policy_information.policy;
  let vehicle = policy_information.vehicle;

  // Get Vehicle Information
  // let get_policy_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
  // get_policy_url = get_policy_url.replace("{{versionID}}", version_id);
  // get_policy_url = get_policy_url.replace("?expand=policy", "");

  // let policy = await common.getAPI(get_policy_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
  //   console.log(
  //     "Get Policy Error",
  //     err && err.response
  //       ? err.response.data
  //         ? err.response.data
  //         : err.response
  //       : err
  //   );
  //   return "";
  // });
  // if (!policy || _.isEmpty(policy)) return returnError(req, 500, "POLICYNOTFOUND", res);

  // let get_vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_detail.url;
  // get_vehicle_url = get_vehicle_url.replace("{{vehicle}}", policy.items[0].id);

  // let vehicle = await common.getAPI(get_vehicle_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
  //   console.log(
  //     "Get Vehicle Error",
  //     err && err.response
  //       ? err.response.data
  //         ? err.response.data
  //         : err.response
  //       : err
  //   );
  //   return "";
  // });
  if (!vehicle || _.isEmpty(vehicle)) return returnError(req, 500, "VEHICLENOTFOUND", res);

  let activate_body = {
    "vehRegNo": vehRegNo.toUpperCase(),
    "incompleteOrder": policy_information.version.incompleteOrder.id
    // "roadTaxSdate":"28-01-2024"
    // "roadTaxedate":"28-01-2024"
  }

  if (roadTax == 'Y') {
    let start_date = new Date(roadTaxSdate);
    let formatted_start = _.padStart(start_date.getDate(), 2, '0') + "-" + _.padStart(start_date.getMonth() + 1, 2, '0') + "-" + start_date.getFullYear();
    let end_date = new Date(roadTaxEdate);
    let formatted_end = _.padStart(end_date.getDate(), 2, '0') + "-" + _.padStart(end_date.getMonth() + 1, 2, '0') + "-" + end_date.getFullYear();

    activate_body.roadTaxSdate = formatted_start;
    activate_body.roadTaxedate = formatted_end;
  }

  let activate_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_upd_veh_no.url;

  await common.postAPI(activate_url, activate_body, headers_i2go, req.user.psmbruid, "C").then(async (resp) => {
    // Get Vehicle Information -- LIMAU
    let vehicle_id = await getVehicle_field(vehicle.attributes, "app_vehicle", false);
    let vehicle_obj = "";
    if (vehicle_id && !_.isEmpty(vehicle_id)) {
      vehicle_obj = await psmbrveh.findOne({
        where: { psvehnme: vehicle_id },
        raw: true,
      });
    }

    // Update Vehicle Information -- LIMAU
    await psmbrveh.update({
      psvehcpl: vehRegNo
    }, {
      where: {
        id: vehicle_obj.id
      }
    });

    // Update Vehicle Information -- GoReward
    let policy_obj = await psrwdpol.findOne({
      where: {
        psrwpvid: policy_information.version.self.id
      }, raw: true
    });
    if (policy_obj) {
      await psrwdpol.update({
        psrwaveh: vehRegNo
      }, {
        where: {
          id: policy_obj.id
        }
      })
    }

    // let vehicle_body = vehicle.attributes;
    // vehicle_body = await updVehicle_field(vehicle_body, "vehicle_registration_number", "Vehicle Registration Number", vehRegNo, vehRegNo);

    // let update_vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
    // update_vehicle_url = update_vehicle_url.replace("{{vehicle}}", policy.items[0].id);
    // await common.postAPI(update_vehicle_url, vehicle_body, headers_i2go, req.user.psmbruid, "C", "A").catch(err => {
    //   console.log(
    //     "Patch Vehicle Error",
    //     err && err.response
    //       ? err.response.data
    //         ? err.response.data
    //         : err.response
    //       : err
    //   );
    // });

    return returnSuccess(200, { message: resp.message, policy_number: resp.data.number }, res);
  }).catch(err => {
    console.log(err);
    let error_msg = err && err.response && err.response.data ? err.response.data : "";
    return returnError(req, 500, "", res, "I2GOERROR", error_msg);
  })
};

exports.update_renewal = async (req, res) => {
  let version_id = req.body.version_id ? req.body.version_id : "";
  if (!version_id || _.isEmpty(version_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  // let auto_debit = req.body.auto_debit ? req.body.auto_debit : "N";
  let auto_renewal = req.body.auto_renewal ? req.body.auto_renewal : "N";

  let policy_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
  policy_url = policy_url.replace("{{versionID}}", version_id);

  let policy = await common.getAPI(policy_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
    console.log(
      "Get Policy Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });
  if (!policy || _.isEmpty(policy)) return returnError(req, 500, "POLICYNOTFOUND", res);
  else {
    // Get Quotation
    let get_quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
    get_quotation_url = get_quotation_url.replace("{{incompleteOrderID}}", policy.incompleteOrder.id);

    let quotation = await common.getAPI(get_quotation_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
      console.log(
        "Get Quotation Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });
    if (!quotation || _.isEmpty(quotation)) return returnError(req, 500, "QUOTATIONNOTFOUND", res);

    // Update Quotation Attributes
    if (auto_renewal && auto_renewal == 'Y')
      quotation.attributes = await updVehicle_field(quotation.attributes, "auto_renewal", "Auto Renewal", true, "Yes");
    else
      quotation.attributes = await updVehicle_field(quotation.attributes, "auto_renewal", "Auto Renewal", false, "No");

    let patch_quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_incomplete_patch.url;
    patch_quotation_url = patch_quotation_url.replace("{{incompleteOrderID}}", quotation.self.id);

    await common.postAPI(patch_quotation_url, { attributes: quotation.attributes }, headers_i2go, req.user.psmbruid, "C", "A").then(() => {
      return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    }).catch(err => {
      let error = err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err;
      console.log(
        "Patch Quotation Error",
        error
      );
      return returnError(req, 500, "", res, "I2GOERROR", error);
    });
  }
}

exports.upload_attachment = async (req, res) => {
  let attachments = req.body.attachments ? req.body.attachments : [];
  let order_id = req.body.order_id ? req.body.order_id : "";
  if (!order_id || _.isEmpty(order_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "multipart/form-data",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let today = new Date();
  let today_formatted = today.getFullYear() +
    _.padStart(today.getMonth() + 1, 2, '0') +
    _.padStart(today.getDate(), 2, '0') +
    "-" +
    today.getHours() + "" + today.getMinutes();

  let toRemove = [];
  let error = false;
  for (var i = 0; i < attachments.length; i++) {
    let obj = attachments[i];

    let file = await psdocmas.findOne({
      where: {
        psdocfnm: obj
      }, raw: true
    });
    if (file) {
      let baseFilePath = returnBaseFilePath(file.psdoctyp);
      let filePath = baseFilePath + file.psdocfnm;

      if (fs.existsSync(filePath)) {
        let filename = file.psdoconm;
        let file_title = file.psdoconm;
        filename = file.psdoconm + "(" + today_formatted + ")" + file.psdocext;

        const formData = new FormData();
        let quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
        quotation_url = quotation_url.replace("{{incompleteOrderID}}/?expand=items,policy", order_id);
        quotation_url = quotation_url + "/";

        formData.append('attachedTo', quotation_url);
        formData.append('name', filename);
        formData.append('title', file_title);
        formData.append('privateAttachment', fs.createReadStream(filePath), { filename: filename });

        let create_attachment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_attachment_add.url;
        await common
          .postAPI(create_attachment_url, formData, headers_i2go, req.user.psmbruid, "C")
          .then(async (result) => {
            if (result) {
              toRemove.push({ path: filePath, file: file });
            } else error = true;
          })
          .catch((err) => {
            console.log(
              "Add Attachment Error",
              //err
              err && err.response
                ? err.response.data
                  ? err.response.data
                  : err.response
                : err
            );
            error = true;
          });

        if (error) break;
      } else {
        return returnError(req, 500, "ATTACHMENTNOTFOUND", res);
      }
    } else return returnError(req, 500, "ATTACHMENTNOTFOUND", res);
  }
  if (error) return returnError(req, 500, "UNEXPECTEDERROR", res);
  else {
    for (var i = 0; i < toRemove.length; i++) {
      let obj = toRemove[i];

      if (fs.existsSync(obj.path)) {
        fs.unlinkSync(obj.path);

        if (obj.file) {
          await psdocmas.destroy({
            where: {
              id: obj.file.id
            }
          }).catch(err => {
            console.log("Delete Document Error", err);
          });
          console.log("Image is successfully deleted")
        }
      }
    }

    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
  }
}

exports.get_document = async (req, res) => {
  let object_id = req.query.object_id ? req.query.object_id : "";
  if (!object_id || _.isEmpty('' + object_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "multipart/form-data",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let get_attachment_url = process.env.I2GO_BASE_URL + i2goConfig.i2go_attachment_list.url;
  get_attachment_url = get_attachment_url.replace("{{policyVersionID}}", object_id);

  let attachments = await common.getAPI(get_attachment_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
    console.log(
      "Add Attachment Error",
      //err
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });

  let newRows = [];
  for (var i = 0; i < attachments.length; i++) {
    let obj = attachments[i];

    newRows.push({
      attachment_id: obj.self.id,
      title: obj.title,
      name: obj.name,
      url: obj.privateAttachment
    })
  }

  return returnSuccess(200, { data: newRows }, res);
}

exports.get_quotation_risk = async (req, res) => {
  let order_id = req.query.order_id ? req.query.order_id : "";
  if (!order_id || _.isEmpty(order_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let quotation = await vehicle_common.get_quotation_information(headers_i2go, order_id).catch(err => {
    console.log("Get Quotation Error", err);
    return "";
  });

  if (!quotation || _.isEmpty(quotation)) {
    console.log("Quotation Not Found", order_id);
    return returnError(req, 500, "NORECORDFOUND", res);
  }
  let version_id = quotation.policyVersion && quotation.policyVersion.id ? quotation.policyVersion.id : "";
  if (!version_id) return returnSuccess(200, { risk: false, reason: "", status: quotation.status, doc_required: false }, res);

  // Get Referred Risk
  let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, false, false, false, req.user.psmbruid);
  if (!policy_information || _.isEmpty(policy_information)) {
    console.log("Policy Version Not Found", version_id);
    return returnError(req, 500, "NORECORDFOUND", res);
  }

  let risk = quotation.status == 'Referral' || quotation.status == 'Declined' ? true : false;
  let reason = quotation.status == 'Referral' || quotation.status == 'Declined' ? policy_information.version && policy_information.version.referral.length > 0 ? policy_information.version.referral[0].reason : "" : "";
  let doc_required = false;
  if (quotation.status == 'Referral') {
    reason = policy_information.version && policy_information.version.referral.length > 0 ? policy_information.version.referral[0].reason : "";
  }
  else if (quotation.status == 'Declined')
    reason = quotation.extraData && quotation.extraData.declinedReason ? quotation.extraData.declinedReason : "";

  return returnSuccess(200, { risk, reason, status: quotation.status, doc_required }, res);
}

exports.policy_cancellation = async (req, res) => {
  let version_id = req.body.version_id ? req.body.version_id : "";
  if (!version_id || _.isEmpty('' + version_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  // Validation -- Start
  // Get Policy Information
  let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, false, false, req.user.psmbruid);
  if (!policy_information || _.isEmpty(policy_information))
    return returnError(req, 500, "NORECORDFOUND", res);

  let cancellation_date = req.body.cancellation_date ? req.body.cancellation_date : "";
  let id_document = req.body.id_document ? req.body.id_document : "";
  let statement_document = req.body.statement_document ? req.body.statement_document : "";
  let signature_document = req.body.signature_document ? req.body.signature_document : "";

  let errors = {};
  let err_ind = false;
  if (!cancellation_date || _.isEmpty('' + cancellation_date)) {
    errors.cancellation_date = "FIELDISREQUIRED";
    err_ind = true;
  } else {
    let temp_date = new Date(cancellation_date);

    if (_.isNaN(temp_date.getTime())) {
      errors.cancellation_date = "INVALIDDATAVALUE"
      err_ind = true;
    }

    temp_date.setHours(0, 0, 0, 0);
    if (temp_date.getTime() < new Date().getTime()) {
      errors.cancellation_date = "PASTDATE"
      err_ind = true;
    }

    let policy_start = new Date(policy_information.version.startDate);
    policy_start.setHours(0, 0, 0, 0);
    let policy_end = new Date(policy_information.version.endDate);
    policy_end.setHours(23, 59, 59, 999);

    if (temp_date.getTime() < policy_start.getTime() || temp_date.getTime() > policy_end.getTime()) {
      err_ind = true;
      errors.cancellation_date = "INVALIDDATARANGE"
    }
  }

  // Check if have bank
  let policy_holder = policy_information.policy.holder.id;
  let get_bank_account_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_bank_list.url;
  get_bank_account_url = get_bank_account_url.replace("{{partnerID}}", policy_holder);
  let bank_accounts = await common.getAPI(get_bank_account_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
    console.log(
      "Get Bank Accounts Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return [];
  });
  if (bank_accounts.length < 1) {
    return returnError(req, 500, "BANKACCOUNTNOTEXIST", res);
  }

  let id_doc = "";
  if (!id_document || _.isEmpty('' + id_document)) {
    errors.id_document = "FIELDISREQUIRED";
    err_ind = true;
  } else {
    // Find Document
    id_doc = await psdocmas.findOne({
      where: {
        psdocfnm: id_document
      }, raw: true
    });
    if (!id_doc) {
      errors.id_document = "INVALIDDATAVALUE";
      err_ind = true;
    }
  }

  let statement_doc = "";
  if (!statement_document || _.isEmpty('' + statement_document)) {
    errors.statement_document = "FIELDISREQUIRED";
    err_ind = true;
  } else {
    // Find Document
    statement_doc = await psdocmas.findOne({
      where: {
        psdocfnm: statement_document
      }, raw: true
    });
    if (!statement_doc) {
      errors.statement_document = "INVALIDDATAVALUE";
      err_ind = true;
    }
  }

  let signature_doc = "";
  if (!signature_document || _.isEmpty('' + signature_document)) {
    errors.signature_document = "FIELDISREQUIRED";
    err_ind = true;
  } else {
    // Find Document
    signature_doc = await psdocmas.findOne({
      where: {
        psdocfnm: signature_document
      }, raw: true
    });
    if (!signature_doc) {
      errors.signature_document = "INVALIDDATAVALUE";
      err_ind = true;
    }
  }

  if (err_ind) return returnError(req, 400, errors, res);
  // Validation -- End

  // Attach Documents to Policy Version
  // Attach ID
  let upload_id = await upload_document(id_doc, policy_information.version.self.href, headers_i2go, req.user.psmbruid, "ID_Document").catch(err => { return false });
  if (!upload_id) {
    console.log("Failed to upload ID Document")
    return returnError(req, 500, "UNEXPECTEDERROR", res);
  }

  // Attach Statement
  let upload_statement = await upload_document(statement_doc, policy_information.version.self.href, headers_i2go, req.user.psmbruid, "Statement").catch(err => { return false });
  if (!upload_statement) {
    console.log("Failed to upload Statement Document")
    return returnError(req, 500, "UNEXPECTEDERROR", res);
  }

  // Attach Signature
  let upload_signature = await upload_document(signature_doc, policy_information.version.self.href, headers_i2go, req.user.psmbruid, "Signature").catch(err => { return false });
  if (!upload_signature) {
    console.log("Failed to upload Signature Document")
    return returnError(req, 500, "UNEXPECTEDERROR", res);
  }

  // Create Cancellation Request
  let cancellation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_cancellation.url;
  cancellation_url = cancellation_url.replace("{{policyID}}", policy_information.policy.self.id);

  let cancellation_body = {
    "submit": true,
    "overrides": {
      "cancellation_type": "cancel_with_refund", // Get from Cancellation Reason choices API
      "cancellation_date": "15/03/2024", // cancellation date. Can be today or future date.
      "status_note": "Cancel With Refund", // Get from Cancellation Reason choices API
      "undo_future_cancellation": false
    }
  }

  await common.postAPI(cancellation_url, cancellation_body, headers_i2go, req.user.psmbruid, "C", "D").then(() => {
    // Get Refund Amount
    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
  }).catch(err => {
    let error_msg = err && err.response && err.response.data ? err.response.data : "";
    return returnError(req, 500, "", res, "I2GOERROR", error_msg);
  });
}

exports.policy_detail = async (req, res) => {
  let ids = req.query.ids ? req.query.ids : [];
  if (ids.length < 1) return returnError(req, 500, "RECORIDISREQUIRED", res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let policies = [];
  for (var i = 0; i < ids.length; i++) {
    let id = ids[i];

    // Get Policy Details
    let policy_information = await vehicle_common.get_policy_information(headers_i2go, id, true, true, true, req.user.psmbruid);

    if (policy_information.vehicle) {
      let vehicle = await vehicle_mapping(policy_information.vehicle.attributes);
      if (member.psmbrfav == id) vehicle.favourite = "Y";
      else vehicle.favourite = 'N';

      vehicle.vehicle_id = policy_information.vehicle.self.id;
      vehicle.version_id = id;
      vehicle.model_description =
        vehicle.veh_make_dsc + " " + vehicle.veh_model_dsc;
      vehicle.vehicle_name = await getVehicle_field(
        policy_information.vehicle.attributes,
        "app_vehicle"
      );
      if (policy_information.order && !_.isEmpty(policy_information.order)) {
        vehicle.auto_debit = await getVehicle_field(policy_information.order.attributes, "auto_debit");
      } else vehicle.auto_debit = "N"

      vehicle.sum_insured = await format_decimalToFixed(
        await getVehicle_field(policy_information.vehicle.attributes, "sum_insured_adjusted")
      );
      vehicle.purpose_description = await getVehicle_display(
        policy_information.vehicle.attributes,
        "reason"
      );
      vehicle.usage_description = await getVehicle_display(
        policy_information.vehicle.attributes,
        "type_of_use"
      );
      vehicle.veh_seat = await getVehicle_field(
        policy_information.vehicle.attributes,
        "seat_capacity"
      )
      vehicle.veh_postcode = await getVehicle_field(
        policy_information.vehicle.attributes,
        "vehicle_used_location_postcode"
      )
      vehicle.veh_ncd = await getVehicle_field(
        policy_information.vehicle.attributes,
        "curr_ncd_level"
      )
      // Get Vehicle NCD Percentage
      if (vehicle.veh_ncd > 0) {
        let get_ncd_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_ncd_percentage.url;
        get_ncd_url = get_ncd_url.replace("{{key}}", vehicle.veh_ncd && vehicle.veh_ncd > 5 ? 5 : vehicle.veh_ncd);
        let ncd = await common.getAPI(get_ncd_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
          return "";
        });
        if (ncd && ncd.length > 0 && !_.isEmpty(ncd)) vehicle.veh_ncd = ncd[0].value;
        else vehicle.veh_ncd = 0;
      } else vehicle.veh_ncd = 0;

      vehicle.insured_date = policy_information.policy.startDate;
      vehicle.expired_date = policy_information.policy.endDate;
      vehicle.policy_number = policy_information.policy.number;
      vehicle.status = policy_information.policy.status == 'Active' ? "C" : "I";
      vehicle.status_desc = policy_information.policy.status;

      // Get Vehicle Object
      let veh = await psmbrveh.findOne({
        where: {
          psvehnme: vehicle.vehicle_name,
        },
        raw: true,
      });
      if (veh)
        vehicle.nick_name = veh.psvehnnm
          ? veh.psvehnnm
          : vehicle.vehicle_name;
      else {
        vehicle.nick_name = vehicle.vehicle_name;
        veh = {
          psvehfav: "N",
          psvehclr: "BLK",
          psvehact: "Y",
          psvehbtp: "SDN",
        };
      }

      // Get List of Related BPs
      let bps_url =
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_list.url;
      bps_url = bps_url.replace("{{versionID}}", id);
      bps_url = bps_url.replace("{{relationID}}", "");

      let bps = await common.getAPI(
        bps_url,
        {},
        headers_i2go,
        req.user.psmbruid,
        "C",
        true
      ).catch((err) => {
        console.log(
          "Get BPs Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return [];
      });

      let bp_arr = [];
      for (var i = 0; i < bps.length; i++) {
        let nickname = await psmbrdnm.findOne({
          where: {
            psmbruid: req.user.psmbruid,
            psmdruid: bps[i].linkedBusinessPartner.self.id
          }, raw: true
        })

        bp_arr.push({
          bp_id: bps[i].linkedBusinessPartner.self.id,
          bp_name: bps[i].linkedBusinessPartner.fullName,
          relationship: bps[i].relationshipType.id,
          nick_name: nickname ? nickname.psmbrnnm : ""
        })
      }

      let get_relationship_types =
        process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
      get_relationship_types = get_relationship_types.replace("{{RELATION}}", "");

      let relationships = await common.getAPI(
        get_relationship_types,
        {},
        headers_i2go,
        req.user.psmbruid,
        "C",
        true
      ).catch((err) => {
        console.log(
          "Get Relationship Type Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return [];
      });
      let type_arr = [];
      for (var i = 0; i < relationships.length; i++) {
        type_arr.push({
          id: relationships[i].self.id,
          type: relationships[i].code,
        });
      }

      let related_bp = bp_arr.map(bp => {
        let matchedItem = type_arr.find(type => type.id === bp.relationship);
        return matchedItem ? { ...bp, ...matchedItem } : bp;
      });

      let purchaser = related_bp.filter(item => item.type === "PURCH");
      purchaser = purchaser.length > 0 ? purchaser[0] : "";
      if (purchaser && !_.isEmpty(purchaser)) {
        vehicle.purchaser_id = purchaser.bp_id;
        vehicle.purchaser_name = purchaser.bp_name;
      } else {
        vehicle.purchaser_id = "";
        vehicle.purchaser_name = "";
      }

      let maindriver = related_bp.filter(item => item.type === "MAINDRV");
      maindriver = maindriver.length > 0 ? maindriver[0] : "";
      if (maindriver && !_.isEmpty(maindriver)) {
        vehicle.maindriver_id = maindriver.bp_id;
        vehicle.maindriver_name = maindriver.nick_name; //maindriver.bp_name;
      } else {
        vehicle.maindriver_id = "";
        vehicle.maindriver_name = "";
      }

      // Get Policy Holder
      let holder_id = policy_information.policy.holder.id;
      if (holder_id && !_.isEmpty(holder_id)) {
        // Get Policy Holder Information
        let holder_url =
          process.env.I2GO_BASE_URL +
          "" +
          i2goConfig.i2go_driver_detail_specific.url;
        holder_url = holder_url.replace("{{partnerID}}", holder_id);

        let holder = await common
          .getAPI(holder_url, {}, headers_i2go, req.user.psmbruid, "C", true)
          .catch((err) => {
            console.log(
              "Get Holder Error",
              err && err.response
                ? err.response.data
                  ? err.response.data
                  : err.response
                : err
            );
            return "";
          });
        if (holder && !_.isEmpty(holder)) {
          vehicle.holder_id = holder_id;
          vehicle.holder_name = holder.fullName;
        } else {
          vehicle.holder_id = holder_id;
          vehicle.holder_name = "";
        }
      } else {
        vehicle.holder_id = holder_id;
        vehicle.holder_name = "";
      }

      vehicle.id = policy_information.vehicle.self.id;
      vehicle.createdAt = policy_information.vehicle.createdAt;

      // vehicle.favourite = veh.psvehfav;
      vehicle.color = veh.psvehclr;
      vehicle.active = veh.psvehact;
      vehicle.veh_style = veh.psvehbtp;

      // Get Vehicle Image
      let veh_img = await psvehpar.findOne({
        where: {
          psbdytyp: veh.psvehbtp,
          psbdyclr: veh.psvehclr,
        },
        raw: true,
      });
      if (!veh_img) {
        veh_img = await psvehpar.findOne({
          where: {
            psbdytyp: veh.psvehbtp,
            psbdyclr: "BLK",
          },
          raw: true,
        });
      }
      if (veh_img) {
        vehicle.image = veh_img.psdocfnm;
        vehicle.image_url = await file_common.generateS3URL(veh_img.psdocfnm, false).catch(err => { return "" });
        vehicle.color_codes = veh_img.psclrcde.split(",");
        vehicle.color = veh_img.psbdyclr;
      } else vehicle.image = "";

      // Get Vehicle Pricing Information
      //if (policy.recurrenceScheme == "Monthly") {
      let vehicle_pricing = await vehicle_common.get_quotation_pricing(headers_i2go, policy_information.order.self.id);
      if (policy.recurrenceScheme == 'Yearly') vehicle_pricing = vehicle_pricing.yearly;
      else vehicle_pricing = vehicle_pricing.monthly;

      if (vehicle_pricing && !_.isEmpty(vehicle_pricing)) {
        let premium = await format_decimalToFixed(
          vehicle_pricing.payable
        );

        vehicle.premium = premium;
        vehicle.payment_mode = policy.recurrenceScheme;
        if (policy.recurrenceScheme == 'Yearly') {
          vehicle.first_payment = await format_decimalToFixed(vehicle_pricing.totalPayable);
          vehicle.payment_balance = "0.00";
          vehicle.next_payment = "";
        } else {
          vehicle.first_payment = await format_decimalToFixed(vehicle_pricing.firstMonth);

          // Get Upcoming Payment
          let upcoming_payment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_upcoming_payment.url;
          // upcoming_payment_url = upcoming_payment_url.replace("{{user}}", member.psmbrpid);
          upcoming_payment_url = upcoming_payment_url.replace("{{policy_number}}", vehicle.policy_number);

          let upcoming_payment = await common.getAPI(upcoming_payment_url, {}, headers_i2go, req.user.psmbruid, 'C', true).catch(err => {
            console.log(
              "Get Upcoming Payment Error",
              err && err.response
                ? err.response.data
                  ? err.response.data
                  : err.response
                : err
            );
            return "";
          });
          upcoming_payment = upcoming_payment.payments;
          if (upcoming_payment && upcoming_payment.length > 0) {
            for (var i = 0; i < upcoming_payment.length; i++) {
              let obj = upcoming_payment[i];
              if (obj.transactionType == 'Recurring') {
                upcoming_payment = obj;
                break;
              }
            }
            let remaining_term = parseInt(upcoming_payment.remaining_term);
            let remaining_balance = parseFloat(upcoming_payment.amount) * parseInt(upcoming_payment.remaining_term);

            vehicle.payment_balance = remaining_balance;
            vehicle.next_payment = new Date();
            vehicle.terms = _.padStart((12 - remaining_term) + 1, 2, '0') + "/12";
          } else {
            vehicle.payment_balance = "0.00";
            vehicle.next_payment = "-";
            vehicle.terms = "-";
          }
        }
      } else {
        vehicle.premium = "0.00";
        vehicle.third_party = "0.00";
        vehicle.odft = "0.00";
      }

      // Get Referred Risk
      if (policy_information.order.status == 'Referral' && policy_information.policy.referral.length > 0) {
        vehicle.referred = true;
        vehicle.referred_reason = policy_information.policy.referral[0].reason;
      } else {
        vehicle.referred = false;
        vehicle.referred_reason = "";
      }

      // Format Benefits
      let gap = await getVehicle_field(
        policy_information.vehicle.attributes,
        "guaranteed_asset_protection"
      );
      let gap_coverage = await getVehicle_field(
        policy_information.vehicle.attributes,
        "gap_coverage"
      );
      let gap_sum_insured = await getVehicle_field(
        policy_information.vehicle.attributes,
        "original_vehicle_selling_price"
      );
      let windscreen = await getVehicle_field(policy_information.vehicle.attributes, "windscreen");
      let windscreen_sum_insured = await getVehicle_field(
        policy_information.vehicle.attributes,
        "windscreen_sum_insured"
      );
      let llp = await getVehicle_field(policy_information.vehicle.attributes, "llp");
      let special_perils = await getVehicle_field(
        policy_information.vehicle.attributes,
        "special_perils"
      );
      let ice = await getVehicle_field(
        policy_information.vehicle.attributes,
        "ice_bundled_benefits"
      );
      let motorist_personal_accident = await getVehicle_field(
        policy_information.vehicle.attributes,
        "motorist_personal_accident"
      );
      let rsa_unlimited = await getVehicle_field(
        policy_information.vehicle.attributes,
        "roadside_assistance_unlimited"
      );
      let srnc_commotion = await getVehicle_field(
        policy_information.vehicle.attributes,
        "strikes_riots_and_civil_commotion"
      );
      let sm_roadTax = await getVehicle_field(
        policy_information.vehicle.attributes,
        "road_tax_six_months"
      );
      let oy_roadTax = await getVehicle_field(
        policy_information.vehicle.attributes,
        "road_tax_one_year"
      );

      let policy_benefits = {};

      if (ice) policy_benefits.ice_bundled_benefits = "PER SCHEDULE";
      else policy_benefits.ice_bundled_benefits = "";
      if (windscreen) policy_benefits.windscreen = await format_decimalToFixed(windscreen_sum_insured);
      else policy_benefits.windscreen = "0.00";
      if (special_perils) policy_benefits.special_perils = vehicle.sum_insured;
      if (gap) policy_benefits.gap_sum_insured = await format_decimalToFixed(gap_sum_insured);
      if (rsa_unlimited) policy_benefits.roadside_assistance_unlimited = "UNLIMITED";
      if (motorist_personal_accident) policy_benefits.motorist_personal_accident = await format_decimalToFixed(20000);
      if (llp) policy_benefits.llp = "PER SCHEDULE";
      if (sm_roadTax || oy_roadTax) {
        policy_benefits.road_tax = "Y";
        policy_benefits.road_tax_month = sm_roadTax ? "6" : "12"
      }


      let benefits = {
        guaranteed_asset_protection: gap == true ? "Y" : "N",
        gap_coverage:
          gap == true ? await format_decimalToFixed(gap_coverage) : "0.00",
        gap_sum_insured:
          gap == true ? await format_decimalToFixed(gap_sum_insured) : "0.00",
        windscreen: windscreen == true ? "Y" : "N",
        windscreen_sum_insured:
          windscreen == true
            ? await format_decimalToFixed(windscreen_sum_insured)
            : "0.00",
        llp: llp == true ? "Y" : "N",
        special_perils: special_perils == true ? "Y" : "N",
        ice_bundled_benefits: ice == true ? "Y" : "N",
        motorist_personal_accident:
          motorist_personal_accident == true ? "Y" : "N",
        roadside_assistance_unlimited: rsa_unlimited == true ? "Y" : "N",
        strikes_riots_and_civil_commotion: srnc_commotion == true ? "Y" : "N",
        road_tax: sm_roadTax == true || oy_roadTax == true ? "Y" : "N",
        road_tax_month:
          sm_roadTax == true || oy_roadTax == true
            ? oy_roadTax == true
              ? "12"
              : "6"
            : "0",
      };

      vehicle.benefits = benefits;
      vehicle.policy_benefits = policy_benefits;

      vehicle.order_id = policy_information.order.self.id;

      if (quotation_start && !_.isEmpty(quotation_start)) {
        vehicle.veh_from_date = quotation_start;
        vehicle.veh_to_date = quotation_end;
      } else {
        vehicle.veh_from_date = vehicle.insured_date;
        vehicle.veh_to_date = vehicle.expired_date;
      }

      // Check Claim Status
      let claims = await claim_common.checkClaim(member.psmbruid, version_id, headers_i2go).catch(err => {
        return false;
      });

      if (claims) vehicle.claims = claims && claims.claimStatusHistory ? claims.claimStatusHistory : [];
      else vehicle.claims = [];

      policies.push(vehicle);
    }
  }

  return returnSuccess(200, policies, res);
}

exports.update_autodebit = async (req, res) => {
  let from_date = req.body.from ? req.body.from : "";
  let to_date = req.body.to ? req.body.to : "";
  let vehicle_id = req.body.vehicle_id ? req.body.vehicle_id : "";

  let action = req.body.action ? req.body.action : "";
  let auto_renewal = req.body.auto_renewal ? req.body.auto_renewal : ""

  if (!vehicle_id || _.isEmpty(vehicle_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let vehicle = await psmbrveh.findOne({
    where: {
      // psmbruid: req.user.psmbruid,
      psmbrvid: vehicle_id
    }, raw: true
  });

  if (!vehicle) {
    console.log("Vehicle Not Found");
    return returnError(req, 500, "NORECORDFOUND", res);
  }

  let existing_schedule = await psmbrads.findOne({
    where: {
      psadssts: "Y",
      psvehpol: vehicle.psvehpol
    }, raw: true
  });

  // Check If have existing schedule
  let today = new Date();
  today.setHours(0, 0, 0, 0);

  // Date Validation
  let errors = {};
  let err_ind = false;
  if (!action || _.isEmpty(action)) {
    err_ind = true;
    errors.action = "FIELDISREQUIRED"
  } else if (action != 'Y' && action != 'N') {
    err_ind = true;
    errors.action = "INVALIDDATAVALUE"
  }

  if (action == 'N') {
    if (existing_schedule) return returnError(req, 500, "EXISTINGSCHEDULEXISTS", res);

    if (from_date && !_.isEmpty('' + from_date)) {
      from_date = new Date(from_date);
      from_date.setHours(0, 0, 0, 0);

      if (_.isNaN(from_date.getTime())) {
        err_ind = true;
        errors.from_date = "INVALIDDATAVALUE"
      } else if (from_date.getTime() < today.getTime()) {
        err_ind = true;
        errors.from_date = "PASTDATE"
      }
    }

    if (to_date && !_.isEmpty('' + to_date)) {
      to_date = new Date(to_date);
      to_date.setHours(23, 59, 59, 999);

      if (_.isNaN(to_date.getTime())) {
        err_ind = true;
        errors.to_date = "INVALIDDATAVALUE"
      } else if (to_date.getTime() < today.getTime()) {
        err_ind = true;
        errors.to_date = "PASTDATE"
      }
    }

    if (!err_ind) {
      if (from_date.getTime() && to_date.getTime()) {
        if (to_date.getTime() < from_date.getTime()) {
          err_ind = true;
          errors.from_date = "INVALIDDATAVALUE"
        }
      }
    }
  }

  if (err_ind) return returnError(req, 400, errors, res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  // Check Current Auto Debit Status
  let quotation = await vehicle_common.get_quotation_information(headers_i2go, vehicle.psmbriid, req.user.psmbruid).catch(err => {
    console.log(
      "Get Quotation Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });
  if (!quotation) {
    console.log("Quotation Not Found");
    return returnError(req, 500, "NORECORDFOUND", res);
  }

  if (action == 'Y') {
    quotation.attributes = await updVehicle_field(quotation.attributes, "auto_debit", "Auto Debit", true, "Yes");
  } else {
    quotation.attributes = await updVehicle_field(quotation.attributes, "auto_debit", "Auto Debit", false, "No");
  }

  // Trigger Patch Incomplete Order
  let patch_order_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_incomplete_patch.url;
  patch_order_url = patch_order_url.replace(
    "{{incompleteOrderID}}",
    vehicle.psmbriid
  );

  await common
    .postAPI(
      patch_order_url,
      { attributes: quotation.attributes },
      headers_i2go,
      req.user.psmbruid,
      "C",
      "A"
    ).then(async () => {
      let option = {
        psvehpol: vehicle.psvehpol
      }

      if (action == 'N') {
        if (from_date && !_.isEmpty('' + from_date)) {
          if (to_date && !_.isEmpty('' + to_date)) {
            option.psadsfrd = from_date;
            option.psadstrd = to_date;
            option.psadsdat = new Date();
            option.psadsref = uuidv4();

            // Write Schedule
            await psmbrads.create(option);
          }
        }
      } else {
        // Off the Schedule
        await psmbrads.update({
          psadssts: "N",
          psadscdt: new Date()
        }, {
          where: {
            id: existing_schedule.id
          }
        });
      }

      return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    }).catch((err) => {
      console.log(
        "Patch Incomplete Order Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );

      return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.autodebit_schedule = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let vehicle_id = req.query.vehicle_id ? req.query.vehicle_id : "";
  if (!vehicle_id || _.isEmpty(vehicle_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let vehicle = await psmbrveh.findOne({
    where: {
      psmbruid: req.user.psmbruid,
      psvehnme: vehicle_id
    }, raw: true
  });

  if (!vehicle) return returnError(req, 500, "NORECORDFOUND", res);

  const { count, rows } = await psmbrads.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [['createdAt', 'DESC']],
    where: {
      psvehpol: vehicle.psvehpol
    },
    raw: true
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (obj.psadssts == 'Y') obj.active = "Y";
    else obj.active = 'N'

    newRows.push({
      id: obj.psadsref,
      from_date: await common.formatDate(obj.psadsfrd, "-"),
      to_date: await common.formatDate(obj.psadstrd, "-"),
      request_date: await common.formatDate(obj.psadsdat, "-"),
      active: obj.active
    });
  }

  if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: {} }, res);
  else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.vehicle_off_schedule = async (req, res) => {
  let limit = 10;
  if (req.query.limit) limit = req.query.limit;

  let from = 0;
  if (!req.query.page) from = 0;
  else from = parseInt(req.query.page) * parseInt(limit);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid
    }, raw: true
  });

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  const { count, rows } = await psmbrads.findAndCountAll({
    limit: parseInt(limit),
    offset: from,
    order: [['createdAt', 'DESC']],
    where: {
      psvehpol: vehicle.psvehpol
    },
    raw: true
  });

  let newRows = [];
  for (var i = 0; i < rows.length; i++) {
    let obj = rows[i];

    if (obj.psadssts == 'Y') obj.active = "Y";
    else obj.active = 'N'

    newRows.push({
      id: obj.psadsref,
      from_date: await common.formatDate(obj.psadsfrd, "-"),
      to_date: await common.formatDate(obj.psadstrd, "-"),
      request_date: await common.formatDate(obj.psadsdat, "-"),
      active: obj.active
    });
  }

  if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: {} }, res);
  else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.payment_history = async (req, res) => {
  let policy_number = req.query.policy_number ? req.query.policy_number : "";

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let get_payment_history_path = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_payment_history.url;
  // get_payment_history_path = get_payment_history_path.replace("user={{user}}&", "");
  get_payment_history_path = get_payment_history_path.replace("{{policy_number}}", policy_number);

  let payment_history = await common.getAPI(get_payment_history_path, "", headers_i2go, req.user.psmbruid, "C", true).catch(err => {
    console.log(
      "Get Payment History Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  })

  let newRows = [];
  if (payment_history && payment_history.payments.length > 0) {
    for (var i = 0; i < payment_history.payments.length; i++) {
      let obj = payment_history.payments[i];

      newRows.push({
        "policy_number": obj.policyNumber,
        "paid_amount": await common.formatDecimal(obj.amount),
        "payment_date": await common.formatDateTime(obj.paidAt, "12"),
        "payment_method": obj.paymentMethod,
        "payment_method_dsc": obj.paymentMethod,
        "payment_type": obj.paymentType,
        "status": obj.status
      })
    }
  }

  // Get Upcoming Payment
  let upcoming_payment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_upcoming_payment.url;
  upcoming_payment_url = upcoming_payment_url.replace("{{policy_number}}", policy_number);

  let upcoming_payments = await common.getAPI(upcoming_payment_url, {}, headers_i2go, req.user.psmbruid, 'C', true).catch(err => {
    console.log(
      "Get Upcoming Payment Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });

  upcoming_payments = upcoming_payments.payments;
  let upcoming_payment = {};
  for (var i = 0; i < upcoming_payments.length; i++) {
    let payment = upcoming_payments[i];
    if (payment.paymentType == 'Recurring') {
      upcoming_payment = payment;
      break;
    }
  }

  let upcoming = {};
  if (upcoming_payment) {
    let remaining_term = parseInt(upcoming_payment.remainingTerm);
    let remaining_balance = parseFloat(upcoming_payment.amount) * parseInt(remaining_term);

    upcoming.payment_balance = await common.formatDecimal(remaining_balance);
    upcoming.next_payment = await common.formatDecimal(upcoming_payment.amount);
    upcoming.next_payment_date = await common.formatDate(new Date(), '-', "YMD");
    upcoming.terms = _.padStart((12 - remaining_term) + 1, 2, '0') + "/12";
  } else {
    upcoming.payment_balance = "0.00";
    upcoming.next_payment = "0.00";
    upcoming.next_payment_date = "-";
    upcoming.terms = "-";
  }

  return returnSuccess(200, { data: newRows, upcoming_payment: upcoming }, res);
}

exports.validate_sum_insured = async (req, res) => {
  let veh_nvic = req.query.veh_nvic ? req.query.veh_nvic : "";
  let postcode = req.query.postcode ? req.query.postcode : "";
  let vehicle_id = req.query.vehicle_id ? req.query.vehicle_id : "";
  let adjusted_sum_insured = req.query.adjusted_sum_insured ? req.query.adjusted_sum_insured : 0;

  // Validate Field
  if (vehicle_id && !_.isEmpty(vehicle_id)) {
    // Get Vehicle
    let get_vehicle_path = process.env.I2GO_BASE_URL + i2goConfig.i2go_vehicle_detail.url;
    get_vehicle_path = get_vehicle_path.replace("{{vehicle}}", vehicle_id);
    let vehicle_i2go = await common.getAPI(get_vehicle_path, {}, headers_i2go, req.user.psusrunm, "C").catch(err => {
      console.log("Get Vehicle Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
      return "";
    });
    if (!vehicle_i2go || _.isEmpty(vehicle_i2go)) {
      console.log("i2go item Not Found")
      return returnError(req, 500, "NORECORDFOUND", res);
    }

    // Get Fields
    veh_nvic = await getVehicle_field(vehicle_i2go.attributes, "ism_nvic", false);
    postcode = await getVehicle_field(vehicle_i2go.attributes, "vehicle_used_location_postcode", false);
  } else {
    if (!veh_nvic || _.isEmpty('' + veh_nvic)) return returnError(req, 500, "NVICISREQUIRED", res);
    if (!postcode || _.isEmpty('' + postcode)) return returnError(req, 500, "POSTCODEISREQUIRED", res);
  }
  if (!adjusted_sum_insured || _.isEmpty('' + adjusted_sum_insured) || adjusted_sum_insured == 0) return returnError(req, 500, "SUMINSUREDISREQUIRED", res);

  // Get Recommended Sum Insured
  let get_sum_insured_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_sum_insured.url;
  get_sum_insured_url = get_sum_insured_url.replace("{{nvic}}", veh_nvic);
  get_sum_insured_url = get_sum_insured_url.replace("{{postcode}}", postcode);

  let recommended_sum_insured = await common.getAPI(get_sum_insured_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
    console.log("Get Sum Insured Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
    return "";
  });
  let min_sum_insured = recommended_sum_insured.minSumInsured;
  let max_sum_insured = recommended_sum_insured.maxSumInsured;
  recommended_sum_insured = recommended_sum_insured.sumInsured;
  if (adjusted_sum_insured > max_sum_insured) return returnError(req, 500, "INVALIDSUMINSUREDMAX", res);
  if (adjusted_sum_insured < min_sum_insured) return returnError(req, 500, "INVALIDSUMINSUREDMIN", res);

  // Round up / Round Down
  let new_amount = 0;
  if (adjusted_sum_insured > recommended_sum_insured) {
    // Round Down to Nearest 100
    new_amount = Math.floor(adjusted / 100) * 100;
  } else if (adjusted_sum_insured < recommended_sum_insured) {
    // Round Up to Nearest 100
    new_amount = Math.ceil(adjusted / 100) * 100;
  } else new_amount = adjusted_sum_insured;

  return returnSuccess(200, { new_amount }, res);
}

exports.get_quotation = async (req, res) => {
  let vehicle_id = req.query.vehicle_id ? req.query.vehicle_id : "";
  if (!vehicle_id || _.isEmpty('' + vehicle_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);
  let policy_number = req.query.policy_number ? req.query.policy_number : "";
  if (!policy_number || _.isEmpty('' + policy_number)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let member = await psmbrprf.findOne({
    where: {
      psmbruid: req.user.psmbruid,
    },
    raw: true,
  });
  if (!member) return returnError(req, 500, "UNEXPECTEDERROR", res);

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go-id " + member.psmbrptk,
  };

  let get_orders_url =
    process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_vehicles.url;
  get_orders_url = get_orders_url.replace("{{user}}", req.user.psmbrpid);

  let orders = await common
    .getAPI(get_orders_url, {}, headers_i2go, req.user.psmbruid, "C", false)
    .catch((err) => {
      console.log(
        "Get Vehicle Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

  let quotations = [];
  let quotation_ids = [];
  let policy = "";
  let version_id = "";
  for (var i = 0; i < orders.length; i++) {
    let order = orders[i];
    if (order.type == "Quotation") {
      // Get Policy Version
      let order_id = "";
      order_id = order.href.split("/policy-service/incomplete-orders/")[1];
      order_id = order_id.replace("/", "");

      let vehicle_name = await getVehicle_field(
        order.item.attributes,
        "app_vehicle"
      );
      if (vehicle_name && vehicle_name == vehicle_id) {
        if (!order.item.isRemoved) {
          quotation_ids.push(order_id);
        }
      } else continue;
    } else if (order.type == 'Policy' && order.number.indexOf('LMI-MT') >= 0) {
      let vehicle_name = await getVehicle_field(
        order.item.attributes,
        "app_vehicle"
      );

      if (vehicle_name && vehicle_name == vehicle_id) {
        policy = order;
        version_id = order['href'].split("/");
        version_id = version_id[version_id.length - 1];
      }
    }
  }

  // Check if have MTA / Recurring Payment
  let upcoming_payment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_upcoming_payment.url;
  upcoming_payment_url = upcoming_payment_url.replace("{{policy_number}}", policy_number);

  let upcoming_payments = await common.getAPI(upcoming_payment_url, {}, headers_i2go, req.user.psmbruid, 'C', true).catch(err => {
    console.log(
      "Get Upcoming Payment Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });

  upcoming_payments = upcoming_payments.payments;
  for (var i = 0; i < upcoming_payments.length; i++) {
    let payment = upcoming_payments[i];
    if (!quotation_ids.includes(payment.quotationId)) {
      if (payment.transactionType != 'Cancelled')
        quotation_ids.push(payment.quotationId);
    }
  }

  if (version_id && !_.isEmpty('' + version_id)) {
    // Get Policy Information
    let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, false, false, req.user.psmbruid).catch(err => {
      return "";
    });
    if (policy_information && !_.isEmpty('' + policy_information)) {
      // Find Endorsement Draft (Quotation) 
      let get_endorsement_quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_draft.url;
      get_endorsement_quotation_url = get_endorsement_quotation_url.replace("{{policyID}}", policy_information.policy.self.id);

      let endorsement_quotation = await common.getAPI(get_endorsement_quotation_url, {}, headers_i2go, member.psmbruid, "C", true).catch(err => {
        console.log(
          "Get Endorsement Quotation Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return [];
      });

      for (var i = 0; i < endorsement_quotation.length; i++) {
        if (!quotation_ids.includes(endorsement_quotation[i].incompleteOrder.id)) {
          quotation_ids.push(endorsement_quotation[i].incompleteOrder.id);
        }
      }
    }
  }

  for (var i = 0; i < quotation_ids.length; i++) {
    let quotation_id = quotation_ids[i];

    // Get Quotation & Vehicle Information
    let get_quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
    get_quotation_url = get_quotation_url.replace("{{incompleteOrderID}}", quotation_id);
    get_quotation_url = get_quotation_url.replace("?expand=items,policy", "?expand=items");

    let quotation = await common.getAPI(get_quotation_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
      console.log(
        "Get Quotation Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

    if (quotation && quotation.items && quotation.items.length > 0) {
      let vehicle_name = await getVehicle_field(
        quotation.items[0].attributes,
        "app_vehicle"
      );
      let veh_no = await getVehicle_field(
        quotation.items[0].attributes,
        "vehicle_registration_number"
      );
      let veh_description = await getVehicle_field(
        quotation.items[0].attributes,
        "model_description"
      );
      let veh_make = await getVehicle_field(quotation.items[0].attributes, "make");
      let veh_model = await getVehicle_field(quotation.items[0].attributes, "model");
      let veh_variant = await getVehicle_field(
        quotation.items[0].attributes,
        "variant"
      );
      let veh_year = await getVehicle_field(
        quotation.items[0].attributes,
        "year_of_manufacture"
      );

      let transaction_type = "";
      if (quotation.transactionType == 'MTA (Repricing)') transaction_type = "Recurring"
      else if (quotation.transactionType.indexOf("MTA") > -1) transaction_type = "MTA"
      else if (quotation.number.indexOf("GAP") > 0) transaction_type = "GAP"
      else transaction_type = "Motor";

      quotations.push({
        order_id: quotation_id,
        quotation_number: quotation.number,
        policy_status: quotation.status,
        start_date: quotation.startDate,
        end_date: quotation.endDate,
        veh_no: veh_no,
        veh_description: veh_description,
        veh_make: veh_make,
        veh_model: veh_model,
        veh_variant: veh_variant,
        veh_year: veh_year,
        veh_long_description: veh_make + " " + veh_model + " " + veh_variant + " " + veh_year,
        veh_name: vehicle_name,
        quotation_type: transaction_type
      });
    }
  }
  return returnSuccess(200, { data: quotations }, res);
};

exports.get_quotation_type = async (req, res) => {
  let quotation_id = req.query.quotation_id ? req.query.quotation_id : "";

  const headers_i2go = {
    "Content-Type": "application/json",
    Authorization: "i2go 3ff342bba9c3320b24221b1032f78cbb518b6abd",
  };

  // Get Quotation & Vehicle Information
  let get_quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
  get_quotation_url = get_quotation_url.replace("{{incompleteOrderID}}", quotation_id);

  let quotation = await common.getAPI(get_quotation_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
    console.log(
      "Get Quotation Error",
      err && err.response
        ? err.response.data
          ? err.response.data
          : err.response
        : err
    );
    return "";
  });

  if (!quotation || _.isEmpty('' + quotation)) return returnError(req, 500, "NORECORDFOUND", res);

  let transaction_type = "";
  if (quotation.transactionType == 'MTA (Repricing)') transaction_type = "Recurring"
  else if (quotation.transactionType.indexOf("MTA") > -1) transaction_type = "MTA"
  else if (quotation.number.indexOf("GAP") > 0) transaction_type = "GAP"
  else transaction_type = "Motor";

  return returnSuccess(200, { transaction_type }, res);
}

function upload_document(document, attached_to, headers_i2go, member_id, special_name) {
  return new Promise(async (resolve, reject) => {
    // Attach ID Document
    let baseFilePath = returnBaseFilePath(document.psdoctyp);
    let filePath = baseFilePath + document.psdocfnm;

    if (fs.existsSync(filePath)) {
      let today = new Date();
      let today_formatted = today.getFullYear() +
        _.padStart(today.getMonth() + 1, 2, '0') +
        _.padStart(today.getDate(), 2, '0');

      let filename = document.psdoconm;
      let file_title = document.psdoconm;

      if (special_name) filename = special_name + "(" + today_formatted + ")" + document.psdocext;
      else filename = document.psdoconm + "(" + today_formatted + ")" + document.psdocext;

      const formData = new FormData();
      formData.append('attachedTo', attached_to);
      formData.append('name', filename);
      formData.append('title', file_title);
      formData.append('privateAttachment', fs.createReadStream(filePath), { filename: filename });

      headers_i2go = {
        "Authorization": headers_i2go.Authorization,
        "Content-Type": "multipart/form-data"
      }

      let create_attachment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_attachment_add.url;
      await common
        .postAPI(create_attachment_url, formData, headers_i2go, member_id, "C")
        .then(async (result) => {
          if (result) {
            if (fs.existsSync(filePath)) {
              fs.unlinkSync(filePath);

              if (document) {
                await psdocmas.destroy({
                  where: {
                    id: document.id
                  }
                }).catch(err => {
                  console.log("Delete Document Error", err);
                });
                console.log("Image is successfully deleted")
              }
            }

            return resolve(true);
          } else return resolve(false);
        })
        .catch((err) => {
          console.log(
            "Add Attachment Error",
            //err
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return reject(err);
        });
    } return resolve(false)
  })
}

async function vehicle_mapping(veh_attr) {
  return new Promise((resolve, reject) => {
    try {
      let vehicle = {};
      for (var i = 0; i < veh_attr.length; i++) {
        let attr = veh_attr[i];

        switch (attr.key) {
          case "reason":
            vehicle.purpose = attr.value;
            break;
          case "vehicle_registration_number":
            vehicle.veh_no = attr.value;
            break;
          case "type_of_use":
            vehicle.veh_usage = attr.value;
            break;
          case "ism_nvic":
            vehicle.veh_nvic = attr.value;
            break;
          case "cubic_capacity":
            vehicle.veh_cc = attr.value;
            break;
          case "engine_number":
            vehicle.veh_engine_no = attr.value;
            break;
          case "chassis_number":
            vehicle.veh_chassis_no = attr.value;
            break;
          case "make":
            vehicle.veh_make = attr.value;
            vehicle.veh_make_dsc = attr.value_display;
            break;
          case "model":
            vehicle.veh_model = attr.value;
            vehicle.veh_model_dsc = attr.value_display;
            break;
          case "variant":
            vehicle.veh_variant = attr.value;
            break;
          case "year_of_manufacture":
            vehicle.veh_year = attr.value;
            break;
          case "model_description":
            vehicle.model_description = attr.value_display;
            break;
          case "body_type":
            vehicle.veh_bdy_type = attr.value;
            vehicle.veh_bdy_type_dsc = attr.value_display;
            break;
          case "region":
            vehicle.veh_region = attr.value;
            vehicle.veh_region_dsc = attr.value_display;
          default:
            break;
        }
      }
      return resolve(vehicle);
    } catch (err) {
      return reject(err);
    }
  });
}

async function get_quoted_amount(incomplete_order, headers_i2go, caller) {
  return new Promise(async (resolve, reject) => {
    // Get Incomplete Order
    let incomplete_url =
      process.env.I2GO_BASE_URL + i2goConfig.i2go_quotation_detail.url;
    incomplete_url = incomplete_url.replace(
      "{{incompleteOrderID}}",
      incomplete_order
    );
    let incompleteOrder = await common
      .getAPI(incomplete_url, {}, headers_i2go, caller, "C")
      .catch((err) => {
        console.log("Get Incomplete Order Error", err);
        return "";
      });
    if (incompleteOrder && !_.isEmpty(incompleteOrder))
      return resolve(
        incompleteOrder && incompleteOrder.totalPayableAmount
          ? incompleteOrder.totalPayableAmount
          : "0.00"
      );
    else return resolve(false);
  });
}

async function additional_perils(headers_i2go, caller, gapInd, allInd) {
  return new Promise(async (resolve, reject) => {
    let additional_perils = await common
      .getAPI(
        process.env.I2GO_BASE_URL + i2goConfig.i2go_choice_addPerils.url,
        {},
        headers_i2go,
        caller,
        "C",
        true
      )
      .catch((err) => {
        console.log("Get Additional Perils Error", err);
        return "";
      });
    if (!additional_perils || _.isEmpty(additional_perils)) return resolve("");
    else {
      // Format Additional Perils
      let newRows = [];
      for (var i = 0; i < additional_perils.length; i++) {
        let obj = additional_perils[i];
        obj.value = obj.value.replaceAll("'", '"');
        let obj_value = JSON.parse(obj.value);

        if (allInd) {
          if (obj.key == "guaranteed_asset_protection") {
            obj_value.extraData.gap_coverage = {
              key: "gap_coverage",
              name: "Gap Coverage",
              tooltip: "Gap Coverage",
              data: obj_value.extraData.gap_coverage,
            };

            newRows.push({
              key: obj.key,
              name: obj_value.name,
              tooltip: obj_value.toolTip,
              extra: obj_value.extraData,
            });
          } else if (obj.key == "windscreen") {
            obj_value.extraData.windscreen_sum_insured = {
              key: "windscreen_sum_insured",
              name: "Windscreen Sum Insured",
              tooltip: "Windscreen Sum Insured",
              data: obj_value.extraData.min_windscreen_sum_insured,
            };
            obj_value.extraData.windscreen_claim = {
              key: "windscreen_claim",
              name: "Windscreen Claim",
              tooltip: "Windscreen Claim",
              data: "",
            };
            newRows.push({
              key: obj.key,
              name: obj_value.name,
              tooltip: obj_value.toolTip,
              extra: obj_value.extraData,
            });
          } else {
            newRows.push({
              key: obj.key,
              name: obj_value.name,
              tooltip: obj_value.toolTip,
              extra: obj_value.extraData,
            });
          }
        } else {
          if (gapInd == "Y") {
            if (obj.key == "guaranteed_asset_protection") {
              newRows.push({
                key: obj.key,
                name: obj_value.name,
                tooltip: obj_value.toolTip,
                extra: obj_value.extraData,
              });
            }
          } else {
            if (obj.key != "guaranteed_asset_protection") {
              newRows.push({
                key: obj.key,
                name: obj_value.name,
                tooltip: obj_value.toolTip,
                extra: obj_value.extraData,
              });
            }
          }
        }
      }
      return resolve(gapInd == "Y" ? newRows[0] : newRows);
    }
  });
}

async function getVehicle_field(veh_attr, field, desc_ind) {
  return new Promise((resolve, reject) => {
    let found = false;
    let found_value = "";

    for (var i = 0; i < veh_attr.length; i++) {
      let attr = veh_attr[i];
      if (attr.key && attr.key.trim() == field) {
        found = true;
        found_value = desc_ind ? attr.key : attr.value;
      }
      if (found) break;
    }
    return resolve(found_value);
  });
}

async function getVehicle_display(veh_attr, field) {
  return new Promise((resolve, reject) => {
    let found = false;
    let found_value = "";

    for (var i = 0; i < veh_attr.length; i++) {
      let attr = veh_attr[i];
      if (attr.key.trim() == field) {
        found = true;
        found_value = attr.value_display;
      }
      if (found) break;
    }
    return resolve(found_value);
  });
}

async function updVehicle_field(
  veh_attr,
  field,
  display_field,
  value,
  display_value
) {
  return new Promise((resolve, reject) => {
    let found = false;
    for (var i = 0; i < veh_attr.length; i++) {
      let attr = veh_attr[i];
      if (attr.key.trim() == field) {
        found = true;
        attr.value = value;
        attr.value_display = display_value;
      }
      if (found) break;
    }
    if (!found) {
      veh_attr.push({
        key: field,
        key_display: display_field,
        value: value,
        value_display: display_value,
      });
    }
    return resolve(veh_attr);
  });
}

async function body_mapping(type) {
  return new Promise((resolve, reject) => {
    let body_type = "";
    switch (type) {
      case "2D HATCHBACK":
      case "3D HATCHBACK":
      case "4D HATCHBACK":
        body_type = "HTB";
        break;
      case "4D SEDAN":
        body_type = "SDN";
        break;
      case "2D WAGON":
      case "4D WAGON":
      case "5D WAGON":
      case "2D SOFTTOP":
      case "4D SOFTTOP":
        body_type = "WGN";
        break;
      case "2D COUPE":
      case "4D COUPE":
        body_type = "CPE";
        break;
      case "4D VAN":
      case "3D WINDOW VAN":
      case "LUTON VAN":
      case "BOX VAN":
      case "PANEL VAN":
      case "SEMI PANEL VAN":
      case "WINDOW VAN":
      case "3D VAN":
      case "VAN":
        body_type = "VAN";
        break;
      case "2D CABRIOLET":
      case "2D CONVERTIBLE":
      case "2D ROADSTER":
        body_type = "CBR";
        break;
      case "C/CHAS":
      case "STEEL TIPPER":
      case "STEEL WITH ALUMINIUM ROOF":
      case "ALUMINIUM WITH ALUMINIUM ROOF":
      case "WOOD TRAY":
      case "STEEL TRAY":
        body_type = "CHS";
        break;
      default:
        break;
    }
    return resolve(body_type);
  });
}

async function format_date_ncd(value) {
  return new Promise((resolve, reject) => {
    try {
      let dd = value.substring(0, 2);
      let mm = value.substring(2, 4);
      let yyyy = value.substring(4, 8);

      return resolve(dd + "/" + mm + "/" + yyyy);
    } catch (err) {
      return reject(err);
    }
  });
}

async function format_decimalToFixed(value) {
  return new Promise(async (resolve, reject) => {
    try {
      if (value) {
        let new_amount = await common
          .format_number(value, false)
          .catch((err) => {
            return false;
          });
        return resolve(new_amount ? new_amount : value);
      } else return resolve("0.00");
    } catch (error) {
      return resolve("0.00");
    }
  });
}

async function check_peril_exist(perils, item, extra) {
  return new Promise((resolve, reject) => {
    let found = false;
    let obj_extra = {};
    for (var i = 0; i < perils.length; i++) {
      let obj = perils[i];

      if (obj.key == item) {
        found = true;
        obj_extra = obj.extra;
        break;
      }
    }
    if (extra) return resolve(obj_extra);
    else return resolve(found);
  });
}

async function get_main_driver(version_id, headers_i2go, member_id) {
  return new Promise(async (resolve, reject) => {
    // Get Main Driver Type UID
    let main_type_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
    main_type_url = main_type_url.replace("{{RELATION}}", "MAINDRV");

    let main_type_id = await common.getAPI(main_type_url, {}, headers_i2go, member_id, "C", true);
    if (main_type_id && main_type_id.length > 0) main_type_id = main_type_id[0].self.id;
    else main_type_id = "";

    if (main_type_id && !_.isEmpty(main_type_id)) {
      // Get Drivers
      let get_drivers_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_list.url;
      get_drivers_url = get_drivers_url.replace("{{versionID}}", version_id);
      get_drivers_url = get_drivers_url.replace("{{relationID}}", main_type_id);
      let drivers = await common.getAPI(get_drivers_url, {}, headers_i2go, member_id, "C", true);
      if (drivers && drivers.length > 0) {
        let main_driver = drivers[0].linkedBusinessPartner.self.id;
        return resolve(main_driver);
      } else return resolve(false);
    } else return resolve(false);
  })
}

function send_whatsapp(phoneNumber, vehicle_number) {
  return new Promise(async (resolve, reject) => {
    // Send Whatsapp Message to Invite Onboard
    let template = await common.getTemplateInformation("SLS015", "WAP").catch(err => { return ""; });
    if (template && !_.isEmpty(template)) {
      let receivers = await common.formatReceiver(phoneNumber, "WAP");
      let members_with_lang = receivers.not_found;

      let toSend = await common.formatWhatsappRecvContent(members_with_lang, template, { vehRegNo: vehicle_number, weburl: process.env.LIMAU_DOWNLOAD_URL });
      await common.infoBipWhatsapp(toSend, template, 'ADH', 'SYS', template.channel).catch(err => {
        console.log("Send Whatsapp Notification Error: ", err.response && err.response.data ? err.response.data : err.response);
        return resolve(false);
      });
      return resolve(true);
    }
  })
}

function returnBaseFilePath(doctyp) {
  let DIR = "";
  if (doctyp == "1") DIR = constant.documentTempPath;
  else if (doctyp == "2") DIR = constant.notificationAttachmentPath;
  else if (doctyp == "3") DIR = constant.notificationImagePath;
  else if (doctyp == "4") DIR = constant.emailAttachmentPath;
  else if (doctyp == "5") DIR = constant.memberProfilePicturePath;
  else if (doctyp == "6") DIR = constant.samplePath;
  else if (doctyp == "7") DIR = constant.vehicleIconPath;
  else if (doctyp == "8") DIR = constant.vehicleImagePath;
  else if (doctyp == "9") DIR = constant.contentDocumentPath;

  return DIR;
}

function assign_position(type) {
  return new Promise((resolve, reject) => {
    let position = 0;
    switch (type) {
      case "Policy":
        position = 1;
        break;
      case "CoverNote":
        position = 2;
        break;
      case "Quotation":
        position = 4;
        break;
      case "GAP":
        position = 3;
        break;
      default: break;
    }
    return resolve(position);
  })
}

function quotation_type(quotation) {
  return new Promise(async (resolve, reject) => {
    let transaction_type = "";
    if (quotation.transactionType == 'MTA (Repricing)') transaction_type = "Recurring"
    else if (quotation.transactionType.indexOf("MTA") > -1) transaction_type = "MTA"
    else if (quotation.number.indexOf("GAP") > 0) transaction_type = "GAP"
    else transaction_type = "Motor";

    return resolve(transaction_type);
  })
}

function quotation_type_by_id(quotation_id, headers_i2go, member_id) {
  return new Promise(async (resolve, reject) => {
    // Get Quotation & Vehicle Information
    let get_quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
    get_quotation_url = get_quotation_url.replace("{{incompleteOrderID}}", quotation_id);

    let quotation = await common.getAPI(get_quotation_url, {}, headers_i2go, member_id, "C", true).catch(err => {
      console.log(
        "Get Quotation Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

    if (!quotation || _.isEmpty('' + quotation)) return reject("NORECORDFOUND");

    let transaction_type = "";
    if (quotation.transactionType == 'MTA (Repricing)') transaction_type = "Recurring"
    else if (quotation.transactionType.indexOf("MTA") > -1) transaction_type = "MTA"
    else if (quotation.number.indexOf("GAP") > 0) transaction_type = "GAP"
    else transaction_type = "Motor";

    return resolve(transaction_type);
  })
}

function get_upcoming_payment(version_id, headers_i2go, member_id) {
  return new Promise(async (resolve, reject) => {
    // Get Policy 
    let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, false, false, member_id);
    if (!policy_information) return resolve("");

    // Get Upcoming Payment
    let upcoming_payment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_upcoming_payment.url;
    upcoming_payment_url = upcoming_payment_url.replace("{{policy_number}}", policy_information.policy.number);

    let upcoming_payment = await common.getAPI(upcoming_payment_url, {}, headers_i2go, member.psmbruid, 'C', true).catch(err => {
      console.log(
        "Get Upcoming Payment Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });

    upcoming_payment = upcoming_payment.payments;
    let payment_terms = "";
    for (var i = 0; i < upcoming_payment.length; i++) {
      let obj = upcoming_payment[i];
      if (obj.transactionType == 'Recurring') {
        let remaining_term = parseInt(obj.remaining_term);
        payment_terms = _.padStart(12 - (remaining_term + 1), 2, '0') + "/12";
        break;
      }
    }
    return resolve(payment_terms)
  })
}