const { Op } = require("sequelize");
const { Clothes } = require("../models");

async function findAll(query = "") {
  const where = query
    ? {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { brand: { [Op.iLike]: `%${query}%` } },
          { description: { [Op.iLike]: `%${query}%` } },
          { color: { [Op.iLike]: `%${query}%` } }
        ]
      }
    : {};

  return Clothes.findAll({
    where,
    order: [["id", "ASC"]]
  });
}

async function findById(id) {
  return Clothes.findByPk(id);
}

async function createClothes(payload) {
  return Clothes.create(payload);
}

async function updateClothes(clothes, payload) {
  return clothes.update(payload);
}

module.exports = {
  findAll,
  findById,
  createClothes,
  updateClothes
};
