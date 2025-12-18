const express = require('express');
const router = express.Router();
const { promisePool } = require('../config/database');

// GET all products
router.get('/', async (req, res) => {
  try {
    const [rows] = await promisePool.query('SELECT * FROM products');
    res.json({
      action: 'view',
      status: 'success',
      Product: rows
    });
  } catch (error) {
    res.status(500).json({
      action: 'view',
      status: 'error',
      message: error.message
    });
  }
});

// GET product by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await promisePool.query(
      'SELECT * FROM products WHERE product_id = ?',
      [req.params.id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({
        action: 'view',
        status: 'error',
        message: 'Product not found'
      });
    }
    
    res.json({
      action: 'view',
      status: 'success',
      Product: rows[0]
    });
  } catch (error) {
    res.status(500).json({
      action: 'view',
      status: 'error',
      message: error.message
    });
  }
});

// POST create new product
router.post('/', async (req, res) => {
  try {
    const { product_name, price, manufacturing_date } = req.body;
    
    if (!product_name || !price) {
      return res.status(400).json({
        action: 'create',
        status: 'error',
        message: 'Product name and price are required'
      });
    }
    
    const [result] = await promisePool.query(
      'INSERT INTO products (product_name, price, manufacturing_date) VALUES (?, ?, ?)',
      [product_name, price, manufacturing_date]
    );
    
    const [newProduct] = await promisePool.query(
      'SELECT * FROM products WHERE product_id = ?',
      [result.insertId]
    );
    
    res.status(201).json({
      action: 'create',
      status: 'success',
      Product: newProduct[0]
    });
  } catch (error) {
    res.status(500).json({
      action: 'create',
      status: 'error',
      message: error.message
    });
  }
});

// PUT update product
router.put('/:id', async (req, res) => {
  try {
    const { product_name, price, manufacturing_date } = req.body;
    
    const [result] = await promisePool.query(
      'UPDATE products SET product_name = ?, price = ?, manufacturing_date = ? WHERE product_id = ?',
      [product_name, price, manufacturing_date, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        action: 'update',
        status: 'error',
        message: 'Product not found'
      });
    }
    
    const [updatedProduct] = await promisePool.query(
      'SELECT * FROM products WHERE product_id = ?',
      [req.params.id]
    );
    
    res.json({
      action: 'update',
      status: 'success',
      Product: updatedProduct[0]
    });
  } catch (error) {
    res.status(500).json({
      action: 'update',
      status: 'error',
      message: error.message
    });
  }
});

// DELETE product
router.delete('/:id', async (req, res) => {
  try {
    const [product] = await promisePool.query(
      'SELECT * FROM products WHERE product_id = ?',
      [req.params.id]
    );
    
    if (product.length === 0) {
      return res.status(404).json({
        action: 'delete',
        status: 'error',
        message: 'Product not found'
      });
    }
    
    await promisePool.query(
      'DELETE FROM products WHERE product_id = ?',
      [req.params.id]
    );
    
    res.json({
      action: 'delete',
      status: 'success',
      Product: product[0]
    });
  } catch (error) {
    res.status(500).json({
      action: 'delete',
      status: 'error',
      message: error.message
    });
  }
});

module.exports = router;
