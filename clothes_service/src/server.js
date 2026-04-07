const app = require("./app");
const config = require("./config");
const { sequelize } = require("./models");
const { seedClothes } = require("./config/seed");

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
        console.log(`clothes_service waiting for database... attempt ${attempt}`);
        await new Promise((resolve) => setTimeout(resolve, 5000));
      }
    }
    await sequelize.sync();
    await seedClothes();

    app.listen(config.port, () => {
      console.log(`clothes_service running on port ${config.port}`);
    });
  } catch (error) {
    console.error("clothes_service failed to start", error);
    process.exit(1);
  }
}

start();
