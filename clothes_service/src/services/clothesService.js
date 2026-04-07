const repository = require("../repositories/clothesRepository");

async function getAll(query) {
  return repository.findAll(query);
}

async function getById(id) {
  const clothes = await repository.findById(id);

  if (!clothes) {
    const error = new Error("Clothes not found");
    error.status = 404;
    throw error;
  }

  return clothes;
}

async function create(payload) {
  return repository.createClothes(payload);
}

async function update(id, payload) {
  const clothes = await repository.findById(id);

  if (!clothes) {
    const error = new Error("Clothes not found");
    error.status = 404;
    throw error;
  }

  return repository.updateClothes(clothes, payload);
}

module.exports = {
  getAll,
  getById,
  create,
  update
};
