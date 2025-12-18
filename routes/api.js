const express = require('express');
const router = express.Router();
const axios = require('axios');
const ApiUser = require('../models/ApiUser');
const sequelize = require('../config/sequelize');

// GET fetch users from external API and save to database
router.get('/fetch-and-save', async (req, res) => {
  try {
    // Fetch data from external API
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    const users = response.data;
    
    if (!users || users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No users found from API'
      });
    }
    
    // Create table if not exists
    await ApiUser.sync({ alter: false });
    
    // Map API data to our model
    const mappedUsers = users.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      website: user.website,
      street: user.address?.street,
      suite: user.address?.suite,
      city: user.address?.city,
      zipcode: user.address?.zipcode,
      lat: user.address?.geo?.lat,
      lng: user.address?.geo?.lng,
      company_name: user.company?.name,
      catch_phrase: user.company?.catchPhrase,
      bs: user.company?.bs
    }));
    
    // Clear existing data and insert new data
    await ApiUser.destroy({ where: {}, truncate: true });
    const savedUsers = await ApiUser.bulkCreate(mappedUsers);
    
    res.json({
      success: true,
      message: `Successfully fetched and saved ${savedUsers.length} users from API`,
      data: savedUsers,
      source: 'https://jsonplaceholder.typicode.com/users',
      savedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('API fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching and saving users from API',
      error: error.message
    });
  }
});

// GET all saved API users from database
router.get('/users', async (req, res) => {
  try {
    const users = await ApiUser.findAll({
      order: [['id', 'ASC']]
    });
    
    res.json({
      success: true,
      message: 'All API users retrieved successfully',
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving API users',
      error: error.message
    });
  }
});

// GET single API user by ID
router.get('/users/:id', async (req, res) => {
  try {
    const user = await ApiUser.findOne({
      where: { id: req.params.id }
    });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      message: 'User retrieved successfully',
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving user',
      error: error.message
    });
  }
});

// POST fetch specific user from API and save
router.post('/fetch-user/:id', async (req, res) => {
  try {
    const userId = req.params.id;
    
    // Fetch specific user from external API
    const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
    const user = response.data;
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found in external API'
      });
    }
    
    // Create table if not exists
    await ApiUser.sync({ alter: false });
    
    // Map API data to our model
    const mappedUser = {
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      website: user.website,
      street: user.address?.street,
      suite: user.address?.suite,
      city: user.address?.city,
      zipcode: user.address?.zipcode,
      lat: user.address?.geo?.lat,
      lng: user.address?.geo?.lng,
      company_name: user.company?.name,
      catch_phrase: user.company?.catchPhrase,
      bs: user.company?.bs
    };
    
    // Check if user already exists
    const existingUser = await ApiUser.findOne({ where: { id: user.id } });
    
    let savedUser;
    if (existingUser) {
      // Update existing user
      await existingUser.update(mappedUser);
      savedUser = existingUser;
    } else {
      // Create new user
      savedUser = await ApiUser.create(mappedUser);
    }
    
    res.json({
      success: true,
      message: `User ${existingUser ? 'updated' : 'created'} successfully`,
      data: savedUser,
      source: `https://jsonplaceholder.typicode.com/users/${userId}`,
      savedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('API fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching and saving user from API',
      error: error.message
    });
  }
});

// DELETE all API users
router.delete('/users', async (req, res) => {
  try {
    const count = await ApiUser.count();
    await ApiUser.destroy({ where: {}, truncate: true });
    
    res.json({
      success: true,
      message: `Successfully deleted ${count} API users`,
      deletedCount: count,
      deletedAt: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting API users',
      error: error.message
    });
  }
});

module.exports = router;
