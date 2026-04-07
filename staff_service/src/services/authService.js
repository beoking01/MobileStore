const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("../config");
const staffRepository = require("../repositories/staffRepository");

async function login(email, password) {
  const staff = await staffRepository.findByEmail(email);

  if (!staff) {
    const error = new Error("Invalid staff credentials");
    error.status = 401;
    throw error;
  }

  const isMatched = await bcrypt.compare(password, staff.password);

  if (!isMatched) {
    const error = new Error("Invalid staff credentials");
    error.status = 401;
    throw error;
  }

  const token = jwt.sign(
    { id: staff.id, role: "staff", email: staff.email },
    config.jwtSecret,
    { expiresIn: "12h" }
  );

  return {
    token,
    staff: {
      id: staff.id,
      name: staff.name,
      email: staff.email
    }
  };
}

module.exports = {
  login
};
