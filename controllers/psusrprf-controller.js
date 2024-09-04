// Import
const db = require("../models");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const speakeasy = require('speakeasy');
const _ = require("lodash");
const short = require('short-uuid');
const { v4: uuidv4 } = require('uuid');

//Table File
const usrlgnpf = db.usrlgnpf;
const psusrprf = db.psusrprf;
const psrstpwd = db.psrstpwd;
const prfuncde = db.prfuncde;
const prfunacs = db.prfunacs;
const psusrscb = db.psusrscb;
const psmbrprf = db.psmbrprf;
const psmbrreg = db.psmbrreg;
const pssysvrf = db.pssysvrf;
const psnotipf = db.psnotipf;
const psmbrvmd = db.psmbrvmd;
const psmbrveh = db.psmbrveh;
const psrwdpol = db.psrwdpol;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');
const connection = require("../common/db");
const general = require('../common/general');
const rc = require('../common/redis');
const rewards_common = require('../common/rewards-common');

// Input Validation
const userCreationValidation = require('../validation/user-creation');
const prUpdateProfileValidation = require('../validation/user-update');
const prResetPassValidation = require('../validation/prrstpwd-validation');
const validateLoginInput = require('../validation/user-login');
const validateAdminResetPassword = require("../validation/resetpwd-validation");

// Constant
const telematicConfig = require("../constant/telematicConfig");
const i2goConfig = require("../constant/i2goConfig");
const conKey = require("../constant/key");

