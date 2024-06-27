const express = require('express');
const bodyParser = require('body-parser');
const passport = require('passport');
const rateLimit = require("express-rate-limit");
const cors = require('cors');
const morgan = require("morgan");
const common = require("./common/common");
const path = require("path");
const fs = require("fs");
const moment = require("moment");

const router = express.Router();
// ------------  ROUTE DEFINE ----------------- //
// Main Routes
const prgencde = require('./routes/prgencde');
const prgentyp = require('./routes/prgentyp');
const prfuncde = require('./routes/prfuncde');
const prfunacs = require('./routes/prfunacs');
const pssysann = require("./routes/pssysann");
const psusrprf = require("./routes/psusrprf");
const prnotimg = require("./routes/prnotimg");
// const prnotipf = require("./routes/prnotipf");
const prnotmda = require("./routes/prnotmda");
const prnotdev = require("./routes/prnotdev");
const dashboard = require("./routes/dashboard");
const psmbrprf = require("./routes/psmbrprf");
const psotppar = require("./routes/psotppar");
const psbnrimg = require("./routes/psbnrimg");
const prrpttmp = require("./routes/prrpttmp");
const telematic = require("./routes/telematic");
const psvchtag = require("./routes/psvchtag");
const pscommas = require("./routes/pscommas");
const pscontpf = require("./routes/pscontpf");
const pswebmas = require("./routes/pswebmas");
const pspripar = require("./routes/pspripar");
const psitmpar = require("./routes/psitmpar");
const psnotipf = require("./routes/psnotipf");
const prnottrc = require("./routes/prnottrc");
const psnotmda = require("./routes/psnotmda");
const psnotsgp = require("./routes/psnotsgp");
const psmbrveh = require("./routes/psmbrveh");
const chatbot = require("./routes/chatbot");
const psnotgrp = require("./routes/psnotgrp");
const psnotgrd = require("./routes/psnotgrd");
const psntspar = require("./routes/psntspar");
const psmbrnts = require("./routes/psmbrnts");
const psvehpar = require("./routes/psvehpar");
const pschnpar = require("./routes/pschnpar");
const pschnncp = require("./routes/pschnncp");
const psrwprdp = require("./routes/psrwprdp");
const psrwprcp = require("./routes/psrwprcp");
const pstblmas = require('./routes/pstblmas');
const pssyspar = require('./routes/pssyspar');
const psrwdstp = require("./routes/psrwdstp");
const pscmkpar = require("./routes/pscmkpar");
const pstrnscd = require("./routes/pstrnscd");
const psrwdacn = require("./routes/psrwdacn");
const psrwdmbr = require("./routes/psrwdmbr");
const psrwdpfl = require("./routes/psrwdpfl");
const psrwdpol = require("./routes/psrwdpol");
const psrwdtrx = require("./routes/psrwdtrx");
const pscmkrqt = require("./routes/pscmkrqt");
const prawrkgrp = require("./routes/prawrkgrp");
const pstiepar = require("./routes/pstiepar");
const psafbpar = require("./routes/psafbpar");
const datamart = require("./routes/datamart");
const journey = require('./routes/journey');
const rewardsDashboard = require("./routes/rewardsDashboard");
const omnisendReport = require("./routes/omnisendReport");
const vehicle = require("./routes/vehicle");
const psemldtl = require("./routes/psemldtl");
const psmbrrwd = require("./routes/psmbrrwd");
const psmbrbac = require("./routes/psmbrbac");
const pswtcmap = require("./routes/pswtcmap");
const pswthprm = require("./routes/pswthprm");
const pscontus = require("./routes/pscontus");
const rsa = require("./routes/rsa");
const psmbrpms = require('./routes/psmbrpms');
const claim = require("./routes/claim");
const rewards = require("./routes/rewards");
const psrwvchr = require("./routes/psrwvchr");
const pspshpar = require("./routes/pspshpar");
const account = require("./routes/account");
const pstrnsrm = require("./routes/pstrnsrm");
const amla = require("./routes/amla");
const attachment = require("./routes/attachment");
const driver = require("./routes/driver");
const psmbrstp = require("./routes/psmbrstp");
const psrwdcrp = require("./routes/psrwdcrp");
const cashout = require('./routes/cashout');
const bank = require('./routes/bank');
const payment = require('./routes/payment');

