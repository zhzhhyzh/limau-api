// Import
const db = require("../models");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const _ = require("lodash");


// Table File
const psrwprdp = db.psrwprdp;

// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');

// Input Validation
const validateRwprdpInput = require('../validation/psrwprdp-validation');


exports.list = async (req, res) => {
    let limit = 10;
    if (req.query.limit) limit = req.query.limit;

    let from = 0;
    if (!req.query.page) from = 0;
    else from = parseInt(req.query.page) * parseInt(limit);

    let option = {};
    if (!_.isEmpty(req.query.search)) {
        option = {
            [Op.or]: [
                { psprdcde: { [Op.like]: '%' + req.query.search + '%' } },
                { psprdcde: req.query.search },
                { psprddsc: { [Op.like]: '%' + req.query.search + '%' } },
                { psprddsc: req.query.search }
            ]
        }
    }

    const { count, rows } = await psrwprdp.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        where: option,
        order: [['psprdcde', 'ASC']],
        raw: true
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];
        if (!_.isEmpty(obj.psprdccr)) {
            let description = await common.retrieveSpecificGenCodes(
                req,
                "PRDCCR",
                obj.psprdccr
            );
            obj.psprdccrdsc = description.prgedesc ? description.prgedesc : "";
        }

        if (!_.isEmpty(obj.psprdpmt)) {
            let description = await common.retrieveSpecificGenCodes(
                req,
                "PRDPMTD",
                obj.psprdpmt
            );
            obj.psprdpmtdsc = description.prgedesc ? description.prgedesc : "";
        }

        if (!_.isEmpty(obj.psprddrc)) {
            let description = await common.retrieveSpecificGenCodes(
                req,
                "FREQ",
                obj.psprddrc
            );
            obj.psprddrcdsc = description.prgedesc ? description.prgedesc : "";
        }

        if (!_.isEmpty(obj.psprdexc)) {
            let description = await common.retrieveSpecificGenCodes(
                req,
                "FREQ",
                obj.psprdexc
            );
            obj.psprdexcdsc = description.prgedesc ? description.prgedesc : "";
        }

        if (!_.isEmpty(obj.psprdcid)) {
            let description = await common.retrieveSpecificGenCodes(
                req,
                "YESORNO",
                obj.psprdcid
            );
            obj.psprdciddsc = description.prgedesc ? description.prgedesc : "";
        }

        //     if (!_.isEmpty(obj.psprdoai)) {
        //         let description = await common.retrieveSpecificGenCodes(
        //             req,
        //             "YESORNO",
        //             obj.psprdoai
        //         );
        //         obj.psprdoaidsc = description.prgedesc ? description.prgedesc : "";
        //     }
        newRows.push(obj);
    }

    if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'psrwprdp', key: ['psprdcde'] } }, res);
    else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.findOne = async (req, res) => {
    if (!req.query.id) return returnError(req, 400, 'RECORDISREQUIRED', res);
    else {
        psrwprdp.findOne({
            where: {
                psprdcde: req.query.id,
            }, raw: true
        }).then(async obj => {
            if (obj) {
                if (!_.isEmpty(obj.psprdccr)) {
                    let description = await common.retrieveSpecificGenCodes(
                        req,
                        "PRDCCR",
                        obj.psprdccr
                    );
                    obj.psprdccrdsc = description.prgedesc
                        ? description.prgedesc
                        : "";
                }
                if (!_.isEmpty(obj.psprdpmt)) {
                    let description = await common.retrieveSpecificGenCodes(
                        req,
                        "PRDPMTD",
                        obj.psprdpmt
                    );
                    obj.psprdpmtdsc = description.prgedesc ? description.prgedesc : "";
                }

                if (!_.isEmpty(obj.psprddrc)) {
                    let description = await common.retrieveSpecificGenCodes(
                        req,
                        "FREQ",
                        obj.psprddrc
                    );
                    obj.psprddrcdsc = description.prgedesc ? description.prgedesc : "";
                }

                if (!_.isEmpty(obj.psprdexc)) {
                    let description = await common.retrieveSpecificGenCodes(
                        req,
                        "FREQ",
                        obj.psprdexc
                    );
                    obj.psprdexcdsc = description.prgedesc ? description.prgedesc : "";
                }

                if (!_.isEmpty(obj.psprdcid)) {
                    let description = await common.retrieveSpecificGenCodes(
                        req,
                        "YESORNO",
                        obj.psprdcid
                    );
                    obj.psprdciddsc = description.prgedesc ? description.prgedesc : "";
                }

                if (!_.isEmpty(obj.psprdet1)) {
                    let description = await common.retrieveTrncde(
                        req,

                        obj.psprdet1
                    );
                    obj.psprdet1dsc = description.pstrndsc ? description.pstrndsc : "";
                }

                if (!_.isEmpty(obj.psprdet2)) {
                    let description = await common.retrieveTrncde(
                        req,

                        obj.psprdet2
                    );
                    obj.psprdet2dsc = description.pstrndsc ? description.pstrndsc : "";
                }

                if (!_.isEmpty(obj.psprdet3)) {
                    let description = await common.retrieveTrncde(
                        req,

                        obj.psprdet3
                    );
                    obj.psprdet3dsc = description.pstrndsc ? description.pstrndsc : "";
                }

                if (!_.isEmpty(obj.psprdet4)) {
                    let description = await common.retrieveTrncde(
                        req,

                        obj.psprdet4
                    );
                    obj.psprdet4dsc = description.pstrndsc ? description.pstrndsc : "";
                }

                if (!_.isEmpty(obj.psprdrt1)) {
                    let description = await common.retrieveTrncde(
                        req,

                        obj.psprdrt1
                    );
                    obj.psprdrt1dsc = description.pstrndsc ? description.pstrndsc : "";
                }

                if (!_.isEmpty(obj.psprdrt2)) {
                    let description = await common.retrieveTrncde(
                        req,

                        obj.psprdrt2
                    );
                    obj.psprdrt2dsc = description.pstrndsc ? description.pstrndsc : "";
                }

                // if (!_.isEmpty(obj.psprdoai)) {
                //     let description = await common.retrieveSpecificGenCodes(
                //         req,
                //         "YESORNO",
                //         obj.psprdoai
                //     );
                //     obj.psprdoaidsc = description.prgedesc ? description.prgedesc : "";
                // }

                return returnSuccess(200, obj, res);
            } else return returnError(req, 400, "NORECORDFOUND", res);
        }).catch(err => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
}

exports.create = async (req, res) => {
    //Validation
    const { errors, isValid } = validateRwprdpInput(req.body, 'A');
    if (!isValid) return returnError(req, 400, errors, res);

    const description1 = await common.retrieveSpecificGenCodes(
        req,
        "PRDCCR",
        req.body.psprdccr
    );

    if (!description1 || _.isEmpty(description1.prgedesc)) {
        return returnError(req, 400, { psprdccr: "INVALIDDATAVALUE" }, res);
    }

    const description2 = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        req.body.psprdcid
    );

    if (!description2 || _.isEmpty(description2.prgedesc)) {
        return returnError(req, 400, { psprdcid: "INVALIDDATAVALUE" }, res);
    }

    const description = await common.retrieveSpecificGenCodes(
        req,
        "PRDPMTD",
        req.body.psprdpmt
    );

    if (!description || _.isEmpty(description.prgedesc)) {
        return returnError(req, 400, { psprdpmt: "INVALIDDATAVALUE" }, res);
    }

    if (req.body.psprddrc) {
        const description3 = await common.retrieveSpecificGenCodes(
            req,
            "FREQ",
            req.body.psprddrc
        );

        if (!description3 || _.isEmpty(description3.prgedesc)) {
            return returnError(req, 400, { psprddrc: "INVALIDDATAVALUE" }, res);
        }
    }

    if (req.body.psprdexc) {
        const description4 = await common.retrieveSpecificGenCodes(
            req,
            "FREQ",
            req.body.psprdexc
        );

        if (!description4 || _.isEmpty(description4.prgedesc)) {
            return returnError(req, 400, { psprdexc: "INVALIDDATAVALUE" }, res);
        }
    }

    const description5 = await common.retrieveTrncde(
        req,

        req.body.psprdet1
    );

    if (!description5 || _.isEmpty(description5.pstrndsc)) {
        return returnError(req, 400, { psprdet1: "INVALIDDATAVALUE" }, res);
    }

    const description6 = await common.retrieveTrncde(
        req,

        req.body.psprdrt1
    );

    if (!description6 || _.isEmpty(description6.pstrndsc)) {
        return returnError(req, 400, { psprdrt1: "INVALIDDATAVALUE" }, res);
    }

    if (req.body.psprdet2) {
        const description7 = await common.retrieveTrncde(
            req,

            req.body.psprdet2
        );

        if (!description7 || _.isEmpty(description7.pstrndsc)) {
            return returnError(req, 400, { psprdet2: "INVALIDDATAVALUE" }, res);
        }
    }

    if (req.body.psprdet3) {
        const description8 = await common.retrieveTrncde(
            req,

            req.body.psprdet3
        );

        if (!description8 || _.isEmpty(description8.pstrndsc)) {
            return returnError(req, 400, { psprdet3: "INVALIDDATAVALUE" }, res);
        }
    }

    if (req.body.psprdet4) {
        const description9 = await common.retrieveTrncde(
            req,

            req.body.psprdet4
        );

        if (!description9 || _.isEmpty(description9.pstrndsc)) {
            return returnError(req, 400, { psprdet4: "INVALIDDATAVALUE" }, res);
        }
    }

    if (req.body.psprdrt2) {
        const description10 = await common.retrieveTrncde(
            req,

            req.body.psprdrt2
        );

        if (!description10 || _.isEmpty(description10.pstrndsc)) {
            return returnError(req, 400, { psprdrt2: "INVALIDDATAVALUE" }, res);
        }
    }


    // const description9 = await common.retrieveSpecificGenCodes(
    //     req,
    //     "YESORNO",
    //     req.body.psprdoai
    // );

    // if (!description9 || _.isEmpty(description9.prgedesc)) {
    //     return returnError(req, 400, { psprdoai: "INVALIDDATAVALUE" }, res);
    // }


    await psrwprdp.findOne({
        where: {
            psprdcde: req.body.psprdcde,
        }, raw: true
    }).then(found => {
        if (found) return returnError(req, 400, { psprdcde: "RECORDEXISTS" }, res);
        else {
            const new_found = {
                psprdcde: req.body.psprdcde,
                psprdccr: req.body.psprdccr,
                psprddsc: req.body.psprddsc,
                psprdlds: req.body.psprdlds,
                psprdefd: req.body.psprdefd,
                psprdexp: req.body.psprdexp ? req.body.psprdexp : null,
                psprddrc: req.body.psprdpmt != "INSTANT" ? req.body.psprddrc : '',
                psprddrv: req.body.psprdpmt != "INSTANT" ? req.body.psprddrv : 0,
                psprdaws: req.body.psprdaws,
                psprdfut: req.body.psprdfut,
                psprdcid: req.body.psprdcid ? req.body.psprdcid : "Y",
                psprdexc: req.body.psprdexc,
                psprdpmt: req.body.psprdpmt,
                psprdexv: req.body.psprdexv,
                psprdscp: req.body.psprdscp,
                psprdraa: req.body.psprdraa,
                psprdrfa: req.body.psprdrfa,
                psprddsp: req.body.psprddsp,
                psprdet1: req.body.psprdet1,
                psprdet2: req.body.psprdet2,
                psprdet3: req.body.psprdet3,
                psprdet4: req.body.psprdet4,
                psprdrt1: req.body.psprdrt1,
                psprdrt2: req.body.psprdrt2,
                // psprdoai: req.body.psprdoai ? req.body.psprdoai : "Y",
                crtuser: req.user.psusrunm
            }

            psrwprdp.create(new_found).then(data => {
                let created = data.get({ plain: true });
                common.writeMntLog('psrwprdp', null, null, created.psprdcde, 'A', req.user.psusrunm, "", created.psprdcde);
                return returnSuccessMessage(req, 200, "RECORDCREATED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        }
    });

}

exports.update = async (req, res) => {
    //Validation
    const { errors, isValid } = validateRwprdpInput(req.body, 'C');
    if (!isValid) return returnError(req, 400, errors, res);

    const psprdcde = req.body.psprdcde;

    const description1 = await common.retrieveSpecificGenCodes(
        req,
        "PRDCCR",
        req.body.psprdccr
    );

    if (!description1 || _.isEmpty(description1.prgedesc)) {
        return returnError(req, 400, { psprdccr: "INVALIDDATAVALUE" }, res);
    }

    const description2 = await common.retrieveSpecificGenCodes(
        req,
        "YESORNO",
        req.body.psprdcid
    );

    if (!description2 || _.isEmpty(description2.prgedesc)) {
        return returnError(req, 400, { psprdcid: "INVALIDDATAVALUE" }, res);
    }

    const description = await common.retrieveSpecificGenCodes(
        req,
        "PRDPMTD",
        req.body.psprdpmt
    );

    if (!description || _.isEmpty(description.prgedesc)) {
        return returnError(req, 400, { psprdpmt: "INVALIDDATAVALUE" }, res);
    }

    if (req.body.psprddrc) {
        const description3 = await common.retrieveSpecificGenCodes(
            req,
            "FREQ",
            req.body.psprddrc
        );

        if (!description3 || _.isEmpty(description3.prgedesc)) {
            return returnError(req, 400, { psprddrc: "INVALIDDATAVALUE" }, res);
        }
    }

    if (req.body.psprdexc) {
        const description4 = await common.retrieveSpecificGenCodes(
            req,
            "FREQ",
            req.body.psprdexc
        );

        if (!description4 || _.isEmpty(description4.prgedesc)) {
            return returnError(req, 400, { psprdexc: "INVALIDDATAVALUE" }, res);
        }
    }

    const description5 = await common.retrieveTrncde(
        req,

        req.body.psprdet1
    );

    if (!description5 || _.isEmpty(description5.pstrndsc)) {
        return returnError(req, 400, { psprdet1: "INVALIDDATAVALUE" }, res);
    }

    const description6 = await common.retrieveTrncde(
        req,

        req.body.psprdrt1
    );

    if (!description6 || _.isEmpty(description6.pstrndsc)) {
        return returnError(req, 400, { psprdrt1: "INVALIDDATAVALUE" }, res);
    }

    if (req.body.psprdet2) {
        const description7 = await common.retrieveTrncde(
            req,

            req.body.psprdet2
        );

        if (!description7 || _.isEmpty(description7.pstrndsc)) {
            return returnError(req, 400, { psprdet2: "INVALIDDATAVALUE" }, res);
        }
    }

    if (req.body.psprdet3) {
        const description9 = await common.retrieveTrncde(
            req,

            req.body.psprdet3
        );

        if (!description9 || _.isEmpty(description9.pstrndsc)) {
            return returnError(req, 400, { psprdet3: "INVALIDDATAVALUE" }, res);
        }
    }

    if (req.body.psprdet4) {
        const description10 = await common.retrieveTrncde(
            req,

            req.body.psprdet4
        );

        if (!description10 || _.isEmpty(description10.pstrndsc)) {
            return returnError(req, 400, { psprdet4: "INVALIDDATAVALUE" }, res);
        }
    }

    if (req.body.psprdrt2) {
        const description8 = await common.retrieveTrncde(
            req,

            req.body.psprdrt2
        );

        if (!description8 || _.isEmpty(description8.pstrndsc)) {
            return returnError(req, 400, { psprdrt2: "INVALIDDATAVALUE" }, res);
        }
    }



    // const description9 = await common.retrieveSpecificGenCodes(
    //     req,
    //     "YESORNO",
    //     req.body.psprdoai
    // );

    // if (!description9 || _.isEmpty(description9.prgedesc)) {
    //     return returnError(req, 400, { psprdoai: "INVALIDDATAVALUE" }, res);
    // }


    await psrwprdp.findOne({
        where: {
            psprdcde: psprdcde,
        }, raw: true, attributes: { exclude: ['mntuser', 'createdAt'] }
    }).then(found => {

        if (found) {
            if (isNaN(new Date(req.body.updatedAt)) || (new Date(found.updatedAt).getTime() !== new Date(req.body.updatedAt).getTime())) return returnError(req, 500, "RECORDOUTOFSYNC", res)

            req.body.mntuser = req.user.psusrunm;

            const new_found = {
                psprdccr: req.body.psprdccr,
                psprddsc: req.body.psprddsc,
                psprdlds: req.body.psprdlds,
                psprdefd: req.body.psprdefd,
                psprdexp: req.body.psprdexp ? req.body.psprdexp : null,
                psprddrc: req.body.psprdpmt != "INSTANT" ? req.body.psprddrc : '',
                psprddrv: req.body.psprdpmt != "INSTANT" ? req.body.psprddrv : 0,
                psprdaws: req.body.psprdaws,
                psprdfut: req.body.psprdfut,
                psprdcid: req.body.psprdcid,
                psprdexc: req.body.psprdexc,
                psprdpmt: req.body.psprdpmt,
                psprdexv: req.body.psprdexv,
                psprdscp: req.body.psprdscp,
                psprdraa: req.body.psprdraa,
                psprdrfa: req.body.psprdrfa,
                psprddsp: req.body.psprddsp,
                psprdet1: req.body.psprdet1,
                psprdet2: req.body.psprdet2,
                psprdet3: req.body.psprdet3,
                psprdet4: req.body.psprdet4,
                psprdrt1: req.body.psprdrt1,
                psprdrt2: req.body.psprdrt2,
                // psprdoai: req.body.psprdoai,
                mntuser: req.user.psusrunm
            }

            psrwprdp.update(new_found,
                {
                    where: {
                        id: found.id
                    }, returning: true, plain: true
                }).then(async () => {
                    common.writeMntLog('psrwprdp', found, await psrwprdp.findByPk(found.id, { raw: true }), found.psprdcde, 'C', req.user.psusrunm);
                    return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
                }).catch(err => {
                    return returnError(req, 500, "UNEXPECTEDERROR", res);
                });
        } else return returnError(req, 400, { psprdcde: "NORECORDFOUND" }, res);
    });
}

exports.delete = (req, res) => {
    const id = req.body.id;
    psrwprdp.findOne({
        where: {
            id: id
        }, raw: true
    }).then(found => {
        if (found) {
            psrwprdp.destroy({
                where: { id: found.id }
            }).then(() => {
                common.writeMntLog('psrwprdp', null, null, found.psprdcde, 'D', req.user.psusrunm, "", found.psprdcde);
                return returnSuccessMessage(req, 200, "RECORDDELETED", res);
            }).catch(err => {
                console.log(err);
                return returnError(req, 500, "UNEXPECTEDERROR", res);
            });
        } else return returnError(req, 400, { id: "NORECORDFOUND" }, res);
    }).catch(err => {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    });
}
