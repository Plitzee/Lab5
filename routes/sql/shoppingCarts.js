const express = require('express');
const router = express.Router();
const { promisePool } = require('../config/database');

// GET all shopping carts with user and product details
router.get('/', async (req, res) => {
  try {
    const [rows] = await promisePool.query(`
      SELECT 
        sc.cart_id, sc.user_id, sc.product_id, sc.quantity, sc.added_date,
        u.full_name, u.address,
        p.product_name, p.price
      FROM shopping_carts sc
      JOIN users u ON sc.user_id = u.user_id
      JOIN products p ON sc.product_id = p.product_id
    `);
    res.json({
      action: 'view',
      status: 'success',
      ShoppingCart: rows
    });
  } catch (error) {
    res.status(500).json({
      action: 'view',
      status: 'error',
      message: error.message
    });
  }
});

// GET shopping cart by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await promisePool.query(`
      SELECT 
        sc.cart_id, sc.user_id, sc.product_id, sc.quantity, sc.added_date,
        u.full_name, u.address,
        p.product_name, p.price
      FROM shopping_carts sc
      JOIN users u ON sc.user_id = u.user_id
      JOIN products p ON sc.product_id = p.product_id
      WHERE sc.cart_id = ?
    `, [req.params.id]);
    
    if (rows.length === 0) {
      return res.status(404).json({
        action: 'view',
        status: 'error',
        message: 'Shopping cart not found'
      });
    }
    
    res.json({
      action: 'view',
      status: 'success',
      ShoppingCart: rows[0]
    });
  } catch (error) {
    res.status(500).json({
      action: 'view',
      status: 'error',
      message: error.message
    });
  }
});

// POST create new shopping cart item
router.post('/', async (req, res) => {
  try {
    const { user_id, product_id, quantity } = req.body;
    
    if (!user_id || !product_id) {
      return res.status(400).json({
        action: 'create',
        status: 'error',
        message: 'User ID and Product ID are required'
      });
    }
    
    const [result] = await promisePool.query(
      'INSERT INTO shopping_carts (user_id, product_id, quantity) VALUES (?, ?, ?)',
      [user_id, product_id, quantity || 1]
    );
    
    const [newCart] = await promisePool.query(`
      SELECT 
        sc.cart_id, sc.user_id, sc.product_id, sc.quantity, sc.added_date,
        u.full_name, u.address,
        p.product_name, p.price
      FROM shopping_carts sc
      JOIN users u ON sc.user_id = u.user_id
      JOIN products p ON sc.product_id = p.product_id
      WHERE sc.cart_id = ?
    `, [result.insertId]);
    
    res.status(201).json({
      action: 'create',
      status: 'success',
      ShoppingCart: newCart[0]
    });
  } catch (error) {
    res.status(500).json({
      action: 'create',
      status: 'error',
      message: error.message
    });
  }
});

// PUT update shopping cart item
router.put('/:id', async (req, res) => {
  try {
    const { user_id, product_id, quantity } = req.body;
    
    const [result] = await promisePool.query(
      'UPDATE shopping_carts SET user_id = ?, product_id = ?, quantity = ? WHERE cart_id = ?',
      [user_id, product_id, quantity, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        action: 'update',
        status: 'error',
        message: 'Shopping cart item not found'
      });
    }
    
    const [updatedCart] = await promisePool.query(`
      SELECT 
        sc.cart_id, sc.user_id, sc.product_id, sc.quantity, sc.added_date,
        u.full_name, u.address,
        p.product_name, p.price
      FROM shopping_carts sc
      JOIN users u ON sc.user_id = u.user_id
      JOIN products p ON sc.product_id = p.product_id
      WHERE sc.cart_id = ?
    `, [req.params.id]);
    
    res.json({
      action: 'update',
      status: 'success',
      ShoppingCart: updatedCart[0]
    });
  } catch (error) {
    res.status(500).json({
      action: 'update',
      status: 'error',
      message: error.message
    });
  }
});

// DELETE shopping cart item
router.delete('/:id', async (req, res) => {
  try {
    const [cart] = await promisePool.query(`
      SELECT 
        sc.cart_id, sc.user_id, sc.product_id, sc.quantity, sc.added_date,
        u.full_name, u.address,
        p.product_name, p.price
      FROM shopping_carts sc
      JOIN users u ON sc.user_id = u.user_id
      JOIN products p ON sc.product_id = p.product_id
      WHERE sc.cart_id = ?
    `, [req.params.id]);
    
    if (cart.length === 0) {
      return res.status(404).json({
        action: 'delete',
        status: 'error',
        message: 'Shopping cart item not found'
      });
    }
    
    await promisePool.query(
      'DELETE FROM shopping_carts WHERE cart_id = ?',
      [req.params.id]
    );
    
    res.json({
      action: 'delete',
      status: 'success',
      ShoppingCart: cart[0]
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
