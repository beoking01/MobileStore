const { Staff } = require("../models");

async function findByEmail(email) {
  return Staff.findOne({ where: { email } });
}

module.exports = {
  findByEmail
};
