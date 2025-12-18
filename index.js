const express = require('express');
const app = express();
const sequelize = require('./config/sequelize');
const { pool } = require('./config/database');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware (if needed)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Import routes
// SQL-based routes
const sqlUsersRouter = require('./routes/sql/users');
const sqlProductsRouter = require('./routes/sql/products');
const sqlShoppingCartsRouter = require('./routes/sql/shoppingCarts');

// ORM-based routes
const ormUsersRouter = require('./routes/orm/users');
const ormProductsRouter = require('./routes/orm/products');
const ormShoppingCartsRouter = require('./routes/orm/shoppingCarts');

// Other routes
const emailRouter = require('./routes/email');
const imagesRouter = require('./routes/images');
const apiRouter = require('./routes/api');

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Lab5_Ex1 API',
    version: '1.0.0',
    endpoints: {
      sql: {
        users: '/api/sql/users',
        products: '/api/sql/products',
        shoppingCarts: '/api/sql/shopping-carts'
      },
      orm: {
        users: '/api/orm/users',
        products: '/api/orm/products',
        shoppingCarts: '/api/orm/shopping-carts'
      },
      email: {
        send: '/api/email/send',
        sendDetailed: '/api/email/send-detailed'
      },
      images: {
        upload: '/api/images/upload',
        uploadMultiple: '/api/images/upload-multiple',
        list: '/api/images/list',
        view: '/api/images/view/:filename',
        delete: '/api/images/:filename'
      },
      externalApi: {
        fetchAndSave: '/api/external/fetch-and-save',
        users: '/api/external/users',
        fetchUser: '/api/external/fetch-user/:id'
      }
    },
    documentation: 'See README.md for detailed API documentation'
  });
});

// Mount routes
// SQL routes
app.use('/api/sql/users', sqlUsersRouter);
app.use('/api/sql/products', sqlProductsRouter);
app.use('/api/sql/shopping-carts', sqlShoppingCartsRouter);

// ORM routes
app.use('/api/orm/users', ormUsersRouter);
app.use('/api/orm/products', ormProductsRouter);
app.use('/api/orm/shopping-carts', ormShoppingCartsRouter);

// Other routes
app.use('/api/email', emailRouter);
app.use('/api/images', imagesRouter);
app.use('/api/external', apiRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path
  });
});

// Server configuration
const PORT = process.env.PORT || 3000;

// Test database connections and start server
async function startServer() {
  try {
    // Test MySQL connection
    await pool.query('SELECT 1');
    console.log('✓ MySQL connection established successfully');
    
    // Test Sequelize connection
    await sequelize.authenticate();
    console.log('✓ Sequelize ORM connection established successfully');
    
    // Sync models (create tables if they don't exist)
    // Note: Using alter: false to prevent dropping existing tables
    await sequelize.sync({ alter: false });
    console.log('✓ Database models synchronized');
    
    // Start server
    app.listen(PORT, () => {
      console.log(`\n========================================`);
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📍 API URL: http://localhost:${PORT}`);
      console.log(`📚 API Documentation: http://localhost:${PORT}/`);
      console.log(`========================================\n`);
      
      console.log('Available endpoints:');
      console.log('  SQL-based CRUD:');
      console.log('    - GET/POST    /api/sql/users');
      console.log('    - GET/PUT/DEL /api/sql/users/:id');
      console.log('    - GET/POST    /api/sql/products');
      console.log('    - GET/PUT/DEL /api/sql/products/:id');
      console.log('    - GET/POST    /api/sql/shopping-carts');
      console.log('    - GET/PUT/DEL /api/sql/shopping-carts/:id');
      console.log('');
      console.log('  ORM-based CRUD:');
      console.log('    - GET/POST    /api/orm/users');
      console.log('    - GET/PUT/DEL /api/orm/users/:id');
      console.log('    - GET/POST    /api/orm/products');
      console.log('    - GET/PUT/DEL /api/orm/products/:id');
      console.log('    - GET/POST    /api/orm/shopping-carts');
      console.log('    - GET/PUT/DEL /api/orm/shopping-carts/:id');
      console.log('');
      console.log('  Email:');
      console.log('    - POST /api/email/send');
      console.log('    - POST /api/email/send-detailed');
      console.log('');
      console.log('  Images:');
      console.log('    - POST   /api/images/upload');
      console.log('    - POST   /api/images/upload-multiple');
      console.log('    - GET    /api/images/list');
      console.log('    - GET    /api/images/view/:filename');
      console.log('    - DELETE /api/images/:filename');
      console.log('');
      console.log('  External API:');
      console.log('    - GET    /api/external/fetch-and-save');
      console.log('    - GET    /api/external/users');
      console.log('    - GET    /api/external/users/:id');
      console.log('    - POST   /api/external/fetch-user/:id');
      console.log('    - DELETE /api/external/users');
      console.log('');
    });
  } catch (error) {
    console.error('❌ Unable to start server:', error);
    process.exit(1);
  }
}

// Start the server
startServer();

module.exports = app;
