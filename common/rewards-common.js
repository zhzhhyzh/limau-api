const db = require("../models");
const { v4: uuidv4 } = require("uuid");
const common = require("./common.js");
const _ = require("lodash");
const telematicConfig = require("../constant/telematicConfig.js");
const Sequelize = require("sequelize");

// Model
const psrwprdp = db.psrwprdp;
const psrwdmbr = db.psrwdmbr;
const pstrnscd = db.pstrnscd;
const psrwdtrx = db.psrwdtrx;
const psrwdacn = db.psrwdacn;
const psrwdpfl = db.psrwdpfl;
const psrwdpol = db.psrwdpol;
const psmbrstp = db.psmbrstp;
const psmbrprf = db.psmbrprf;
const psrwdrtl = db.psrwdrtl;
const psrwdpmd = db.psrwdpmd;
const tmtrpmas = db.tmtrpmas;
const psrwdusg = db.psrwdusg;
const psrwdstp = db.psrwdstp;
const tmtrpsum = db.tmtrpsum;
const tmscrsum = db.tmscrsum;
const psrwdcrp = db.psrwdcrp;
const psrwdtre = db.psrwdtre;
const psrwdtrf = db.psrwdtrf;
const psmbrref = db.psmbrref;
const igpolrel = db.igpolrel;
const pstrnsrm = db.pstrnsrm;
const psnotipf = db.psnotipf;

const Op = db.Sequelize.Op;

// Constant
// const constant = require("../constant/generalConfig");

async function issue_fc(referrer, referee) {
  return new Promise(async (resolve, reject) => {
    let fc_product = await psrwprdp.findOne({
      where: {
        psprdcde: "FC",
      },
      raw: true,
    });

    if (!fc_product) return resolve(false);

    // Find Member
    let reward_member_referrer = await psrwdmbr.findOne({
      where: {
        psrwluid: referrer,
      },
      raw: true,
    });
    if (!reward_member_referrer) return reject("REFERRERNOTFOUND");
    else if (reward_member_referrer.psrwmsts != "A")
      return reject("INVALIDMEMBERSTATUS");

    let reward_member_referree = await psrwdmbr.findOne({
      where: {
        psrwluid: referee,
      },
      raw: true,
    });
    if (!reward_member_referree) return reject("REFEREENOTFOUND");
    else if (reward_member_referree.psrwmsts != "A")
      return reject("INVALIDMEMBERSTATUS");

    // Find Member's Account (Referrer)
    let account = await psrwdacn.findOne({
      where: {
        psrwmuid: reward_member_referrer.psrwmuid,
        psrwactp: "M",
        psrwaprd: "FC",
      },
      raw: true,
    });
    if (!account) {
      return reject("REFERERNOTFOUND");
    }

    // Find Member's Account (Referee)
    let account2 = await psrwdacn.findOne({
      where: {
        psrwmuid: reward_member_referree.psrwmuid,
        psrwactp: "M",
        psrwaprd: "FC",
      },
      raw: true,
    });
    if (!account2) return reject("REFEREENOTFOUND");

    // Calculate Expiry Date
    let expiry_date = new Date();
    if (fc_product.psprdexc == "M") {
      expiry_date.setMonth(expiry_date.getMonth() + fc_product.psprdexv);
    } else if (fc_product.psprdexc == "Y") {
      expiry_date.setFullYear(expiry_date.getFullYear() + fc_product.psprdexv);
    } else if (fc_product.psprdexc == "D") {
      expiry_date.setDate(expiry_date.getDate() + fc_product.psprdexv);
    }

    // Issue Referral Credits
    await issue_fc_reward(
      account,
      reward_member_referrer.psrwmuid,
      reward_member_referree.psrwmuid,
      fc_product,
      expiry_date,
      false
    );
    // Issue Referee Credits
    let referee_trx = await issue_fc_reward(
      account2,
      reward_member_referree.psrwmuid,
      reward_member_referrer.psrwmuid,
      fc_product,
      expiry_date,
      true
    );

    // Add Referee into Referral File
    await psmbrref.create({
      psmbruid: referee,
      psmbrrmi: referrer,
      psrefsts: "N",
      psrefstd: new Date(),
      psreftf1: referee_trx && !_.isEmpty(referee_trx) ? referee_trx : "",
      psreftf2: "",
    });

    return resolve(true);
  });
}

async function issue_fc_reward(
  account,
  issued_to,
  earned_from,
  fc_product,
  expiry_date,
  earning_ind
) {
  return new Promise(async (resolve, reject) => {
    // Get Transaction Code
    let trx_code = await pstrnscd.findOne({
      where: {
        pstrnscd: earning_ind ? fc_product.psprdet3 : fc_product.psprdet1,
      },
      raw: true,
    });
    if (!trx_code) return reject("TRANCODENOTFOUND");

    // Calculate Balances
    // let running_bal = await calculate_running_bal(account.psrwaccn);
    let running_bal = await account_balance_inquiry(account.psrwaccn);
    if (earning_ind)
      running_bal.earned =
        parseFloat(running_bal.earned) + parseFloat(fc_product.psprdraa);
    else
      running_bal.unearned =
        parseFloat(running_bal.unearned) + parseFloat(fc_product.psprdrfa);

    // Write Transaction
    await write_transaction(
      issued_to,
      account.psrwaccn,
      trx_code.pstrnscd,
      fc_product.psprdrfa,
      expiry_date,
      earned_from,
      running_bal.earned,
      running_bal.unearned,
      "LIMAU",
      "SYS"
    )
      .then(async (resp) => {
        // Write to Referrer Transaction Log
        await psrwdrtl.create({
          pstrxref: resp,
          pstrxtyp: earning_ind ? "EN" : "UN",
          psrtlref: issued_to,
          psrtlrfe: earned_from,
        });

        return resolve(resp);
      })
      .catch((err) => {
        console.log("Write Referrer Trx Error", err);
      });
  });
}

async function issue_earned_fc(member_id, policy_number) {
  return new Promise(async (resolve, reject) => {
    // Find LIMAU Member
    let member = await psmbrprf.findOne({
      where: {
        psmbruid: member_id,
      },
      raw: true,
    });

    // Get Reward Referral
    let reward_referral = await psrwdmbr.findOne({
      where: {
        psrwluid: member.psmbrref,
      },
      raw: true,
    });

    // Get Reward Referee
    let reward_referee = await psrwdmbr.findOne({
      where: {
        psrwluid: member_id,
      },
      raw: true,
    });

    // Find the particular transaction
    let transaction_ref = await psrwdrtl.findOne({
      where: {
        psrtlref: reward_referral.psrwmuid,
        psrtlrfe: reward_referee.psrwmuid,
        pstrxtyp: "UN",
        psrtlcmp: "N",
      },
      raw: true,
    });
    if (!transaction_ref) return resolve(false);

    // Find Transaction
    let transaction = await psrwdtrx.findOne({
      where: {
        pstrxref: transaction_ref.pstrxref,
      },
      raw: true,
    });
    if (transaction) {
      // Find Referral Account
      let referral_acc = await psrwdacn.findOne({
        where: {
          psrwaccn: transaction.psrwaccn,
        },
        raw: true,
      });

      // Find Account's Product
      let product = await psrwprdp.findOne({
        where: {
          psprdcde: referral_acc.psrwaprd,
        },
        raw: true,
      });

      // Get Reversal Transaction Code
      let reversal_tc = await pstrnscd.findOne({
        where: {
          pstrnscd: product.psprdet2,
        },
        raw: true,
      });

      // Calculate New Balances
      let running_bal = await calculate_running_bal(referral_acc.psrwaccn);
      running_bal.unearned =
        running_bal.unearned - parseFloat(transaction.pstrxamt);

      // Issue Reversal for Pending
      await write_transaction(
        reward_referral.psrwmuid,
        referral_acc.psrwaccn,
        reversal_tc.pstrnscd,
        transaction.pstrxamt,
        new Date(),
        reward_referee.psrwmuid,
        running_bal.earned,
        running_bal.unearned,
        "LIMAU",
        "SYS",
        policy_number
      );

      // Get Transaction Code
      let earning_tc = await pstrnscd.findOne({
        where: {
          pstrnscd: reversal_tc.pstrnrec,
        },
        raw: true,
      });

      // Calculate Expiry Date
      let expiry_date = new Date();
      if (product.psprdexc == "M") {
        expiry_date.setMonth(expiry_date.getMonth() + product.psprdexv);
      } else if (product.psprdexc == "Y") {
        expiry_date.setFullYear(expiry_date.getFullYear() + product.psprdexv);
      } else if (product.psprdexc == "D") {
        expiry_date.setDate(expiry_date.getDate() + product.psprdexv);
      }

      // Calculate New Balance
      running_bal = await calculate_running_bal(referral_acc.psrwaccn);
      running_bal.earned =
        running_bal.earned + parseFloat(transaction.pstrxamt);

      // Issue Earning
      await write_transaction(
        reward_referral.psrwmuid,
        referral_acc.psrwaccn,
        earning_tc.pstrnscd,
        transaction.pstrxamt,
        expiry_date,
        reward_referee.psrwmuid,
        running_bal.earned,
        running_bal.unearned,
        "LIMAU",
        "SYS",
        policy_number
      ).then(async (resp) => {
        // Update Pending Issue to Completed
        await psrwdrtl.update(
          {
            psrtlcmp: "Y",
            psrtlcmd: new Date(),
          },
          {
            where: {
              id: transaction_ref.id,
            },
          }
        );

        // Update Referral File
        let referral_file = await psmbrref.findOne({
          where: {
            psmbruid: member_id,
            psmbrrmi: member.psmbrref,
          },
          raw: true,
        });
        if (referral_file) {
          await psmbrref.update(
            {
              psrefsts: "Y",
              psrefstd: new Date(),
              psreftf2: resp,
            },
            {
              where: {
                id: referral_file.id,
              },
            }
          );
        }

        return resolve(true);
      });
    } else return resolve(false);
  });
}

