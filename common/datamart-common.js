const db = require("../models");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");

// Model
const igcifmas = db.igcifmas;
const igpolmas = db.igpolmas;
const igpolver = db.igpolver;
const igvehmas = db.igvehmas;
const igquomas = db.igquomas;
const igtrnmas = db.igtrnmas;
const igpolrel = db.igpolrel;
const roudmlog = db.roudmlog;

// Common
const Op = db.Sequelize.Op;
const common = require('../common/common');

async function createOrUpdateIgCifmas(input, type, id, t) {
  return new Promise(async (resolve, reject) => {
    if (type === "A") {
      await igcifmas.create(input, {
        transaction: t
      }).then((data) => {
        return resolve(true);
      }).catch(async (err) => {
        console.log("Create igcifmas error: ", err);
        return reject(err);
      });
    } else {
      await igcifmas.update(input, {
        where: {
          igcfuuid: id
        }, transaction: t
      }).then(() => {
        return resolve(true);
      }).catch(err => {
        console.log("Update igcifmas error: ", err);
        return reject(err);
      });
    }
  });
}

async function createOrUpdateIgPolmas(input, type, id, t) {
  return new Promise(async (resolve, reject) => {
    if (type === "A") {
      await igpolmas.create(input, {
        transaction: t
      }).then((data) => {
        return resolve(true);
      }).catch(async (err) => {
        console.log("Create igpolmas error: ", err);
        return reject(err);
      });
    } else {
      await igpolmas.update(input, {
        where: {
          igpluuid: id
        }, transaction: t
      }).then(() => {
        return resolve(true);
      }).catch(err => {
        console.log("Update igpolmas error: ", err);
        return reject(err);
      });
    }
  });
}

async function createOrUpdateIgPolver(input, type, id, t) {
  return new Promise(async (resolve, reject) => {
    if (type === "A") {
      await igpolver.create(input, {
        transaction: t
      }).then((data) => {
        return resolve(true);
      }).catch(async (err) => {
        console.log("Create igpolver error: ", err);
        return reject(err);
      });
    } else {
      await igpolver.update(input, {
        where: {
          igpovrid: id
        }, transaction: t
      }).then(() => {
        return resolve(true);
      }).catch(err => {
        console.log("Update igpolver error: ", err);
        return reject(err);
      });
    }
  });
}

async function createOrUpdateIgQuomas(input, type, id, t) {
  return new Promise(async (resolve, reject) => {
    if (type === "A") {
      await igquomas.create(input, {
        transaction: t
      }).then((data) => {
        return resolve(true);
      }).catch(async (err) => {
        console.log("Create igquomas error: ", err);
        return reject(err);
      });
    } else {
      await igquomas.update(input, {
        where: {
          igquouid: id
        }, transaction: t
      }).then(() => {
        return resolve(true);
      }).catch(err => {
        console.log("Update igquomas error: ", err);
        return reject(err);
      });
    }
  });
}

async function createOrUpdateIgTrnmas(input, type, id, t) {
  return new Promise(async (resolve, reject) => {
    if (type === "A") {
      await igtrnmas.create(input, {
        transaction: t
      }).then((data) => {
        return resolve(true);
      }).catch(async (err) => {
        console.log("Create igtrnmas error: ", err);
        return reject(err);
      });
    } else {
      await igtrnmas.update(input, {
        where: {
          igtrnuid: id
        }, transaction: t
      }).then(() => {
        return resolve(true);
      }).catch(err => {
        console.log("Update igtrnmas error: ", err);
        return reject(err);
      });
    }
  });
}

async function createOrUpdateIgVehmas(input, type, id, t) {
  return new Promise(async (resolve, reject) => {
    if (type === "A") {
      await igvehmas.create(input, {
        transaction: t
      }).then((data) => {
        return resolve(true);
      }).catch(async (err) => {
        console.log("Create igvehmas error: ", err);
        return reject(err);
      });
    } else {
      await igvehmas.update(input, {
        where: {
          igpluuid: id
        }, transaction: t
      }).then(() => {
        return resolve(true);
      }).catch(err => {
        console.log("Update igvehmas error: ", err);
        return reject(err);
      });
    }
  });
}

async function createOrUpdateIgPolrel(input, type, id, t) {
  return new Promise(async (resolve, reject) => {
    if (type === "A") {
      await igpolrel.create(input, {
        transaction: t
      }).then((data) => {
        return resolve(true);
      }).catch(async (err) => {
        console.log("Create igpolrel error: ", err);
        return reject(err);
      });
    } else {
      await igpolrel.update(input, {
        where: {
          igpluuid: id
        }, transaction: t
      }).then(() => {
        return resolve(true);
      }).catch(err => {
        console.log("Update igpolrel error: ", err);
        return reject(err);
      });
    }
  });
}

async function writeDMLog(hostname, url, caller, errCde, errDesc, inbody, outbody) {
  return new Promise(async (resolve, reject) => {
    let ref = uuidv4();
    try {
      let errorMessage = "";
      if (errDesc.message) {
        errorMessage = errDesc.message;
      } else if (errDesc && !_.isEmpty('' + errDesc)) {
        errorMessage = JSON.stringify(errDesc);
      }

      roudmlog
        .create({
          dmlogref: ref,
          // dmapidom: hostname,
          dmapinam: url,
          dmerrcde: errCde,
          dmerrdsc: errorMessage,
          dmloginc: inbody && !_.isEmpty(inbody) ? JSON.stringify(inbody) : "",
          dmlogout: outbody && !_.isEmpty(outbody) ? JSON.stringify(outbody) : "",
          dmcaller: caller && !_.isEmpty(caller) ? caller : "",
        })
        .then(() => {
          return resolve(ref);
        })
        .catch(async (err) => {
          console.log("Write Data Mart Log Error", err);
          await common.logging("ERR", err);
          return reject(err);
        });
    } catch (err) {
      return reject(err);
    }
  });
}

module.exports = {
  createOrUpdateIgCifmas,
  createOrUpdateIgPolmas,
  createOrUpdateIgPolver,
  createOrUpdateIgQuomas,
  createOrUpdateIgTrnmas,
  createOrUpdateIgVehmas,
  createOrUpdateIgPolrel,
  writeDMLog,
};
