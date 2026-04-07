const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "ItemAudit",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      itemType: {
        type: DataTypes.STRING,
        allowNull: false
      },
      itemId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      action: {
        type: DataTypes.STRING,
        allowNull: false
      },
      itemName: {
        type: DataTypes.STRING,
        allowNull: false
      }
    },
    {
      tableName: "item_audits"
    }
  );