async function calculate_balance(account, earning_ind) {
  return new Promise(async (resolve, reject) => {
    let balance = 0;
    let options = {};
    if (!earning_ind) {
      options.pstrnaf1 = "UBL";
    } else {
      options.pstrnaf1 = "BAL";
    }

    let tcs = await pstrnscd.findAll({
      where: options,
      raw: true,
    });

    let credits = 0;
    let debits = 0;
    for (var i = 0; i < tcs.length; i++) {
      let obj = tcs[i];

      let unearned_cr_trx = await psrwdtrx.sum("pstrxamt", {
        where: {
          psrwaccn: account.psrwaccn,
          pstrxtcd: obj.pstrnscd,
          pstrxsts: "C",
        },
      });

      if (obj.pstrndcr == "CR") {
        credits = credits + unearned_cr_trx;
      } else {
        debits = debits + unearned_cr_trx;
      }
    }

    balance = await common.format_number(credits - debits, false);
    return resolve(balance);
  });
}

async function calculate_running_bal(account_number) {
  return new Promise(async (resolve, reject) => {
    let earned = 0;
    let unearned = 0;
    try {
      // Get All The TCs
      // Get Earned TC (Credit)
      let earned_tc_cr = await pstrnscd.findAll({
        where: {
          pstrndcr: "CR",
          pstrntyp: "ERN",
          pstrnaf1: "BAL",
        },
        raw: true,
      });
      let earned_tc_cr_arr = [];
      for (var i = 0; i < earned_tc_cr.length; i++) {
        earned_tc_cr_arr.push(earned_tc_cr[i].pstrnscd);
      }

      // Get UnEarned TC (Debit)
      let earned_tc_dr = await pstrnscd.findAll({
        where: {
          pstrndcr: "DR",
          pstrntyp: "ERN",
          pstrnaf1: "BAL",
        },
        raw: true,
      });
      let earned_tc_dr_arr = [];
      for (var i = 0; i < earned_tc_dr.length; i++) {
        earned_tc_dr_arr.push(earned_tc_dr[i].pstrnscd);
      }

      // Get UnEarned TC (Credit)
      let unearned_tc_cr = await pstrnscd.findAll({
        where: {
          pstrndcr: "CR",
          pstrntyp: "ERN",
          pstrnaf1: "UBL",
        },
        raw: true,
      });
      let unearned_tc_cr_arr = [];
      for (var i = 0; i < unearned_tc_cr.length; i++) {
        unearned_tc_cr_arr.push(unearned_tc_cr[i].pstrnscd);
      }

      // Get UnEarned TC (Debit)
      let unearned_tc_dr = await pstrnscd.findAll({
        where: {
          pstrndcr: "DR",
          pstrntyp: "ERN",
          pstrnaf1: "UBL",
        },
        raw: true,
      });
      let unearned_tc_dr_arr = [];
      for (var i = 0; i < unearned_tc_dr.length; i++) {
        unearned_tc_dr_arr.push(unearned_tc_dr[i].pstrnscd);
      }

      // Calculate Earned (Credit)
      let earned_cr_trx = await psrwdtrx.sum("pstrxamt", {
        where: {
          psrwaccn: account_number,
          pstrxtcd: earned_tc_cr_arr,
        },
      });
      if (!earned_cr_trx) earned_cr_trx = 0;

      // Calculate Earned (Debit)
      let earned_dr_trx = await psrwdtrx.sum("pstrxamt", {
        where: {
          psrwaccn: account_number,
          pstrxtcd: earned_tc_dr_arr,
        },
      });
      if (!earned_dr_trx) earned_dr_trx = 0;

      // Calculate UnEarned (Credit)
      let unearned_cr_trx = await psrwdtrx.sum("pstrxamt", {
        where: {
          psrwaccn: account_number,
          pstrxtcd: unearned_tc_cr_arr,
        },
      });
      if (!unearned_cr_trx) unearned_cr_trx = 0;

      // Calculate UnEarned (Debit)
      let unearned_dr_trx = await psrwdtrx.sum("pstrxamt", {
        where: {
          psrwaccn: account_number,
          pstrxtcd: unearned_tc_dr_arr,
        },
      });
      if (!unearned_dr_trx) unearned_dr_trx = 0;

      earned = earned_cr_trx - earned_dr_trx;
      unearned = unearned_cr_trx - unearned_dr_trx;

      return resolve({
        earned: earned > 0 ? earned : 0,
        unearned: unearned > 0 ? unearned : 0,
      });
    } catch (err) {
      console.log("Calculate Running Balance Error", err);
      return resolve(earned, unearned);
    }
  });
}

async function credit_transaction(
  member_id,
  account_number,
  trx_code,
  trx_amount,
  trx_user,
  ext_ref,
  redp_trx_ref,
  earned_from,
  policy_id,
  write_mntlog,
  update_processing_date
) {
  return new Promise(async (resolve, reject) => {
    let member = await psrwdmbr.findOne({
      where: {
        psrwluid: member_id,
      },
      raw: true,
    });

    let account = await psrwdacn.findOne({
      where: {
        psrwaccn: account_number,
      },
      raw: true,
    });

    let tc = await pstrnscd.findOne({
      where: {
        pstrnscd: trx_code,
      },
      raw: true,
    });

    if (!tc) return reject("NORECORDFOUND");
    else {
      let earned_balance = 0;
      let unearned_balance = 0;
      let expiry_date = "";

      if (tc.pstrndcr == "CR") {
        // Add Point
        if (tc.pstrnaf1 == "BAL") {
          // Earned
          earned_balance =
            parseFloat(account.psrwacbl) + parseFloat(trx_amount);
          unearned_balance =
            account.psrwaubl && !_.isNaN(parseFloat(account.psrwaubl))
              ? parseFloat(account.psrwaubl)
              : 0;

          // Calculate Expiry Date
          let product = await psrwprdp.findOne({
            where: {
              psprdcde: account.psrwaprd,
            },
            raw: true,
          });

          if (
            parseInt(product.psprddrv) > 0 &&
            product.psprddrc &&
            !_.isEmpty(product.psprddrc)
          ) {
            expiry_date = new Date();
            if (product.psprddrc == "M") {
              expiry_date.setMonth(
                expiry_date.getMonth() + parseInt(product.psprddrv)
              );
            } else if (product.psprddrc == "Y") {
              expiry_date.setFullYear(
                expiry_date.getFullYear() + parseInt(product.psprddrv)
              );
            } else if (product.psprddrc == "D") {
              expiry_date.setDate(
                expiry_date.getDate() + parseInt(product.psprddrv)
              );
            } else expiry_date = "";
          }
        } else {
          // Unearned
          unearned_balance =
            parseFloat(account.psrwaubl) + parseFloat(trx_amount);
          earned_balance = parseFloat(account.psrwacbl);
        }
      } else {
        // Minus Point
        if (tc.pstrnaf1 == "BAL") {
          // Earned
          earned_balance =
            parseFloat(account.psrwacbl) - parseFloat(trx_amount);
          unearned_balance = parseFloat(account.psrwaubl);
        } else {
          // Unearned
          unearned_balance =
            parseFloat(account.psrwaubl) - parseFloat(trx_amount);
          earned_balance = parseFloat(account.psrwacbl);
        }

        // Check if need to deduct pending expiry transaction
        if (redp_trx_ref && redp_trx_ref.length > 0) {
          for (var i = 0; i < redp_trx_ref.length; i++) {
            let obj = redp_trx_ref[i];

            let exp_trx_obj = await psrwdtre.findOne({
              where: {
                pstrxref: obj.ref,
              },
              raw: true,
            });
            if (exp_trx_obj) {
              // Deduct amount
              let deducted_amount = parseFloat(obj.to_deduct);
              await psrwdtre.update(
                {
                  pstreuor: ext_ref,
                  pstrxcbl: parseFloat(exp_trx_obj.pstrxcbl) - deducted_amount,
                },
                {
                  where: {
                    id: exp_trx_obj.id,
                  },
                }
              );

              await psrwdtrf.create({
                pstrxref: exp_trx_obj.pstrxref,
                pstrxcbl: deducted_amount,
              });
            }
          }
        }
      }

      await write_transaction(
        member.psrwmuid,
        account_number,
        trx_code,
        trx_amount,
        expiry_date,
        earned_from,
        earned_balance,
        unearned_balance,
        "",
        trx_user,
        ext_ref,
        policy_id,
        write_mntlog,
        update_processing_date
      ).then((resp) => {
        return resolve(resp);
      });
    }
  });
}

