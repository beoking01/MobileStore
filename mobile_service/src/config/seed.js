const { Mobile } = require("../models");

async function seedMobiles() {
  const count = await Mobile.count();

  if (count > 0) {
    return;
  }

  await Mobile.bulkCreate([
    {
      name: "iPhone 15",
      brand: "Apple",
      price: 999,
      stock: 15,
      description: "Flagship iPhone for daily premium use.",
      specs: "A16 Bionic, 128GB, 6.1 inch OLED"
    },
    {
      name: "Samsung Galaxy S24",
      brand: "Samsung",
      price: 899,
      stock: 10,
      description: "Android flagship with bright display.",
      specs: "Snapdragon 8 Gen 3, 256GB, 6.2 inch AMOLED"
    },
    {
      name: "Xiaomi 14",
      brand: "Xiaomi",
      price: 749,
      stock: 11,
      description: "Value-focused flagship for photography.",
      specs: "Snapdragon 8 Gen 3, 256GB, Leica camera system"
    }
  ]);
}

module.exports = {
  seedMobiles
};
