const express = require('express');
const router = express.Router();
const User = require('../../models/User');

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await User.findAll();
    res.json({
      action: 'view',
      status: 'success',
      User: users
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
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        action: 'view',
        status: 'error',
        message: 'User not found'
      });
    }
    
    res.json({
      action: 'view',
      status: 'success',
      User: user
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
    
    const newUser = await User.create({
      full_name,
      address
    });
    
    res.status(201).json({
      action: 'create',
      status: 'success',
      User: newUser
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
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        action: 'update',
        status: 'error',
        message: 'User not found'
      });
    }
    
    const { full_name, address } = req.body;
    await user.update({
      full_name,
      address
    });
    
    res.json({
      action: 'update',
      status: 'success',
      User: user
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
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        action: 'delete',
        status: 'error',
        message: 'User not found'
      });
    }
    
    const userData = user.toJSON();
    await user.destroy();
    
    res.json({
      action: 'delete',
      status: 'success',
      User: userData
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
