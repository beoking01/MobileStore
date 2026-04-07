const { ItemAudit } = require("../models");

async function createAudit(payload) {
  return ItemAudit.create(payload);
}

async function findRecent() {
  return ItemAudit.findAll({
    order: [["createdAt", "DESC"]],
    limit: 20
  });
}

module.exports = {
  createAudit,
  findRecent
};
