const { Clothes } = require("../models");

async function seedClothes() {
  const count = await Clothes.count();

  if (count > 0) {
    return;
  }

  await Clothes.bulkCreate([
    {
      name: "Cotton T-Shirt",
      brand: "Nike",
      price: 29.99,
      stock: 50,
      description: "Comfortable everyday cotton t-shirt for casual wear.",
      size: "M,L,XL",
      color: "Blue"
    },
    {
      name: "Denim Jeans",
      brand: "Levi's",
      price: 79.99,
      stock: 30,
      description: "Classic blue denim jeans for all seasons.",
      size: "28,30,32,34,36",
      color: "Dark Blue"
    },
    {
      name: "Summer Dress",
      brand: "Zara",
      price: 59.99,
      stock: 25,
      description: "Light and breezy summer dress perfect for warm weather.",
      size: "XS,S,M,L",
      color: "White"
    },
    {
      name: "Wool Sweater",
      brand: "Gap",
      price: 89.99,
      stock: 15,
      description: "Warm wool sweater for cold seasons.",
      size: "S,M,L,XL",
      color: "Gray"
    },
    {
      name: "Sports Shorts",
      brand: "Adidas",
      price: 39.99,
      stock: 40,
      description: "Lightweight sports shorts for athletic activities.",
      size: "S,M,L,XL",
      color: "Black"
    }
  ]);
}

module.exports = {
  seedClothes
};
