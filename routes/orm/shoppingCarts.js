const express = require('express');
const router = express.Router();
const ShoppingCart = require('../../models/ShoppingCart');
const User = require('../../models/User');
const Product = require('../../models/Product');

// GET all shopping carts with user and product details
router.get('/', async (req, res) => {
  try {
    const carts = await ShoppingCart.findAll({
      include: [
        {
          model: User,
          attributes: ['user_id', 'full_name', 'address']
        },
        {
          model: Product,
          attributes: ['product_id', 'product_name', 'price']
        }
      ]
    });
    res.json({
      action: 'view',
      status: 'success',
      ShoppingCart: carts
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
    const cart = await ShoppingCart.findByPk(req.params.id, {
      include: [
        {
          model: User,
          attributes: ['user_id', 'full_name', 'address']
        },
        {
          model: Product,
          attributes: ['product_id', 'product_name', 'price']
        }
      ]
    });
    
    if (!cart) {
      return res.status(404).json({
        action: 'view',
        status: 'error',
        message: 'Shopping cart not found'
      });
    }
    
    res.json({
      action: 'view',
      status: 'success',
      ShoppingCart: cart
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
    
    const newCart = await ShoppingCart.create({
      user_id,
      product_id,
      quantity: quantity || 1
    });
    
    // Fetch the created cart with associations
    const cartWithDetails = await ShoppingCart.findByPk(newCart.cart_id, {
      include: [
        {
          model: User,
          attributes: ['user_id', 'full_name', 'address']
        },
        {
          model: Product,
          attributes: ['product_id', 'product_name', 'price']
        }
      ]
    });
    
    res.status(201).json({
      action: 'create',
      status: 'success',
      ShoppingCart: cartWithDetails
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
    const cart = await ShoppingCart.findByPk(req.params.id);
    
    if (!cart) {
      return res.status(404).json({
        action: 'update',
        status: 'error',
        message: 'Shopping cart item not found'
      });
    }
    
    const { user_id, product_id, quantity } = req.body;
    await cart.update({
      user_id,
      product_id,
      quantity
    });
    
    // Fetch updated cart with associations
    const updatedCart = await ShoppingCart.findByPk(req.params.id, {
      include: [
        {
          model: User,
          attributes: ['user_id', 'full_name', 'address']
        },
        {
          model: Product,
          attributes: ['product_id', 'product_name', 'price']
        }
      ]
    });
    
    res.json({
      action: 'update',
      status: 'success',
      ShoppingCart: updatedCart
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
    const cart = await ShoppingCart.findByPk(req.params.id, {
      include: [
        {
          model: User,
          attributes: ['user_id', 'full_name', 'address']
        },
        {
          model: Product,
          attributes: ['product_id', 'product_name', 'price']
        }
      ]
    });
    
    if (!cart) {
      return res.status(404).json({
        action: 'delete',
        status: 'error',
        message: 'Shopping cart item not found'
      });
    }
    
    const cartData = cart.toJSON();
    await cart.destroy();
    
    res.json({
      action: 'delete',
      status: 'success',
      ShoppingCart: cartData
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
