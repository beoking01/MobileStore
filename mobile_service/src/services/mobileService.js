const repository = require("../repositories/mobileRepository");

async function getAll(query) {
  return repository.findAll(query);
}

async function getById(id) {
  const mobile = await repository.findById(id);

  if (!mobile) {
    const error = new Error("Mobile not found");
    error.status = 404;
    throw error;
  }

  return mobile;
}

async function create(payload) {
  return repository.createMobile(payload);
}

async function update(id, payload) {
  const mobile = await repository.findById(id);

  if (!mobile) {
    const error = new Error("Mobile not found");
    error.status = 404;
    throw error;
  }

  return repository.updateMobile(mobile, payload);
}

module.exports = {
  getAll,
  getById,
  create,
  update
};
