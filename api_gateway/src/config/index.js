require("dotenv").config();

module.exports = {
  port: process.env.PORT || 8080,
  services: {
    customer: process.env.CUSTOMER_SERVICE_URL || "http://customer_service:3001",
    staff: process.env.STAFF_SERVICE_URL || "http://staff_service:3002",
    laptop: process.env.LAPTOP_SERVICE_URL || "http://laptop_service:3003",
    mobile: process.env.MOBILE_SERVICE_URL || "http://mobile_service:3004",
    clothes: process.env.CLOTHES_SERVICE_URL || "http://clothes_service:3005"
  }
};
