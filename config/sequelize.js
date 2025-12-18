const { Sequelize } = require('sequelize');

// Initialize Sequelize
const sequelize = new Sequelize('lab5_ex1', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false, // Set to console.log to see SQL queries
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

module.exports = sequelize;
