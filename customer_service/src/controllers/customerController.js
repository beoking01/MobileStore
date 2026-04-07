const catalogService = require("../services/catalogService");
const cartService = require("../services/cartService");

async function search(req, res, next) {
  try {
    const data = await catalogService.fetchAllProducts(req.query.q || "");
    res.json({ data });
  } catch (error) {
    next(error);
  }
}

async function createCart(req, res, next) {
  try {
    const cart = await cartService.createCart(req.user.id);
    res.status(201).json({ data: cart });
  } catch (error) {
    next(error);
  }
}

async function getCart(req, res, next) {
  try {
    const cart = await cartService.getCart(req.user.id);
    res.json({ data: cart });
  } catch (error) {
    next(error);
  }
}

async function addToCart(req, res, next) {
  try {
    const cart = await cartService.addToCart(req.user.id, req.body);
    res.status(201).json({ data: cart });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  search,
  createCart,
  getCart,
  addToCart
};
