// Import
const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");

// Table File
const psmbrprf = db.psmbrprf;
const psmbrveh = db.psmbrveh;
const psmbrvmd = db.psmbrvmd;
const psmbrrqt = db.psmbrrqt;
const psmbrdnm = db.psmbrdnm;
const psusrprf = db.psusrprf;
const psnotipf = db.psnotipf;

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
const vehicle_common = require("../common/vehicle-common");

// Input Validation

// Constant
const i2goConfig = require("../constant/i2goConfig");
const telematicConfig = require("../constant/telematicConfig");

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
  let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, false, true, true, req.user.psmbruid).catch(err => {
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
  if (!policy_information || _.isEmpty(policy_information)) return returnError(req, 500, "NORECORDFOUND", res);

  // Get Vehicle App Name
  let vehicle_app_name = await vehicle_common.getVehicle_field(policy_information.vehicle.attributes, "app_vehicle");
  if (!vehicle_app_name) return returnSuccess(200, [], res);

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
        psvehnme: vehicle_app_name,
        psmdruid: bps[i].linkedBusinessPartner.self.id,
      }, raw: true
    });

    bp_arr.push({
      relation_id: bps[i].self.id,
      bp_id: bps[i].linkedBusinessPartner.self.id,
      bp_name: bps[i].linkedBusinessPartner.fullName,
      relationship: bps[i].relationshipType.id,
      nick_name: nickname ? nickname.psmbrnnm : "",
      pending_status: nickname && nickname.psdnmsts == 'Y' ? "N" : "Y"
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
      pending_status: main_driver.pending_status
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

exports.default_main_driver = async (req, res) => {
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

  let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, true, false, req.user.psmbruid);
  if (policy_information && !_.isEmpty(policy_information)) {
    // Check Ownership
    let limau_vehicle = await psmbrveh.findOne({
      where: {
        psmbrvid: policy_information.vehicle.self.id
      }, raw: true
    });
    if (limau_vehicle.pspsruid != req.user.psmbrpid) return returnError(req, 500, "INVALIDAUTHORITY", res);

    let expiry_date = new Date(policy_information.endDate);
    if (expiry_date && !_.isNaN(expiry_date.getTime()) && expiry_date.getTime() < new Date().getTime()) return returnError(req, 500, "POLICYEXPIRED", res);
    if (policy_information.policy.status != 'Active') return returnError(req, 500, "INVALIDPOLICYSTATUS", res);

    let partner_id = req.user.psmbrpid;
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
      ).catch((err) => {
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
    await rewards_common.md_maintenance(policy_information.policy.self.id, partner_id, "ADD").catch(err => {
      console.log("Add Main Driver to Rewards Policy Error", err);
    });

    // Update psmbrveh Main Driver
    await psmbrveh.update({
      psmdruid: partner_id,
    }, {
      where: {
        psmbrvid: policy_information.vehicle.self.id
      }
    }).catch(err => {
      console.log("Update Vehicle Error", err);
    });

    // De-activate Current Driver Period tag
    let vehicle_number = await vehicle_common.getVehicle_field(policy_information.vehicle.attributes, "vehicle_registration_number");
    if ((member.psmbrdid && !_.isEmpty(member.psmbrdid)) && (!_.isEmpty('' + vehicle_number) && vehicle_number != 'NA')) {
      let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
      await common.postAPI(deactivate_url, {}, {
        "accept": 'application/json',
        "DeviceToken": member.psmbrdid
      }, req.user.psmbruid, "C").catch(err => {
        console.log("Failed to Deactivate Existing Main Driver Tag", err);
      });

      // Activate current Driver Period tag
      let activate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_activate_tag;
      await common.postAPI(activate_url, {
        Tag: policy_information.policy.number,
        Type: "UserApp"
      }, {
        "accept": 'application/json',
        "content-type": 'application/json',
        "DeviceToken": member.psmbrdid
      }, req.user.psmbruid, "C").catch(err => {
        console.log("Failed to Activate Main Driver Tag", err);
      });

      await psmbrprf.update({
        psmbrfav: version_id
      }, {
        where: {
          id: member.id
        }
      });
    }

    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
  } else return returnError(req, 500, "NORECORDFOUND", res);
}

exports.add_main_driver = async (req, res) => {
  let version_id = req.body.version_id ? req.body.version_id : "";
  if (!version_id || _.isEmpty(version_id)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let fullName = req.body.fullName ? req.body.fullName : "";
  if (!fullName || _.isEmpty(fullName)) return returnError(req, 400, { fullName: "FIELDISREQUIRED" }, res);

  let partner_id = req.body.partner_id ? req.body.partner_id : "";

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
  let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, true, false, req.user.psmbruid).catch(err => {
    return "";
  });
  if (!policy_information || _.isEmpty(policy_information)) return returnError(req, 500, "POLICYNOTFOUND", res);

  // Check Ownership
  let limau_vehicle = await psmbrveh.findOne({
    where: {
      psmbrvid: policy_information.vehicle.self.id
    }, raw: true
  });
  if (limau_vehicle.pspsruid != req.user.psmbrpid) return returnError(req, 500, "INVALIDAUTHORITY", res);

  // Check Policy Status
  let expiry_date = new Date(policy_information.endDate);
  if (expiry_date && !_.isNaN(expiry_date.getTime()) && expiry_date.getTime() < new Date().getTime()) return returnError(req, 500, "POLICYEXPIRED", res);
  if (policy_information.policy.status != 'Active') return returnError(req, 500, "INVALIDPOLICYSTATUS", res);
  let vehicle_app_name = await vehicle_common.getVehicle_field(policy_information.vehicle.attributes, "app_vehicle");
  if (!vehicle_app_name) return returnSuccess(200, [], res);

  let veh_no = await getVehicle_field(policy_information.vehicle.attributes, 'vehicle_registration_number');
  let veh_chassis = await getVehicle_field(policy_information.vehicle.attributes, 'chassis_number');

  let connect_policy = false;
  let self_assignation = false;
  let pending_request = false;
  if (partner_id && !_.isEmpty(partner_id)) {
    // Find BP
    let get_bp_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_driver_detail_specific.url;
    get_bp_url = get_bp_url.replace("{{partnerID}}", partner_id);
    let bp = await common.getAPI(get_bp_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
      return "";
    });
    if (!bp) return returnError(req, 500, "I2GOUSERNOTFOUND", res);

    // Find Member Profile
    let profile = await psmbrvmd.findOne({
      where: {
        psmbrpid: bp.self.id
      }, raw: true
    });

    let member_profile = await psmbrprf.findOne({
      where: {
        psmbrpid: bp.self.id
      }, raw: true
    });

    if (member_profile) {
      if (bp.self.id == member.psmbrpid) {
        // Self Assignation
        connect_policy = true;
        self_assignation = true;
      } else {
        // Update Nick Name / Create Nick Name
        let nickname = await psmbrdnm.findOne({
          where: {
            psmbruid: req.user.psmbruid,
            psmdruid: partner_id,
            psvehnme: vehicle_app_name,
          }, raw: true
        });
        if (nickname) {
          await psmbrdnm.update({
            psmbrnnm: fullName,
            psdnmsts: "N"
          }, {
            where: {
              id: nickname.id
            }
          });
        } else {
          await psmbrdnm.create({
            psmbruid: req.user.psmbruid,
            psmdruid: bp.self.id,
            psmbrnme: bp.self.fullName,
            psmbrnnm: fullName,
            psvehnme: vehicle_app_name,
            psdnmsts: "N"
          })
        }

        // Check if Have Previously Pending request
        let previous = await psmbrrqt.findOne({
          where: {
            psmbruid: member_profile.psmbruid,
            psrqttyp: "AD",
            psrqtmbr: req.user.psmbruid,
            psrqtkey: policy_information.vehicle.self.id,
          },
          raw: true,
        });
        let resend = false;
        if (previous && previous.psrqtaut == "PEN") resend = true;

        let request_sent = false;
        await common.writeRequestToMember(req.user.psmbruid, member_profile, {
          type: "AD",
          remark: "",
          key: policy_information.vehicle.self.id,
          ref: resend ? previous.psnotref : "",
          veh_no: veh_no && !_.isEmpty(veh_no) ? veh_no : veh_chassis,
        }, member_profile.psmbrpln, resend, req.user.psmbruid).then(() => {
          request_sent = true;
        }).catch(err => {
          // What to do? cant send push notification....
          console.log("Write Request Error", err);
          return returnError(req, 500, "UNEXPECTEDERROR", res);
        });

        if (request_sent) pending_request = true;//return returnSuccess(200, "REQUESTSENT", res);
        else return returnError(req, 500, "UNEXPECTEDERROR", res);
      }
    } else if (profile) {
      // Not Sign up User -- Just Connect
      connect_policy = true;

      // Update Nick Name / Create Nick Name
      let nickname = await psmbrdnm.findOne({
        where: {
          psmbruid: req.user.psmbruid,
          psmdruid: bp.self.id,
          psvehnme: vehicle_app_name,
        }, raw: true
      });
      if (nickname) {
        await psmbrdnm.update({
          psmbrnnm: fullName
        }, {
          where: {
            id: nickname.id
          }
        });
      } else {
        await psmbrdnm.create({
          psmbruid: req.user.psmbruid,
          psmdruid: bp.self.id,
          psmbrnme: bp.self.fullName,
          psmbrnnm: fullName,
          psvehnme: vehicle_app_name,
        })
      }
    } else {
      // What also dont have, Do Nothing First
      console.log("BP Found in I2Go, But Not Found in LIMAU????");
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    }
  } else {
    let phoneNumber = req.body.phoneNumber ? "60" + req.body.phoneNumber : "";
    if (!phoneNumber || _.isEmpty(phoneNumber)) return returnError(req, 400, { phoneNumber: "FIELDISREQUIRED" }, res);
    let emailAddress = req.body.emailAddr ? req.body.emailAddr : "";
    if (!emailAddress || _.isEmpty(emailAddress)) return returnError(req, 400, { emailAddress: "FIELDISREQUIRED" }, res);

    // Generate Unique User ID -- userName
    let next_sqn = await common.getNextRunning('BP')
    if (!next_sqn || _.isEmpty('' + next_sqn)) next_sqn = mbr_sqn;
    else next_sqn = "BP" + next_sqn;

    // Create Partner
    body = {
      fullName: fullName,
      userName: next_sqn,
      phoneNumber: phoneNumber,
      phoneHome: phoneNumber,
      phoneMobile: phoneNumber,
      email: emailAddress,
      gender: "Male",
      dob: "1900-01-01",
      maritalStatus: "Single",
      duplicateCheck: true,
      duplicateCheckFields: ["email_primary"],
      incrementEmail: false
    };

    // Create BP
    let create_bp_url =
      process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_regUser.url;

    let resp = await common
      .postAPI(create_bp_url, body, headers_i2go, req.user.psmbruid, "C")
      .catch((err) => {
        console.log(
          "Register Partner Error",
          err && err.response
            ? err.response.data
              ? err.response.data
              : err.response
            : err
        );
        return "";
      });

    // Create i2go BP Record in psmbrvmd
    await psmbrvmd.create({
      psmbrpid: resp.data.self.id,
      psmbrunm: next_sqn,
      psmbrpwd: resp.data.password,
      psmbrphn: emailAddress,
      psmbrtyp: "MD",
      psmbrctp: "CUST"
    });

    // Create Nickname Profile
    await psmbrdnm.create({
      psmbruid: req.user.psmbruid,
      psmdruid: resp.data.self.id,
      psmbrnme: resp.data.self.fullName,
      psmbrnnm: fullName,
      psvehnme: vehicle_app_name,
    })

    // Send Whatsapp Message to Invite Onboard
    await send_whatsapp(phoneNumber, veh_no && !_.isEmpty(veh_no) ? veh_no : veh_chassis);
    partner_id = resp.data.self.id;
    connect_policy = true;
  }

  if (connect_policy || pending_request) {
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
    await rewards_common.md_maintenance(policy_information.policy.self.id, partner_id).catch(err => {
      console.log("Add Main Driver to Rewards Policy Error", err);
    });

    // Update psmbrveh Main Driver
    await psmbrveh.update({
      psmdruid: partner_id,
    }, {
      where: {
        psmbrvid: policy_information.vehicle.self.id
      }
    });
  }

  // Get Previous Main Driver
  let previous_main_driver = await get_main_driver(version_id, headers_i2go, req.user.psmbruid);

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

  if (connect_policy && self_assignation) {
    // De-activate Current Driver Period tag
    if (!_.isEmpty(member.psmbrdid)) {
      let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
      await common.postAPI(deactivate_url, {}, {
        "accept": 'application/json',
        "DeviceToken": member.psmbrdid
      }, req.user.psmbruid, "C").catch(err => {
        console.log("Failed to Deactivate Existing Main Driver Tag", err);
      });

      // Activate current Driver Period tag
      let activate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_activate_tag;
      await common.postAPI(activate_url, {
        Tag: policy_information.policy.number,
        Type: "UserApp"
      }, {
        "accept": 'application/json',
        "content-type": 'application/json',
        "DeviceToken": member.psmbrdid
      }, req.user.psmbruid, "C").catch(err => {
        console.log("Failed to Activate Main Driver Tag", err);
      });
    }
  } else if (pending_request) {
    // De-activate Current Driver Period tag
    if (!_.isEmpty(member.psmbrdid)) {
      let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
      await common.postAPI(deactivate_url, {}, {
        "accept": 'application/json',
        "DeviceToken": member.psmbrdid
      }, req.user.psmbruid, "C").catch(err => {
        console.log("Failed to Deactivate Existing Main Driver Tag", err);
      });
    }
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
  let policy_information = await vehicle_common.get_policy_information(headers_i2go, version_id, true, true, false, req.user.psmbruid).catch(err => {
    return "";
  });
  if (!policy_information || _.isEmpty(policy_information)) return returnError(req, 500, "POLICYNOTFOUND", res);

  // Check Ownership
  let limau_vehicle = await psmbrveh.findOne({
    where: {
      psmbrvid: policy_information.vehicle.self.id
    }, raw: true
  });
  if (limau_vehicle.pspsruid != req.user.psmbrpid) return returnError(req, 500, "INVALIDAUTHORITY", res);

  // Check Policy Status
  let expiry_date = new Date(policy_information.endDate);
  if (expiry_date && !_.isNaN(expiry_date.getTime()) && expiry_date.getTime() < new Date().getTime()) return returnError(req, 500, "POLICYEXPIRED", res);
  if (policy_information.policy.status != 'Active') return returnError(req, 500, "INVALIDPOLICYSTATUS", res);

  // Get New Main Driver
  let new_main_driver = await psmbrvmd.findOne({
    where: {
      psmbrpid: partner_id
    }, raw: true
  });
  if (!new_main_driver) return returnError(req, 500, "I2GOUSERNOTFOUND", res);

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
    ).then(async () => {
      // Update GoRewards Main Driver
      await rewards_common.md_maintenance(policy_information.policy.self.id, partner_id).catch(err => {
        console.log("Update GoRewards Main Driver Error", err);
      });

      // Update psmbrveh Main Driver
      await psmbrveh.update({
        psmdruid: partner_id
      }, {
        where: {
          psmbrvid: policy_information.vehicle.self.id
        }
      });

      // De-activate Previous Driver Period tag
      if (previous_main_driver) {
        let previous = await psmbrprf.findOne({
          where: {
            psmbrdid: previous_main_driver
          }, raw: true, attributes: ['psmbrdid', 'psmbrphn']
        });

        if (previous && !_.isEmpty(previous.psmbrdid)) {
          if (previous.psmbrfav == version_id) {
            await psmbrprf.update({
              psmbrfav: ""
            }, {
              where: {
                id: previous.id
              }
            });
          }

          let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
          await common.postAPI(deactivate_url, {}, {
            accept: 'application/json',
            DeviceToken: previous.psmbrdid
          }, req.user.psmbruid, "C").catch(err => {
            console.log("Failed to Deactivate Previous Main Driver Tag", err);
          });
        }

        let template = await psnotipf.findOne({
          where: {
            psnotcde: "SLS017",
            psnotchn: "PSH"
          }, raw: true
        });
        if (template && (previous && previous.psmbrphn && !_.isEmpty(previous.psmbrphn))) {
          let receivers = await common.formatReceiver(previous.psmbrphn, "PSH");

          // Validate Push Notification Receiver  
          let strangers = receivers.not_found;
          let members_with_lang = receivers.members_lang;
          let toSend = await common.formatPushRecvContent(members_with_lang, template);
          await common.osSendPush(toSend, strangers, template.psnotcat, template.psmsptyp == 'ACTION' ? true : false, "SYS", "", "", template.psmsptyp, template.psmspstp, template.pskeybdy, template.psnotcat).catch(err => {
            console.log("Send Push Notification Error: ", err.response && err.response.data ? err.response.data : err.response);
          });
        }
      }

      let new_driver = await psmbrprf.findOne({
        where: {
          psmbrpid: partner_id
        }, raw: true
      });

      // De-activate Current Driver Period Tag
      if (new_driver && !_.isEmpty(new_driver.psmbrdid)) {
        let deactivate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_deactivate_tag;
        await common.postAPI(deactivate_url, {}, {
          accept: 'application/json',
          DeviceToken: new_driver.psmbrdid
        }, req.user.psmbruid, "C").catch(err => {
          console.log("Failed to Deactivate Previous Main Driver Tag", err);
        });

        // Activate current Driver Period tag
        let activate_url = telematicConfig.tm_base_URL4 + "" + telematicConfig.tm_activate_tag;
        await common.postAPI(activate_url, {
          Tag: policy_information.policy.number,
          Type: "UserApp"
        }, {
          "accept": 'application/json',
          "content-type": 'application/json',
          "DeviceToken": new_driver.psmbrdid
        }, req.user.psmbruid, "C").catch(err => {
          console.log("Failed to Activate Main Driver Tag", err);
        });
      }

      return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    }).catch(err => {
      console.log("Create Relationship error", err && err.response ? err.response.data ? err.response.data : err.response : err);
      return returnError(req, 500, "UNEXPECTEDERROR", res);
    })
}

exports.search_driver = async (req, res) => {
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

  let emailAddress = req.query.emailAddr ? req.query.emailAddr : "";
  if (!emailAddress || _.isEmpty(emailAddress)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

  let encoded_email = encodeURIComponent(emailAddress);
  let get_bp_url = process.env.I2GO_BASE_URL + "" + i2goConfig.i2go_getUserByEmail.url;
  get_bp_url = get_bp_url.replace("{{emailAddr}}", encoded_email);
  let bp = await common.getAPI(get_bp_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
    return "";
  });

  if (bp && bp.length > 0) {
    bp = bp[0];
    return returnSuccess(200, { fullName: bp.fullName, partner_id: bp.self.id }, res);
  } else return returnSuccess(200, { fullName: "", partner_id: "" }, res);

  // let bp = await psmbrvmd.findOne({
  //   where: {
  //     psmbrphn: emailAddress
  //   }, raw: true
  // });
  // if (bp) {
  //   // Get Profile from I2Go
  //   let get_bp_url = i2goConfig.i2go_base + "" + i2goConfig.i2go_driver_detail_specific.url;
  //   get_bp_url = get_bp_url.replace("{{partnerID}}", bp.psmbrpid);
  //   let bp = await common.getAPI(get_bp_url, {}, headers_i2go, req.user.psmbruid, "C", true).catch(err => {
  //     return "";
  //   });
  //   if (bp && !_.isEmpty(bp))
  //     return returnSuccess(200, { fullName: bp.fullName, partner_id: bp.self.id }, res);
  // } else return returnSuccess(200, { fullName: "", partner_id: "" }, res);
}

async function getVehicle_field(veh_attr, field, desc_ind) {
  return new Promise((resolve, reject) => {
    let found = false;
    let found_value = "";

    for (var i = 0; i < veh_attr.length; i++) {
      let attr = veh_attr[i];
      if (attr.key.trim() == field) {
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

function get_main_driver(version_id, headers_i2go, member_id) {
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