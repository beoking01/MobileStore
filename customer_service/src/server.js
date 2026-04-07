const app = require("./app");
const config = require("./config");
const { sequelize } = require("./models");
const { seedCustomers } = require("./config/seed");

async function start() {
  try {
    for (let attempt = 1; attempt <= 10; attempt += 1) {
      try {
        await sequelize.authenticate();
        break;
      } catch (error) {
        if (attempt === 10) {
          throw error;
        }
        console.log(`customer_service waiting for database... attempt ${attempt}`);
        await new Promise((resolve) => setTimeout(resolve, 5000));
      }
    }
    await sequelize.sync();
    await seedCustomers();

    app.listen(config.port, () => {
      console.log(`customer_service running on port ${config.port}`);
    });
  } catch (error) {
    console.error("customer_service failed to start", error);
    process.exit(1);
  }
}

start();
