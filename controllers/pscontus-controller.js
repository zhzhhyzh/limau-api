// Import
const db = require("../models");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const _ = require("lodash");
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
// const createCsvWriter = require("csv-writer").createObjectCsvWriter;
const path = require('path');
const { createObjectCsvStringifier } = require('csv-writer');
const config = require('../constant/generalConfig');
// Table File
const pscontus = db.pscontus;
const RPTPath = config.reportPath;
const prrpthis = db.prrpthis;


// Common Function
const Op = db.Sequelize.Op;
const returnError = require('../common/error');
const returnSuccess = require('../common/success');
const returnSuccessMessage = require('../common/successMessage');
const common = require('../common/common');

// Input Validation
const validateContusInput = require('../validation/pscontus-validation');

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

                { psconnam: { [Op.like]: '%' + req.query.search + '%' } },
                { psconnam: req.query.search },
                { psconeml: { [Op.like]: '%' + req.query.search + '%' } },
                { psconeml: req.query.search },
                { psconphn: { [Op.like]: '%' + req.query.search + '%' } },
                { psconphn: req.query.search },

            ]
        }
    }

    if (req.query.psinqtyp && !_.isEmpty(req.query.psinqtyp)) {
        option.psinqtyp = req.query.psinqtyp;
    }

    if (!_.isEmpty(req.query.from_date)) {
        let from = new Date(req.query.from_date);
        from.setHours(0, 0, 0, 0);
        if (!_.isEmpty(req.query.to_date)) {
            let to = new Date(req.query.to_date);
            to.setHours(23, 59, 59, 999);
            option.psinqdat = {
                [Op.and]: [
                    { [Op.gte]: from },
                    { [Op.lte]: to }
                ]
            }
        } else {
            option.psinqdat = {
                [Op.gte]: from
            }
        }
    }

    if (!_.isEmpty(req.query.to_date) && _.isEmpty(req.query.from_date)) {
        let to = new Date(req.query.to_date);
        to.setHours(23, 59, 59, 999);
        option.psinqdat = {
            [Op.lte]: to
        }
    }



    const { count, rows } = await pscontus.findAndCountAll({
        limit: parseInt(limit),
        offset: from,
        order: [['psconuid', 'ASC']],
        where: option,
        raw: true, attributes: [['psconuid', 'id'], 'psconuid', 'psinqdat', 'psinqtyp', 'psconnam', 'psconeml', 'psconphn', 'psconloc', 'psconveh']
    });

    let newRows = [];
    for (var i = 0; i < rows.length; i++) {
        let obj = rows[i];
        if (!_.isEmpty(obj.psinqtyp)) {
            let description = await common.retrieveSpecificGenCodes(
                req,
                "WEBINQTYPE",
                obj.psinqtyp
            );
            obj.psinqtypdsc = description.prgedesc ? description.prgedesc : "";
        }

        if (!_.isEmpty(obj.psconloc)) {
            let description = await common.retrieveSpecificGenCodes(
                req,
                "STATE",
                obj.psconloc
            );
            obj.psconlocdsc = description.prgedesc ? description.prgedesc : "";
        }
        newRows.push(obj);
    }

    // if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'pscontus', key: ['pspricde'] } }, res);
    // This is children File, Children file is 2 key. Pricing Plan Code + Pricing Plan Item Code
    if (count > 0) return returnSuccess(200, { total: count, data: newRows, extra: { file: 'pscontus', key: ['psconuid'] } }, res);
    else return returnSuccess(200, { total: 0, data: [] }, res);
}

exports.findOne = async (req, res) => {
    if (!req.query.id) return returnError(req, 500, "RECORDIDISREQUIRED", res);
    else {
        await pscontus.findOne({
            where: {
                psconuid: req.query.id
            }, raw: true
        }).then(async priceCode => {
            if (priceCode) {
                return returnSuccess(200, priceCode, res);
            } else return returnError(req, 500, 'NORECORDFOUND', res);
        }).catch(err => {
            console.log(err);
            return returnError(req, 500, "UNEXPECTEDERROR", res);
        });
    }
}

