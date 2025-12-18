const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');
const User = require('./User');
const Product = require('./Product');

const ShoppingCart = sequelize.define('ShoppingCart', {
  cart_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'user_id'
    }
  },
  product_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Product,
      key: 'product_id'
    }
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1
  },
  added_date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'shopping_carts',
  timestamps: false
});

// Define associations
ShoppingCart.belongsTo(User, { foreignKey: 'user_id' });
ShoppingCart.belongsTo(Product, { foreignKey: 'product_id' });
User.hasMany(ShoppingCart, { foreignKey: 'user_id' });
Product.hasMany(ShoppingCart, { foreignKey: 'product_id' });

module.exports = ShoppingCart;