async function write_transaction(
  member_id,
  account_number,
  trx_code,
  trx_amount,
  expiry_date,
  earned_from,
  eRunning_bal,
  uRunning_bal,
  earning_party,
  trx_user,
  ext_ref,
  policy_id,
  write_mntlog,
  update_processing_date
) {
  return new Promise(async (resolve, reject) => {
    let trx_ref = uuidv4();
    await psrwdtrx
      .create({
        psrwmuid: member_id,
        psrwaccn: account_number,
        psrwpoid: policy_id && !_.isEmpty(policy_id) ? policy_id : "",
        pstrxref: trx_ref,
        pstrxtcd: trx_code,
        pstrxamt: trx_amount,
        pstrxean: earned_from,
        pstrxatp: earning_party,
        pstrxexp: expiry_date ? expiry_date : null,
        pstrxerb: eRunning_bal,
        pstrxurb: uRunning_bal,
        pstrxrmk: ext_ref && !_.isEmpty(ext_ref) ? ext_ref : "",
        crtuser: trx_user,
        mntuser: trx_user,
      })
      .then(async (data) => {
        if (write_mntlog) {
          let created = data.get({ plain: true });
          common.writeMntLog(
            "psrwdtrx",
            null,
            null,
            created.pstrxref,
            "A",
            trx_user,
            "Rewards Transaction",
            created.pstrxref
          );
        }

        await update_balance(
          account_number,
          eRunning_bal,
          uRunning_bal,
          trx_code,
          trx_amount,
          update_processing_date
        );

        if (expiry_date && !_.isEmpty("" + expiry_date)) {
          // Write Expiry File
          await psrwdtre.create({
            psrwaccn: account_number,
            pstrxref: trx_ref,
            pstrxamt: trx_amount,
            pstrxcbl: trx_amount,
            pstrxexp: expiry_date,
          });
        }

        return resolve(trx_ref);
      })
      .catch((err) => {
        return reject(err);
      });
  });
}

async function create_member_signup(
  name,
  email,
  phone_number,
  limau_id,
  external_id,
  damoov_id
) {
  return new Promise(async (resolve, reject) => {
    let rwdmbr_prefix = await common.retrieveSpecificGenCodes(
      "",
      "RMB",
      "PREFIX"
    );

    if (!rwdmbr_prefix || _.isEmpty(rwdmbr_prefix.prgedesc))
      rwdmbr_prefix = "RW";
    else rwdmbr_prefix = rwdmbr_prefix.prgedesc;
    // Retrieve Company Start Sequence
    let rwdmbr_sqn = await common.retrieveSpecificGenCodes("", "MBR", "SEQN");
    if (!rwdmbr_sqn || _.isEmpty(rwdmbr_sqn.prgedesc)) rwdmbr_sqn = "100001";
    else rwdmbr_sqn = rwdmbr_sqn.prgedesc;

    // Generate Member ID
    let next_sqn = await common.getNextRunning("RMB");
    if (!next_sqn || _.isEmpty("" + next_sqn)) next_sqn = rwdmbr_sqn;
    else next_sqn = rwdmbr_prefix + String(next_sqn).padStart(6, "0");

    await psrwdmbr
      .create({
        psrwmuid: next_sqn,
        psrwmbnm: name,
        psrwmphn: phone_number,
        psrwmeml: email,
        psrwluid: limau_id,
        psrwpuid: external_id,
        psrwduid: damoov_id,
        psrwmter: "BASIC",
        psrwcupd: new Date(),
        psrwmsts: "A",
        psrwmstd: new Date(),
        pswrrsts: "Y",
        crtuser: "SYS",
        mntuser: "SYS",
      })
      .catch((err) => {
        return reject(err);
      });

    return resolve(next_sqn);
  });
}

async function create_accounts(member_id, policy_id, user_account_ind) {
  return new Promise(async (resolve, reject) => {
    let products = await psrwprdp.findAll({
      where: { psprduai: user_account_ind ? "Y" : "N" },
      raw: true,
    });

    try {
      let error = "";
      let error_ind = false;
      for (var i = 0; i < products.length; i++) {
        await generateRewardsAccount(
          "",
          {
            psrwmuid: member_id,
            psrwpoid: policy_id,
          },
          "M",
          products[i].psprdcde
        ).catch((err) => {
          error = err;
          error_ind = true;
        });

        if (error_ind) break;
      }

      if (error_ind) return reject(error);
      else return resolve(true);
    } catch (err) {
      console.log("Error Creating Accounts", err);
      return reject(err);
    }
  });
}

async function generateMember(req, new_member, trans) {
  return new Promise(async (resolve, reject) => {
    // Retrieve Company Prefix
    let rwdmbr_prefix = await common.retrieveSpecificGenCodes(
      req,
      "RMB",
      "PREFIX"
    );
    if (!rwdmbr_prefix || _.isEmpty(rwdmbr_prefix.prgedesc))
      rwdmbr_prefix = "RW";
    else rwdmbr_prefix = rwdmbr_prefix.prgedesc;
    // Retrieve Company Start Sequence
    let rwdmbr_sqn = await common.retrieveSpecificGenCodes(req, "MBR", "SEQN");
    if (!rwdmbr_sqn || _.isEmpty(rwdmbr_sqn.prgedesc)) rwdmbr_sqn = "100001";
    else rwdmbr_sqn = rwdmbr_sqn.prgedesc;

    // Generate Member ID
    let next_sqn = await common.getNextRunning("RMB");
    if (!next_sqn || _.isEmpty("" + next_sqn)) next_sqn = rwdmbr_sqn;
    else next_sqn = rwdmbr_prefix + String(next_sqn).padStart(6, "0");

    new_member.psrwmuid = next_sqn;
    psrwdmbr
      .create(new_member, { transaction: trans })
      .then(async (data) => {
        let created = data.get({ plain: true });

        req.body.psrwmuid = next_sqn;

        let mntlogs = [];
        let products = await psrwprdp.findAll();

        for (var i = 0; i < products.length; i++) {
          try {
            let data = await generateRewardsAccount(
              req,
              req.body,
              "M",
              products[i].psprdcde,
              trans
            );

            mntlogs.push(data.psrwaccn);
          } catch (err) {
            console.log(err);
            // await t.rollback();
            return reject(false);
          }
        }

        return resolve({ created, mntlogs });
      })
      .catch(async (err) => {
        console.log(err);
        await t.rollback();
        return returnError(req, 500, "UNEXPECTEDERROR", res);
      });
  });
}

async function generateRewardsAccount(req, acc, type, product, t) {
  return new Promise(async (resolve, reject) => {
    // Retrieve Account Prefix
    let rwdacn_prefix = await common.retrieveSpecificGenCodes(
      req,
      "ACN",
      "PREFIX"
    );
    if (!rwdacn_prefix || _.isEmpty(rwdacn_prefix.prgedesc))
      rwdacn_prefix = "ACN";
    else rwdacn_prefix = rwdacn_prefix.prgedesc;
    // Retrieve Company Start Sequence
    let rwdacn_sqn = await common.retrieveSpecificGenCodes(req, "ACN", "SEQN");
    if (!rwdacn_sqn || _.isEmpty(rwdacn_sqn.prgedesc)) rwdacn_sqn = "1000";
    else rwdacn_sqn = rwdacn_sqn.prgedesc;

    // Generate Member ID
    let next_sqn = await common.getNextRunning("ACN");
    if (!next_sqn || _.isEmpty("" + next_sqn)) next_sqn = rwdacn_sqn;
    else next_sqn = rwdacn_prefix + String(next_sqn).padStart(4, "0");

    let mainAcc = {};
    if (type === "S") {
      let findMainAcc = await psrwdacn.findOne({
        where: { psrwmuid: acc.psrwmuid, psrwactp: "M", psrwaprd: product },
        raw: true,
        attributes: ["psrwaccn"],
      });
      if (findMainAcc) mainAcc = findMainAcc;
      else mainAcc = { psrwaccn: "" };
    }

    const new_acc = {
      psrwaccn: next_sqn,
      psrwmuid: acc.psrwmuid,
      psrwpoid: acc.psrwpoid,
      psrwactp: type,
      psrwaprd: product,
      psrwpacn: type === "S" ? mainAcc.psrwaccn : "",
      psrwacup: new Date(),
      psrwasts: "A",
      psrwastd: new Date(),
      psrwacbc: 0,
      psrwacbn: 0,
      psrwacbl: 0,
      crtuser: req && req.user.psusrunm ? req.user.psusrunm : "SYS",
      mntuser: req && req.user.psusrunm ? req.user.psusrunm : "SYS",
    };

    let t_option = {};
    if (t) t_option.transaction = t;
    psrwdacn
      .create(new_acc, t_option)
      .then((data) => {
        return resolve(data);
      })
      .catch((err) => {
        return reject(err);
      });
  });
}

async function calculateAveragePayment(
  member_id,
  policy_number,
  statement_month
) {
  return new Promise(async (resolve, reject) => {
    let policy = await psrwdpol.findOne({
      where: {
        psrwpnum: policy_number,
      },
      raw: true,
    });

    if (!policy) return reject("NORECORDFOUND");
    else {
      // Get Statement Month Profiling
      let profile = await psrwdpfl.findOne({
        where: {
          psrwpref: policy.psrwpref,
          psrwmuid: policy.psrwmuid,
          pspflpmn: statement_month,
        },
        raw: true,
      });

      // Get Product
      let product = await psrwprdp.findOne({
        where: {
          psprdcde: "UC",
        },
        raw: true,
      });

      // Get Previous Months Records
      let latest_months = await psrwdpfl.findAll({
        where: {
          psrwpref: policy.psrwpref,
          psrwmuid: policy.psrwmuid,
          pspflpmn: { [Op.lte]: statement_month },
        },
        raw: true,
        order: [["id", "desc"]],
      });

      let average_payment = 0;
      let average_days_paid = 0;
      if (latest_months.length >= parseInt(product.psprddrv)) {
        for (var i = 0; i < product.psprddrv; i++) {
          let obj = latest_months[i];
          average_payment = average_payment + parseFloat(obj.pspflpmt);
          average_days_paid = average_days_paid + parseInt(obj.pspflpdy);
        }
        average_payment = average_payment / parseInt(product.psprddrv);
        average_days_paid = average_days_paid / parseInt(product.psprddrv);

        await psrwdpfl.update(
          {
            pspfladp: average_days_paid,
            pspflapa: average_payment,
          },
          {
            where: {
              id: profile.id,
            },
          }
        );
        return resolve(true);
      } else return resolve(false);
    }
  });
}

