const Sequelize = require('sequelize');
const env = process.env.NODE_ENV || 'development';
const config = require(__dirname + '/../config/config.json')[env];
const db = {}
let sequelize;

sequelize = new Sequelize(config.database, process.env.DB_USERNAME, process.env.DB_PASSWORD, {
  host: config.host,
  dialect: config.dialect
});

db.sequelize = sequelize
db.Sequelize = Sequelize

module.exports = db