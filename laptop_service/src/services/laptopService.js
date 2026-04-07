const repository = require("../repositories/laptopRepository");

async function getAll(query) {
  return repository.findAll(query);
}

async function getById(id) {
  const laptop = await repository.findById(id);

  if (!laptop) {
    const error = new Error("Laptop not found");
    error.status = 404;
    throw error;
  }

  return laptop;
}

async function create(payload) {
  return repository.createLaptop(payload);
}

async function update(id, payload) {
  const laptop = await repository.findById(id);

  if (!laptop) {
    const error = new Error("Laptop not found");
    error.status = 404;
    throw error;
  }

  return repository.updateLaptop(laptop, payload);
}

module.exports = {
  getAll,
  getById,
  create,
  update
};