exports.create = async (req, res) => {
    try {
        // Validation
        const { errors, isValid } = validateContusInput(req.body, 'A');
        if (!isValid) return returnError(req, 400, errors, res);


        let description = await common.retrieveSpecificGenCodes(req, 'WEBINQTYPE', req.body.psinqtyp);
        if (!description || _.isEmpty(description.prgedesc)) return returnError(req, 400, { psinqtyp: "INVALIDDATAVALUE" }, res);
        if (req.body.psconloc) {
            const description1 = await common.retrieveSpecificGenCodes(
                req,
                "STATE",
                req.body.psconloc
            );

            if (!description1 || _.isEmpty(description1.prgedesc)) {
                return returnError(req, 400, { psconloc: "INVALIDDATAVALUE" }, res);
            }

        }
        const newItem = {
            psconuid: uuidv4(),
            psinqtyp: req.body.psinqtyp,
            psinqdat: req.body.psinqdat ? req.body.psinqdat : new Date(),
            psconnam: req.body.psconnam,
            psconeml: req.body.psconeml,
            psconphn: req.body.psconphn,
            psconloc: req.body.psconloc,
            psconveh: req.body.psconveh,
            psconmsg: req.body.psconmsg,
            psconrmk: req.body.psconrmk,
            psresdat: req.body.psresdat ? req.body.psresdat : null,
            crtuser: req.user.psusrunm,
            mntuser: req.user.psusrunm
        };

        await pscontus.create(newItem);
        common.writeMntLog('pscontus', null, null, newItem.psconuid, 'A', req.user.psusrunm, "", newItem.psconuid);
        return returnSuccessMessage(req, 200, "RECORDCREATED", res);

    } catch (err) {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    }
};

exports.update = async (req, res) => {
    try {
        //Validation
        const { errors, isValid } = validateContusInput(req.body, 'C');
        if (!isValid) return returnError(req, 400, errors, res);

        const id = req.body.psconuid;
        let description = await common.retrieveSpecificGenCodes(req, 'WEBINQTYPE', req.body.psinqtyp);
        if (!description || _.isEmpty(description.prgedesc)) return returnError(req, 400, { psinqtyp: "INVALIDDATAVALUE" }, res);

        if (req.body.psconloc) {
            const description1 = await common.retrieveSpecificGenCodes(
                req,
                "STATE",
                req.body.psconloc
            );

            if (!description1 || _.isEmpty(description1.prgedesc)) {
                return returnError(req, 400, { psconloc: "INVALIDDATAVALUE" }, res);
            }

        }
        const startUpdate = await pscontus.findOne({
            where: { psconuid: id },
            raw: true, attributes: { exclude: ['mntuser', 'crtuser'] }
        });

        if (startUpdate) {
            if (isNaN(new Date(req.body.updatedAt)) || (new Date(startUpdate.updatedAt).getTime() !== new Date(req.body.updatedAt).getTime())) return returnError(req, 500, "RECORDOUTOFSYNC", res)

            const new_update = {

                psinqdat: req.body.psinqdat,
                psconnam: req.body.psconnam,
                psconeml: req.body.psconeml,
                psconphn: req.body.psconphn,
                psconloc: req.body.psconloc,
                psconveh: req.body.psconveh,
                psconmsg: req.body.psconmsg,
                psconrmk: req.body.psconrmk,
                psresdat: req.body.psresdat ? req.body.psresdat : null,
                mntuser: req.user.psusrunm
            };

            await pscontus.update(new_update, {
                where: { id: startUpdate.id }
            });

            common.writeMntLog(
                'pscontus',
                startUpdate,
                await pscontus.findByPk(startUpdate.id, { raw: true }),
                startUpdate.psconuid,
                'C',
                req.user.psusrunm
            );
            return returnSuccessMessage(req, 200, "RECORDUPDATED", res);
        } else {
            return returnError(req, 500, "NORECORDFOUND", res);
        }
    } catch (err) {
        console.log(err);
        return returnError(req, 500, "UNEXPECTEDERROR", res);
    }
};