async function calculateAverageUsage(
  member_id,
  policy_number,
  statement_month
) {
  return new Promise(async (resolve, reject) => {
    // Get Policy Information
    let policy = await psrwdpol.findOne({
      where: {
        psrwpnum: policy_number,
      },
      raw: true,
    });

    let current_month_profile = await psrwdpfl.findOne({
      where: {
        psrwpref: policy.psrwpref,
        psrwmuid: policy.psrwmuid,
        pspflpmn: statement_month,
      },
      raw: true,
    });

    if (!current_month_profile) {
      console.log("Something is wrong, no current month profile found");
      return reject("NORECORDFOUND");
    }

    // Find Member Profile
    // let member = await psmbrprf.findOne({
    //   where: {
    //     psmbruid: member_id
    //   }, raw: true
    // });

    // Check How many days in the statement month
    let from_date = new Date(current_month_profile.pspflsfd);
    let to_date = new Date(current_month_profile.pspflstd);
    let days = to_date.getTime() - from_date.getTime();
    days = days / 1000 / (60 * 60 * 24);

    let usage_by_date = [];
    for (var i = 0; i < parseInt(days); i++) {
      let today_start = new Date(from_date);
      today_start.setDate(today_start.getDate() + i);
      today_start.setHours(0, 0, 0, 0);
      let today_end = new Date(today_start);
      today_end.setHours(23, 59, 59, 999);

      // Get Today Usage
      let usages = await tmtrpsum.findAll({
        where: {
          psmbrpid: member_id, // Policy BP ID
          pstrpsdt: {
            [Op.gte]: today_start,
          },
          pstrpedt: {
            [Op.lte]: today_end,
          },
        },
        raw: true,
      });

      let today_accumulate = 0; // in Minute
      for (var j = 0; j < usages.length; j++) {
        let usage = usages[j];
        today_accumulate = today_accumulate + parseInt(usage.pstrpdrm);
      }

      if (today_accumulate > 0) {
        usage_by_date.push({
          date: today_start,
          usage: today_accumulate, // In Minutes
        });

        // Check Duplicate
        let today_usage = await psrwdusg.findOne({
          where: {
            psrwmuid: member_id,
            psrwpoid: policy.psrwpoid,
            psusgdat: today_start,
          },
          raw: true,
        });

        if (!today_usage) {
          // Write into History File
          await psrwdusg.create({
            psrwmuid: member_id,
            psrwpoid: policy.psrwpoid,
            psusgmin: today_accumulate,
            psusgdat: today_start,
          });
        } else if (today_usage.psusgmin != today_accumulate) {
          await psrwdusg.update(
            {
              psusgmin: today_accumulate,
              psusgdat: today_start,
            },
            {
              where: {
                id: today_usage.id,
              },
            }
          );
        }
      }
    }

    // Get Product
    let product = await psrwprdp.findOne({
      where: {
        psprdcde: "UC",
      },
      raw: true,
    });

    let days_used = 0;
    for (var i = 0; i < usage_by_date.length; i++) {
      let usage = usage_by_date[i].usage;

      if (usage > product.psprdfut) days_used++;
    }

    // Check LUC Months
    let profiling_history = await psrwdpfl.findAll({
      where: {
        psrwpref: policy.psrwpref,
        psrwmuid: policy.psrwmuid,
        pspflpmn: {
          [Op.lte]: statement_month,
        },
      },
      raw: true,
      order: [["id", "desc"]],
      attributes: ["id", "pspflldy"],
    });
    let average_luc = 0;
    let admin_discount = 0;
    if (profiling_history.length >= product.psprddrv) {
      for (var i = 0; i < profiling_history.length; i++) {
        let profile = profiling_history[i];
        average_luc = average_luc + parseInt(profile.pspflldy);
      }
      average_luc = (average_luc + days_used) / parseInt(product.psprddrv);
      admin_discount = average_luc * (parseFloat(product.psprddsp) / 100);
    }

    // Update Profiling -- Current Month
    await psrwdpfl.update(
      {
        pspfludy: current_month_profile.pspflpdy - days_used,
        pspflldy: days_used, //current_month_profile.pspflpdy - days_used,
        pspflala: average_luc,
        pspfladc: admin_discount,
        pspflaln: average_luc - admin_discount,
      },
      {
        where: {
          id: current_month_profile.id,
        },
      }
    );

    return resolve(true);
  });
}

async function calculateAverageSteps(
  member_id,
  policy_number,
  statement_month
) {
  return new Promise(async (resolve, reject) => {
    let policy = await psrwdpol.findOne({
      where: {
        psrwpnum: policy_number,
      },
      raw: true,
    });

    let current_month_profile = await psrwdpfl.findOne({
      where: {
        psrwpref: policy.psrwpref,
        psrwmuid: policy.psrwmuid,
        pspflpmn: statement_month,
      },
      raw: true,
    });

    if (!current_month_profile) {
      console.log("Something is wrong, no current month profile found");
      return reject("NORECORDFOUND");
    }

    // Find Member Profile
    let member = await psmbrprf.findOne({
      where: {
        psmbruid: member_id,
      },
      raw: true,
    });

    // Get Product
    let product = await psrwprdp.findOne({
      where: {
        psprdcde: "SC",
      },
      raw: true,
    });

    let from_date = new Date(current_month_profile.pspflsfd);
    from_date.setHours(0, 0, 0, 0);
    let to_date = new Date(current_month_profile.pspflstd);
    to_date.setHours(23, 59, 59, 999);

    // Check Total Steps Within Statement Month
    let steps = await psmbrstp.sum("psmbrstp", {
      where: {
        psmbruid: member.psmbruid,
        psmbrsdt: {
          [Op.and]: [{ [Op.gte]: from_date }, { [Op.lte]: to_date }],
        },
      },
    });

    // Check Profiling History
    let profile_history = await psrwdpfl.findAll({
      where: {
        psrwpref: policy.psrwpref,
        psrwmuid: policy.psrwmuid,
        pspflpmn: {
          [Op.lte]: statement_month,
        },
      },
      raw: true,
      order: [["id", "desc"]],
    });

    let accumulated_step = 0;
    if (profile_history.length >= parseInt(product.psprddrv)) {
      for (var i = 0; i < parseInt(product.psprddrv); i++) {
        let profile = profile_history[i];

        accumulated_step = accumulated_step + parseFloat(profile.pspflast);
      }
      accumulated_step =
        (accumulated_step + steps) / parseInt(product.psprddrv);
    }

    // Update Current Month Steps
    await psrwdpfl.update(
      {
        pspflast: steps,
        pspflacs: accumulated_step,
      },
      {
        where: {
          id: current_month_profile.id,
        },
      }
    );
    return resolve(true);
  });
}

async function calculateAverageScores(
  member_id,
  policy_number,
  statement_month
) {
  return new Promise(async (resolve, reject) => {
    // Get Policy Information
    let policy = await psrwdpol.findOne({
      where: {
        psrwpnum: policy_number,
      },
      raw: true,
    });
    {
      let current_month_profile = await psrwdpfl.findOne({
        where: {
          psrwpref: policy.psrwpref,
          psrwmuid: policy.psrwmuid,
          pspflpmn: statement_month,
        },
        raw: true,
      });

      if (!current_month_profile) {
        console.log("Something is wrong, no current month profile found");
        return reject("NORECORDFOUND");
      }

      // Find Member Profile
      let member = await psmbrprf.findOne({
        where: {
          psmbruid: member_id,
        },
        raw: true,
      });

      // Get Product
      let product = await psrwprdp.findOne({
        where: {
          psprdcde: "UC",
        },
        raw: true,
      });

      // Get Average Scores from Damoov
      let from_date = new Date(current_month_profile.pspflsfd);
      from_date.setHours(0, 0, 0, 0);
      let to_date = new Date(current_month_profile.pspflstd);
      to_date.setHours(23, 59, 59, 999);

      // Check if Score Summary Report have or not
      let scoring_summary = await tmscrsum.findAll({
        where: {
          psmbrpid: member.psmbruid,
          psscrdat: {
            [Op.between]: [from_date, to_date]
          }
        }, raw: true,
        attributes: [[Sequelize.fn('AVG', Sequelize.col('psscrsco')), 'average_score']]
      });

      let safety_score = 0;
      if (scoring_summary.length > 0) {
        safety_score = scoring_summary[0].average_score
      }

      // Check if need to calculate Average Score (rolling months Average)
      let average_score = 0;
      let profiling_history = await psrwdpfl.findAll({
        where: {
          psrwpref: policy.psrwpref,
          psrwmuid: policy.psrwmuid,
          pspflpmn: {
            [Op.lte]: statement_month,
          },
        },
        raw: true,
        order: [["id", "desc"]],
        attributes: ["id"],
        limit: product.psprddrv ? parseInt(product.psprddrv) : 1,
      });
      if (profiling_history.length >= product.psprddrv) {
        for (var i = 0; i < profiling_history.length; i++) {
          let profile = profiling_history[i];
          average_score = average_score + profile.pspfldsc;
        }
        average_score = (average_score + safety_score) / product.psprddrv;
      }

      await psrwdpfl.update(
        {
          pspfldsc: safety_score,
          pspflasc: average_score,
        },
        {
          where: {
            id: current_month_profile.id,
          },
        }
      );
      return resolve(true);
    }
  });
}

