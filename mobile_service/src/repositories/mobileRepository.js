const { Op } = require("sequelize");
const { Mobile } = require("../models");

async function findAll(query = "") {
  const where = query
    ? {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { brand: { [Op.iLike]: `%${query}%` } },
          { description: { [Op.iLike]: `%${query}%` } }
        ]
      }
    : {};

  return Mobile.findAll({
    where,
    order: [["id", "ASC"]]
  });
}

async function findById(id) {
  return Mobile.findByPk(id);
}

async function createMobile(payload) {
  return Mobile.create(payload);
}

async function updateMobile(mobile, payload) {
  return mobile.update(payload);
}

module.exports = {
  findAll,
  findById,
  createMobile,
  updateMobile
};
