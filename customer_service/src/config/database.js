const { Sequelize } = require("sequelize");
const config = require("./index");

const sequelize = new Sequelize(config.database);

module.exports = sequelize;
