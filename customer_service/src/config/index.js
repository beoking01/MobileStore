require("dotenv").config();

module.exports = {
  port: process.env.PORT || 3001,
  jwtSecret: process.env.JWT_SECRET || "customer-secret",
  database: {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 3306,
    username: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "password",
    database: process.env.DB_NAME || "customer_db",
    dialect: "mysql",
    logging: false
  },
  services: {
    laptop: process.env.LAPTOP_SERVICE_URL || "http://laptop_service:3003",
    mobile: process.env.MOBILE_SERVICE_URL || "http://mobile_service:3004",
    clothes: process.env.CLOTHES_SERVICE_URL || "http://clothes_service:3005"
  }
};