async function calculateCreditsToIssue(policy_number, statement_month) {
  return new Promise(async (resolve, reject) => {
    let policy = await psrwdpol.findOne({
      where: {
        psrwpnum: policy_number,
      },
      raw: true,
    });

    let accounts = await psrwdacn.findAll({
      where: {
        psrwmuid: policy.psrwmuid,
        psrwpoid: policy.psrwpoid,
      },
      raw: true,
    });

    let current_month_profile = await psrwdpfl.findOne({
      where: {
        psrwpref: policy.psrwpref,
        psrwmuid: policy.psrwmuid,
        pspflpmn: statement_month,
      },
      raw: true,
    });

    if (current_month_profile.pspflapa) current_month_profile.pspflapa = parseFloat(current_month_profile.pspflapa);
    if (current_month_profile.pspflaln) current_month_profile.pspflaln = parseFloat(current_month_profile.pspflaln);
    if (current_month_profile.pspflacs) current_month_profile.pspflacs = parseFloat(current_month_profile.pspflacs);
    if (current_month_profile.pspflasc) current_month_profile.pspflasc = parseFloat(current_month_profile.pspflasc);
    if (current_month_profile.pspflpmt) current_month_profile.pspflpmt = parseFloat(current_month_profile.pspflpmt);
    if (current_month_profile.pspflppd) current_month_profile.pspflppd = parseFloat(current_month_profile.pspflppd);
    if (current_month_profile.pspfladc) current_month_profile.pspfladc = parseFloat(current_month_profile.pspfladc);
    if (current_month_profile.pspflldy) current_month_profile.pspflldy = parseFloat(current_month_profile.pspflldy);
    if (current_month_profile.pspfllen) current_month_profile.pspfllen = parseFloat(current_month_profile.pspfllen);
    if (current_month_profile.pspfldsc) current_month_profile.pspfldsc = parseFloat(current_month_profile.pspfldsc);
    if (current_month_profile.pspfldse) current_month_profile.pspfldse = parseFloat(current_month_profile.pspfldse);
    if (current_month_profile.pspfldsr) current_month_profile.pspfldsr = parseFloat(current_month_profile.pspfldsr);
    if (current_month_profile.pspflste) current_month_profile.pspflste = parseFloat(current_month_profile.pspflste);
    if (current_month_profile.pspflrfe) current_month_profile.pspflrfe = parseFloat(current_month_profile.pspflrfe);
    if (current_month_profile.pspflree) current_month_profile.pspflree = parseFloat(current_month_profile.pspflree);
    if (current_month_profile.pspflapa) current_month_profile.pspflapa = parseFloat(current_month_profile.pspflapa);
    if (current_month_profile.pspfladp) current_month_profile.pspfladp = parseFloat(current_month_profile.pspfladp);
    if (current_month_profile.pspflast) current_month_profile.pspflast = parseFloat(current_month_profile.pspflast);

    let earning_option = {};
    for (var i = 0; i < accounts.length; i++) {
      let acc = accounts[i];
      let credits_to_issue = 0;
      // Check Accounts Type
      let product = await psrwprdp.findOne({
        where: {
          psprdcde: acc.psrwaprd,
        },
        raw: true,
      });

      if (product.psprdcde == "UC") {
        if (
          current_month_profile.pspflapa &&
          current_month_profile.pspflapa > 0 &&
          current_month_profile.pspflaln &&
          current_month_profile.pspflaln > 0
        ) {
          let luc_credits =
            (current_month_profile.pspflaln / current_month_profile.pspfladp) *
            current_month_profile.pspflapa;
          credits_to_issue = luc_credits;
        }
      } else if (product.psprdcde == "SC") {
        if (current_month_profile.pspflacs >= product.psprdaws) {
          let step_credits =
            current_month_profile.pspflapa *
            (parseFloat(product.psprdscp) / 100);
          credits_to_issue = step_credits;
        }
      } else if (product.psprdcde == "DC") {
        23;
        let drive_safe_tier = await psrwdstp.findAll({
          raw: true,
          order: [["id", "desc"]],
        });
        let tier_scores = [];
        for (var j = 0; j < drive_safe_tier.length; j++) {
          let tier = drive_safe_tier[j];
          tier_scores.push(parseInt(tier.psstpscr));
        }
        tier_scores = tier_scores.sort();
        let next_biggest = current_month_profile.pspflasc;
        if (next_biggest > 0) {
          for (var j = 0; j < tier_scores.length; j++) {
            if (tier_scores[j] > next_biggest) {
              next_biggest = tier_scores[j - 1];
              break;
            }
          }
          if (
            next_biggest &&
            next_biggest > 0 &&
            !_.isEmpty("" + next_biggest)
          ) {
            let current_tier = await psrwdstp.findOne({
              where: {
                psstpscr: "" + next_biggest,
              },
              raw: true,
            });

            let drive_credits =
              (current_tier.psstpcrr / 100) * current_month_profile.pspflapa;
            credits_to_issue = drive_credits;
          }
        }
      }

      if (credits_to_issue > 0) {
        console.log("Product", product.psprdcde);
        console.log("Credits to Issue", credits_to_issue);

        // Update Profiling
        if (product.psprdcde == "UC") {
          earning_option.pspfllen = credits_to_issue;
        } else if (product.psprdcde == "SC") {
          earning_option.pspflste = credits_to_issue;
        } else if (product.psprdcde == "DC") {
          earning_option.pspfldse = credits_to_issue;
        }
      }
    }

    if (!_.isEmpty(earning_option)) {
      await psrwdpfl.update(earning_option, {
        where: {
          id: current_month_profile.id,
        },
      });
    }
    return resolve(true);
  });
}

async function issueCredits(policy_number, statement_month) {
  return new Promise(async (resolve, reject) => {
    let policy = await psrwdpol.findOne({
      where: {
        psrwpnum: policy_number,
      },
      raw: true,
    });

    let current_month_profile = await psrwdpfl.findOne({
      where: {
        psrwpref: policy.psrwpref,
        psrwmuid: policy.psrwmuid,
        pspflpmn: statement_month,
      },
      raw: true,
    });

    if (!current_month_profile) return reject("NORECORDFOUND");

    let reward_member = await psrwdmbr.findOne({
      where: {
        psrwmuid: policy.psrwmuid,
      },
      raw: true,
    });
    if (!reward_member) return reject("MEMBERNOTFOUND");

    // Issue Credits
    if (parseFloat(current_month_profile.pspfllen) > 0) {
      // Find UC Account
      let acc = await psrwdacn.findOne({
        where: {
          psrwmuid: policy.psrwmuid,
          psrwpoid: policy.psrwpoid,
          psrwaprd: "UC",
        },
        raw: true,
      });

      let bypass = false;
      let compare_date = "";
      if (!acc.psrwalpd || _.isEmpty('' + acc.psrwalpd)) {
        bypass = true;
      } else {
        bypass = false;
        compare_date = await common.compareDate(acc.psrwalpd, new Date(), false);
      }

      if (bypass || compare_date != 0) {
        // Generate Transaction
        await credit_transaction(
          reward_member.psrwluid,
          acc.psrwaccn,
          "10",
          current_month_profile.pspfllen,
          "SYS",
          "",
          "",
          policy_number,
          policy.psrwpoid, false, true
        );
      }
    }
    if (parseFloat(current_month_profile.pspflste) > 0) {
      // Find SC Account
      let acc = await psrwdacn.findOne({
        where: {
          psrwmuid: policy.psrwmuid,
          psrwpoid: policy.psrwpoid,
          psrwaprd: "SC",
        },
        raw: true,
      });

      let bypass = false;
      let compare_date = "";
      if (!acc.psrwalpd || _.isEmpty('' + acc.psrwalpd)) {
        bypass = true;
      } else {
        bypass = false;
        compare_date = await common.compareDate(acc.psrwalpd, new Date(), false);
      }

      if (bypass || compare_date != 0) {
        // Generate Transaction
        await credit_transaction(
          reward_member.psrwluid,
          acc.psrwaccn,
          "10",
          current_month_profile.pspflste,
          "SYS",
          "",
          "",
          policy_number,
          policy.psrwpoid, false, true
        );
      }
    }
    if (parseFloat(current_month_profile.pspfldse) > 0) {
      // Find DC Account
      let acc = await psrwdacn.findOne({
        where: {
          psrwmuid: policy.psrwmuid,
          psrwpoid: policy.psrwpoid,
          psrwaprd: "DC",
        },
        raw: true,
      });

      let bypass = false;
      let compare_date = "";
      if (!acc.psrwalpd || _.isEmpty('' + acc.psrwalpd)) {
        bypass = true;
      } else {
        bypass = false;
        compare_date = await common.compareDate(acc.psrwalpd, new Date(), false);
      }

      if (bypass || compare_date != 0) {
        // Generate Transaction
        await credit_transaction(
          reward_member.psrwluid,
          acc.psrwaccn,
          "10",
          current_month_profile.pspfldse,
          "SYS",
          "",
          "",
          policy_number,
          policy.psrwpoid, false, true
        );
      }
    }
    return resolve(true);
  });
}

