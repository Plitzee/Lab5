-- Create database
CREATE DATABASE IF NOT EXISTS lab5_ex1;
USE lab5_ex1;

-- User table
CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  address VARCHAR(255),
  registration_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Product table
CREATE TABLE IF NOT EXISTS products (
  product_id INT AUTO_INCREMENT PRIMARY KEY,
  product_name VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  manufacturing_date DATE
);

-- ShoppingCart table
CREATE TABLE IF NOT EXISTS shopping_carts (
  cart_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  added_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- Insert sample data for users
INSERT INTO users (full_name, address, registration_date) VALUES
('John Doe', '123 Main St, New York, NY', '2024-01-15 10:30:00'),
('Jane Smith', '456 Oak Ave, Los Angeles, CA', '2024-02-20 14:45:00'),
('Bob Johnson', '789 Pine Rd, Chicago, IL', '2024-03-10 09:15:00');

-- Insert sample data for products
INSERT INTO products (product_name, price, manufacturing_date) VALUES
('Laptop Dell XPS 13', 1299.99, '2024-01-01'),
('iPhone 15 Pro', 999.00, '2024-02-15'),
('Samsung Galaxy S24', 899.99, '2024-03-01'),
('Sony WH-1000XM5', 399.99, '2024-01-20'),
('iPad Pro 12.9', 1099.00, '2024-02-10');

-- Insert sample data for shopping carts
INSERT INTO shopping_carts (user_id, product_id, quantity, added_date) VALUES
(1, 1, 1, '2024-04-01 10:00:00'),
(1, 4, 2, '2024-04-01 10:05:00'),
(2, 2, 1, '2024-04-02 15:30:00'),
(3, 3, 1, '2024-04-03 11:20:00'),
(3, 5, 1, '2024-04-03 11:25:00');
