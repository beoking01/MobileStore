const { Op } = require("sequelize");
const { Laptop } = require("../models");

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

  return Laptop.findAll({
    where,
    order: [["id", "ASC"]]
  });
}

async function findById(id) {
  return Laptop.findByPk(id);
}

async function createLaptop(payload) {
  return Laptop.create(payload);
}

async function updateLaptop(laptop, payload) {
  return laptop.update(payload);
}

module.exports = {
  findAll,
  findById,
  createLaptop,
  updateLaptop
};