// MISC Routes
const document = require('./routes/document');
const report = require("./routes/report");
const mntlog = require('./routes/mntlog');
const backup = require('./routes/backup');
const pssysjob = require('./routes/pssysjob');
const prpwdpol = require('./routes/prpwdpol');
const ddl = require("./routes/ddl");
const version = require('./routes/version');
const test = require('./routes/test');
const otp = require('./routes/otp');
const sns = require('./routes/notification');
const patching = require('./routes/patching');

const app = express();
const allowedURL = process.env.CORS_URL.split(',');

app.use(cors({
    credentials: true,
    exposedHeaders: ['Content-Disposition'],
    //origin: ['https://web-limau.33digitec.xyz', 'http://localhost:3001', 'http://localhost:3000']
    origin: allowedURL
}));

// For AWS Usage
app.use(function (req, res, next) {
    if (req.get('x-amz-sns-message-type')) {
        req.headers['content-type'] = 'application/json';
    }
    next();
});

app.use(bodyParser.json({ limit: "1000mb" }));
app.use(bodyParser.urlencoded({ limit: "1000mb", extended: true }));
// Logging
var accessLogStream = fs.createWriteStream(path.join(__dirname, '/logs/access.log'), { flags: 'a' })
morgan.token('date', function () {
    return moment().format("DD-MM-YYYY, h:mm:ss a");
});

app.use(morgan('[:date] :method :url :status :res[content-length] - :response-time ms', { stream: accessLogStream }));
app.use(morgan(':method :url :status :res[content-length] - :response-time ms'));

// ------------- Passport Middleware -------------- //
app.use(passport.initialize());

// ---------- Passport Configuration --------------//
require('./config/passport')(passport);
// Use Routes
// Main Routes  
app.use('/api/prgencde', prgencde);
app.use('/api/prgentyp', prgentyp);
app.use('/api/prfuncde', prfuncde);
app.use('/api/prfunacs', prfunacs);
app.use('/api/pssysann', pssysann);
app.use('/api/psusrprf', psusrprf);
// app.use('/api/prnotipf', prnotipf);
app.use('/api/prnotimg', prnotimg);
app.use('/api/prnotmda', prnotmda);
app.use('/api/prnotdev', prnotdev);
app.use('/api/dashboard', dashboard);
app.use('/api/psmbrprf', psmbrprf);
app.use('/api/psotppar', psotppar);
app.use('/api/psbnrimg', psbnrimg);
app.use('/api/prrpttmp', prrpttmp);
app.use('/api/telematic', telematic);
app.use('/api/psvchtag', psvchtag);
app.use('/api/pscommas', pscommas);
app.use('/api/pscontpf', pscontpf);
app.use('/api/pswebmas', pswebmas);
app.use('/api/pspripar', pspripar);
app.use('/api/psitmpar', psitmpar);
app.use('/api/psnotipf', psnotipf);
app.use('/api/prnottrc', prnottrc);
app.use('/api/psnotmda', psnotmda);
app.use('/api/psnotsgp', psnotsgp);
app.use('/api/psmbrveh', psmbrveh);
app.use('/api/chatbot', chatbot);
app.use('/api/psnotgrp', psnotgrp);
app.use('/api/psnotgrd', psnotgrd);
app.use('/api/psntspar', psntspar);
app.use('/api/psmbrnts', psmbrnts);
app.use('/api/psvehpar', psvehpar);
app.use('/api/pschnpar', pschnpar);
app.use('/api/pschnncp', pschnncp);
app.use('/api/psrwprdp', psrwprdp);
app.use('/api/psrwprcp', psrwprcp);
app.use('/api/pstblmas', pstblmas);
app.use('/api/pssyspar', pssyspar);
app.use('/api/psrwdstp', psrwdstp);
app.use('/api/pscmkpar', pscmkpar);
app.use('/api/pstrnscd', pstrnscd);
app.use('/api/psrwdacn', psrwdacn);
app.use('/api/psrwdmbr', psrwdmbr);
app.use('/api/pscontus', pscontus);
app.use('/api/psrwdpfl', psrwdpfl);
app.use('/api/psrwdpol', psrwdpol);
app.use('/api/psrwdtrx', psrwdtrx);
app.use('/api/pscmkrqt', pscmkrqt);
app.use('/api/prawrkgrp', prawrkgrp);
app.use('/api/pstiepar', pstiepar);
app.use('/api/psafbpar', psafbpar);
app.use('/api/datamart', datamart);
app.use('/api/journey', journey);
app.use('/api/rewardsDashboard', rewardsDashboard);
app.use('/api/omnisendReport', omnisendReport);
app.use('/api/vehicle', vehicle);
app.use('/api/psemldtl', psemldtl);
app.use('/api/psmbrrwd', psmbrrwd);
app.use('/api/psmbrbac', psmbrbac);
app.use('/api/pswtcmap', pswtcmap);
app.use('/api/pswthprm', pswthprm);
app.use('/api/rsa', rsa);
app.use('/api/psmbrpms', psmbrpms);
app.use('/api/claim', claim);
app.use('/api/rewards', rewards);
app.use('/api/psrwvchr', psrwvchr);
app.use('/api/pspshpar', pspshpar);
app.use('/api/account', account);
app.use('/api/pstrnsrm', pstrnsrm);
app.use('/api/amla', amla);
app.use('/api/attachment', attachment);
app.use('/api/driver', driver);
app.use('/api/psmbrstp', psmbrstp);
app.use('/api/psrwdcrp', psrwdcrp);
app.use('/api/cashout', cashout);
app.use('/api/bank', bank);
app.use('/api/payment', payment);

