const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");

// Model
const psmbrveh = db.psmbrveh;

// Constant
const constant = require("../constant/generalConfig");
const telematicConfig = require("../constant/telematicConfig");
const i2goConfig = require("../constant/i2goConfig");

// Common
const common = require("../common/common");

async function getVehicle_field(attributes, fieldName, description_ind) {
  return new Promise((resolve, reject) => {
    let found = false;
    let found_value = "";

    for (var i = 0; i < attributes.length; i++) {
      let attr = attributes[i];
      if (attr.key == fieldName) {
        found = true;
        found_value = description_ind ? attr.key : attr.value;
      }
      if (found) break;
    }
    return resolve(found_value);
  })
}

async function deactivate_tag(maindriver_id, member_id) { // Damoov ID
  return new Promise(async (resolve, reject) => {
    let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
    await common.postAPI(deactivate_url, {}, {
      accept: 'application/json',
      DeviceToken: maindriver_id
    }, member_id, "C").then(() => {
      return resolve(true);
    }).catch(err => {
      console.log("Failed to Deactivate Previous Main Driver Tag", err);
      return resolve(false);
    });
  })
}

async function activate_tag(maindriver_id, policy_number, member_id) { // Damoov ID
  return new Promise(async (resolve, reject) => {
    let activate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_activate_tag;
    let activate_body = { "Tag": policy_number, "Type": "UserApp" };

    await common.postAPI(activate_url, activate_body, {
      accept: 'application/json',
      DeviceToken: maindriver_id
    }, member_id, "C").then(() => {
      return resolve(true);
    }).catch(err => {
      console.log("Failed to Deactivate Previous Main Driver Tag", err);
      return resolve(false);
    });
  })
}

