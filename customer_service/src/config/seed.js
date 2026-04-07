const bcrypt = require("bcryptjs");
const { Customer } = require("../models");

async function seedCustomers() {
  const existing = await Customer.count();

  if (existing > 0) {
    return;
  }

  const passwordHash = await bcrypt.hash("Customer@123", 10);

  await Customer.create({
    name: "Demo Customer",
    email: "customer@example.com",
    password: passwordHash
  });
}

module.exports = {
  seedCustomers
};