async function create_policy(limau_member, policy, vehicle, maindriver_uid) {
  return new Promise(async (resolve, reject) => {
    // Find Reward Member
    let member = await psrwdmbr.findOne({
      where: {
        psrwluid: limau_member,
      },
      raw: true,
      attributes: ["psrwmuid"],
    });
    if (!member) return resolve(false);

    // Check Policy Existence
    let reward_policy = await psrwdpol.findOne({
      where: {
        psrwpoid: policy.id,
      },
      raw: true,
    });
    if (reward_policy) return resolve(false);

    // Create Policy
    await psrwdpol
      .create({
        psrwmuid: member.psrwmuid,
        psrwpoid: policy.id,
        psrwpvid: policy.version_id,
        psrwpref: uuidv4(),
        psrwpnum: policy.number,
        psrwduid: maindriver_uid,
        psrwhoid: policy.holder,
        psrwachn: vehicle.psvehchs,
        psrwaveh: vehicle.psvehcpl ? vehicle.psvehcpl : "NA",
        psrwptyp: "MINS",
        psrwpefd: policy.startDate,
        psrwpexd: policy.endDate,
        crtuser: "SYS",
        mntuser: "SYS",
      })
      .catch((err) => {
        return reject(err);
      });

    // Create Accounts
    await create_accounts(member.psrwmuid, policy.id, false);

    return resolve(true);
  });
}

async function md_maintenance(policy_uid, maindriver_uid) {
  return new Promise(async (resolve, reject) => {
    let policy = await psrwdpol.findOne({
      where: {
        psrwpoid: policy_uid,
      },
      raw: true,
    });
    if (!policy) return reject("POLICYNOTFOUND");
    else if (policy.psrwduid == maindriver_uid) return reject("SELFASSIGN");
    else {
      // Find Existing Drivers
      let driver = await psrwdpmd.findOne({
        where: {
          psrwpoid: policy_uid,
          psrwmuid: policy.psrwduid,
        },
        raw: true,
      });

      if (driver) {
        await psrwdpmd.update(
          {
            pspmdtyp: "AD",
            pspmdedt: new Date(),
          },
          {
            where: {
              id: driver.id,
            },
          }
        );
      }

      await psrwdpmd.create({
        psrwmuid: maindriver_uid,
        psrwpoid: policy_uid,
        pspmdfdt: new Date(),
      });

      // Change Policy Main Driver UID
      await psrwdpol.update(
        {
          psrwduid: maindriver_uid,
        },
        {
          where: {
            psrwpoid: policy_uid,
          },
        }
      );
    }

    return resolve(true);
  });
}

async function generate_profiling(member_id, policy, payment_scheme, transaction_ref, premium_amount, premium_paid) {
  return new Promise(async (resolve, reject) => {
    let member = await psrwdmbr.findOne({
      where: {
        psrwluid: member_id,
      },
      raw: true,
      attributes: ["psrwmuid"],
    });
    if (!member) {
      console.log("Reward Member Not Found");
      return reject("NORECORDFOUND");
    }

    if (!policy) {
      console.log("Policy Not Found");
      return reject("NORECORDFOUND");
    }

    let product = await psrwprdp.findOne({
      where: {
        psprdcde: "UC",
      },
      raw: true,
    });

    // Check Duplicate
    let policy_effective = new Date(policy.psrwpefd);
    policy_effective.setHours(0, 0, 0, 0);

    let profiling = await psrwdpfl.findAll({
      where: {
        psrwpref: policy.psrwpref,
        psrwmuid: member.psrwmuid,
        pspflstd: {
          [Op.lt]: policy_effective,
        },
      },
      raw: true,
    });
    if (profiling.length > 0) return resolve(false); // Change to Maintain Mode in Future

    if (payment_scheme == "Yearly") {
      let premium_paid_monthly = premium_paid / 12;
      // let average_premium = premium_amount / 12;
      let average_days = 0;
      let average_paid = 0;
      let days_paid_arr = [];
      let avg_paid_arr = [];
      for (var i = 0; i < 12; i++) {
        let today = new Date(policy_effective);
        let statement_month = i + 1;

        let cycle_start = new Date(today);
        cycle_start.setMonth(cycle_start.getMonth() + i);

        let cycle_end = new Date(cycle_start);
        cycle_end.setMonth(cycle_end.getMonth() + 1);
        cycle_end.setDate(cycle_end.getDate() - 1);
        cycle_end.setHours(23, 59, 59, 999);

        // Calculate Days Paid
        var difference = Math.abs(cycle_end.getTime() - cycle_start.getTime());
        var days_paid = Math.ceil(difference / (1000 * 60 * 60 * 24));
        days_paid_arr.push(days_paid);
        avg_paid_arr.push(premium_paid_monthly);

        let rolling_month = parseInt(product.psprddrv);
        if (days_paid_arr.length >= rolling_month) {
          let days_first_rolling = days_paid_arr[i + 1 - rolling_month]
            ? days_paid_arr[i + 1 - rolling_month]
            : 0;
          let days_second_rolling = days_paid_arr[i + 1 - (rolling_month - 1)]
            ? days_paid_arr[i + 1 - (rolling_month - 1)]
            : 0;
          let days_third_rolling = days_paid_arr[i + 1 - (rolling_month - 2)]
            ? days_paid_arr[i + 1 - (rolling_month - 2)]
            : 0;
          average_days =
            (days_first_rolling + days_second_rolling + days_third_rolling) /
            rolling_month;

          let paid_first_rolling = avg_paid_arr[i + 1 - rolling_month]
            ? avg_paid_arr[i + 1 - rolling_month]
            : 0;
          let paid_second_rolling = avg_paid_arr[i + 1 - (rolling_month - 1)]
            ? avg_paid_arr[i + 1 - (rolling_month - 1)]
            : 0;
          let paid_third_rolling = avg_paid_arr[i + 1 - (rolling_month - 2)]
            ? avg_paid_arr[i + 1 - (rolling_month - 2)]
            : 0;
          average_paid =
            paid_first_rolling +
            paid_second_rolling +
            paid_third_rolling / rolling_month;
        }

        await psrwdpfl.create({
          psrwpref: policy.psrwpref,
          psrwmuid: member.psrwmuid,
          pspflref: transaction_ref,
          pspflpdt: today,
          pspflpmn: statement_month,
          pspflsfd: cycle_start,
          pspflstd: cycle_end,
          pspflpmt: premium_amount / 12, // Premium Amount
          pspflppd: premium_paid, // Premium Paid
          pspflpdy: days_paid, // Days Paid
          pspflapa: average_paid,
          pspfladp: average_days,
        });
      }
    } else return reject("METHODUNAVAILABLE");
    return resolve(true);
  });
}

async function balance_inquiry(member_id) {
  return new Promise(async (resolve, reject) => {
    let accounts = await psrwdacn.findAll({
      where: {
        psrwmuid: member_id,
      },
      raw: true,
    });

    let balances = 0;
    for (var i = 0; i < accounts.length; i++) {
      let acc = accounts[i];
      balances = parseFloat(balances) + parseFloat(acc.psrwacbl);
    }

    return resolve(balances);
  });
}

async function account_balance_inquiry(account_number) {
  return new Promise(async (resolve, reject) => {
    let account = await psrwdacn.findOne({
      where: {
        psrwaccn: account_number,
      },
      raw: true,
    });
    if (account) {
      // Check Balance if it is NAN
      let earned =
        account.psrwacbl && !_.isNaN(parseFloat(account.psrwacbl))
          ? parseFloat(account.psrwacbl)
          : 0;
      let unearned =
        account.psrwaubl && !_.isNaN(parseFloat(account.psrwaubl))
          ? parseFloat(account.psrwaubl)
          : 0;
      return resolve({ earned, unearned });
    } else return resolve({ earned: 0, unearned: 0 });
  });
}

async function balance_inquiry_by_acc(member_id) {
  return new Promise(async (resolve, reject) => {
    let account_balances = [];

    // Friend Credit
    let fc_account = await psrwdacn.findOne({
      where: {
        psrwmuid: member_id,
        psrwaprd: "FC",
      },
      raw: true,
    });
    if (fc_account) {
      // Get Product Description
      let product = await psrwprdp.findOne({
        where: {
          psprdcde: fc_account.psrwaprd,
        },
        raw: true,
      });

      account_balances.push({
        earned: fc_account.psrwacbl,
        unearned: fc_account.psrwaubl,
        account_type: fc_account.psrwaprd,
        description: product ? product.psprddsc : fc_account.psrwaprd,
      });
    }

    // Get Policies
    let policies = await psrwdpol.findAll({
      where: {
        [Op.or]: [{ psrwmuid: member_id }, { psrwhoid: member_id }],
      },
      raw: true,
    });

    for (var i = 0; i < policies.length; i++) {
      let pol = policies[i];

      let accounts = await psrwdacn.findAll({
        where: {
          psrwpoid: pol.psrwpoid,
        },
        raw: true,
      });

      for (var j = 0; j < accounts.length; j++) {
        let acc = accounts[j];
        // Get Product Description
        let product = await psrwprdp.findOne({
          where: {
            psprdcde: acc.psrwaprd,
          },
          raw: true,
        });

        account_balances.push({
          earned: acc.psrwacbl,
          unearned: acc.psrwaubl,
          account_type: acc.psrwaprd,
          description: product ? product.psprddsc : acc.psrwaprd,
          cashable: product && product.psprdcid == 'Y' ? "Y" : "N"
        });
      }
    }

    let formatted = await default_missing_account(account_balances);
    return resolve(formatted);
  });
}

