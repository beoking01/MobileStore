const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Mobile",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      brand: {
        type: DataTypes.STRING,
        allowNull: false
      },
      price: {
        type: DataTypes.FLOAT,
        allowNull: false
      },
      stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      specs: {
        type: DataTypes.TEXT,
        allowNull: false
      }
    },
    {
      tableName: "mobiles"
    }
  );
