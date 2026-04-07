const cartRepository = require("../repositories/cartRepository");
const catalogService = require("./catalogService");

async function createCart(customerId) {
  const existingCart = await cartRepository.findActiveCartByCustomerId(customerId);

  if (existingCart) {
    return existingCart;
  }

  return cartRepository.createCart(customerId);
}

async function getCart(customerId) {
  return cartRepository.findActiveCartByCustomerId(customerId);
}

async function addToCart(customerId, payload) {
  const normalizedProductType = String(
    payload.productType || payload.type || ""
  ).toLowerCase();
  const productId = payload.productId || payload.id;
  const quantity = Number(payload.quantity || 1);

  if (!["laptop", "mobile", "clothes"].includes(normalizedProductType)) {
    const error = new Error("productType must be laptop, mobile, or clothes");
    error.status = 400;
    throw error;
  }

  if (!productId) {
    const error = new Error("productId is required");
    error.status = 400;
    throw error;
  }

  if (quantity < 1) {
    const error = new Error("quantity must be greater than 0");
    error.status = 400;
    throw error;
  }

  const cart =
    (await cartRepository.findActiveCartByCustomerId(customerId)) ||
    (await cartRepository.createCart(customerId));

  const product = await catalogService.fetchProductByTypeAndId(
    normalizedProductType,
    productId
  );

  if (!product) {
    const error = new Error("Product not found");
    error.status = 404;
    throw error;
  }

  await cartRepository.addItem(cart.id, {
    productType: normalizedProductType,
    productId,
    productName: product.name,
    price: product.price,
    quantity
  });

  return cartRepository.findActiveCartByCustomerId(customerId);
}

module.exports = {
  createCart,
  getCart,
  addToCart
};
