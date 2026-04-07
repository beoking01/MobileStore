const bcrypt = require("bcryptjs");
const { Staff } = require("../models");

async function seedStaffs() {
  const existing = await Staff.count();

  if (existing > 0) {
    return;
  }

  const password = await bcrypt.hash("Staff@123", 10);

  await Staff.create({
    name: "Demo Staff",
    email: "staff@example.com",
    password
  });
}

module.exports = {
  seedStaffs
};
