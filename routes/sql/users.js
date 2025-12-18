const express = require('express');
const router = express.Router();
const { promisePool } = require('../config/database');

// GET all users
router.get('/', async (req, res) => {
  try {
    const [rows] = await promisePool.query('SELECT * FROM users');
    res.json({
      action: 'view',
      status: 'success',
      User: rows
    });
  } catch (error) {
    res.status(500).json({
      action: 'view',
      status: 'error',
      message: error.message
    });
  }
});

// GET user by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await promisePool.query(
      'SELECT * FROM users WHERE user_id = ?',
      [req.params.id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({
        action: 'view',
        status: 'error',
        message: 'User not found'
      });
    }
    
    res.json({
      action: 'view',
      status: 'success',
      User: rows[0]
    });
  } catch (error) {
    res.status(500).json({
      action: 'view',
      status: 'error',
      message: error.message
    });
  }
});

// POST create new user
router.post('/', async (req, res) => {
  try {
    const { full_name, address } = req.body;
    
    if (!full_name) {
      return res.status(400).json({
        action: 'create',
        status: 'error',
        message: 'Full name is required'
      });
    }
    
    const [result] = await promisePool.query(
      'INSERT INTO users (full_name, address) VALUES (?, ?)',
      [full_name, address]
    );
    
    const [newUser] = await promisePool.query(
      'SELECT * FROM users WHERE user_id = ?',
      [result.insertId]
    );
    
    res.status(201).json({
      action: 'create',
      status: 'success',
      User: newUser[0]
    });
  } catch (error) {
    res.status(500).json({
      action: 'create',
      status: 'error',
      message: error.message
    });
  }
});

// PUT update user
router.put('/:id', async (req, res) => {
  try {
    const { full_name, address } = req.body;
    
    const [result] = await promisePool.query(
      'UPDATE users SET full_name = ?, address = ? WHERE user_id = ?',
      [full_name, address, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        action: 'update',
        status: 'error',
        message: 'User not found'
      });
    }
    
    const [updatedUser] = await promisePool.query(
      'SELECT * FROM users WHERE user_id = ?',
      [req.params.id]
    );
    
    res.json({
      action: 'update',
      status: 'success',
      User: updatedUser[0]
    });
  } catch (error) {
    res.status(500).json({
      action: 'update',
      status: 'error',
      message: error.message
    });
  }
});

// DELETE user
router.delete('/:id', async (req, res) => {
  try {
    const [user] = await promisePool.query(
      'SELECT * FROM users WHERE user_id = ?',
      [req.params.id]
    );
    
    if (user.length === 0) {
      return res.status(404).json({
        action: 'delete',
        status: 'error',
        message: 'User not found'
      });
    }
    
    await promisePool.query(
      'DELETE FROM users WHERE user_id = ?',
      [req.params.id]
    );
    
    res.json({
      action: 'delete',
      status: 'success',
      User: user[0]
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
