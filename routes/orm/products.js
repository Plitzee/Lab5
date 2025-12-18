const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');

// GET all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json({
      action: 'view',
      status: 'success',
      Product: products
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
    const product = await Product.findByPk(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        action: 'view',
        status: 'error',
        message: 'Product not found'
      });
    }
    
    res.json({
      action: 'view',
      status: 'success',
      Product: product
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
    
    const newProduct = await Product.create({
      product_name,
      price,
      manufacturing_date
    });
    
    res.status(201).json({
      action: 'create',
      status: 'success',
      Product: newProduct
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
    const product = await Product.findByPk(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        action: 'update',
        status: 'error',
        message: 'Product not found'
      });
    }
    
    const { product_name, price, manufacturing_date } = req.body;
    await product.update({
      product_name,
      price,
      manufacturing_date
    });
    
    res.json({
      action: 'update',
      status: 'success',
      Product: product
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
    const product = await Product.findByPk(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        action: 'delete',
        status: 'error',
        message: 'Product not found'
      });
    }
    
    const productData = product.toJSON();
    await product.destroy();
    
    res.json({
      action: 'delete',
      status: 'success',
      Product: productData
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
