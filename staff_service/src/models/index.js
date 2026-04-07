const sequelize = require("../config/database");
const createStaff = require("./Staff");
const createItemAudit = require("./ItemAudit");

const Staff = createStaff(sequelize);
const ItemAudit = createItemAudit(sequelize);

Staff.hasMany(ItemAudit, { foreignKey: "staffId", as: "audits" });
ItemAudit.belongsTo(Staff, { foreignKey: "staffId", as: "staff" });

module.exports = {
  sequelize,
  Staff,
  ItemAudit
};
