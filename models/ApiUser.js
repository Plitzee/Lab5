const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const ApiUser = sequelize.define('ApiUser', {
  api_user_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  username: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  website: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  // Address fields
  street: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  suite: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  zipcode: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  lat: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  lng: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  // Company fields
  company_name: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  catch_phrase: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  bs: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  fetched_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'api_users',
  timestamps: false
});

module.exports = ApiUser;