async function balance_grouping_by_type(balances, type) {
  return new Promise(async (resolve, reject) => {
    let grouped_balance = balances.filter((bal) => bal.account_type === type);

    let earned = 0;
    let unearned = 0;
    let account_type = "";
    let description = "";
    let cashable = "";
    let found = grouped_balance.length > 0 ? true : false;
    for (var i = 0; i < grouped_balance.length; i++) {
      let obj = grouped_balance[i];

      account_type = obj.account_type;
      description = obj.description;
      cashable = obj.cashable;
      earned = parseFloat(earned) + parseFloat(obj.earned);
      unearned = parseFloat(unearned) + parseFloat(obj.unearned);
    }

    if (!found) {
      account_type = type;
      let product = await psrwprdp.findOne({
        where: {
          psprdcde: type,
        },
        raw: true,
      });
      if (product) description = product.psprddsc;
    }

    return resolve({
      earned: earned,
      unearned: unearned,
      account_type: account_type,
      description: description,
      cashable: cashable
    });
  });
}

async function update_balance(
  account_number,
  earned_amount,
  unearned_amount,
  trx_code,
  trx_amount,
  update_processing_date
) {
  return new Promise(async (resolve, reject) => {
    let account = await psrwdacn.findOne({
      where: {
        psrwaccn: account_number,
      },
      raw: true,
    });

    if (account) {
      let account_body = {
        psrwacbl: earned_amount, // Earned
        psrwaubl: unearned_amount, // Unearned
      }
      if (update_processing_date) {
        account_body.psrwalpd = new Date();
      }

      await psrwdacn.update(
        account_body,
        {
          where: {
            id: account.id,
          },
        }
      );

      // Get Product Configuration
      let product_configuration = await get_product_configuration(
        account.psrwaprd,
        trx_code
      );
      if (product_configuration && !_.isEmpty(product_configuration.pssrmnot)) {
        // Get Member Profile
        let rewards_member = await psrwdmbr.findOne({
          where: {
            psrwmuid: account.psrwmuid,
          },
          raw: true,
        });
        let member = await psmbrprf.findOne({
          where: {
            psmbruid: rewards_member.psrwluid,
          },
          raw: true,
        });

        if (member) {
          // Send Push Notification
          let template = await psnotipf.findOne({
            where: {
              psnotcde: product_configuration.pssrmnot,
              psnotchn: "PSH",
            },
            raw: true,
          });
          if (template) {
            let receivers = await common.formatReceiver(member.psmbreml, "PSH");

            // Validate Push Notification Receiver
            let strangers = receivers.not_found;
            let members_with_lang = receivers.members_lang;
            let toSend = await common.formatPushRecvContent(
              members_with_lang,
              template,
              { pscrdamt: trx_amount, psprdcde: account.psrwaprd }
            );
            await common
              .osSendPush(
                toSend,
                strangers,
                template.psnotcat,
                template.psmsptyp == "ACTION" ? true : false,
                "SYS",
                "",
                "",
                template.psmsptyp,
                template.psmspstp,
                template.pskeybdy,
                template.psnotcat
              )
              .catch((err) => {
                console.log(
                  "Send Push Notification Error: ",
                  err.response && err.response.data
                    ? err.response.data
                    : err.response
                );
              });
          }
        }
      }
    }
    return resolve(true);
  });
}

async function get_current_running(account_number) {
  return new Promise(async (resolve, reject) => {
    let last_transaction = await psrwdtrx.findOne({
      where: {
        psrwaccn: account_number,
      },
      raw: true,
      limit: 1,
      order: [["id", "desc"]],
    });

    if (last_transaction.length > 0)
      return resolve({
        earned: last_transaction[0].pstrxerb,
        unearned: last_transaction[0].pstrxurb,
      });
    else return resolve({ earned: 0, unearned: 0 });
  });
}

async function get_payment_priority() {
  return new Promise(async (resolve, reject) => {
    let priority = await psrwdcrp.findAll({
      raw: true,
      order: [["pspprsqn", "asc"]],
    });

    let product_priority = [];
    for (var i = 0; i < priority.length; i++) {
      product_priority.push(priority[i].psprdcde);
    }

    return resolve(product_priority);
  });
}

async function get_payment_debit_by_acc(member) {
  return new Promise(async (resolve, reject) => {
    let policy_purchased = await psrwdpol.findAll({
      where: {
        psrwmuid: member.psrwmuid,
      },
      raw: true,
    });

    let policy_ids = [];
    let policies = [];
    for (var i = 0; i < policy_purchased.length; i++) {
      policy_ids.push(policy_purchased[i].psrwpoid);
      policies.push(policy_purchased[i]);
    }

    let policy_owned = await psrwdpol.findAll({
      where: {
        psrwpoid: {
          [Op.notIn]: policy_ids,
        },
        psrwhoid: member.psrwpuid,
      },
      raw: true,
    });
    for (var i = 0; i < policy_owned.length; i++) {
      policy_ids.push(policy_owned[i].psrwpoid);
      policies.push(policy_owned[i]);
    }

    // Sort by Date
    policies.sort((a, b) => a.id - b.id);

    let priorities = await get_payment_priority();
    if (priorities.length < 1) return resolve(false);

    let account_balance = [];
    for (var i = 0; i < policies.length; i++) {
      let obj = policies[i];
      for (var j = 0; j < priorities.length; j++) {
        let obj_prio = priorities[j];

        // Get Account
        let accn = await psrwdacn.findOne({
          where: {
            psrwpoid: obj.psrwpoid,
            psrwaprd: obj_prio,
            psrwacbl: { [Op.gt]: 0 },
          },
          raw: true,
        });
        if (accn)
          account_balance.push({
            account_number: accn.psrwaccn,
            account_balance: accn.psrwacbl,
          });
      }
    }

    // Get FC Account
    let accn = await psrwdacn.findOne({
      where: {
        psrwmuid: member.psrwmuid,
        psrwaprd: "FC",
        psrwacbl: { [Op.gt]: 0 },
      },
      raw: true,
    });
    if (accn)
      account_balance.push({
        account_number: accn.psrwaccn,
        account_balance: accn.psrwacbl,
      });

    account_balance = await sort_account_by_pending_expiry(account_balance);
    return resolve(account_balance);
  });
}

async function sort_account_by_pending_expiry(accounts) {
  return new Promise(async (resolve, reject) => {
    let acn = [];
    for (var i = 0; i < accounts.length; i++) {
      let acc = accounts[i];
      acn.push(acc.account_number);
    }

    // Check Pending Expiry File
    let pending_expiry = await psrwdtre.findAll({
      where: {
        psrwaccn: acn,
      },
      raw: true,
      order: [["pstrxexp", "asc"]],
      limit: 1,
    });

    let pending_expiry_acn = "";
    if (
      pending_expiry &&
      pending_expiry.length > 0 &&
      pending_expiry[0].pstrxcbl > 0
    )
      pending_expiry_acn = pending_expiry[0].psrwdacn;

    let higher_priority_accounts = [];
    let lower_priority_accounts = [];
    for (var i = 0; i < accounts.length; i++) {
      let acc = accounts[i];
      if (acc.account_number == pending_expiry_acn)
        higher_priority_accounts.push({
          account_number: acc.psrwaccn,
          account_balance: acc.psrwacbl,
        });
      else
        lower_priority_accounts.push({
          account_number: acc.psrwaccn,
          account_balance: acc.psrwacbl,
        });
    }

    return resolve([...higher_priority_accounts, ...lower_priority_accounts]);
  });
}

function get_account_types(cashable_indicator) {
  return new Promise(async (resolve, reject) => {
    let products = await psrwprdp.findAll({
      raw: true, attributes: ['psprdcde', 'psprdcid']
    });

    let prd = [];
    for (var i = 0; i < products.length; i++) {
      let obj = products[i];
      let cashable = obj.psprdcid;

      if (cashable_indicator) {
        if (cashable == "Y") prd.push(products[i].psprdcde);
      } else prd.push(products[i].psprdcde);
    }

    return resolve(prd);
  });
}

function default_missing_account(balances) {
  return new Promise(async (resolve, reject) => {
    try {
      let new_balances = [...balances];

      let types = await get_account_types();

      const accounts = balances.map((item) => item.account_type);
      const missingAcc = types.filter((type) => !accounts.includes(type));

      for (var i = 0; i < missingAcc.length; i++) {
        let obj = missingAcc[i];

        let account_description = await psrwprdp.findOne({
          where: {
            psprdcde: obj,
          },
          raw: true,
          attributes: ["psprddsc"],
        });

        new_balances.push({
          earned: "0.00",
          unearned: "0.00",
          account_type: obj,
          description: account_description ? account_description.psprddsc : obj,
        });
      }

      return resolve(new_balances);
    } catch (err) {
      console.log("Format Missing Accounts Error", err);
      return resolve(balances);
    }
  });
}