// MISC Routes
app.use('/api/document', document);
app.use('/api/report', report);
app.use('/api/ddl', ddl);
app.use('/api/backup', backup);
app.use('/api/pssysjob', pssysjob);
app.use('/api/prpwdpol', prpwdpol);
app.use('/api/mntlog', mntlog);
app.use('/api/version', version);
app.use('/api/test', test);
app.use('/api/otp', otp);
app.use('/api/notification', sns);
app.use('/api/patching', patching);

app.use(function (req, res, next) {
    res.status(404).send("APINOTFOUND");
})

process.on('uncaughtException', async error => {
    console.log("Uncaught", error);
    await common.logging("ERROR", "[" + moment().format("DD-MM-YYYY, h:mm:ss a") + "]" + error ? error.original ? JSON.stringify(error.original) : JSON.stringify(error) : "" + "\n").catch(err => {
        console.log("Logging Error", err);
    });
    throw (error);
})

process.on('unhandledRejection', async error => {
    console.log("Unhandled", error);
    await common.logging("ERROR", "[" + moment().format("DD-MM-YYYY, h:mm:ss a") + "]" + error ? error.original ? JSON.stringify(error.original) : JSON.stringify(error) : "" + "\n").catch(err => {
        console.log("Logging Error", err);
    });
    throw (error);
})

app.disable('etag');
const db = require("./models");
db.sequelize.sync();

// SECURITY //
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});

app.use(limiter);

// -- Cron Definition -- //
// const backupJob = require("./cron/backup-job");
const goOmniSendJob = require("./cron/goomnisend-job");
const weatherJob = require("./cron/weather-job");
const goRewardsJob = require("./cron/rewards-job");
const telematicJob = require("./cron/telematic-job");

// -- Cron Execution -- //
goOmniSendJob.sendNotification();
weatherJob.weatherForecast();
goRewardsJob.calculateRewardsProfiling();
weatherJob.maintainWeatherSchedule();
// telematicJob.downloadDailyReports();
// telematicJob.unzipDailyReports();
telematicJob.processDailyReport();
goRewardsJob.patch_policy_information();
goRewardsJob.housekeep_member_step();

// Socket
const port = process.env.PORT || 8080;

console.log('===Server Start===')
app.listen(port, () => console.log(`Server running on Port ${port}`));