const sequelize = require("../config/database");
const createMobile = require("./Mobile");

const Mobile = createMobile(sequelize);

module.exports = {
  sequelize,
  Mobile
};
