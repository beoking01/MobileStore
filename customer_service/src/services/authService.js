const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("../config");
const customerRepository = require("../repositories/customerRepository");

async function login(email, password) {
  const customer = await customerRepository.findByEmail(email);

  if (!customer) {
    const error = new Error("Invalid customer credentials");
    error.status = 401;
    throw error;
  }

  const isMatched = await bcrypt.compare(password, customer.password);

  if (!isMatched) {
    const error = new Error("Invalid customer credentials");
    error.status = 401;
    throw error;
  }

  const token = jwt.sign(
    { id: customer.id, role: "customer", email: customer.email },
    config.jwtSecret,
    { expiresIn: "12h" }
  );

  return {
    token,
    customer: {
      id: customer.id,
      name: customer.name,
      email: customer.email
    }
  };
}

module.exports = {
  login
};
