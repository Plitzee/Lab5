const mysql = require('mysql2');

// Database configuration
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '', // Change this to your MySQL password
  database: 'lab5_ex1'
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Get promise-based connection
const promisePool = pool.promise();

module.exports = { pool, promisePool, dbConfig };
