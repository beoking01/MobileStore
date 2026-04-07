const { Laptop } = require("../models");

async function seedLaptops() {
  const count = await Laptop.count();

  if (count > 0) {
    return;
  }

  await Laptop.bulkCreate([
    {
      name: "MacBook Air M3",
      brand: "Apple",
      price: 1599,
      stock: 12,
      description: "Thin and light laptop for office work and coding.",
      specs: "Apple M3, 16GB RAM, 512GB SSD"
    },
    {
      name: "Dell XPS 13",
      brand: "Dell",
      price: 1499,
      stock: 8,
      description: "Premium ultrabook for productivity.",
      specs: "Intel Core Ultra 7, 16GB RAM, 512GB SSD"
    },
    {
      name: "Lenovo Legion 5",
      brand: "Lenovo",
      price: 1399,
      stock: 6,
      description: "Gaming laptop with strong thermal design.",
      specs: "Ryzen 7, 16GB RAM, RTX 4060, 1TB SSD"
    }
  ]);
}

module.exports = {
  seedLaptops
};