function get_policy_information(i2go_token, version_id, policy_ind, vehicle_ind, order_ind, member_id, main_driver_ind, order_id) {
  return new Promise(async (resolve, reject) => {
    if (!version_id && _.isEmpty('' + version_id) && order_id && !_.isEmpty('' + order_id)) {
      // Missing Version ID, use Order ID instead
      let quotation = await get_quotation_information(i2go_token, order_id, member_id);
      if (quotation && quotation.currentVersion) version_id = quotation.currentVersion;
    }
    // Get Policy Version
    let get_version_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_policy_version_detail.url;
    get_version_url = get_version_url.replace("{{versionID}}", version_id);
    if (!policy_ind) get_version_url = get_version_url.replace("?expand=policy", "");

    let policy_information = {};
    let version = await common.getAPI(get_version_url, {}, i2go_token, member_id, "C", true).catch(err => {
      console.log(
        "Get Policy Version Error",
        err && err.response
          ? err.response.data
            ? err.response.data
            : err.response
          : err
      );
      return "";
    });
    if (version && !_.isEmpty(version)) {
      policy_information.version = version;

      if (policy_ind) policy_information.policy = version.policy;

      if (vehicle_ind) {
        let get_vehicle_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_detail.url;
        get_vehicle_url = get_vehicle_url.replace("{{vehicle}}", version.items[0].id);

        let vehicle = await common.getAPI(get_vehicle_url, {}, i2go_token, member_id, "C", true).catch(err => {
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
        if (vehicle && !_.isEmpty(vehicle)) policy_information.vehicle = vehicle;
      }

      if (order_ind) {
        let get_order_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
        get_order_url = get_order_url.replace("{{incompleteOrderID}}/?expand=items,policy", version.incompleteOrder.id);

        let order = await common.getAPI(get_order_url, {}, i2go_token, member_id, "C", true).catch(err => {
          console.log(
            "Get Order Error",
            err && err.response
              ? err.response.data
                ? err.response.data
                : err.response
              : err
          );
          return "";
        });
        if (order && !_.isEmpty(order)) policy_information.order = order;
      }

      if (main_driver_ind) {
        // Get List of Related BPs
        let bps_url =
          process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_list.url;
        bps_url = bps_url.replace("{{versionID}}", version_id);
        bps_url = bps_url.replace("{{relationID}}", "");

        let bps = await common.getAPI(
          bps_url,
          {},
          i2go_token,
          member_id,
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
          bp_arr.push({
            relation_id: bps[i].self.id,
            bp_id: bps[i].linkedBusinessPartner.self.id,
            relationship: bps[i].relationshipType.id,
          })
        }

        let get_relationship_types =
          process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_choice_relations.url;
        get_relationship_types = get_relationship_types.replace("{{RELATION}}", "");

        let relationships = await common.getAPI(
          get_relationship_types,
          {},
          i2go_token,
          member_id,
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

        let main_driver = related_bp.filter(item => item.type === "MAINDRV");
        main_driver = main_driver.length > 0 ? main_driver[0] : "";
        if (main_driver && !_.isEmpty(main_driver)) {
          main_driver = {
            id: main_driver.relation_id,
            partner_id: main_driver.bp_id,
          }
        }
        policy_information.main_driver = main_driver;
      }
      return resolve(policy_information);
    } else return resolve("");

  })
}

function get_quotation_information(i2go_token, order_id, member_id) {
  return new Promise(async (resolve, reject) => {
    // Get Policy Version by Quotation
    let quotation_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
    quotation_url = quotation_url.replace("{{incompleteOrderID}}", order_id);
    let quotation = await common
      .getAPI(quotation_url, {}, i2go_token, member_id, "C", true)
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

    return resolve(quotation);
  })
}

function get_bp_information(i2go_token, partner_id, member_id, obj_indicator) {
  return new Promise(async (resolve, reject) => {
    let get_bp_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_detail_specific.url;
    get_bp_url = get_bp_url.replace("{{partnerID}}", partner_id);
    let bp = await common.getAPI(get_bp_url, {}, i2go_token, member_id, "C", true).catch(err => {
      return "";
    });
    if (!bp) return resolve("");
    else return resolve(obj_indicator ? bp : bp.fullName)
  })
}

function get_vehicle_tag(damoov_token, member_id) {
  return new Promise(async (resolve, reject) => {
    let get_tag_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_get_tag;

    await common.getAPI(get_tag_url, {}, {
      accept: 'application/json',
      DeviceToken: damoov_token
    }, member_id, "C", true).then((resp) => {
      let tag_number = resp.Tags && resp.Tags.length > 0 ? resp.Tags[0].Tag : "";
      return resolve(tag_number);
    }).catch(err => {
      console.log("Failed to Deactivate Previous Main Driver Tag", err);
      return resolve(false);
    });
  })
}

function create_vehicle_object(vehicle_i2go, holder_id, member_id, order_id, headers_i2go, vehicle_app_name) {
  return new Promise(async (resolve, reject) => {
    let veh_chassis = await getVehicle_field(vehicle_i2go.attributes, "chassis_number");
    let veh_no = await getVehicle_field(vehicle_i2go.attributes, "vehicle_registration_number");
    let veh_make = await getVehicle_field(vehicle_i2go.attributes, "make");
    let veh_model = await getVehicle_field(vehicle_i2go.attributes, "model");
    let veh_year = await getVehicle_field(vehicle_i2go.attributes, "year_of_manufacture");
    let veh_variant = await getVehicle_field(vehicle_i2go.attributes, "variant");
    let veh_nvic = await getVehicle_field(vehicle_i2go.attributes, "ism_nvic");

    // Get Vehicle Style
    let veh_style = "";
    let vehicle_style = await retrieve_vehicle_info(veh_nvic, headers_i2go, member_id).catch(err => { return ""; });
    if (vehicle_style && !_.isEmpty(vehicle_style.veh_style)) veh_style = vehicle_style.veh_style;
    let vehicle_nickname = member_id + '-' + veh_make + '-' + veh_model + '-' + veh_year;

    let app_vehicle = vehicle_app_name && !_.isEmpty('' + vehicle_app_name) ? vehicle_app_name : uuidv4();
    await psmbrveh.create({
      psvehnme: app_vehicle,
      psownuid: holder_id,
      psmbriid: order_id,
      psmbruid: member_id,
      pspsruid: member_id,
      psmbrvid: vehicle_i2go.self.id,
      psvehchs: veh_chassis,
      psvehcpl: veh_no && !_.isEmpty(veh_no) ? veh_no : "NA",
      psvehfav: "N",
      psvehact: "Y",
      psvehbtp: veh_style,
      psvehclr: "BLK",
      psvehnnm: vehicle_nickname,
      psvehmke: veh_make,
      psvehmdl: veh_model,
      psvehvar: veh_variant,
      psvehyer: veh_year,
      psvehnvc: veh_nvic
    }).then(async (resp) => {
      let created = resp.get({ plain: true });
      // Check i2go have the vehicle app name
      let veh_app_name = await getVehicle_field(vehicle_i2go.attributes, "app_vehicle");
      if (!veh_app_name || _.isEmpty(veh_app_name)) {
        // Format Patch I2go Vehicle
        vehicle_i2go.attributes = await updVehicle_field(vehicle_i2go.attributes, "app_vehicle", "Application Vehicle ID", app_vehicle, app_vehicle);

        // Format Patch Vehicle Path
        let patch_vehicle_path =
          process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_upd.url;
        patch_vehicle_path = patch_vehicle_path.replace(
          "{{vehicle}}",
          vehicle_i2go.self.id
        );

        // Patch I2go Vehicle
        await common
          .postAPI(
            patch_vehicle_path,
            { attributes: vehicle_i2go.attributes },
            headers_i2go,
            member_id,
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
          });
      }

      return resolve(created);
    }).catch(err => {
      console.log("Create Vehicle Error (psmbrveh)", err);
      return reject(err);
    });
  })
}

function get_quotation_pricing(i2go_token, order_id, member_id) {
  return new Promise(async (resolve, reject) => {
    let get_pricing_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_quotation_price.url;
    get_pricing_url = get_pricing_url.replace("{{incompleteOrderID}}", order_id);

    let pricing = await common
      .getAPI(get_pricing_url, {}, i2go_token, member_id, "C", true)
      .catch((err) => {
        return "";
      });

    return resolve(pricing);
  })
}

function get_upcoming_payment(i2go_token, bp_id, policy_number, member_id) {
  return new Promise(async (resolve, reject) => {
    let get_upcoming_path = process.env.I2GO_BASE_URL;
    let by_policy = false;
    if (policy_number && !_.isEmpty(policy_number)) {
      get_upcoming_path = get_upcoming_path + "" + i2goConfig.i2go_upcoming_payment.url;
      get_upcoming_path = get_upcoming_path.replace("{{policy_number}}", policy_number);
      by_policy = true;
    } else {
      get_upcoming_path = get_upcoming_path + "" + i2goConfig.i2go_upcoming_payment_byUser.url;
      get_upcoming_path = get_upcoming_path.replace("{{user}}", bp_id)
    }

    let upcoming_payment = await common.getAPI(get_upcoming_path, {}, i2go_token, member_id, "C", true).catch(err => {
      return "";
    });
    upcoming_payment = upcoming_payment.payments && upcoming_payment.payments.length > 0 ? upcoming_payment.payments : [];
    let recurring_payment = [];
    for (var i = 0; i < upcoming_payment.length; i++) {
      let obj = upcoming_payment[i];
      if (obj.paymentType == 'Recurring') {
        recurring_payment.push(obj);
        if (!by_policy) break;
      }
    }
    return resolve(recurring_payment);
  })
}

function get_partner_records(i2go_token, member_id, counter_indicator, counter_record_indicator, gap_indicator, policy_indicator, quotation_indicator, covernote_indicator, vehicle_indicator) {
  return new Promise(async (resolve, reject) => {
    let get_orders_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_vehicles.url;
    get_orders_url = get_orders_url.replace("{{user}}", member_id);

    let orders = await common
      .getAPI(get_orders_url, {}, i2go_token, req.user.psmbruid, "C", false)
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

    let partner_records = [];
    let gap_count = 0;
    let policy_count = 0;
    let quotation_count = 0;
    let covernote_count = 0;
    for (var i = 0; i < orders.length; i++) {
      let vehicle = "";
      let obj = orders[i];
      if (counter_indicator) {
        if (obj.type == 'Policy' && obj.number.indexOf("GAP") > -1 && !obj.item.isRemoved) gap_count++;
        else if (obj.type == 'Policy' && obj.number.indexOf("GAP") < 0 && !obj.item.isRemoved) policy_count++;
        else if (obj.type == 'CoverNote' && !obj.item.isRemoved) covernote_count++;
        else if (obj.type == 'Quotation' && !obj.item.isRemoved) quotation_count++;
      } else {
        if (gap_indicator && obj.type == 'Policy' && obj.number.indexOf("GAP") > -1 && !obj.item.isRemoved) {
          obj.type = 'GAP';
          if (vehicle_indicator) {
            if (!_.isEmpty(obj.item) && !_.isEmpty(obj.item.attributes) && obj.item.attributes.length > 0) {
              vehicle = await format_vehicle_payload(obj.item.attributes);
            }

            partner_records.push({
              type: obj.type,
              number: obj.number,
              next_renewal_date: obj.nextRenewalDate,
              vehicle: vehicle
            });
            if (counter_record_indicator) gap_count++;
          }
        }
        else if (policy_indicator && obj.type == 'Policy' && obj.number.indexOf("GAP") < 0 && !obj.item.isRemoved) {
          obj.type = 'Policy';

          if (vehicle_indicator) {
            if (!_.isEmpty(obj.item) && !_.isEmpty(obj.item.attributes) && obj.item.attributes.length > 0) {
              vehicle = await format_vehicle_payload(obj.item.attributes);
            }

            partner_records.push({
              type: obj.type,
              number: obj.number,
              next_renewal_date: obj.nextRenewalDate,
              vehicle: vehicle
            });
          }
          if (counter_record_indicator) policy_count++;
        } else if (covernote_indicator && obj.type == 'CoverNote' && !obj.item.isRemoved) {
          obj.type = 'CoverNote';

          if (!_.isEmpty(obj.item) && !_.isEmpty(obj.item.attributes) && obj.item.attributes.length > 0) {
            vehicle = await format_vehicle_payload(obj.item.attributes);
          }

          partner_records.push({
            type: obj.type,
            number: obj.number,
            next_renewal_date: obj.nextRenewalDate,
            vehicle: vehicle
          });

          if (counter_record_indicator) covernote_count++;
        } else if (quotation_indicator && obj.type == 'Quotation' && !obj.item.isRemoved) {
          obj.type = 'Quotation';
          if (!_.isEmpty(obj.item) && !_.isEmpty(obj.item.attributes) && obj.item.attributes.length > 0) {
            vehicle = await format_vehicle_payload(obj.item.attributes);
          }
          partner_records.push({
            type: obj.type,
            number: obj.number,
            next_renewal_date: obj.nextRenewalDate,
            vehicle: vehicle
          });

          if (counter_record_indicator) quotation_count++;
        }
      }
    }
    if (counter_indicator) return resolve({ gap_count, policy_count, quotation_count, covernote_count });
    else if (counter_record_indicator) {
      return resolve({ gap_count, policy_count, quotation_count, covernote_count, partner_records });
    } else return resolve(partner_records);
  })
}

function get_vehicle_quotation_count(i2go_token, member_id) {
  return new Promise(async (resolve, reject) => {
    let get_orders_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_vehicles.url;
    get_orders_url = get_orders_url.replace("{{user}}", member_id);

    let orders = await common
      .getAPI(get_orders_url, {}, i2go_token, req.user.psmbruid, "C", false)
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


    let vehicleCount = 0;
    let quotationCount = 0;
    let vehicle = [];
    for (var i = 0; i < orders.length; i++) {
      let obj = orders[i];

      if (obj && obj.item && obj.item.attributes.length > 0) {
        let app_vehicle = await getVehicle_field(obj.item.attributes, "app_vehicle");
        if (app_vehicle && !_.isEmpty(app_vehicle)) {
          let id = obj.href.split("/");
          id = id[id.length - 1];

          vehicle.push({
            type: obj.number.indexOf("GAP") != -1 ? "GAP" : obj.type,
            // sub_type: obj.type == 'CoverNote' ? obj.item && obj.item.number.indexOf("GAP") != -1 ? "GAP" : "Policy" : "",
            number: obj.number,
            vehicle_id: app_vehicle,
            // order_id: obj.type == 'Quotation' ? id : "",
            // version_id: obj.type == 'Policy' || obj.type == 'CoverNote' ? id : "",
          })
        }
      }
    }

    // Group them Properly
    const groupedByVehicleId = vehicle.reduce((veh, item) => {
      if (!veh[item.vehicle_id]) {
        veh[item.vehicle_id] = { type: item.type, /*sub_type: item.sub_type,order_id: item.order_id, version_id: item.version_id,*/ vehicle_id: item.vehicle_id, number: item.number, grouped_vehicle: [] };
      }
      veh[item.vehicle_id].grouped_vehicle.push(item.vehicle_id/*item.order_id ? item.order_id : item.version_id*/);
      return veh;
    }, {});
    const result = Object.values(groupedByVehicleId);

    for (var i = 0; i < result.length; i++) {
      let obj = vehicle[i];
      if (obj.type == "Quotation") quotationCount++;
      else vehicleCount++;
    }
    return resolve({ vehicleCount, quotationCount });
  })
}

function get_vehicle_information(i2go_token, vehicle_id, member_id) {
  return new Promise(async (resolve, reject) => {
    let get_vehicle_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_detail.url;
    get_vehicle_url = get_vehicle_url.replace("{{vehicle}}", vehicle_id);

    let vehicle = await common.getAPI(get_vehicle_url, {}, i2go_token, member_id, "C", true).catch(err => {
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
    if (!vehicle) return resolve(false);
    else return resolve(vehicle)
  })
}

function group_vehicle(orders, i2go_token, member_id) {
  return new Promise(async (resolve, reject) => {
    let grouped_item = [];
    for (var i = 0; i < orders.length; i++) {
      let obj = orders[i];
      let id = obj['href'].split("/");
      id = id[id.length - 1];

      let quotations = [];
      let policy_start = "";
      let policy_end = "";
      let policy_holder = "";
      if (obj && obj.item && obj.item.attributes && obj.item.attributes.length > 0) {
        let app_vehicle = await getVehicle_field(obj.item.attributes, "app_vehicle");
        if (obj.type == 'Policy' && i2go_token) {
          // Find Policy ID
          let policy_information = await get_policy_information(i2go_token, id, true, false, false, member_id).catch(err => {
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

          if (policy_information && policy_information.policy) {
            policy_start = policy_information.version.startDate;
            policy_end = policy_information.version.endDate;
            policy_holder = policy_information.policy.holder.id

            // Find Endorsement Draft (Quotation) 
            let get_endorsement_quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_draft.url;
            get_endorsement_quotation_url = get_endorsement_quotation_url.replace("{{policyID}}", policy_information.policy.self.id);

            let endorsement_quotation = await common.getAPI(get_endorsement_quotation_url, {}, i2go_token, member_id, "C", true).catch(err => {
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

            if (endorsement_quotation && endorsement_quotation.length > 0) {
              for (var j = 0; j < endorsement_quotation.length; j++) {
                quotations.push(endorsement_quotation[j].incompleteOrder.id)
              }
            }
          }
        }

        grouped_item.push({
          type: obj.number.indexOf("GAP") != -1 ? "GAP" : obj.type,
          sub_type: obj.type == 'CoverNote' ? obj.item && obj.item.number.indexOf("GAP") != -1 ? "GAP" : "Policy" : "",
          number: obj.number,
          vehicle_id: app_vehicle ? app_vehicle : uuidv4(),
          order_id: obj.type == 'Quotation' ? id : "",
          version_id: obj.type == 'Policy' || obj.type == 'CoverNote' ? id : "",
          vehicle: obj.item,
          position: await assign_position(obj.number.indexOf("GAP") != -1 ? "GAP" : obj.type),
          amount: obj.amount ? obj.amount : "0.00",
          nextRenewalDate: obj.nextRenewalDate ? obj.nextRenewalDate : "",
          quotations: quotations,
          policy_start: policy_start,
          policy_end: policy_end,
          holder_id: policy_holder,
          quotations: []
        })

      }
    }

    // Sort by Type
    grouped_item = grouped_item.sort((a, b) => {
      if (a.position > b.position) return 1;
      if (a.position < b.position) return -1;

      return 0;
    });

    // Group them Properly
    const groupedByVehicleId = grouped_item.reduce((itm, item) => {
      if (!itm[item.vehicle_id]) {
        itm[item.vehicle_id] = {
          type: item.type,
          sub_type: item.sub_type,
          order_id: item.order_id,
          version_id: item.version_id,
          vehicle_id: item.vehicle_id,
          number: item.number,
          vehicle: item.vehicle,
          grouped_vehicle: [],
          position: item.position,
          amount: item.amount,
          nextRenewalDate: item.nextRenewalDate,
          policy_start: item.policy_start,
          policy_end: item.policy_end,
          holder_id: item.holder_id
        };
      }

      itm[item.vehicle_id].grouped_vehicle.push({ order_id: item.order_id, version_id: item.version_id });
      for (var j = 0; j < item.quotations.length; j++) {
        itm[item.vehicle_id].quotations.push({ order_id: item.quotations[j], version_id: "" });
      }
      return itm;
    }, {});
    const result = Object.values(groupedByVehicleId);

    return resolve(result)
  })
}

function get_quotation(i2go_token, vehicle_id, policy_number, policy_id, partner_id, member_id, id_indicator) {
  return new Promise(async (resolve, reject) => {
    let get_orders_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_vehicles.url;
    get_orders_url = get_orders_url.replace("{{user}}", partner_id);

    let orders = await common
      .getAPI(get_orders_url, {}, i2go_token, member_id, "C", true)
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
        }
      }
    }

    // Check if have MTA / Recurring Payment
    let upcoming_payment_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_upcoming_payment.url;
    upcoming_payment_url = upcoming_payment_url.replace("{{policy_number}}", policy_number);

    let upcoming_payments = await common.getAPI(upcoming_payment_url, {}, i2go_token, member_id, 'C', true).catch(err => {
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
          quotation_ids.push(payment.quotationid);
      }
    }

    // Find Endorsement Draft (Quotation) 
    let get_endorsement_quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_get_draft.url;
    get_endorsement_quotation_url = get_endorsement_quotation_url.replace("{{policyID}}", policy_id);

    let endorsement_quotation = await common.getAPI(get_endorsement_quotation_url, {}, i2go_token, member_id, "C", true).catch(err => {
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
    if (id_indicator) return resolve(quotation_ids);
    else {
      for (var i = 0; i < quotation_ids.length; i++) {
        let quotation_id = quotation_ids[i];

        // Get Quotation & Vehicle Information
        let get_quotation_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_quotation_detail.url;
        get_quotation_url = get_quotation_url.replace("{{incompleteOrderID}}", quotation_id);
        get_quotation_url = get_quotation_url.replace("?expand=items,policy", "?expand=items");

        let quotation = await common.getAPI(get_quotation_url, {}, i2go_token, member_id, "C", true).catch(err => {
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

      return resolve(quotations);
    }
  })
};

// Internal Function
async function retrieve_vehicle_info(nvic, headers_i2go, member_id) {
  return new Promise(async (resolve, reject) => {
    let newVehicle = {};
    // Get Vehicle CC
    let get_details_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_vehicle_style.url;
    get_details_url = get_details_url.replace("{{nvic}}", nvic);
    let veh_data = await common.getAPI(get_details_url, {}, headers_i2go, member_id, "C").catch(err => {
      console.log("Get Vehicle CC Error", err && err.response ? err.response.data ? err.response.data : err.response : err);
      error_msg = err && err.response ? err.response.data ? err.response.data : err.response : err;
      return "";
    });

    if (!veh_data || _.isEmpty(veh_data)) {
      //err_ind = true;
      return reject("NORECORDFOUND");
      // errors.veh_nvic = "INVALIDDATAVALUE"
    } else {
      newVehicle.veh_cc = veh_data[0].extraData.cc;
      newVehicle.veh_body_type = veh_data[0].extraData.bodyTypeGroup;
      newVehicle.veh_style = veh_data[0].extraData.style;
      newVehicle.veh_style = await body_mapping(newVehicle.veh_style);
      newVehicle.seat_capacity = veh_data[0].extraData.seat;
    }

    return resolve(newVehicle)
  })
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

function format_vehicle_payload(attributes) {
  return new Promise(async (resolve, reject) => {
    let veh_no = await getVehicle_field(attributes.attributes, "vehicle_registration_number");
    let veh_make = await getVehicle_field(attributes.attributes, "make");
    let veh_model = await getVehicle_field(attributes.attributes, "model");
    let veh_variant = await getVehicle_field(attributes.attributes, "variant");
    let veh_year = await getVehicle_field(attributes.attributes, "year_of_manufacture");

    return resolve({ veh_no, veh_make, veh_model, veh_variant, veh_year });
  })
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
        position = 3;
        break;
      case "GAP":
        position = 4;
        break;
      default: break;
    }
    return resolve(position);
  })
}

module.exports = {
  getVehicle_field,
  deactivate_tag,
  activate_tag,
  get_policy_information,
  get_quotation_information,
  get_bp_information,
  get_vehicle_tag,
  create_vehicle_object,
  get_quotation_pricing,
  get_partner_records,
  get_vehicle_quotation_count,
  get_vehicle_information,
  group_vehicle,
  get_upcoming_payment,
  get_quotation
};
