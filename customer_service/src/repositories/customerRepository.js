const { Customer } = require("../models");

async function findByEmail(email) {
  return Customer.findOne({ where: { email } });
}

async function findById(id) {
  return Customer.findByPk(id);
}

module.exports = {
  findByEmail,
  findById
};
