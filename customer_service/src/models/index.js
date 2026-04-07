const sequelize = require("../config/database");
const createCustomer = require("./Customer");
const createCart = require("./Cart");
const createCartItem = require("./CartItem");

const Customer = createCustomer(sequelize);
const Cart = createCart(sequelize);
const CartItem = createCartItem(sequelize);

Customer.hasMany(Cart, { foreignKey: "customerId" });
Cart.belongsTo(Customer, { foreignKey: "customerId" });

Cart.hasMany(CartItem, { foreignKey: "cartId", as: "items" });
CartItem.belongsTo(Cart, { foreignKey: "cartId" });

module.exports = {
  sequelize,
  Customer,
  Cart,
  CartItem
};