exports.login = async (req, res) => {
    const { errors, isValid } = validateLoginInput(req.body);
    if (!isValid) {
        return returnError(req, 400, errors, res);
    }

    if (req.headers["api-key"] != process.env.API_KEY) return returnError(req, 500, "INVALIDKEY", res);

    const username = req.body.username;
    const password = req.body.password;
    await psusrprf.findOne({
        where: {
            psusrunm: username
        }, raw: true
    }).then(async data => {
        if (data) {
            if (data.psusrsts == 'L') return returnError(req, 400, { username: 'ACCOUNTLOCKED' }, res);
            else if (data.psusrsts == 'C') return returnError(req, 400, { username: 'ACCOUNTCLOSED' }, res);
            else if (data.psusrsts == 'E') return returnError(req, 400, { username: 'MEMBEREXPIRED' }, res);

            bcrypt.compare(password, data.psusrpwd).then(async isMatch => {
                if (isMatch) {
                    // const t = await connection.sequelize.transaction();

                    let payload = { id: data.id, psusrunm: data.psusrunm, iat: Date.now() };

                    jwt.sign(
                        payload,
                        "secret",
                        async (err, token) => {
                            // Write / Update into Login Table - SSO Purpose
                            await usrlgnpf.findOne({
                                where: {
                                    psusrunm: data.psusrunm
                                }, raw: true
                            }).then(async lgnpf => {
                                if (lgnpf) {
                                    let options = {
                                        pslgnsts: true,
                                        pslgidat: new Date(),
                                        pslgntkn: "Bearer " + token
                                    };
                                    if (lgnpf.pslgnsts) {
                                        options.pslgidat = new Date();
                                    }
                                    usrlgnpf.update(options, {
                                        // transaction: t,
                                        where: {
                                            id: lgnpf.id
                                        }
                                    }).catch(err => {
                                        console.log(err);
                                        t.rollback();
                                        return returnError(req, 500, "UNEXPECTEDERROR", res);
                                    });;
                                } else {
                                    usrlgnpf.create({
                                        psusrunm: data.psusrunm,
                                        pslgnsts: true,
                                        pslgidat: new Date(),
                                        pslgntkn: "Bearer " + token
                                    }
                                        // ,{ transaction: t,}
                                    ).catch(err => {
                                        console.log(err);
                                        // t.rollback();
                                        return returnError(req, 500, "UNEXPECTEDERROR", res);
                                    });
                                }
                            });

                            // Update First Login Flag
                            await psusrprf.update({
                                psfstlgn: false,
                                psapptkn: req.body.push_token ? req.body.push_token : data.psapptkn
                            }, {
                                // transaction: t,
                                where: {
                                    id: data.id
                                }
                            }).catch(err => {
                                console.log(err);
                                // t.rollback();
                                return returnError(req, 500, "UNEXPECTEDERROR", res);
                            });

                            let result = {
                                token: "Bearer " + token
                            };

                            // // Get Member Profile
                            // let member = await psmbrprf.findOne({
                            //     where: {
                            //         psmbreml: data.psusrunm
                            //     }, raw: true
                            // });
                            // // await t.commit();

                            // if (member && ((!member.psmbrtrt || _.isEmpty(member.psmbrtrt)) || (!member.psmbrttk || _.isEmpty(member.psmbrttk)))) {
                            //     // Login i2go
                            //     // await common.postAPI()
                            //     // Login Telematic
                            //     const tm_body = {
                            //         "LoginFields": {
                            //             "Devicetoken": member.psmbrdid
                            //         },
                            //         "Password": process.env.TM_API_KEY
                            //     };

                            //     const tm_headers = {
                            //         "content-type": "application/json",
                            //         "accept": "application/json",
                            //         "InstanceId": process.env.TM_API_ID
                            //     }

                            //     common.postAPI(
                            //         telematicConfig.tm_base_URL + telematicConfig.tm_login_URL,
                            //         tm_body,
                            //         tm_headers,
                            //         member.psmbruid,
                            //         "C").then(async (response) => {
                            //             // response = response.data;
                            //             if (response && response.Status === 200) {
                            //                 response = response.Result ? response.Result : {};
                            //                 let t_option = {}
                            //                 if (response.AccessToken && response.AccessToken.Token)
                            //                     t_option.psmbrttk = response.AccessToken.Token;
                            //                 if (response.AccessToken && response.AccessToken.ExpiresIn)
                            //                     t_option.psmbrtke = response.AccessToken.ExpiresIn
                            //                 if (response.RefreshToken)
                            //                     t_option.psmbrtrt = response.RefreshToken;

                            //                 // Create Member
                            //                 await psmbrprf.update(t_option,
                            //                     { where: { psmbruid: member.psmbruid } }).catch(err => {
                            //                         console.log("Update Token Error", err)
                            //                     });

                            //                 // result.t_token = t_option.psmbrtkn || "";
                            //             }
                            //         }).catch(err => {
                            //             console.log("Error Telematic", err);
                            //         });
                            // }

                            return returnSuccess(200, result, res);
                        });

                } else return returnError(req, 400, { password: "INCORRECTPASS" }, res);

            });
        }
        else return returnError(req, 400, { password: "INCORRECTPASS" }, res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.login2FA = async (req, res) => {
    const { errors, isValid } = validateLoginInput(req.body);
    if (!isValid) {
        return returnError(req, 400, errors, res);
    }

    if (req.headers["api-key"] != process.env.API_KEY) return returnError(req, 500, "INVALIDKEY", res);

    const username = req.body.username;
    const password = req.body.password;
    await psusrprf.findOne({
        where: {
            psusrunm: username
        }, raw: true
    }).then(async data => {
        if (data) {
            if (data.psusrsts == 'L') return returnError(req, 500, 'ACCOUNTLOCKED', res);
            else if (data.psusrsts == 'C') return returnError(req, 500, 'ACCOUNTCLOSED', res);
            else if (data.psusrsts == 'E') return returnError(req, 500, 'MEMBEREXPIRED', res);

            bcrypt.compare(password, data.psusrpwd).then(async isMatch => {
                if (isMatch) {
                    const t = await connection.sequelize.transaction();
                    if (data.pstfacde && data.pstfaact && !req.body.tfa_token) return returnError(req, 400, { tfa_token: 'TFAISREQUIRED' }, res);
                    else {
                        if (!data.psfstlgn) {
                            if (_.isEmpty(req.body.tfa_token)) return returnError(req, 400, { tfa_token: 'TFAISREQUIRED' }, res);
                            else {
                                // Perform Verification
                                let verify = speakeasy.totp.verify({
                                    secret: data.pstfacde,
                                    encoding: "base32",
                                    token: req.body.tfa_token
                                });
                                if (!verify) {
                                    bcrypt.compare(req.body.tfa_token, data.pstfarec).then(async isMatch => {
                                        if (!isMatch)
                                            return returnError(req, 400, { tfa_token: 'INVALIDTFACODE' }, res);
                                    });
                                }
                            }
                        }

                        let payload = { id: data.id, psusrunm: data.psusrunm, iat: Date.now() };
                        payload.type = 'member';

                        jwt.sign(
                            payload,
                            "secret",
                            async (err, token) => {
                                // Write / Update into Login Table - SSO Purpose
                                await usrlgnpf.findOne({
                                    where: {
                                        psusrunm: data.psusrunm
                                    }, raw: true
                                }).then(lgnpf => {
                                    if (lgnpf) {
                                        let options = {
                                            pslgnsts: true,
                                            pslgidat: new Date(),
                                            pslgntkn: "Bearer " + token
                                        };
                                        if (lgnpf.pslgnsts) {
                                            options.pslgidat = new Date();
                                        }
                                        usrlgnpf.update(options, {
                                            transaction: t,
                                            where: {
                                                id: lgnpf.id
                                            }
                                        }).catch(err => {
                                            console.log(err);
                                            t.rollback();
                                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                                        });;
                                    } else {
                                        usrlgnpf.create({
                                            psusrunm: data.psusrunm,
                                            pslgnsts: true,
                                            pslgidat: new Date(),
                                            pslgntkn: "Bearer " + token
                                        }, {
                                            transaction: t,
                                        }).catch(err => {
                                            console.log(err);
                                            t.rollback();
                                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                                        });
                                    }
                                });

                                // Update First Login Flag
                                await psusrprf.update({
                                    psfstlgn: false,
                                    psapptkn: req.body.push_token ? req.body.push_token : data.psapptkn
                                }, {
                                    transaction: t,
                                    where: {
                                        id: data.id
                                    }
                                }).catch(err => {
                                    console.log(err);
                                    t.rollback();
                                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                                });

                                t.commit();
                                return returnSuccess(200, { token: "Bearer " + token }, res);
                            });
                    }
                } else return returnError(req, 400, { password: "INCORRECTPASS" }, res);

            });
        }
        else return returnError(req, 400, { username: "USERNOTFOUND" }, res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.login_m = async (req, res) => {
    const { errors, isValid } = validateLoginInput(req.body);
    if (!isValid) {
        return returnError(req, 400, errors, res);
    }

    if (req.headers["api-key"] != process.env.API_KEY) return returnError(req, 500, "INVALIDKEY", res);

    const username = req.body.username;
    const password = req.body.password;
    await psusrprf.findOne({
        where: {
            psusrunm: username
        }, raw: true
    }).then(async data => {
        if (data) {
            if (data.psusrsts == 'L') return returnError(req, 500, 'ACCOUNTLOCKED', res);
            else if (data.psusrsts == 'C') return returnError(req, 500, 'ACCOUNTCLOSED', res);
            else if (data.psusrsts == 'E') return returnError(req, 500, 'MEMBEREXPIRED', res);

            if (data.psusrtyp != 'MBR') return returnError(req, 500, 'INVALIDLOGIN', res);

            bcrypt.compare(password, data.psusrpwd).then(async isMatch => {
                if (isMatch) {
                    const t = await connection.sequelize.transaction();

                    let payload = { id: data.id, psusrunm: data.psusrunm, iat: Date.now() };

                    jwt.sign(
                        payload,
                        "secret",
                        async (err, token) => {
                            // Write / Update into Login Table - SSO Purpose
                            await usrlgnpf.findOne({
                                where: {
                                    psusrunm: data.psusrunm
                                }, raw: true
                            }).then(lgnpf => {
                                if (lgnpf) {
                                    let options = {
                                        pslgnsts: true,
                                        pslgidat: new Date(),
                                        pslgntkn: "Bearer " + token
                                    };
                                    if (lgnpf.pslgnsts) {
                                        options.pslgidat = new Date();
                                    }
                                    usrlgnpf.update(options, {
                                        transaction: t,
                                        where: {
                                            id: lgnpf.id
                                        }
                                    }).catch(err => {
                                        console.log(err);
                                        t.rollback();
                                        return returnError(req, 500, "UNEXPECTEDERROR", res);
                                    });;
                                } else {
                                    usrlgnpf.create({
                                        psusrunm: data.psusrunm,
                                        pslgnsts: true,
                                        pslgidat: new Date(),
                                        pslgntkn: "Bearer " + token
                                    }, {
                                        transaction: t,
                                    }).catch(err => {
                                        console.log(err);
                                        t.rollback();
                                        return returnError(req, 500, "UNEXPECTEDERROR", res);
                                    });
                                }
                            });

                            // Update First Login Flag
                            await psusrprf.update({
                                psfstlgn: false,
                                psapptkn: req.body.push_token ? req.body.push_token : data.psapptkn
                            }, {
                                transaction: t,
                                where: {
                                    id: data.id
                                }
                            }).catch(err => {
                                console.log(err);
                                t.rollback();
                                return returnError(req, 500, "UNEXPECTEDERROR", res);
                            });

                            t.commit();
                            return returnSuccess(200, { token: "Bearer " + token }, res);
                        });

                } else return returnError(req, 400, { password: "INCORRECTPASS" }, res);

            });
        }
        else return returnError(req, 400, { username: "USERNOTFOUND" }, res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.login2FA_m = async (req, res) => {
    const { errors, isValid } = validateLoginInput(req.body);
    if (!isValid) {
        return returnError(req, 400, errors, res);
    }

    if (req.headers["api-key"] != conKey.API_KEY) return returnError(req, 400, "INVALIDKEY", res);

    const username = req.body.username;
    const password = req.body.password;
    await psusrprf.findOne({
        where: {
            psusrunm: username
        }, raw: true
    }).then(async data => {
        if (data) {
            if (data.psusrsts == 'L') return returnError(req, 500, 'ACCOUNTLOCKED', res);
            else if (data.psusrsts == 'C') return returnError(req, 500, 'ACCOUNTCLOSED', res);
            else if (data.psusrsts == 'E') return returnError(req, 500, 'MEMBEREXPIRED', res);

            if (data.psusrtyp != 'MBR') return returnError(req, 500, 'INVALIDLOGIN', res);

            bcrypt.compare(password, data.psusrpwd).then(async isMatch => {
                if (isMatch) {
                    const t = await connection.sequelize.transaction();
                    if (data.pstfacde && data.pstfaact && !req.body.tfa_token) return returnError(req, 400, { tfa_token: 'TFAISREQUIRED' }, res);
                    else {
                        if (!data.psfstlgn) {
                            if (_.isEmpty(req.body.tfa_token)) return returnError(req, 400, { tfa_token: 'TFAISREQUIRED' }, res);
                            else {
                                // Perform Verification
                                let verify = speakeasy.totp.verify({
                                    secret: data.pstfacde,
                                    encoding: "base32",
                                    token: req.body.tfa_token
                                });
                                if (!verify) {
                                    bcrypt.compare(req.body.tfa_token, data.pstfarec).then(async isMatch => {
                                        if (!isMatch)
                                            return returnError(req, 400, { tfa_token: 'INVALIDTFACODE' }, res);
                                    });
                                }
                            }
                        }

                        let payload = { id: data.id, psusrunm: data.psusrunm, iat: Date.now() };
                        payload.type = 'member';

                        jwt.sign(
                            payload,
                            "secret",
                            async (err, token) => {
                                // Write / Update into Login Table - SSO Purpose
                                await usrlgnpf.findOne({
                                    where: {
                                        psusrunm: data.psusrunm
                                    }, raw: true
                                }).then(lgnpf => {
                                    if (lgnpf) {
                                        let options = {
                                            pslgnsts: true,
                                            pslgidat: new Date(),
                                            pslgntkn: "Bearer " + token
                                        };
                                        if (lgnpf.pslgnsts) {
                                            options.pslgidat = new Date();
                                        }
                                        usrlgnpf.update(options, {
                                            transaction: t,
                                            where: {
                                                id: lgnpf.id
                                            }
                                        }).catch(err => {
                                            console.log(err);
                                            t.rollback();
                                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                                        });;
                                    } else {
                                        usrlgnpf.create({
                                            psusrunm: data.psusrunm,
                                            pslgnsts: true,
                                            pslgidat: new Date(),
                                            pslgntkn: "Bearer " + token
                                        }, {
                                            transaction: t,
                                        }).catch(err => {
                                            console.log(err);
                                            t.rollback();
                                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                                        });
                                    }
                                });

                                // Update First Login Flag
                                await psusrprf.update({
                                    psfstlgn: false,
                                    psapptkn: req.body.push_token ? req.body.push_token : data.psapptkn
                                }, {
                                    transaction: t,
                                    where: {
                                        id: data.id
                                    }
                                }).catch(err => {
                                    console.log(err);
                                    t.rollback();
                                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                                });

                                t.commit();
                                return returnSuccess(200, { token: "Bearer " + token }, res);
                            });
                    }
                } else return returnError(req, 400, { password: "INCORRECTPASS" }, res);

            });
        }
        else return returnError(req, 400, { username: "USERNOTFOUND" }, res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.logout = async (req, res) => {
    let currentUser = req.user.psusrunm;

    await usrlgnpf.findOne({
        where: {
            psusrunm: currentUser
        }, raw: true
    }).then(async lgnpf => {
        if (lgnpf) {
            let options = {
                pslgnsts: false,
                pslgodat: new Date(),
                pslgntkn: ""
            };
            usrlgnpf.update(options, {
                where: {
                    id: lgnpf.id
                }
            }).then(() => {
                return returnSuccess(200, "LOGOUTSUCCESS", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        }
    });
}

exports.admin_reset = async (req, res) => {
    //Validation
    const { errors, isValid } = validateAdminResetPassword(req.body);
    if (!isValid) return returnError(req, 400, errors, res);

    //Check if merchant exist
    let user = await psusrprf.findOne({
        where: {
            //psusrunm: req.body.username
            psusreml: req.body.email
        }, raw: true, attributes: {
            exclude: ['createdAt', 'updatedAt', 'crtuser', 'mntuser', 'psusrpwd']
        }
    });

    if (user && user.psusrsts != "C") {
        //if (user.psusreml != req.body.email) return returnSuccessMessage(req, 200, "EMAILSENTIFEXIST", res);
        // Generate new Password
        let newPwd = await common.generatePassword(12);
        if (!newPwd || _.isEmpty("" + newPwd)) {
            newPwd = user.psusrunm
        }

        bcrypt.genSalt(10, (err, salt) => {
            if (err) throw err;
            bcrypt.hash(newPwd, salt, (err, hash) => {
                if (err) throw err;
                psusrprf.update({
                    psusrpwd: hash,
                    pschgpwd: true,
                    psusrsts: "A",
                    mntuser: user.psusrunm,
                }, {
                    where: {
                        id: user.id
                    }
                }).then(async () => {
                    common.writeMntLog('psusrprf', user, await psusrprf.findOne({ where: { psusrunm: user.psusrunm }, raw: true }), user.psusrunm, 'C', user.psusrunm);

                    let notipf = await psnotipf.findOne({
                        where: {
                            psnotcde: "ADMRSTPWD",
                            psnotchn: "EML",
                        }, raw: true
                    });
                    if (notipf) {
                        // Get Channel to Send From (Gateway)
                        let channel = await common.getTemplateChannel(notipf.psnotcde, notipf.psnotchn);
                        if (!channel) channel = "TCNOREPLY";

                        // Format Receivers
                        let receivers = await common.formatReceiver([req.body.email], "EML");
                        let members_with_lang = receivers.members_lang;
                        if (members_with_lang.length > 0) {
                            let toSend = await common.formatEmailRecvContent(members_with_lang, notipf, { psusrnam: user.psusrnam, psusrpwd: newPwd });
                            await common.bulkSendEmail(toSend, "ADH", "SYS", channel, notipf.psnotcde).catch(err => {
                                console.log("Send Email Error", err);
                            });
                        } else if (receivers.not_found.length > 0) {
                            let toSend = await common.formatEmailRecvContent(receivers.not_found, notipf, { psusrpwd: newPwd, psusrnam: user.psusrunm, weburl: process.env.LIMAU_URL });
                            await common.bulkSendEmail(toSend, "ADH", "SYS", channel, notipf.psnotcde).catch(err => {
                                console.log("Send Email Error", err);
                            });
                        }
                        return returnSuccessMessage(req, 200, "EMAILSENTIFEXIST", res);

                        // let message = await common.formatTemplate(notipf, '1', { psusrnam: user.psusrnam, psusrpwd: newPwd });
                        // if (message && !_.isEmpty(message.msg)) {
                        //     // await general.sendEmail(req, username, message.title, message.msg, "MBR", true, "", "", [], "");
                        //     await common.sendEmail("TCNOREPLY", user.psusreml, "", "", message.title, message.msg, message.messageObj, "", notipf.psnotcde, "ADH", user.psusreml || "SYS");
                        // }
                        // return returnSuccessMessage(req, 200, "EMAILSENTIFEXIST", res);
                    } else {
                        console.log("Success but No Email Sent");
                        return returnSuccessMessage(req, 200, "EMAILSENTIFEXIST", res);//return returnError(req, 500, "TEMPLATENOTFOUND", res);
                    }
                }).catch(err => {
                    console.log(err);
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
            });
        });
    } else {
        return returnSuccessMessage(req, 200, "NOCHANGES", res);
    }
}

exports.reset = async (req, res) => {
    //Validation
    const { errors, isValid } = prResetPassValidation(req.body);
    if (!isValid) return returnError(req, 400, errors, res);

    let uid = req.body.uid
    let check = await psrstpwd.findOne({
        where: {
            psrstuid: uid
        }, raw: true
    });
    if (!check) return returnError(req, 500, "INVALIDRESETUID", res);
    if (check.psrststs == "U") {
        return returnError(req, 500, "RESETUSED", res);
    } else {
        let useDate = new Date();
        let genDate = check.psrstgdt;
        const diffTime = Math.abs(useDate - genDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays > 1) {
            let reset = await psrstpwd.update(
                {
                    psrststs: 'E',
                    psrstudt: useDate
                }, {
                where: {
                    psrstusr: check.psrstusr
                }, returning: true, plain: true
            });
            common.writeMntLog('psrstpwd', reset, await psrstpwd.findOne({ where: { psrstusr: user.psusrunm }, raw: true }), user.psusrunm, 'C', user.psusrunm);
            return returnError(req, 400, { uid: "RESETUSED" }, res);
        } else {
            // Update Change password flag
            let reset = await psrstpwd.update(
                {
                    psrststs: 'U',
                    psrstudt: useDate
                }, {
                where: {
                    id: check.id
                }, returning: true, plain: true
            })
            if (!reset) return returnError(req, 500, "UPDATEFAILED", res);
            common.writeMntLog('psrstpwd', reset, await psrstpwd.findOne({ where: { psrstusr: check.psrstusr }, raw: true }), check.psrstusr, 'C', check.psrstusr);
        }
    }
    // const oldpassword = req.body.oldpassword
    const newpassword = req.body.newpassword
    await psusrprf.findOne({
        where: {
            psusrunm: check.psrstusr
        }, raw: true, attributes: {
            exclude: ['createdAt', 'updatedAt', 'mntuser', 'crtuser']
        }
    }).then(async user => {
        if (!user) return returnError(req, 400, { psusrunm: 'USERNOTFOUND' }, res);
        // bcrypt.compare(oldpassword, user.psusrpwd).then(async isMatch => {
        //     if (isMatch) {
        bcrypt.genSalt(10, (err, salt) => {
            if (err) throw err;
            bcrypt.hash(newpassword, salt, (err, hash) => {
                if (err) throw err;
                psusrprf.update({
                    psusrpwd: hash,
                    mntuser: user.psusrunm,
                    pschgpwd: false
                }, {
                    where: {
                        id: user.id
                    }
                }).then(async () => {
                    common.writeMntLog('psusrprf', user, await psusrprf.findOne({ where: { psusrunm: user.psusrunm }, raw: true }), user.psusrunm, 'C', user.psusrunm);

                    // Get Member
                    let member = await psmbrprf.findOne({
                        where: {
                            psmbruid: user.psmbruid
                        }, raw: true
                    });

                    let notipf = await psnotipf.findOne({
                        where: {
                            psnotcde: "MBRRSTPWDS",
                            psnotchn: "EML",
                        }, raw: true
                    });
                    if (notipf) {
                        let message = await common.formatTemplate(notipf, member && member.psmbrpln ? member.psmbrpln : "1", { psusrnam: user.psusrnam });
                        if (message && !_.isEmpty(message.msg)) {
                            // await general.sendEmail(req, username, message.title, message.msg, "MBR", true, "", "", [], "");
                            await common.sendEmail("TCNOREPLY", user.psusreml, "", "", message.title, message.msg, message.messageObj, "", notipf.psnotcde, "ADH", user.psusreml || "SYS");
                        }
                        return returnSuccessMessage(req, 200, "PASSWORDCHANGED", res);
                    } else {
                        console.log("Success but No Email Sent");
                        return returnSuccessMessage(req, 200, "PASSWORDCHANGED", res);//return returnError(req, 500, "TEMPLATENOTFOUND", res);
                    }
                }).catch(err => {
                    console.log(err);
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
            });
        });
        //     } else return returnError(req, 400, { password: 'INVALIDPASSWORD' }, res);
        // });
    })
}

exports.request_reset = async (req, res) => {
    let username = req.body.username;
    if (!username) return returnError(req, 400, { username: 'PHONENUMBERISREQUIRED' }, res);

    //Check if member exist
    let user = await psusrprf.findOne({
        where: {
            psusrunm: username
        }, raw: true, attributes: {
            exclude: ['createdAt', 'updatedAt', 'crtuser', 'mntuser']
        }
    });
    if (!user) return returnError(req, 500, 'USERNOTFOUND', res);
    if (user.psusrsts == 'C') return returnError(req, 500, "RESETDENIED", res);

    let member = await psmbrprf.findOne({
        where: {
            psmbruid: user.psmbruid
        }, raw: true
    });

    //Check if Member Request reset before
    let check = await psrstpwd.findOne({
        where: {
            psrstusr: username
        }, raw: true
    });
    let uid = uuidv4();
    req.user = { psusrunm: username };
    if (check) {
        await psrstpwd.update({
            psrstuid: uid,
            psrstgdt: new Date(),
            psrststs: 'A'
        }, {
            where: {
                id: check.id
            }
        }).then(async (data) => {
            let notipf = await psnotipf.findOne({
                where: {
                    psnotcde: "MBRRSTPWD",
                    psnotchn: "EML",
                }, raw: true
            });

            if (notipf) {
                // Get Channel to Send From (Gateway)
                let channel = await common.getTemplateChannel(notipf.psnotcde, notipf.psnotchn);
                if (!channel) channel = "TCNOREPLY";

                // Format Receivers
                let receivers = await common.formatReceiver([username], "EML");
                let members_with_lang = receivers.members_lang;
                if (members_with_lang.length > 0) {
                    let toSend = await common.formatEmailRecvContent(members_with_lang, notipf, { psrstuid: uid, psusrnam: user.psusrnam });
                    await common.bulkSendEmail(toSend, "ADH", "SYS", channel, notipf.psnotcde).catch(err => {
                        console.log("Send Email Error", err);
                    });
                } else if (receivers.not_found.length > 0) {
                    let toSend = await common.formatEmailRecvContent(receivers.not_found, notipf, { psusrpwd: req.body.psusrpwd, psusrunm: req.body.psusrunm, weburl: process.env.LIMAU_URL });
                    await common.bulkSendEmail(toSend, "ADH", "SYS", channel, notipf.psnotcde).catch(err => {
                        console.log("Send Email Error", err);
                    });
                }
                return returnSuccessMessage(req, 200, "RESETLINKSENT", res);

                // let message = await common.formatTemplate(notipf, member && member.psmbrpln ? member.psmbrpln : "1", { psrstuid: uid, psusrnam: user.psusrnam });
                // if (message && !_.isEmpty(message.msg)) {
                //     // await general.sendEmail(req, username, message.title, message.msg, "MBR", true, "", "", [], "");
                //     await common.sendEmail("TCNOREPLY", user.psusreml, "", "", message.title, message.msg, message.messageObj, "", notipf.psnotcde, "ADH", user.psusreml || "SYS");
                // }
                // return returnSuccessMessage(req, 200, "RESETLINKSENT", res);
            }
        }).catch(err => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    } else {
        await psrstpwd.create({
            psrstuid: uid,
            psrstusr: username,
            psrstgdt: new Date(),
            psrststs: 'A',
            crtuser: username,
            mntuser: username
        }).then(async (data) => {
            let notipf = await psnotipf.findOne({
                where: {
                    psnotcde: "MBRRSTPWD",
                    psnotchn: "EML",
                }, raw: true
            });

            if (notipf) {
                let message = await common.formatTemplate(notipf, member && member.psmbrpln ? member.psmbrpln : "1", { psrstuid: uid, psusrnam: user.psusrnam });
                if (message && !_.isEmpty(message.msg)) {
                    // await general.sendEmail(req, username, message.title, message.msg, "MBR", true, "", "", [], "");
                    await common.sendEmail("TCNOREPLY", user.psusreml, "", "", message.title, message.msg, message.messageObj, "", notipf.psnotcde, "ADH", user.psusreml || "SYS");
                }
                return returnSuccessMessage(req, 200, "RESETLINKSENT", res);
            }
        }).catch(err => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
}

exports.generate_tfa = async (req, res) => {
    await psusrprf.findOne({
        where: {
            psusrunm: req.body.psusrunm
        }, raw: true
    }).then(async user => {
        if (user) {
            if (user.pstfaact === 'Y') return returnError(req, 500, 'TFAISACTIVATED', res);
            else {
                // Generate Secret
                let secret = speakeasy.generateSecret();
                let url = await speakeasy.otpauthURL({
                    secret: secret.ascii,
                    label: "Persatuan-" + user.psusrunm,
                });
                // Generate Recovery Key
                let recovery = short.generate();
                let dup_flag = true;
                do {
                    duplicate = await psusrprf.findOne({
                        where: {
                            pstfarec: recovery
                        }, raw: true
                    });
                    if (!duplicate) dup_flag = false;
                    else recovery = short.generate();
                } while (dup_flag);

                // Hashing Recovery Key
                bcrypt.genSalt(10, (err, salt) => {
                    if (err) throw err;
                    bcrypt.hash(recovery, salt, (err, hash) => {
                        if (err) throw err;
                        // Update User Table
                        psusrprf.update({
                            pstfacde: secret.base32,
                            pstfarec: hash
                        }, {
                            where: {
                                id: user.id
                            }
                        }).then(() => {
                            return returnSuccess(200, { url: url, secret: secret.base32, name: 'Persatuan', recovery: recovery }, res);
                        }).catch(err => {
                            console.log(err);
                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                        });
                    });
                });
            }
        } else return returnError(req, 400, { username: 'USERNOTFOUND' }, res);
    })
}

exports.activate_tfa = async (req, res) => {
    // Validation
    if (_.isEmpty(req.body.tfa_token)) return returnError(req, 400, { tfa_token: 'TFAISREQUIRED' }, res);

    psusrprf.findOne({
        where: {
            psusrunm: req.body.psusrunm
        }, raw: true
    }).then(user => {
        if (user) {
            if (user.pstfaact === "Y") return returnError(req, 500, 'TFAENABLED', res);
            else {
                // Verify Token
                let verify = speakeasy.totp.verify({
                    secret: user.pstfacde,
                    encoding: 'base32',
                    token: req.body.tfa_token,
                    window: 1
                });

                if (verify) {
                    // Update User Table
                    psusrprf.update({
                        pstfaact: "Y"
                    }, {
                        where: {
                            id: user.id
                        }
                    }).then(() => {
                        return returnSuccessMessage(req, 200, "TFAISACTIVATED", res);
                    }).catch(err => {
                        console.log(err);
                        return returnError(req, 500, "UNEXPECTEDERROR", res);
                    });
                } else return returnError(req, 400, { tfa_token: 'INVALIDTFATOKEN' }, res);
            }
        } else return returnError(req, 400, { username: 'USERNOTFOUND' }, res);
    });
}

exports.deactivate_tfa = async (req, res) => {
    // Validation
    let pstfarec = req.body.pstfarec;
    if (_.isEmpty(pstfarec)) return returnError(req, 400, { pstfarec: 'TFARECISREQUIRED' }, res);

    psusrprf.findOne({
        where: {
            psusrunm: req.body.psusrunm
        }, raw: true
    }).then(async user => {
        if (!user) return returnError(req, 400, { psusrunm: 'USERNOTFOUND' }, res);
        // Verify Token
        let verify = speakeasy.totp.verify({
            secret: user.pstfacde,
            encoding: 'base32',
            token: req.body.pstfarec,
            window: 1
        });

        let flag = false;
        if (!verify) {
            await bcrypt.compare(req.body.pstfarec, user.pstfarec).then(async isMatch => {
                if (isMatch) {
                    flag = true;
                } else return returnError(req, 400, { pstfarec: "TFARECNOTMATCH" }, res);
            });
        } else flag = true;

        if (flag) {
            psusrprf.update({
                pstfaact: "N",
                pstfacde: "",
                pstfarec: ""
            }, {
                where: {
                    id: user.id
                }
            }).then(() => {
                return returnSuccessMessage(req, 200, "TFADEACTIVATED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        } else return returnError(req, 400, { pstfarec: "INVALIDTFATOKEN" }, res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.profile = async (req, res) => {

    if (req.user.psusrtyp === 'ADM') {
        //CHECK PROFILE
        psusrprf.findOne({
            where: {
                id: req.user.id
            }, raw: true, attributes: [['id', 'psusrunm'], 'psusrunm', 'psusrtyp', 'psusrnam', 'psusreml', 'psusrsts', 'psusrctc', 'psusrraw', 'psusrphn', 'psusrals', 'psredind']
        }).then(async profile => {
            if (profile) {

                if (!_.isEmpty(profile.psusrtyp)) {
                    let usrtyp = await common.retrieveSpecificGenCodes(req, 'USRTYP', profile.psusrtyp);
                    profile.psusrtypdsc = usrtyp.prgedesc ? usrtyp.prgedesc : '';
                }
                if (!_.isEmpty(profile.psusrsts)) {
                    let usrsts = await common.retrieveSpecificGenCodes(req, 'USRSTS', profile.psusrsts);
                    profile.psusrstsdsc = usrsts.prgedesc ? usrsts.prgedesc : '';
                }
                if (!_.isEmpty(profile.psredind)) {
                    let redinddsc = await common.retrieveSpecificGenCodes(req, 'YESORNO', profile.psredind);
                    profile.psredinddsc = redinddsc.prgedesc ? redinddsc.prgedesc : '';
                }

                return returnSuccess(200, profile, res);
            } else return returnError(req, 400, "USERNOTFOUND", res);
        }).catch(err => {
            console.log(err);
            return returnError(req, 400, 'UNEXPECTEDERROR', res);
        });
    }
    // else if (req.user.psusrtyp === 'MBR') {
    //     //CHECK PROFILE
    //     psusrprf.findOne({
    //         where: {
    //             id: req.user.id
    //         }, raw: true
    //     }).then(async profile => {
    //         if (profile) {
    //             psmbrprf.findOne({
    //                 where: {
    //                     psdrawid: profile.psusrunm
    //                 }, raw: true, attributes: [['psmberid', 'id'], 'psmberid', 'psusrsts', 'psmsaltn']
    //             }).then(async mbrcon => {
    //                 if (mbrcon) {
    //                     let member = await psmember.findOne({
    //                         where: {
    //                             psmberid: mbrcon.psmberid
    //                         }, raw: true
    //                     });
    //                     if (member) {
    //                         mbrcon.psmbrnam = member.psmbrnam;
    //                         mbrcon.psmbdate = member.psmbdate;
    //                         mbrcon.psmbbzrn = member.psmbbzrn;
    //                         mbrcon.psmblicn = member.psmblicn;

    //                         if (!_.isEmpty(mbrcon.psmsaltn)) {
    //                             let description = await common.retrieveSpecificGenCodes(req,'SALTN', mbrcon.psmsaltn);
    //                             mbrcon.psmsaltndsc = description.prgedesc && !_.isEmpty(description.prgedesc) ? description.prgedesc : '';
    //                         }
    //                         if (!_.isEmpty(mbrcon.psusrsts)) {
    //                             let description = await common.retrieveSpecificGenCodes(req,'USRSTS', mbrcon.psusrsts);
    //                             mbrcon.psusrstsdsc = description.prgedesc && !_.isEmpty(description.prgedesc) ? description.prgedesc : '';
    //                         }
    //                         if (!_.isEmpty(profile.psredind)) {
    //                             let redinddsc = await common.retrieveSpecificGenCodes(req,'YESORNO', profile.psredind);
    //                             mbrcon.psredind = profile.psredind;
    //                             mbrcon.psredinddsc = redinddsc.prgedesc ? redinddsc.prgedesc : '';
    //                         }
    //                         mbrcon.psusrnam = profile.psusrnam;
    //                         mbrcon.psusrphn = profile.psusrphn;
    //                         mbrcon.psusreml = profile.psusreml;
    //                         mbrcon.psusrtyp = profile.psusrtyp;
    //                         mbrcon.psusrals = profile.psusrals;
    //                         mbrcon.psusrunm = profile.psusrunm;
    //                         return returnSuccess(200, mbrcon, res);
    //                     } else return returnError(req, 400, "USERNOTFOUND", res);
    //                 } else return returnError(req, 400, "USERNOTFOUND", res);
    //             })
    //         } else return returnError(req, 400, "USERNOTFOUND", res);
    //     }).catch(err => {
    //         console.log(err);
    //         return returnError(req, 400, 'UNEXPECTEDERROR', res);
    //     });
    // }

    else {
        return returnError(req, 500, 'INVALIDAUTHORITY', res);
    }
}

exports.change_password = async (req, res) => {
    const oldpassword = req.body.password
    const newpassword = req.body.newpassword

    //Validation
    const { errors, isValid } = prResetPassValidation(req.body);
    if (!isValid) return returnError(req, 400, errors, res);

    psusrprf.findOne({
        where: {
            psusrunm: req.user.psusrunm
        }, raw: true, attributes: { exclude: ['createdAt', 'updatedAt', 'crtuser', 'mntuser'] }
    }).then(async user => {
        if (!user) return returnError(req, 400, { psusrunm: 'USERNOTFOUND' }, res);
        await bcrypt.compare(oldpassword, user.psusrpwd).then(async isMatch => {
            if (isMatch) {
                // Change Password
                bcrypt.genSalt(10, (err, salt) => {
                    if (err) throw err;
                    bcrypt.hash(newpassword, salt, (err, hash) => {
                        if (err) throw err;
                        let newPassword = hash;
                        psusrprf.update({
                            psusrpwd: newPassword,
                            pschgpwd: false
                        }, {
                            where: {
                                id: user.id
                            }
                        }).then(async () => {
                            delete user.psusrpwd;
                            common.writeMntLog('psusrprf', user, await psusrprf.findOne({ where: { psusrunm: user.psusrunm }, raw: true }), user.psusrunm, 'C', user.psusrunm);
                            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
                        }).catch(err => {
                            console.log(err);
                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                        });
                    });
                });
            } else return returnError(req, 400, { oldpassword: "INVALIDPASSWORD" }, res);
        })
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.change_admin_pwd = async (req, res) => {
    //Validation
    const { errors, isValid } = prResetPassValidation(req.body, "S");
    if (!isValid) return returnError(req, 400, errors, res);

    let user = await psusrprf.findOne({
        where: {
            psusrunm: req.body.username
        }, raw: true, attributes: { exclude: ['createdAt', 'updatedAt', 'crtuser', 'mntuser', 'psusrpwd'] }
    });

    if (!user) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        bcrypt.genSalt(10, (err, salt) => {
            if (err) throw err;
            bcrypt.hash(req.body.newpassword, salt, (err, hash) => {
                if (err) throw err;
                psusrprf.update({
                    psusrpwd: hash,
                    mntuser: user.psusrunm,
                    pschgpwd: true
                }, {
                    where: {
                        id: user.id
                    }
                }).then(async () => {
                    common.writeMntLog('psusrprf', user, await psusrprf.findOne({ where: { psusrunm: user.psusrunm }, raw: true }), user.psusrunm, 'C', user.psusrunm);
                    return returnSuccessMessage(req, 200, "PASSWORDCHANGED", res);
                }).catch(err => {
                    console.log(err);
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
            });
        });
    }
}

exports.create = async (req, res) => {
    //Validation
    const { errors, isValid } = userCreationValidation(req.body, 'N');
    if (!isValid) return returnError(req, 400, errors, res);

    let flag = await validatePassword(req.body.psusrpwd);
    if (!flag.flag) {
        let messages = '';
        for (var i = 0; i < flag.error.length; i++) {
            let obj = flag.error[i];
            messages += '<p>' + obj + '</p>';
        }
        return res.status(400).json({ message: { 'psusrpwd': messages } });
    }

    // Validate Code
    let description = await common.retrieveSpecificGenCodes(req, 'USRROLE', req.body.psusrrol);
    if (!description || _.isEmpty(description.prgedesc)) return returnError(req, 400, { psusrrol: 'INVALIDDATAVALUE' }, res);

    // Check Duplicate
    let user = await psusrprf.findOne({
        where: {
            psusrunm: req.body.psusrunm
        }, raw: true
    });
    if (user) return returnError(req, 400, { psusrunm: 'USERALREADYEXIST' }, res);

    if (req.body.psusreml) {
        let validateUser = await psusrprf.findOne({
            where: {
                psusreml: req.body.psusreml
            },
            raw: true, attributes: ['psusreml']
        })

        if (validateUser) return returnError(req, 400, { psusreml: "EMAILEXIST" }, res);
    }

    let incomingNumber = "";
    let rawPhone = "";
    let phoneNumber = "";
    let countryCode = "60";

    incomingNumber = await common.removeBeginningZero(req.body.psusrraw);
    rawPhone = incomingNumber;
    phoneNumber = countryCode + incomingNumber;

    const new_psusrprf = {
        psusrunm: req.body.psusrunm,
        psusrnam: req.body.psusrnam,
        psusreml: req.body.psusreml,
        psusrsts: 'A',
        psusrtyp: 'ADM',
        psusrrol: req.body.psusrrol,
        psstsdt8: new Date(),
        psusrctc: countryCode,
        psusrraw: rawPhone,
        psusrphn: phoneNumber
    }

    bcrypt.genSalt(10, (err, salt) => {
        if (err) throw err;
        bcrypt.hash(req.body.psusrpwd, salt, (err, hash) => {
            if (err) throw err;
            new_psusrprf.psusrpwd = hash;
            psusrprf.create(new_psusrprf).then(async data => {
                let created = data.get({ plain: true });
                common.writeMntLog('psusrprf', null, null, created.psusrunm, 'A', req.user.psusrunm, "", created.psusrunm);

                // Send Account Created Email Notification
                let notipf = await psnotipf.findOne({
                    where: {
                        psnotcde: "ADMCREATE",
                        psnotchn: "EML",
                    }, raw: true
                });

                if (notipf) {
                    // Get Channel to Send From (Gateway)
                    let channel = await common.getTemplateChannel(notipf.psnotcde, notipf.psnotchn);
                    if (!channel) channel = "TCNOREPLY";

                    // Format Receivers
                    let receivers = await common.formatReceiver([req.body.psusreml], "EML");
                    let members_with_lang = receivers.members_lang;
                    if (members_with_lang.length > 0) {
                        let toSend = await common.formatEmailRecvContent(members_with_lang, notipf, { psusrpwd: req.body.psusrpwd, psusrunm: req.body.psusrunm, weburl: process.env.LIMAU_URL });
                        await common.bulkSendEmail(toSend, "ADH", "SYS", channel, notipf.psnotcde).catch(err => {
                            console.log("Send Email Error", err);
                        });
                    } else if (receivers.not_found.length > 0) {
                        let toSend = await common.formatEmailRecvContent(receivers.not_found, notipf, { psusrpwd: req.body.psusrpwd, psusrunm: req.body.psusrunm, weburl: process.env.LIMAU_URL });
                        await common.bulkSendEmail(toSend, "ADH", "SYS", channel, notipf.psnotcde).catch(err => {
                            console.log("Send Email Error", err);
                        });
                    }
                    // let message = await common.formatTemplate(notipf, '1', { psusrpwd: req.body.psusrpwd, psusrunm: req.body.psusrunm, weburl: process.env.LIMAU_URL });
                    // if (message && !_.isEmpty(message.title)) {
                    //     // await general.sendEmail(req, req.body.psusreml, message.title, message.msg, "ADM", true, "", "", [], "");
                    //     await common.sendEmail("TCNOREPLY", req.body.psusreml, "", "", message.title, message.msg, message.messageObj, "", notipf.psnotcde, "ADH", req.body.psusreml || "SYS");
                    // }
                }

                return returnSuccessMessage(req, 200, "RECORDCREATED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        })
    });
}

exports.update_profile = async (req, res) => {


    // if(req.user.psusrtyp==="MBR"){

    //     //Validation
    //     const { errors, isValid } = prUpdateProfileValidation(req.body, 'C');
    //     if (!isValid) return returnError(req, 400, errors, res);

    //     // Validate Code
    //     let sts = await common.retrieveSpecificGenCodes(req,'USRSTS', req.body.psusrsts);
    //     if (!sts || _.isEmpty(sts.prgedesc)) return returnError(req, 400, { psusrsts: "INVALIDDATAVALUE" }, res);

    //     const t = await connection.sequelize.transaction();

    //     await psmbrprf.findOne({where:{psmbrraw:req.user.psusrunm},attributes:['psmbruid'],raw:true})
    //     .then(async (mbr)=>{

    //         if(mbr){
    //             await psmbrprf.update(
    //                 {
    //                     psmbrnam: req.body.psusrnam,
    //                     psmbrphn: req.body.psusrphn,
    //                     psmbreml: req.body.psusreml,
    //                 },
    //                 {
    //                     where:{psmbrraw:req.user.psusrunm},
    //                     transaction:t
    //                 }
    //             ).then(async ()=>{
    //                 await psusrprf.findOne({where:{psusrunm:req.user.psusrunm},attributes:['psusrunm'],raw:true})
    //                 .then(async (user)=>{
    //                     if(user){
    //                         await psusrprf.update(
    //                             {
    //                                 psusrnam:req.body.psusrnam,
    //                                 psusreml:req.body.psusreml,
    //                                 psusrphn: req.body.psusrphn,
    //                                 psusrsts: req.body.psusrsts,
    //                             },
    //                             {
    //                                 where:{psusrunm:user.psusrunm},
    //                                 transaction:t
    //                             }
    //                         ).then(async()=>{
    //                             common.writeMntLog('psrmbrprf', mbr, await psmbrprf.findByPk(mbr.id, { raw: true }), mbr.psmbruid, 'C', req.user.psusrunm); 
    //                             common.writeMntLog('psusrprf', user, await psusrprf.findByPk(user.id, { raw: true }), user.psusrunm, 'C', req.user.psusrunm); 
    //                             await t.commit();
    //                             return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
    //                         })
    //                     }else{
    //                         await t.rollback();
    //                         return returnError(req,500,"USERNOTFOUND",res)
    //                     }

    //                 })

    //             })
    //         }else{
    //             await t.rollback()
    //             return returnError(req,500,"USERNOTFOUND",res)
    //         }

    //     })

    // } else if (req.user.psusrtyp==="MCH"){
    //     //Validation
    //     const { errors, isValid } = prUpdateProfileValidation(req.body, 'C');
    //     if (!isValid) return returnError(req, 400, errors, res);

    //             // Validate Code
    //     let sts = await common.retrieveSpecificGenCodes(req,'USRSTS', req.body.psusrsts);
    //     if (!sts || _.isEmpty(sts.prgedesc)) return returnError(req, 400, { psusrsts: "INVALIDDATAVALUE" }, res);

    //     const t = await connection.sequelize.transaction();
    //     await mcmchpic.findOne({where:{psconunm:req.user.psusrunm},attributes:['psmchuid'],raw:true})
    //     .then(async (mch)=>{
    //         if(mch){
    //             await mcmchpic.update({
    //                 psconnam:req.body.psusrnam,
    //                 psconeml: req.body.psusreml,
    //                 psconphn: req.body.psusrphn,
    //                 psconsts: req.body.psusrsts,
    //             },
    //             {
    //                 where:{psconunm:req.user.psusrunm}
    //             }).then(async ()=>{
    //                 await psusrprf.findOne({where:{psusrunm:req.user.psusrunm},attributes:['psusrunm'],raw:true})
    //                 .then(async(user)=>{
    //                     if(user){
    //                         await psusrprf.update({
    //                             psusrnam:req.body.psusrnam,
    //                             psusreml:req.body.psusreml,
    //                             psusrphn:req.body.psusrphn,
    //                             psusrsts: req.body.psusrsts,
    //                         },
    //                         {
    //                             where:{psusrunm:req.user.psusrunm}
    //                         }).then(async()=>{
    //                             common.writeMntLog('mcmchpic',mch,await mcmchpic.findByPk(mch.id,{raw:true}),mch.psmchuid,'C',req.user.psusrunm )
    //                             common.writeMntLog('psusrprf',user,await psusrprf.findByPk(user.id,{raw:true}),user.psusrunm,'C',req.user.psusrunm )
    //                             await t.commit();
    //                             return returnSuccessMessage(req, 200, "RECORDUPDATED",res)
    //                         })
    //                     }else{
    //                         await t.rollback()
    //                         return returnError(req,500,"USERNOTFOUND",res)
    //                     }
    //                 })
    //             })
    //         }
    //         else{
    //             await t.rollback()
    //             return returnError(req,500,"USERNOTFOUND",res)
    //         }
    //     })

    // }

    // else 
    if (req.user.psusrtyp === "ADM") {
        //Validation
        const { errors, isValid } = prUpdateProfileValidation(req.body, 'C');
        if (!isValid) return returnError(req, 400, errors, res);
        // Validate Code
        let sts = await common.retrieveSpecificGenCodes(req, 'USRSTS', req.body.psusrsts);
        if (!sts || _.isEmpty(sts.prgedesc)) return returnError(req, 400, { psusrsts: "INVALIDDATAVALUE" }, res);

        // Validate Code
        // let dsc = await common.retrieveSpecificGenCodes(req,'YESORNO', req.body.psredind);
        // if (!dsc || _.isEmpty(dsc.prgedesc)) return returnError(req, 400, { psredind: "INVALIDDATAVALUE" }, res);

        await psusrprf.findOne({
            where: {
                psusrunm: req.user.psusrunm
            },
            raw: true, attributes: { exclude: ['createdAt', 'updatedAt', 'crtuser', 'mntuser'] }
        }).then(async user => {
            if (!user) return returnError(req, 400, { psusrunm: "USERNOTFOUND" }, res);

            if (user.psusreml !== req.body.psusreml) {
                let validateUser = await psusrprf.findOne({
                    where: {
                        psusreml: req.body.psusreml
                    },
                    raw: true, attributes: ['psusreml']
                })

                if (validateUser) return returnError(req, 400, { psusreml: "EMAILEXIST" }, res);
            }

            let obj = req.body;

            obj.mntuser = req.user.psusrunm;

            let incomingNumber = "";
            let rawPhone = "";
            let phoneNumber = "";
            let countryCode = "60";

            incomingNumber = await common.removeBeginningZero(obj.psusrraw);
            rawPhone = incomingNumber;
            phoneNumber = countryCode + incomingNumber;

            const new_psusrprf = {
                psusrunm: obj.psusrunm,
                psusrnam: obj.psusrnam,
                psusreml: obj.psusreml,
                psusrsts: obj.psusrsts,
                psusrctc: countryCode,
                psusrraw: rawPhone,
                psusrphn: phoneNumber,
                // psredind: obj.psredind
            }

            await psusrprf.update(new_psusrprf,
                {
                    where: {
                        id: user.id
                    }
                }).then(async update => {
                    common.writeMntLog('psusrprf', update, await psusrprf.findOne({ where: { psusrunm: user.psusrunm }, raw: true }), user.psusrunm, 'C', user.psusrunm);
                    return returnSuccessMessage(req, 200, "USERUPDATED", res);
                }).catch(err => {
                    console.log(err);
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
        }).catch(err => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
    else {
        return returnError(req, 500, "INVALIDAUTHORITY", res)
    }
}

exports.list = async (req, res) => {
    if (req.user.psusrtyp != 'ADM')
        return returnError(req, 500, "INVALIDAUTHORITY", res);

    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let option = {};
    if (req.query.search && !_.isEmpty(req.query.search)) {
        option = {
            [Op.or]: [
                { psusrnam: { [Op.like]: '%' + req.query.search + '%' } },
                { psusrnam: req.query.search },
                { psusrunm: { [Op.like]: '%' + req.query.search + '%' } },
                { psusrunm: req.query.search },
            ]
        }
    }

    if (req.query.psusrsts && !_.isEmpty(req.query.psusrsts)) {
        option.psusrsts = req.query.psusrsts;
    }

    if (req.query.psusrrol && !_.isEmpty(req.query.psusrrol)) {
        option.psusrrol = req.query.psusrrol;
    }

    // if (req.query.psusrtyp && !_.isEmpty(req.query.psusrtyp)) {
    //     option.psusrtyp = req.query.psusrtyp;
    // }
    option.psusrtyp = { [Op.ne]: "MBR" };
    const { count, rows } = await psusrprf.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        where: option,
        raw: true, attributes: [['psusrunm', 'id'], 'psusrunm', 'psusrnam', 'psusreml', 'psusrsts', 'psusrtyp', 'psusrctc', 'psusrraw', 'psusrphn', 'psusrals', 'psusrrol'],
        order: [['psusrunm', 'asc']]
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];
        if (!_.isEmpty(obj.psusrtyp)) {
            let usrtyp = await common.retrieveSpecificGenCodes(req, 'USRTYP', obj.psusrtyp);
            obj.psusrtypdsc = usrtyp.prgedesc ? usrtyp.prgedesc : '';
        }
        if (!_.isEmpty(obj.psusrsts)) {
            let usrsts = await common.retrieveSpecificGenCodes(req, 'USRSTS', obj.psusrsts);
            obj.psusrstsdsc = usrsts.prgedesc ? usrsts.prgedesc : '';
        }
        if (!_.isEmpty(obj.psusrrol)) {
            let usrrol = await common.retrieveSpecificGenCodes(req, 'USRROLE', obj.psusrrol);
            obj.psusrroldsc = usrrol.prgedesc ? usrrol.prgedesc : '';
        }
        newRows.push(obj);
    }

    if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'psusrprf', key: ['psusrunm'] } }, res);
    else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.detail = (req, res) => {
    if (req.user.psusrtyp != 'ADM')
        return returnError(req, 500, "INVALIDAUTHORITY", res);

    const usrnm = req.query.id ? req.query.id : '';
    if (usrnm == '') return returnError(req, 500, "RECORDIDISREQUIRED", res);
    psusrprf.findOne({
        where: {
            psusrunm: usrnm
        }, raw: true, attributes: [['id', 'psusrunm'], 'psusrunm', 'psusrnam', 'psusreml', 'psusrsts', 'psusrtyp', 'psusrctc', 'psusrraw', 'psusrphn', 'psusrals', 'psusrrol', 'psredind']
    }).then(async usrunme => {
        if (usrunme) {
            if (!_.isEmpty(usrunme.psusrtyp)) {
                let usrtyp = await common.retrieveSpecificGenCodes(req, 'USRTYP', usrunme.psusrtyp);
                usrunme.psusrtypdsc = usrtyp.prgedesc ? usrtyp.prgedesc : '';
            }
            if (!_.isEmpty(usrunme.psusrsts)) {
                let usrsts = await common.retrieveSpecificGenCodes(req, 'USRSTS', usrunme.psusrsts);
                usrunme.psusrstsdsc = usrsts.prgedesc ? usrsts.prgedesc : '';
            }
            if (!_.isEmpty(usrunme.psusrrol)) {
                let usrrol = await common.retrieveSpecificGenCodes(req, 'USRROLE', usrunme.psusrrol);
                usrunme.psusrroldsc = usrrol.prgedesc ? usrrol.prgedesc : '';
            }
            return returnSuccess(200, usrunme, res);
        } else return returnError(req, 500, "NORECORDFOUND", res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.update = async (req, res) => {
    if (req.user.psusrtyp != 'ADM')
        return returnError(req, 500, "INVALIDAUTHORITY", res);

    //Validation
    const { errors, isValid } = prUpdateProfileValidation(req.body, 'C');
    if (!isValid) return returnError(req, 400, errors, res);

    await psusrprf.findOne({
        where: {
            psusrunm: req.body.id
        },
        raw: true, attributes: { exclude: ['createdAt', 'updatedAt', 'crtuser', 'mntuser'] }
    }).then(async user => {
        if (!user) return returnError(req, 400, { psusrunm: "USERNOTFOUND" }, res);
        if (user.psusreml !== req.body.psusreml) {
            let validateUser = await psusrprf.findOne({
                where: {
                    psusreml: req.body.psusreml
                },
                raw: true, attributes: ['psusreml']
            })

            if (validateUser) return returnError(req, 400, { psusreml: "EMAILEXIST" }, res);
        }

        let obj = req.body;

        if (obj.psusrsts && obj.psusrsts != user.psusrsts) obj.psstsdt8 = new Date();
        obj.mntuser = req.user.psusrunm;
        obj.psusrunm = user.psusrunm;

        let incomingNumber = "";
        let rawPhone = "";
        let phoneNumber = "";
        let countryCode = "60";

        incomingNumber = await common.removeBeginningZero(obj.psusrraw);
        rawPhone = incomingNumber;
        console.log("rawPhone>>>", rawPhone);
        phoneNumber = countryCode + incomingNumber;

        const new_psusrprf = {
            psusrunm: obj.psusrunm,
            psusrnam: obj.psusrnam,
            psusreml: obj.psusreml,
            psusrctc: countryCode,
            psusrraw: rawPhone,
            psusrphn: phoneNumber,
            psusrsts: obj.psusrsts,
            psusrtyp: obj.psusrtyp,
            psusrrol: obj.psusrrol,
            psredind: obj.psredind,
        }

        await psusrprf.update(new_psusrprf,
            {
                where: {
                    id: user.id
                }
            }).then(async update => {
                // await psmbrcon.findOne({
                //     where: {
                //         psdrawid: req.body.id
                //     }, raw: true
                // }).then(async mbrcon => {
                //     if (mbrcon) {
                //         await psmbrcon.update({
                //             psmcntpn: obj.psusrnam,
                //             psmphone: obj.psusrphn,
                //             psmemail: obj.psusreml,
                //             psusrsts: obj.psusrsts,
                //             mntuser: req.user.psusrunm
                //         }, {
                //             where: {
                //                 id: mbrcon.id
                //             }
                //         }).then(async () => {
                //             common.writeMntLog('psmbrcon', mbrcon, await psmbrcon.findByPk(mbrcon.id, { raw: true }), mbrcon.psmberid, 'C', req.user.psusrunm);
                //             common.writeMntLog('psusrprf', update, await psusrprf.findOne({ where: { psusrunm: user.psusrunm }, raw: true }), user.psusrunm, 'C', user.psusrunm);
                //             return returnSuccessMessage(req, 200, "USERUPDATED", res);
                //         })
                //     }
                //     else {
                //         common.writeMntLog('psusrprf', update, await psusrprf.findOne({ where: { psusrunm: user.psusrunm }, raw: true }), user.psusrunm, 'C', user.psusrunm);
                //         return returnSuccessMessage(req, 200, "USERUPDATED", res);
                //     }
                // }).catch(err => {
                //     console.log(err);
                //     return returnError(req, 500, "UNEXPECTEDERROR", res);
                // });
                common.writeMntLog('psusrprf', user, await psusrprf.findOne({ where: { psusrunm: user.psusrunm }, raw: true }), user.psusrunm, 'C', user.psusrunm);
                return returnSuccessMessage(req, 200, "USERUPDATED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.delete = async (req, res) => {
    if (req.user.psusrtyp != 'ADM')
        return returnError(req, 500, "INVALIDAUTHORITY", res);

    const id = req.body.id ? req.body.id : '';
    if (id == '')
        return returnError(req, 500, "RECORDIDISREQUIRED", res);

    await psusrprf.findOne({
        where: {
            psusrunm: id,
        }, raw: true
    }).then(user => {
        if (user.psusrtyp != 'ADM')
            return returnError(req, 500, "USERACCOUNTCANTDELETE", res);
        if (user) {
            psusrprf.destroy({
                where: {
                    id: user.id
                }
            }).then(() => {
                common.writeMntLog('psusrprf', null, null, user.psusrunm, 'D', req.user.psusrunm, "", user.psusrunm);
                return returnSuccessMessage(req, 200, "RECORDDELETED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        } else return returnError(req, 500, "NORECORDFOUND", res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}

exports.notification = async (req, res) => {

}

exports.home = async (req, res) => {
    let user = {};
    let mbr = {};

    // if (req.user.psusrtyp == "MBR") {
    //     user = await psmbrcon.findOne({
    //         where: {
    //             psdrawid: req.user.psusrunm
    //         }, raw: true
    //     });
    //     mbr = await psmember.findOne({
    //         where: {
    //             psmberid: user.psmberid
    //         }, raw: true
    //     });
    // }

    // Check First Login
    let data = {};
    data.psusrtyp = req.user.psusrtyp;
    data.psusrnam = req.user.psusrnam;
    data.psusrunm = req.user.psusrunm;
    data.psusrnme = user && user.psmcntpn ? user.psmcntpn : req.user.psusrunm;
    data.psmbruid = req.user.psmbruid || "";
    data.psusrals = req.user.psusrals;
    data.psmbrnam = mbr.psmbrnam;
    data.psmbdate = mbr.psmbdate;
    data.psmbbzrn = mbr.psmbbzrn;
    data.psmblicn = mbr.psmblicn;

    data.emlind = false;
    data.settfa = false;
    if (req.user.pschgpwd || req.user.psfstlgn) data.chgpwd = true;
    else data.chgpwd = false;

    if (!_.isEmpty(req.user.psusrrol)) {
        // Get Functions Count
        let func_count = await prfuncde.count();
        // Get Function Groups
        let grouped_functions = {};
        let error = false;
        let result = await common.redisGet("access_matrix-" + req.user.psusrrol).catch(err => {
            error = true;
        });

        if (error) {
            let fungrp = await common.retrieveGenCodes(req, 'FUNGRP', 'id');
            if (fungrp) {
                for (var i = 0; i < fungrp.length; i++) {
                    let grp = fungrp[i];
                    let functions = await prfuncde.findAll({
                        where: {
                            prfungrp: grp.prgecode
                        }, raw: true, attributes: {
                            exclude: ['createdAt', 'updatedAt', 'crtuser', 'mntuser']
                        }
                    });

                    let functions_arr = [];
                    for (var j = 0; j < functions.length; j++) {
                        let obj = functions[j];
                        let access = await prfunacs.findAll({
                            where: {
                                pracsfun: obj.prfuncde,
                                pracsrol: req.user.psusrrol,
                                pracssts: true
                            }, raw: true
                        });

                        let checked = await searchFunction(req, obj, access, func_count);
                        functions_arr.push({
                            prfuncde: checked.function,
                            prfunnme: checked.functiondsc,
                            prfunlnm: checked.functionlds,
                            prfunacs: obj.prfunsts ? checked.checked ? 1 : 0 : 0,
                            actions: checked.actions
                        });
                    }
                    grouped_functions[grp.prgecode] = functions_arr;
                }
            }
            data.access = grouped_functions;
        } else {
            if (!_.isEmpty(result)) {
                grouped_functions = result;//JSON.parse(result);
            } else if (_.isEmpty(result)) {
                let fungrp = await common.retrieveGenCodes(req, 'FUNGRP');
                if (fungrp) {
                    for (var i = 0; i < fungrp.length; i++) {
                        let grp = fungrp[i];
                        let functions = await prfuncde.findAll({
                            where: {
                                prfungrp: grp.prgecode
                            }, raw: true, attributes: {
                                exclude: ['createdAt', 'updatedAt', 'crtuser', 'mntuser']
                            }
                        });

                        let functions_arr = [];
                        for (var j = 0; j < functions.length; j++) {
                            let obj = functions[j];
                            let access = await prfunacs.findAll({
                                where: {
                                    pracsfun: obj.prfuncde,
                                    pracsrol: req.user.psusrrol,
                                    pracssts: true
                                }, raw: true
                            });

                            let checked = await searchFunction(req, obj, access, func_count);
                            functions_arr.push({
                                prfuncde: checked.function,
                                prfunnme: checked.functiondsc,
                                prfunlnm: checked.functionlds,
                                prfunacs: obj.prfunsts ? checked.checked ? 1 : 0 : 0,
                                actions: checked.actions
                            });
                        }
                        grouped_functions[grp.prgecode] = functions_arr;
                    }
                }
                await common.redisSet("access_matrix-" + req.user.psusrrol, JSON.stringify(grouped_functions));
            }
        }

        data.access = grouped_functions;
    } else data.access = [];
    return returnSuccess(200, data, res);
}

exports.subscribe = async (req, res) => {
    let endpoint = req.body.endpoint ? req.body.endpoint : "";
    let auth = req.body.keys ? req.body.keys : { auth: "", p256dh: "" };
    if (_.isEmpty(endpoint)) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    if (_.isEmpty(auth) || _.isEmpty(auth.auth) || _.isEmpty(auth.p256dh)) return returnError(req, 500, "RECORDIDISREQUIRED", res);

    let user = await psusrprf.findOne({
        where: {
            psusrunm: req.user.psusrunm
        }, raw: true
    });
    if (user) {
        // Register Token
        let token = await psusrscb.findOne({
            where: {
                psusrunm: user.psusrunm
            }, raw: true
        });
        if (token) {
            await psusrscb.update({
                endpoint: req.body.endpoint,
                expirationTime: req.body.expirationTime ? req.body.expirationTime : token.expirationTime,
                auth_key: auth.auth,
                auth_p256dh: auth.p256dh
            }, {
                where: {
                    id: token.id
                }
            }).then(() => {
                return returnSuccessMessage(req, 200, "PUSHSUBSCRIBED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            })
        } else {
            await psusrscb.create({
                psusrunm: user.psusrunm,
                endpoint: req.body.endpoint,
                expirationTime: req.body.expirationTime ? req.body.expirationTime : 0,
                auth_key: auth.auth,
                auth_p256dh: auth.p256dh
            }).then(() => {
                return returnSuccessMessage(req, 200, "PUSHSUBSCRIBED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            })
        }
    } else return returnError(req, 500, "UNEXPECTEDERROR", res);
}

exports.register = async (req, res) => {
    if (req.headers["api-key"] != process.env.API_KEY) return returnError(req, 500, "INVALIDKEY", res);
    let email = req.body.email;
    let name = req.body.fullName;
    let phone = req.body.phone;

    let errors = {};
    let err_ind = false;
    if (!email || _.isEmpty(email)) {
        err_ind = true;
        errors.email = "FIELDISREQUIRED"
    }

    if (!name || _.isEmpty(name)) {
        err_ind = true;
        errors.name = "FIELDISREQUIRED"
    }

    if (!phone || _.isEmpty(phone)) {
        err_ind = true;
        errors.phone = "FIELDISREQUIRED"
    }
    if (err_ind) return returnError(req, 400, errors, res);

    let check_email_exist = await psmbrprf.findOne({
        where: {
            psmbreml: email
        }, raw: true
    });
    let check_phone_exist = await psmbrprf.findOne({
        where: {
            psmbrphn: phone
        }, raw: true
    })

    if (check_email_exist) return returnError(req, 400, { email: "RECORDEXISTS" }, res);
    else {
        if (check_phone_exist) return returnError(req, 400, { phone: "RECORDEXISTS" }, res);

        // Check LIMAU Exist
        check_exist = await psusrprf.findOne({
            where: {
                [Op.or]: [
                    { psusrunm: email },
                    { psusreml: email }
                ]
            }, raw: true
        });
        if (check_exist) return returnError(req, 400, { email: "RECORDEXISTS" }, res);

        check_exist = await psusrprf.findOne({
            where: {
                psusrphn: phone
            }, raw: true
        });
        if (check_exist) return returnError(req, 400, { phone: "RECORDEXISTS" }, res);

        // Check i2go Exist
        // let i2go_exist = await common.getAPI()

        let reference = uuidv4();

        // Check Registration Details
        let mbrreg = await psmbrreg.findOne({
            where: {
                psmbreml: email
            }, raw: true
        });

        //Validate phone number
        let incomingNumber = "";
        let rawPhone = "";
        let phoneNumber = "";
        let countryCode = "60";

        incomingNumber = await common.removeBeginningZero(phone);
        rawPhone = incomingNumber;
        phoneNumber = countryCode + incomingNumber;

        if (!mbrreg) {
            // 1. Write Registration Details 
            await psmbrreg.create({
                psmbrrgf: reference,
                psmbrnme: name,
                psmbrraw: rawPhone,
                psmbrphn: phoneNumber,
                psmbreml: email
            });
        } else {
            if (mbrreg.psmbrvrf == "Y") return returnError(req, 400, { email: "RECORDEXISTS" }, res);

            await psmbrreg.update({
                psmbrrgf: reference,
                psmbrnme: name,
                psmbrraw: rawPhone,
                psmbrphn: phoneNumber,
            }, {
                where: {
                    id: mbrreg.id
                }
            });
        }

        // 2. Send OTP
        let otp = "";
        await common.request_otp(req, email, "REG").then(async resp => {
            otp = resp;
            if (otp && !_.isNaN(otp)) {
                let notipf = await psnotipf.findOne({
                    where: {
                        psnotcde: "MEMREG",
                        psnotchn: "EMLE",
                    }, raw: true
                });
                if (notipf) {
                    // Get Channel to Send From (Gateway)
                    let channel = await common.getTemplateChannel(notipf.psnotcde, notipf.psnotchn);
                    if (!channel) channel = "TCNOREPLY";

                    // Format Receivers
                    let receivers = await common.formatReceiver([email], "EML");
                    let members_with_lang = receivers.members_lang;
                    if (members_with_lang.length > 0) {
                        let toSend = await common.formatEmailRecvContent(members_with_lang, notipf, { psmbrnme: name, otp: otp });
                        await common.bulkSendEmail(toSend, "ADH", "SYS", channel, notipf.psnotcde).catch(err => {
                            console.log("Send Email Error", err);
                            return returnSuccess(200, { otp: otp }, res);
                        });
                        return returnSuccessMessage(req, 200, "EMAILSENT", res);
                    } else if (receivers.not_found.length > 0) {
                        let toSend = await common.formatEmailRecvContent(receivers.not_found, notipf, { psmbrnme: name, otp: otp });
                        await common.bulkSendEmail(toSend, "ADH", "SYS", channel, notipf.psnotcde).catch(err => {
                            console.log("Send Email Error", err);
                        });
                        return returnSuccessMessage(req, 200, "EMAILSENT", res);
                    } else return returnSuccess(200, { otp: otp }, res);

                    // let message = await common.formatTemplate(notipf, '1', { psmbrnme: name, otp: otp });
                    // if (message && !_.isEmpty(message.title)) {
                    //     // await general.sendEmail(req, email, message.title, message.msg, "MBR", true, "", "", [], "");
                    //     await common.sendEmail("TCNOREPLY", email, "", "", message.title, message.msg, message.messageObj, "", "MEMREG", "ADH", email || "SYS");
                    //     return returnSuccessMessage(req, 200, "EMAILSENT", res);
                    // } else return returnSuccess(200, { otp: otp }, res);
                } else return returnSuccess(200, { otp: otp }, res);
            } else return returnSuccess(200, { otp: otp }, res);
        }).catch(err => {
            console.log("Error Generating OTP", err);
            return returnError(req, 400, { email: err.reason + "&" + err.interval }, res, "", "", { next_otp_timer: err.next_otp_timer, interval: err.interval });
        });
        // Retrieve Member Prefix
        //     let mbr_prefix = await common.retrieveSpecificGenCodes(req, 'MBR', 'PREFIX');
        //     if (!mbr_prefix || _.isEmpty(mbr_prefix.prgedesc)) mbr_prefix = "GP";
        //     else mbr_prefix = mbr_prefix.prgedesc;

        //     // Retrieve Member Start Sequence
        //     let mbr_sqn = await common.retrieveSpecificGenCodes(req, 'MBR', 'SEQN');
        //     if (!mbr_sqn || _.isEmpty(mbr_sqn.prgedesc)) mbr_sqn = "MBR";
        //     else mbr_sqn = mbr_sqn.prgedesc;

        //     // Generate Member ID
        //     let next_sqn = await common.getNextRunning('MEM')
        //     if (!next_sqn || _.isEmpty('' + next_sqn)) next_sqn = mbr_sqn;
        //     else next_sqn = mbr_prefix + next_sqn;

        //     const postData = {
        //         UserFields: { ClientId: next_sqn },
        //         FirstName: firstName || "",
        //         LastName: lastName || "",
        //         Nickname: prefName || "",
        //         Phone: phone || "",
        //         Email: email || "",
        //     }

        //     const headers = {
        //         "Content-Type": 'application/json',
        //         instanceId: process.env.TM_API_ID,
        //         instanceKey: process.env.TM_API_KEY
        //     }
        //     await common.postAPI(
        //         telematicConfig.tm_base_URL + telematicConfig.tm_reg_URL,
        //         postData,
        //         headers,
        //         email,
        //         "C").then(async function (response) {
        //             // response = response.data;
        //             if (response && response.Status === 200) {
        //                 // Create Member
        //                 await psmbrprf.create({
        //                     psmbruid: next_sqn,
        //                     psmbrnme: name,
        //                     psmbrpnm: prefName,
        //                     psmbrphn: phone,
        //                     psmbreml: email,
        //                     psmbrdob: "1900-01-01",
        //                     psmbrtyp: "MBR",
        //                     psmbrdid: response && response.Result && response.Result.DeviceToken ? response.Result.DeviceToken : "",
        //                     crtuser: next_sqn,
        //                     mntuser: next_sqn
        //                 }, { transaction: t }).then((data) => {
        //                     // Create User
        //                     const new_psusrprf = {
        //                         psusrunm: email,
        //                         psusrnam: name,
        //                         psusreml: email,
        //                         psusrsts: 'A',
        //                         psusrtyp: 'MBR',
        //                         psusrrol: "MBR",
        //                         psstsdt8: new Date(),
        //                         psusrphn: phone
        //                     }

        //                     bcrypt.genSalt(10, (err, salt) => {
        //                         if (err) throw err;
        //                         bcrypt.hash(password, salt, (err, hash) => {
        //                             if (err) throw err;
        //                             new_psusrprf.psusrpwd = hash;
        //                             psusrprf.create(new_psusrprf, { transaction: t }).then(async data2 => {
        //                                 await t.commit();

        //                                 let created = data.get({ plain: true });
        //                                 let created2 = data2.get({ plain: true });

        //                                 common.writeMntLog('psusrprf', null, null, created2.psusrunm, 'A', created2.psusrunm);
        //                                 common.writeMntLog('psmbrprf', null, null, created.psmbruid, 'A', created.psmbruid);

        //                                 return returnSuccessMessage(req, 200, "RECORDCREATED", res);
        //                             }).catch(async err => {
        //                                 await t.rollback();
        //                                 console.log(err);
        //                                 return returnError(req, 500, "UNEXPECTEDERROR", res);
        //                             });
        //                         })
        //                     });
        //                 })
        //             } else {
        //                 await t.rollback();
        //                 return returnError(req, 500, "UNEXPECTEDERROR", res);
        //             }
        //         }).catch(async function (err) {
        //             // handle error
        //             await t.rollback();
        //             console.log("Trigger Damoov Error", err.response);
        //             return returnError(req, 500, 'UNEXPECTEDERROR', res);
        //         });
    }
}

exports.verify_registration = async (req, res) => {
    if (req.headers["api-key"] != process.env.API_KEY) return returnError(req, 500, "INVALIDKEY", res);
    let otp = req.body.otp;
    if (!otp || _.isEmpty(otp)) return returnError(req, 400, { otp: "FIELDISREQUIRED" }, res);
    let email = req.body.email;
    if (!email || _.isEmpty(email)) return returnError(req, 400, { email: "FIELDISREQUIRED" }, res);

    //1. Find Email
    let registration = await psmbrreg.findAll({
        where: {
            psmbreml: email,
            psmbrvrf: "N"
        }, raw: true, order: [['createdAt', 'desc']]
    });
    if (registration.length < 1) return returnError(req, 400, { email: "NORECORDFOUND" }, res);
    else {
        registration = registration[0];
        //2. Find OTP
        let veri_request = await pssysvrf.findOne({
            where: {
                psvrfreq: email,
                psvrfind: "N",
                psotptyp: "REG"
            }, raw: true
        });
        if (!veri_request) return returnError(req, 400, { email: "NORECORDFOUND" }, res);

        //3. Perform Verification
        let verify = false;
        await common.verify_otp(req, email, "REG", otp).then(resp => {
            verify = resp;
        }).catch(err => {
            console.log("Error Verifying OTP", err);
        });

        if (verify) {
            // Generate Referral Code
            let r4Letter = await common.generateRandomLetterNum(4, "U");
            let r4Number = await common.generateRandomLetterNum(4, "N");
            let referralCode = r4Letter + "" + r4Number;

            // Check if Referral Code in use
            let exist = await psmbrprf.findOne({
                where: {
                    psmbrrfc: referralCode
                }, raw: true
            });
            let attempt = 0;
            while (exist) {
                r4Letter = await common.generateRandomLetterNum(4, "U");
                r4Number = await common.generateRandomLetterNum(4, 'N');
                exist = await psmbrprf.findOne({
                    where: {
                        psmbrrfc: referralCode
                    }, raw: true
                });
                attempt++;
                if (attempt > 10) break;
            }
            if (attempt >= 10) {
                console.log("Referral something wrong [Attempts " + attempt + "]");
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            }

            const t = await connection.sequelize.transaction();
            //4. Generate Member Prefix
            let mbr_prefix = await common.retrieveSpecificGenCodes(req, 'MBR', 'PREFIX');
            if (!mbr_prefix || _.isEmpty(mbr_prefix.prgedesc)) mbr_prefix = "LM";
            else mbr_prefix = mbr_prefix.prgedesc;

            // Retrieve Member Start Sequence
            let mbr_sqn = await common.retrieveSpecificGenCodes(req, 'MBR', 'SEQN');
            if (!mbr_sqn || _.isEmpty(mbr_sqn.prgedesc)) mbr_sqn = "MBR";
            else mbr_sqn = mbr_sqn.prgedesc;

            //5. Generate Member ID
            let next_sqn = await common.getNextRunning('MEM')
            if (!next_sqn || _.isEmpty('' + next_sqn)) next_sqn = mbr_sqn;
            else next_sqn = mbr_prefix + next_sqn;

            let mntlogArr = [];
            let err_ind = false;
            //6. Create Member Profile
            await psmbrprf.create({
                psmbruid: next_sqn,
                psmbrnme: registration.psmbrnme,
                psmbrpnm: "",
                psmbrctc: registration.psmbrctc,
                psmbrraw: registration.psmbrraw,
                psmbrphn: registration.psmbrphn,
                psmbreml: registration.psmbreml,
                psmbrdob: "1990-01-01",
                psmbrrfc: referralCode,
                // psmbrtyp: "MBR",
                crtuser: next_sqn,
                mntuser: next_sqn
            }, { transaction: t }).then(() => {
                mntlogArr.push({
                    file: 'psmbrprf',
                    key: next_sqn,
                });
            }).catch(async err => {
                // await t.rollback();
                err_ind = true;
                console.log("Create Member Profile Error", err);
                // return returnError(req, 500, "UNEXPECTEDERROR", res);
            });

            if (err_ind) {
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            }

            bcrypt.genSalt(10, (err, salt) => {
                if (err) throw err;
                bcrypt.hash(next_sqn, salt, (err, hash) => {
                    if (err) throw err;
                    psusrprf.create({
                        psusrunm: registration.psmbreml,
                        psusrnam: registration.psmbrnme,
                        psusreml: registration.psmbreml,
                        psusrsts: 'A',
                        psusrtyp: 'MBR',
                        psusrrol: "MBR",
                        psusrstd: new Date(),
                        psusrctc: registration.psmbrctc,
                        psusrraw: registration.psmbrraw,
                        psusrphn: registration.psmbrphn,
                        psusrpwd: hash
                    }, { transaction: t }).then(() => {
                        mntlogArr.push({
                            file: 'psusrprf',
                            key: registration.psmbreml,
                        });
                    }).catch(async err => {
                        // await t.rollback();
                        console.log("Create User Profile Error", err);
                        // return returnError(req, 500, "UNEXPECTEDERROR", res);
                        err_ind = true;
                    });
                })
            });

            if (err_ind) {
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            }

            let psmbrdid = "";
            let psmbrpid = "";
            let password = "";
            let fav_vehicle_version = "";

            // Check if need to Create i2Go Account
            let tempMember = await psmbrvmd.findOne({
                where: {
                    psmbrphn: registration.psmbrphn,
                    psmbrreg: "N"
                }, raw: true
            });

            if (!tempMember) {
                // Generate Unique User ID -- userName
                let next_sqn = await common.getNextRunning('BP')
                if (!next_sqn || _.isEmpty('' + next_sqn)) next_sqn = mbr_sqn;
                else next_sqn = "BP" + next_sqn;

                userName = next_sqn;

                //7. Create i2go Account
                const postData_i2go = {
                    "email": registration.psmbreml,
                    "userName": registration.psmbreml,
                    "fullName": registration.psmbrnme,
                    // "phoneNumber": registration.psmbrphn,
                    "gender": "Male",
                    "maritalStatus": "Married",
                    "dob": "1990-01-01",
                    "phoneNumber": registration.psfmtphn,
                    "userName": userName,
                    "incrementEmail": false,
                    "duplicateCheck": true,
                    "duplicateCheckFields": ["email_primary"]
                }

                let headers_i2go = {
                    "Content-Type": 'application/json',
                    // "Authorization": "i2go a6533a119fe3a4a5ebefcb1716e306565557f764"
                }

                let i2go_response = await common.postAPI(
                    process.env.I2GO_BASE_URL + i2goConfig.i2go_regUser.url,
                    postData_i2go,
                    headers_i2go,
                    email, "C"
                ).catch(err => {
                    console.log("i2go Create User Error", err && err.data ? err.data.data ? err.data.data : err.data : err);
                    err_ind = true;
                });

                if (err_ind) {
                    await t.rollback();
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                }

                // console.log("i2go Response", i2go_response);
                if (i2go_response) {
                    // psmbrpid = i2go_response.self.id;
                    password = i2go_response.data.password;
                    psmbrpid = i2go_response.data.self.id;

                    // //Generate Unique User ID
                    // let next_sqn = await common.getNextRunning('BP')
                    // if (!next_sqn || _.isEmpty('' + next_sqn)) next_sqn = mbr_sqn;
                    // else next_sqn = "BP" + next_sqn;

                    await psmbrvmd.create({
                        psmbrpid: psmbrpid,
                        // psvmduid: next_sqn,
                        psmbrunm: next_sqn,
                        psmbrpwd: password,
                        psmbrphn: registration.psmbreml,
                        psmbrreg: "Y",
                        psmbrtyp: "MB"
                    })
                } else {
                    password = "";
                    psmbrpid = "";
                }
            } else {
                // Link Member to i2go ID
                psmbrpid = tempMember.psmbrpid;
                password = tempMember.psmbrpwd;

                await psmbrvmd.update({
                    psmbrreg: "Y"
                }, {
                    where: {
                        id: tempMember.id
                    }, transaction: t
                }).catch(async err => {
                    console.log("Link Member Error", err);
                    err_ind = true;
                });

                if (err_ind) {
                    await t.rollback();
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                }

                // Check Driving Vehicle
                let md_vehicle = await psmbrveh.findOne({
                    where: {
                        psmdruid: psmbrpid
                    }, raw: true
                });
                if (md_vehicle) {
                    // let policy_relation = await igpolrel.findOne({
                    //     where: {
                    //         igpluuid: md_vehicle.psvehpol
                    //     }, raw: true
                    // });
                    let rewards_policy = await psrwdpol.findOne({
                        where: {
                            psrwpoid: md_vehicle.psvehpol
                        }, raw: true
                    });
                    if (rewards_policy) {
                        fav_vehicle_version = rewards_policy.psrwpvid
                    }

                    // Create Damoov ID
                    psmbrdid = await common.createDamoovAccount({
                        psmbrpid: psmbrpid,
                        psmbrnme: registration.psmbrnme,
                        psmbrphn: registration.psmbrphn,
                        psmbreml: registration.psmbreml,
                    });
                }
            }

            await psmbrprf.update({
                psmbrdid: psmbrdid,
                psmbrpid: psmbrpid,
                psmbrfav: fav_vehicle_version
            }, {
                where: {
                    psmbruid: next_sqn
                }, transaction: t
            }).catch(async err => {
                console.log("Update member profile External ID Error", err);
                err_ind = true;
            });

            if (err_ind) {
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            }

            await psusrprf.update({
                psmbrpid: psmbrpid,
                psusrpwd: password,
                psmbruid: next_sqn
            }, {
                where: {
                    psusrunm: registration.psmbreml
                }, transaction: t
            }).catch(async err => {
                console.log("Update user profile External ID Error", err);
                err_ind = true;
                // await t.rollback();
                // return returnError(req, 500, "UNEXPECTEDERROR", res);
            });

            if (err_ind) {
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            }

            // Mark Registration as completed
            await psmbrreg.update({
                psmbrvrf: "Y"
            }, {
                where: {
                    id: registration.id
                }, transaction: t
            }).catch(async err => {
                console.log("Update Registration Error", err);
                err_ind = true;
                // await t.rollback();
                // return returnError(req, 500, "UNEXPECTEDERROR", res);
            });

            if (err_ind) {
                await t.rollback();
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            }

            await t.commit();

            // Trigger GoRewards Member Creation
            let rewards_id = await rewards_common.create_member_signup(
                registration.psmbrnme, registration.psmbreml, registration.psmbrphn, next_sqn, psmbrpid, psmbrdid).catch(err => {
                    console.log("Create Rewards Member Error", err);
                });
            if (rewards_id) {
                await rewards_common.create_accounts(rewards_id, "", "Y").catch(err => {
                    console.log("Create Rewards Account Error", err);
                });
            }

            // Perform i2go Login
            let user = await psusrprf.findOne({
                where: {
                    psusrunm: registration.psmbreml
                }, raw: true
            });

            let payload = { id: "NA", psusrunm: user.psusrunm, iat: Date.now(), user_id: user.psmbrpid };

            jwt.sign(
                payload,
                "secret",
                async (err, token) => {
                    await usrlgnpf.findOne({
                        where: {
                            psusrunm: user.psusrunm
                        }, raw: true
                    }).then(lgnpf => {
                        if (lgnpf) {
                            let options = {
                                pslgnsts: true,
                                pslgidat: new Date(),
                                pslgntkn: "Bearer " + token
                            };
                            if (lgnpf.pslgnsts) {
                                options.pslgidat = new Date();
                            }
                            usrlgnpf.update(options, {
                                where: {
                                    id: lgnpf.id
                                }
                            }).catch(err => {
                                console.log(err);
                                return returnError(req, 500, "UNEXPECTEDERROR", res);
                            });;
                        } else {
                            usrlgnpf.create({
                                psusrunm: user.psusrunm,
                                pslgnsts: true,
                                pslgidat: new Date(),
                                pslgntkn: "Bearer " + token
                            }
                            ).catch(err => {
                                console.log(err);
                                return returnError(req, 500, "UNEXPECTEDERROR", res);
                            });
                        }
                    });

                    // Get Member Profile
                    let member = await psmbrprf.findOne({
                        where: {
                            psmbreml: user.psusrunm
                        }, raw: true
                    });

                    // Get BP Username
                    let bp_user = await psmbrvmd.findOne({
                        where: {
                            psmbrpid: member.psmbrpid
                        }, raw: true
                    });

                    if (bp_user) {
                        // Login i2go
                        const i2go_headers = {
                            "content-type": "application/json",
                            "accept": "application/json",
                        }

                        const i2go_body = {
                            "username": bp_user.psmbrunm,
                            "password": bp_user.psmbrpwd
                        };

                        let i2go_token = "";
                        let i2go_expiry = "";
                        await common.postAPI(process.env.I2GO_BASE_URL + i2goConfig.i2go_login.url, i2go_body, i2go_headers, user.psusrunm, "C").then(async (resp) => {
                            i2go_token = resp.data.token;
                            i2go_expiry = resp.data.expiry;

                            // Update i2go member token
                            await psmbrprf.update({
                                psmbrptk: resp.data.token,
                                psmbrpke: resp.data.expiry,
                            }, {
                                where: {
                                    id: member.id
                                }
                            });
                        }).catch(err => {
                            console.log("Login to i2go Error", err);
                            // return returnError(req, 500, "UNEXPECTEDERROR", res);
                        });

                        // Login Telematic If account is created
                        if (member.psmbrdid && !_.isEmpty(member.psmbrdid)) {
                            // Login Telematic
                            const tm_headers = {
                                "content-type": "application/json",
                                "accept": "application/json",
                                "InstanceId": process.env.TM_API_ID
                            }

                            const tm_body = {
                                "LoginFields": {
                                    "Devicetoken": member.psmbrdid
                                },
                                "Password": process.env.TM_API_KEY
                            };

                            common.postAPI(
                                telematicConfig.tm_base_URL + telematicConfig.tm_login_URL,
                                tm_body,
                                tm_headers,
                                member.psmbruid,
                                "C").then(async (response) => {
                                    // response = response.data;
                                    if (response && response.Status === 200) {
                                        response = response.Result ? response.Result : {};
                                        let t_option = {}
                                        if (response.AccessToken && response.AccessToken.Token)
                                            t_option.psmbrttk = response.AccessToken.Token;
                                        if (response.AccessToken && response.AccessToken.ExpiresIn)
                                            t_option.psmbrtke = response.AccessToken.ExpiresIn
                                        if (response.RefreshToken)
                                            t_option.psmbrtrt = response.RefreshToken;

                                        // Update Member Token - Telematic
                                        t_option.psapptkn = req.body.push_token ? req.body.push_token : user.psapptkn
                                        t_option.psmbrptk = i2go_token;
                                        await psmbrprf.update(t_option,
                                            { where: { psmbruid: member.psmbruid } }).catch(err => {
                                                console.log("Update Token Error", err)
                                            });

                                        // result.t_token = t_option.psmbrtkn || "";
                                    }
                                }).catch(err => {
                                    console.log("Error Telematic", err);
                                });
                        }
                    }
                    return returnSuccess(200, { token: "Bearer " + token }, res);
                });

            // return returnSuccessMessage(req, 200, "RECORDCREATED", res);
        } else return returnError(req, 400, { otp: "INVALIDOTP" }, res);
    }

}

exports.change_admin_pwd = async (req, res) => {
    //Validation
    const { errors, isValid } = prResetPassValidation(req.body, "S");
    if (!isValid) return returnError(req, 400, errors, res);

    let user = await psusrprf.findOne({
        where: {
            psusrunm: req.body.username
        }, raw: true, attributes: { exclude: ['createdAt', 'updatedAt', 'crtuser', 'mntuser', 'psusrpwd'] }
    });

    if (!user) return returnError(req, 500, "NORECORDFOUND", res);
    else {
        bcrypt.genSalt(10, (err, salt) => {
            if (err) throw err;
            bcrypt.hash(req.body.newpassword, salt, (err, hash) => {
                if (err) throw err;
                psusrprf.update({
                    psusrpwd: hash,
                    mntuser: user.psusrunm,
                    pschgpwd: true
                }, {
                    where: {
                        id: user.id
                    }
                }).then(async () => {
                    common.writeMntLog('psusrprf', user, await psusrprf.findOne({ where: { psusrunm: user.psusrunm }, raw: true }), user.psusrunm, 'C', user.psusrunm);
                    return returnSuccessMessage(req, 200, "PASSWORDCHANGED", res);
                }).catch(err => {
                    console.log(err);
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
            });
        });
    }
}

exports.request_login = async (req, res) => {
    if (req.headers["api-key"] != process.env.API_KEY) return returnError(req, 500, "INVALIDKEY", res);

    const username = req.body.email;
    if (!username || _.isEmpty(username)) return returnError(req, 400, { email: "FIELDISREQUIRED" }, res);

    let user = await psusrprf.findOne({
        where: {
            psusrunm: username
        }, raw: true
    });
    if (!user || user.psusrtyp != 'MBR') return returnError(req, 400, { email: "USERNOTFOUND" }, res);
    else if (username == 'demouser@33digitec.com') {
        return returnSuccessMessage(req, 200, "EMAILSENT", res);
    }
    else {
        // Send OTP
        let otp = "";
        await common.request_otp(req, username, "LOG").then(async resp => {
            otp = resp;
            if (otp && !_.isNaN(otp)) {
                let notipf = await psnotipf.findOne({
                    where: {
                        psnotcde: "MEMLOG",
                        psnotchn: "EMLE",
                    }, raw: true
                });
                if (notipf) {
                    // Get Channel to Send From (Gateway)
                    let channel = await common.getTemplateChannel(notipf.psnotcde, notipf.psnotchn);
                    if (!channel) channel = "TCNOREPLY";

                    // Format Receivers
                    let receivers = await common.formatReceiver(username, "EML");
                    let members_with_lang = receivers.members_lang;
                    if (members_with_lang.length > 0) {
                        let toSend = await common.formatEmailRecvContent(members_with_lang, notipf, { psmbrnme: user.psusrnam, otp: otp });
                        await common.bulkSendEmail(toSend, "ADH", "SYS", channel, notipf.psnotcde).catch(err => {
                            console.log("Send Email Error", err);
                            return returnSuccess(200, { otp: otp }, res);
                        });
                        return returnSuccessMessage(req, 200, "EMAILSENT", res);
                    } else if (receivers.not_found.length > 0) {
                        let toSend = await common.formatEmailRecvContent(receivers.not_found, notipf, { psusrpwd: req.body.psusrpwd, psusrunm: req.body.psusrunm, weburl: process.env.LIMAU_URL });
                        await common.bulkSendEmail(toSend, "ADH", "SYS", channel, notipf.psnotcde).catch(err => {
                            console.log("Send Email Error", err);
                        });
                    } else return returnSuccess(200, { otp: otp }, res);

                    // let message = await common.formatTemplate(notipf, '1', { psmbrnme: user.psusrnam, otp: otp });
                    // if (message && !_.isEmpty(message.title)) {
                    //     // await general.sendEmail(req, username, message.title, message.msg, "MBR", true, "", "", [], "");
                    //     await common.sendEmail("TCNOREPLY", username, "", "", message.title, message.msg, message.messageObj, "", "MEMLOG", "ADH", username || "SYS");
                    //     return returnSuccessMessage(req, 200, "EMAILSENT", res);
                    // } else return returnSuccess(200, { otp: otp }, res);
                } else return returnSuccess(200, { otp: otp }, res);
            } else return returnSuccess(200, { otp: otp }, res);
        }).catch(err => {
            console.log("Error Generating OTP", err);
            return returnError(req, 400, { email: err.reason + "&" + err.next_otp_timer }, res, "", "", { next_otp_timer: err.next_otp_timer, interval: err.interval });
        });
    }
}

exports.verify_login = async (req, res) => {
    let username = req.body.email;
    let otp = req.body.otp;
    if (!username || _.isEmpty(username)) return returnError(req, 400, { email: "FIELDISREQUIRED" }, res);
    if (!otp || _.isEmpty(otp)) return returnError(req, 400, { otp: "FIELDISREQUIRED" }, res);

    let verify = await common.verify_otp(req, username, "LOG", otp).catch(err => {
        //console.log("Error Verifying OTP", err);
        return false;//return returnError(req, 500, err, res);
    });

    if (verify || (username == 'demouser@33digitec.com' && (otp == "33333" || otp == 33333))) {
        let user = await psusrprf.findOne({
            where: {
                psusrunm: username
            }, raw: true
        });

        // Perform i2go Login
        let payload = { id: "NA", psusrunm: user.psusrunm, iat: Date.now(), user_id: user.psmbrpid };

        jwt.sign(
            payload,
            "secret",
            async (err, token) => {
                await usrlgnpf.findOne({
                    where: {
                        psusrunm: user.psusrunm
                    }, raw: true
                }).then(lgnpf => {
                    if (lgnpf) {
                        let options = {
                            pslgnsts: true,
                            pslgidat: new Date(),
                            pslgntkn: "Bearer " + token
                        };
                        if (lgnpf.pslgnsts) {
                            options.pslgidat = new Date();
                        }
                        usrlgnpf.update(options, {
                            where: {
                                id: lgnpf.id
                            }
                        }).catch(err => {
                            console.log(err);
                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                        });;
                    } else {
                        usrlgnpf.create({
                            psusrunm: user.psusrunm,
                            pslgnsts: true,
                            pslgidat: new Date(),
                            pslgntkn: "Bearer " + token
                        }
                        ).catch(err => {
                            console.log(err);
                            return returnError(req, 500, "UNEXPECTEDERROR", res);
                        });
                    }
                });

                // Get Member Profile
                let member = await psmbrprf.findOne({
                    where: {
                        psmbreml: user.psusrunm
                    }, raw: true
                });

                if (member) {
                    // Find Username
                    let bp_user = await psmbrvmd.findOne({
                        where: {
                            psmbrpid: member.psmbrpid
                        }, raw: true
                    });
                    if (bp_user) {
                        // Login i2go
                        const i2go_headers = {
                            "content-type": "application/json",
                            "accept": "application/json",
                        }

                        const i2go_body = {
                            "username": bp_user.psmbrunm,
                            "password": bp_user.psmbrpwd
                        };

                        await common.postAPI(process.env.I2GO_BASE_URL + i2goConfig.i2go_login.url, i2go_body, i2go_headers, user.psusrunm, "C").then(async (resp) => {
                            // Update i2go member token
                            await psmbrprf.update({
                                psmbrptk: resp.data.token,
                                psmbrpke: resp.data.expiry
                            }, {
                                where: {
                                    id: member.id
                                }
                            });
                        }).catch(err => {
                            console.log("Login to i2go Error", err);
                            // return returnError(req, 500, "UNEXPECTEDERROR", res);
                        });
                    }

                    // Login Telematic If account is created
                    if (member.psmbrdid && !_.isEmpty(member.psmbrdid)) {
                        // Login Telematic
                        const tm_headers = {
                            "content-type": "application/json",
                            "accept": "application/json",
                            "InstanceId": process.env.TM_API_ID
                        }

                        const tm_body = {
                            "LoginFields": {
                                "Devicetoken": member.psmbrdid
                            },
                            "Password": process.env.TM_API_KEY
                        };

                        common.postAPI(
                            telematicConfig.tm_base_URL + telematicConfig.tm_login_URL,
                            tm_body,
                            tm_headers,
                            member.psmbruid,
                            "C").then(async (response) => {
                                // response = response.data;
                                if (response && response.Status === 200) {
                                    response = response.Result ? response.Result : {};
                                    let t_option = {}
                                    if (response.AccessToken && response.AccessToken.Token)
                                        t_option.psmbrttk = response.AccessToken.Token;
                                    if (response.AccessToken && response.AccessToken.ExpiresIn)
                                        t_option.psmbrtke = response.AccessToken.ExpiresIn
                                    if (response.RefreshToken)
                                        t_option.psmbrtrt = response.RefreshToken;

                                    // Update Member Token - Telematic
                                    t_option.psapptkn = req.body.push_token ? req.body.push_token : user.psapptkn
                                    // t_option.psmbrptk = i2go_token;
                                    await psmbrprf.update(t_option,
                                        { where: { psmbruid: member.psmbruid } }).catch(err => {
                                            console.log("Update Token Error", err)
                                        });

                                    // result.t_token = t_option.psmbrtkn || "";
                                }
                            }).catch(err => {
                                console.log("Error Telematic", err);
                            });
                    }
                }
                return returnSuccess(200, { token: "Bearer " + token }, res);
            });

    } else if (!verify) return returnError(req, 500, "INVALIDOTP", res)
    else return returnError(req, 500, "VERIFICATIONNOTPERF", res);
}

// Internal Function
async function searchFunction(req, item, selected, counter) {
    return new Promise(async (resolve, reject) => {
        let formatted = {
            actions: []
        };
        let result = '';
        for (let k = 0; k < counter; k++) {
            let obj = selected[k] || {};
            formatted.function = item.prfuncde;
            formatted.functiondsc = item.prfunnme;
            formatted.functionlds = item.prfunlnm;

            if (item.prfuncde == obj.pracsfun) {
                formatted.checked = true;
            }

            if (obj.pracsfun && formatted.function == obj.pracsfun)
                result = await formatAction(item, obj);

            //Format Actions
            let formatted_result = [];
            for (var l = 0; l < result.length; l++) {
                let obj = result[l];

                let funact = await common.retrieveSpecificGenCodes(req, 'FUNACT', obj.key);
                funact ? funact.prgedesc ? obj.label = funact.prgedesc : '' : '';
                formatted_result.push(obj);
            }
            formatted.actions = formatted_result;
        }
        return resolve(formatted);
        // return resolve({ checked: false });
    });
}

async function formatAction(item, selected) {
    return new Promise((resolve, reject) => {
        let result = [];
        if (item.prfuna01) {
            result.push({
                field: 'pracsa01',
                key: item.prfunl01,
                label: item.prfunl01,
                checked: selected.pracsa01 ? 1 : 0
            });
        }
        if (item.prfuna02) {
            result.push({
                field: 'pracsa02',
                key: item.prfunl02,
                label: item.prfunl02,
                checked: selected.pracsa02 ? 1 : 0
            });
        }
        if (item.prfuna03) {
            result.push({
                field: 'pracsa03',
                key: item.prfunl03,
                label: item.prfunl03,
                checked: selected.pracsa03 ? 1 : 0
            });
        }
        if (item.prfuna04) {
            result.push({
                field: 'pracsa04',
                key: item.prfunl04,
                label: item.prfunl04,
                checked: selected.pracsa04 ? 1 : 0
            });
        }
        if (item.prfuna05) {
            result.push({
                field: 'pracsa05',
                key: item.prfunl05,
                label: item.prfunl05,
                checked: selected.pracsa05 || 0
            });
        }
        if (item.prfuna06) {
            result.push({
                field: 'pracsa06',
                key: item.prfunl06,
                label: item.prfunl06,
                checked: selected.pracsa06 || 0
            });
        }
        if (item.prfuna07) {
            result.push({
                field: 'pracsa07',
                key: item.prfunl07,
                label: item.prfunl07,
                checked: selected.pracsa07 || 0
            });
        }
        if (item.prfuna08) {
            result.push({
                field: 'pracsa08',
                key: item.prfunl08,
                label: item.prfunl08,
                checked: selected.pracsa08 || 0
            });
        }
        if (item.prfuna09) {
            result.push({
                field: 'pracsa09',
                key: item.prfunl09,
                label: item.prfunl09,
                checked: selected.pracsa09 || 0
            });
        }
        if (item.prfuna10) {
            result.push({
                field: 'pracsa10',
                key: item.prfunl10,
                label: item.prfunl10,
                checked: selected.pracsa10 || 0
            });
        }
        return resolve(result);
    });
}

async function validatePassword(password) {
    return new Promise(async (resolve, reject) => {
        try {
            // let syspar = await common.checkSysPar();
            let syspar = null;
            if (syspar && syspar.prpwdpol == 'Y') {
                let pwdpols = await prpwdpol.findOne({
                    where: {
                        id: 1
                    }, raw: true
                });

                errors = [];
                if (pwdpols) {
                    pwdpols.prpwdlen > 0 ?
                        password.length > parseInt(pwdpols.prpwdlen) ?
                            '' : errors.push(pwdpols.prlenmsg.replace('&prpwdlen', pwdpols.prpwdlen.toString())) : '';

                    pwdpols.prpwdupc ?
                        /[A-Z]/g.test(password) ?
                            '' : errors.push(pwdpols.prupcmsg) : '';

                    pwdpols.prpwdlwc ?
                        /[a-z]/g.test(password) ?
                            '' : errors.push(pwdpols.prlwcmsg) : '';

                    let regex = '';
                    pwdpols.prpwdspc ?
                        pwdpols.prspcchr.length > 0 ?
                            regex = new RegExp(pwdpols.prspcchr.toString(), 'g') : '' : '';

                    pwdpols.prpwdspc ?
                        pwdpols.prspcchr.length > 0 ?
                            regex.test(password) ? '' : errors.push(pwdpols.prspcmsg) : '' : '';

                    pwdpols.prpwdnum ?
                        /\d/g.test(password) ?
                            '' : errors.push(pwdpols.prnummsg) : '';

                    if (errors.length < 1) return resolve({ error: errors, flag: true });
                    else return resolve({ error: errors, flag: false });
                } else return resolve({ error: errors, flag: true });

            } else return resolve({ error: [], flag: true });
        } catch (err) {
            console.log(err);
            return reject(err);
        }
    });
}
