const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Cart",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      status: {
        type: DataTypes.STRING,
        defaultValue: "ACTIVE"
      }
    },
    {
      tableName: "carts"
    }
  );
