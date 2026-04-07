const sequelize = require("../config/database");
const createClothes = require("./Clothes");

const Clothes = createClothes(sequelize);

module.exports = {
  sequelize,
  Clothes
};