exports.generate = async (req, res) => {
    try {
        let type = req.body.type ? req.body.type : "L";
        let format = "CSV";

        let from = req.body.from;
        let to = req.body.to;
        let psemlsts = req.body.psemlsts;
        let search = req.body.search;
        // let year = req.body.year ? req.body.year : new Date().getFullYear();
        // let month = req.body.month;

        if (_.isEmpty(type))
            return returnError(req, 500, "REPORTTYPEISREQUIRED", res);

        let rows = [];
        let start_date = new Date();
        let end_date = new Date();
        if (type == "R") {
            if (from && !_.isEmpty("" + from)) {
                start_date = new Date(from);
                start_date.setHours(0, 0, 0, 0);

                if (to && !_.isEmpty("" + to)) {
                    let end_date = new Date(to);
                    end_date.setHours(23, 59, 59, 999);
                } else end_date = false;
            } else {
                if (to && !_.isEmpty("" + to)) {
                    start_date = false;
                    end_date = new Date(to);
                    end_date.setHours(23, 59, 59, 999);
                } else {
                    return returnError(req, 500, "DATERANGEISREQUIRED", res);
                }
            }
        } else if (type == "L") {
            start_date = false;
            end_date = new Date();
            end_date.setHours(23, 59, 59, 999);
        }
        const psinqtyp = req.body.psinqtyp;

        let option = {};
        if (!_.isEmpty(search)) {
            option[Op.or] = [
                { psconnam: { [Op.like]: `%${search}%` } },
                { psconeml: { [Op.like]: `%${search}%` } },
                { psconphn: { [Op.like]: `%${search}%` } },
            ];
        }

        if (!_.isEmpty(psinqtyp)) {
            option.psinqtyp = psinqtyp;
        }

        if (!_.isEmpty(from)) {
            const fromDate = new Date(from);
            const toDate = !_.isEmpty(to) ? new Date(to) : new Date();
            toDate.setHours(23, 59, 59, 999);

            option.psinqdat = {
                [Op.and]: [
                    { [Op.gte]: fromDate },
                    { [Op.lte]: toDate },
                ],
            };
        }

        rows = await pscontus.findAll({
            where: option,
            raw: true,
            order: [['createdAt', 'asc']],
            attributes: ['psconnam', 'psconuid', 'psinqtyp', 'psinqdat', 'psconeml', 'psconloc', 'psconphn', 'psconveh', 'psconmsg'],
        });

        let newRows = [];
        for (var i = 0; i < rows.length; i++) {
            let record = rows[i];

            if (!_.isEmpty(record.psinqtyp)) {
                const description = await common.retrieveSpecificGenCodes(req, "WEBINQTYPE", record.psinqtyp);
                record.psinqtypdsc = description.prgedesc || "";
            }
            if (!_.isEmpty(record.psconloc)) {
                const description = await common.retrieveSpecificGenCodes(req, "STATE", record.psconloc);
                record.psconlocdsc = description.prgedesc || "";
            }
            record.psinqdat = await formatDateTime(record.psinqdat);




            newRows.push(record);
        }



        const header = [
            { id: 'psinqdat', title: 'Inquiry Date' },
            { id: 'psconnam', title: 'Name' },
            { id: 'psconeml', title: 'Email Address' },
            { id: 'psconphn', title: 'HP No.' },
            { id: 'psinqtypdsc', title: 'Inquiry Type' },
            { id: 'psconlocdsc', title: 'Location' },
            { id: 'psconveh', title: 'Vehicle No.' },
        ];

        // const csvStringifier = createObjectCsvStringifier({ header, alwaysQuote: true });
        // const csvData = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(formattedRows);

        // const filename = `${uuidv4()}.csv`;
        // const filePath = path.join(RPTPath, filename);

        // fs.writeFileSync(filePath, csvData);

        // res.setHeader('Content-Disposition', `attachment; filename=${filename}`);
        // res.setHeader('Content-Type', 'text/csv');
        // res.download(filePath, filename, (err) => {
        //     if (err) {
        //         console.error('Error while downloading file:', err);
        //         return returnError(req, 500, 'Error when downloading report', res);
        //     }
        //     fs.unlinkSync(filePath);
        // });
        let filename = "";
        // if (!start_date || _.isNaN(start_date.getTime())) start_date = new Date();
        // if (!end_date || _.isNaN(end_date.getTime())) end_date = new Date();

        let dd_start = "";
        let mm_start = "";
        let yy_start = "";
        let dd_end = "";
        let mm_end = "";
        let yy_end = "";
        if (type === "R") {
            dd_start = start_date.getDate();
            mm_start = start_date.getMonth() + 1;
            yy_start = start_date.getFullYear().toString().substring(-2);
            dd_end = end_date.getDate();
            mm_end = end_date.getMonth() + 1;
            yy_end = end_date.getFullYear().toString().substring(-2);
            // let month_desc = await formatMonth(parseInt(month) - 1, "S");

            filename =
                "Rewards Report" +
                "-" +
                yy_start +
                _.padStart(mm_start, "2", "0") +
                _.padStart(dd_start, "2", "0") +
                "-" +
                yy_end +
                _.padStart(mm_end, "2", "0") +
                _.padStart(dd_end, "2", "0");
        } else {
            filename = "Rewards Report";
        }
        let end = "";
        if (format == "CSV") end = ".csv";
        else end = ".pdf";

        let running_number = 1;
        let dup_check = await prrpthis.findOne({
            where: {
                prrptnme: filename + "-" + running_number + end,
            },
            raw: true,
        });
        while (dup_check) {
            running_number++;
            dup_check = await prrpthis.findOne({
                where: {
                    prrptnme: filename + "-" + running_number + end,
                },
                raw: true,
            });
        }
        filename = filename + "-" + running_number + end;
        let rpthis = "";
        // // Write to Report Table
        await prrpthis
            .create({
                prrptnme: filename,
                prrpttyp: "EMLDTL",
                prrptgdt: new Date(),
                prrptsts: "P",
                prrptusr: req.user.psusrunm,
            })
            .then((data) => {
                rpthis = data.get({ plain: true });
            });
        let date = "";
        if (type == "M") date = await formatMonth(parseInt(month) - 1, "F");
        else if (type == "Y") date = year;
        else if (type == "R")
            date =
                yy_start +
                "/" +
                _.padStart(mm_start, "2", "0") +
                "/" +
                _.padStart(dd_start, "2", "0") +
                " - " +
                yy_end +
                "/" +
                _.padStart(mm_end, "2", "0") +
                "/" +
                _.padStart(dd_end, "2", "0");

        common
            .writeReport(
                req,
                header,
                newRows,
                rpthis,
                filename,
                type,
                date,
                format,
                req.body.htmlCode
            )
            .catch((err) => {
                console.log(err);
            });

        return returnSuccess(200, { filename }, res);
    } catch (err) {
        console.error(err);
        return returnError(req, 500, "Error when generating report", res);
    }
};

async function formatDateTime(value) {
    return new Promise((resolve, reject) => {
        try {
            let date = new Date(value);
            if (date && !isNaN(date.getTime())) {
                let day = date.getUTCDate().toString().padStart(2, '0');
                let month = (date.getUTCMonth() + 1).toString().padStart(2, '0'); // Months are zero-indexed
                let year = date.getUTCFullYear();
                return resolve(`${day}/${month}/${year}`);
            } else {
                return resolve("");
            }
        } catch (err) {
            return resolve(value);
        }
    });
}



