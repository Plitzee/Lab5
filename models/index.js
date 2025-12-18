const sequelize = require('../config/sequelize');
const User = require('./User');
const Product = require('./Product');
const ShoppingCart = require('./ShoppingCart');

const db = {
  sequelize,
  User,
  Product,
  ShoppingCart
};

module.exports = db;
