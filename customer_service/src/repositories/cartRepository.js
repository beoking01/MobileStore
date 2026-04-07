const { Cart, CartItem } = require("../models");

async function createCart(customerId) {
  return Cart.create({ customerId });
}

async function findActiveCartByCustomerId(customerId) {
  return Cart.findOne({
    where: { customerId, status: "ACTIVE" },
    include: [{ model: CartItem, as: "items" }]
  });
}

async function addItem(cartId, itemData) {
  const existingItem = await CartItem.findOne({
    where: {
      cartId,
      productType: itemData.productType,
      productId: itemData.productId
    }
  });

  if (existingItem) {
    existingItem.quantity += itemData.quantity;
    return existingItem.save();
  }

  return CartItem.create({ cartId, ...itemData });
}

module.exports = {
  createCart,
  findActiveCartByCustomerId,
  addItem
};