function get_policy_information(veh_no, policy_num, policy_id, version_id) {
  return new Promise(async (resolve, reject) => {
    let option = {};
    let search_by = "";
    if (veh_no && !_.isEmpty(veh_no)) {
      option.igvhrgno = veh_no;
      search_by = "VEH";
    }
    if (policy_num && !_.isEmpty(policy_num)) {
      option.igplpono = policy_num;
      search_by = "PNM";
    }
    if (policy_id && !_.isEmpty(policy_id)) {
      option.igpluuid = policy_id;
      search_by = "PID";
    }
    if (version_id && !_.isEmpty(version_id)) {
      option.igpovrid = version_id;
      search_by = "VER";
    }

    let policy_relationship = await igvhrgno.findOne({
      where: option,
      raw: true,
    });

    let policy = {};
    let vehicle = {};
    if (policy_relationship) {
      switch (search_by) {
        case "VEH":
          break;
        case "PNM":
          break;
        case "PID":
          break;
        case "VER":
          break;
      }
    } else {
      return resolve("");
    }
  });
}

function get_product_configuration(product_code, tx_code) {
  return new Promise(async (resolve, reject) => {
    let product_config = await pstrnsrm.findOne({
      where: {
        pstrnscd: tx_code,
        psprdcde: product_code,
      },
      raw: true,
    });
    if (!product_config) return resolve(false);
    return resolve(product_config);
  });
}

function format_header(member, policy_id) {
  return new Promise(async (resolve, reject) => {
    let header_balances = await balance_inquiry_by_acc(member.psrwmuid);
    let header_information = {
      psrwmbnm: member.psrwmbnm,
      psrwmphn: member.psrwmphn,
      psrwmeml: member.psrwmeml,
      psrwluid: member.psrwluid,
    };

    let policy_information = {};
    if (policy_id && !_.isEmpty(policy_id)) {
      // Get Policy
      let policy = await psrwdpol.findOne({
        where: {
          psrwpoid: policy_id,
        },
        raw: true,
      });

      if (policy) {
        let vehicle = "";

        let main_driver = await psrwdmbr.findOne({
          where: {
            psrwmuid: policy.psrwduid,
          },
          raw: true,
        });

        let policy_holder = await psrwdmbr.findOne({
          where: {
            psrwmuid: policy.psrwhoid,
          },
          raw: true,
        });

        if (policy.psrwaveh && !_.isEmpty(policy.psrwaveh))
          vehicle = policy.psrwaveh;
        if (!vehicle || _.isEmpty(vehicle)) vehicle = policy.psrwachn;

        policy_information = {
          psrwpnum: policy.psrwpnum, // Policy Number
          vehicle: vehicle, // Vehicle Number / Chassis Number
          main_driver:
            main_driver && !_.isEmpty(main_driver) ? main_driver.psrwmbnm : "",
          policy_holder:
            policy_holder && !_.isEmpty(policy_holder)
              ? policy_holder.psrwmbnm
              : "",
        };
      }
    }
    return resolve({ header_balances, header_information, policy_information });
  });
}

async function cashable_noncashable_inquiry_by_policy(policyUID) {
  return new Promise(async (resolve, reject) => {
    let account_balances = [];

    let accounts = await psrwdacn.findAll({
      where: {
        psrwpoid: policyUID,
      },
      raw: true,
    });

    for (var j = 0; j < accounts.length; j++) {
      let acc = accounts[j];
      // Get Product Description
      let product = await psrwprdp.findOne({
        where: {
          psprdcde: acc.psrwaprd,
        },
        raw: true,
      });

      account_balances.push({
        earned: acc.psrwacbl,
        unearned: acc.psrwaubl,
        account_type: acc.psrwaprd,
        description: product ? product.psprddsc : acc.psrwaprd,
      });
    }

    let formatted = await default_missing_account(account_balances);
    return resolve(formatted);
  });
}

function get_balance_by_policy(policy_id, cashable) {
  return new Promise(async (resolve, reject) => {
    let account_types = await get_account_types(cashable);

    // Find Accounts
    let accounts = await psrwdacn.findAll({
      where: {
        psrwpoid: policy_id,
        psrwaprd: account_types,
      },
      raw: true,
    });

    let balance = 0;
    for (var i = 0; i < accounts.length; i++) {
      let acc = accounts[i];
      balance = balance + parseFloat(acc.psrwacbl);
    }
    return resolve(balance);
  });
}

async function fc_profiling(member_id, start, end) {
  return new Promise(async (resolve, reject) => {
    try {
      // Get Referee in this month
      let referees = await psmbrref.findAll({
        where: {
          psmbrrmi: member_id,
          psrefdat: {
            [Op.and]: [{ [Op.gte]: start }, { [Op.lte]: end }],
          },
        },
        raw: true,
        order: [["psrefdat", "asc"]],
      });

      let active = 0;
      let inactive = 0;
      let referrer_earned = 0;
      let referee_earned = 0;
      for (var j = 0; j < referees.length; j++) {
        let referee = referees[j];

        if (referee.psreftf1 && !_.isEmpty(referee.psreftf1)) {
          // Find Referee Earned Amount
          let trx = await psrwdtrx.findOne({
            where: {
              pstrxref: referee.psreftf1,
            },
            raw: true,
          });
          if (trx)
            referee_earned =
              parseFloat(referee_earned) + parseFloat(trx.pstrxamt);
        }

        if (referee.psrefsts == "Y") {
          active++;

          if (referee.psreftf2 && !_.isEmpty(referee.psreftf2)) {
            // Find Referrer Earned Amount
            let trx = await psrwdtrx.findOne({
              where: {
                pstrxref: referee.psreftf2,
              },
              raw: true,
            });
            if (trx)
              referrer_earned =
                parseFloat(referrer_earned) + parseFloat(trx.pstrxamt);
          }
        } else {
          inactive++;
        }
      }

      return resolve({
        total_fc: referees.length,
        fc_active: active,
        fc_inactive: inactive,
        referrer_earned,
        referee_earned,
      });
    } catch (err) {
      console.log(err);
      return reject(err);
    }
  });
}

function get_cashable_account_with_balance(policy_id) {
  return new Promise(async (resolve, reject) => {
    let account_types = await get_account_types(true);

    // Find Accounts
    let accounts = await psrwdacn.findAll({
      where: {
        psrwpoid: policy_id,
        psrwaprd: account_types
      }, raw: true
    });

    let newRows = [];
    for (var i = 0; i < accounts.length; i++) {
      let acc = accounts[i];
      if (parseFloat(acc.psrwacbl) > 0)
        newRows.push({
          account_number: acc.psrwaccn, account_balance: acc.psrwacbl
        })
    }

    return resolve(newRows);
  })
}

function transaction_reversal(transaction_ref) {
  return new Promise(async (resolve, reject) => {
    let trx = await psrwdtrx.findOne({
      where: {
        pstrxref: transaction_ref
      }, raw: true
    });

    if (trx) {
      // Find Transaction TC
      let trx_tc = await pstrnscd.findOne({
        where: {
          pstrnscd: trx.pstrxtcd
        }, raw: true, attributes: ['pstrnscd', 'pstrnrec']
      });
      if (!trx_tc) return resolve(false);

      // Find Reversal TC
      let reversal_tc = await pstrnscd.findOne({
        where: {
          pstrnscd: trx_tc.pstrnrec
        }, raw: true, attributes: ['pstrnscd']
      });
      if (!reversal_tc) return resolve(false);

      // Find Transacted Member
      let transacted_member = await psrwdmbr.findOne({
        where: {
          psrwmuid: trx.psrwmuid
        }, raw: true, attributes: ['psrwluid']
      });
      if (!transacted_member) return resolve(false);

      // Perform Reversal
      await credit_transaction(
        transacted_member.psrwluid,
        trx.psrwaccn,
        reversal_tc.pstrnscd,
        trx.pstrxamt,
        transacted_member.psrwluid,
        trx.pstrxrmk, "", "", trx.psrwpoid).then(() => { return resolve(true) });
    } else return resolve(false);
  })
}

function get_product_by_type(cashable_ind) {
  return new Promise(async (resolve, reject) => {
    let option = {};
    if (cashable_ind) {
      option.psprdcid = 'Y'
    } else if (_.isEmpty('' + cashable_ind)) {
      // Do Nothing
    } else {
      option.psprdcid = 'N'
    }

    let prd = [];
    let products = await psrwprdp.findAll({
      where: option, raw: true, attributes: ['psprdcde', 'psprdcid']
    });
    for (var i = 0; i < products.length; i++) {
      let obj = products[i];
      prd.push(obj.psprdcde);
    }
    return resolve(prd);
  })
}

module.exports = {
  issue_fc,
  calculate_balance,
  write_transaction,
  generateRewardsAccount,
  generateMember,
  create_member_signup,
  create_accounts,
  issue_earned_fc,
  create_policy,
  md_maintenance,
  calculateAveragePayment,
  calculateAverageUsage,
  calculateAverageSteps,
  calculateAverageScores,
  calculateCreditsToIssue,
  generate_profiling,
  balance_inquiry,
  get_payment_priority,
  get_payment_debit_by_acc,
  get_current_running,
  issueCredits,
  sort_account_by_pending_expiry,
  account_balance_inquiry,
  update_balance,
  credit_transaction,
  balance_inquiry_by_acc,
  balance_grouping_by_type,
  get_account_types,
  get_product_configuration,
  get_balance_by_policy,
  format_header,
  cashable_noncashable_inquiry_by_policy,
  fc_profiling,
  get_cashable_account_with_balance,
  transaction_reversal,
  get_product_by_type
};
