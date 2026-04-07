const sequelize = require("../config/database");
const createLaptop = require("./Laptop");

const Laptop = createLaptop(sequelize);

module.exports = {
  sequelize,
  Laptop
};
