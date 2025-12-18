# Lab5_Ex1 - Node.js REST API with Express, MySQL, and Sequelize

Complete implementation of Lab5 Exercise with CRUD operations, email sending, image upload, and external API integration.

## 📋 Features

### 1. CRUD Operations (Two Implementations)
- **SQL-based**: Raw SQL queries using mysql2
- **ORM-based**: Sequelize ORM with model definitions
- Entities: Users, Products, Shopping Carts

### 2. Email Sending
- Send emails using Nodemailer
- Support for HTML and plain text emails
- Email validation

### 3. Image Management
- Upload single or multiple images
- View uploaded images
- List all images
- Delete images
- File type and size validation

### 4. External API Integration
- Fetch data from JSONPlaceholder API
- Map and save to database
- Class-based data mapping

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Setup Steps

1. **Clone or navigate to project directory**
   ```bash
   cd Lab5_Ex1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Database**
   
   Edit `config/database.js` and `config/sequelize.js`:
   ```javascript
   {
     host: 'localhost',
     user: 'root',
     password: 'your_password', // Change this
     database: 'lab5_ex1'
   }
   ```

4. **Create Database and Tables**
   
   Run the SQL script in MySQL:
   ```bash
   mysql -u root -p < database/init.sql
   ```
   
   Or manually:
   ```sql
   CREATE DATABASE lab5_ex1;
   USE lab5_ex1;
   -- Copy and run the content from database/init.sql
   ```

5. **Configure Email (Optional)**
   
   Edit `routes/email.js` to add your email credentials:
   ```javascript
   const transporter = nodemailer.createTransport({
     service: 'gmail',
     auth: {
       user: 'your-email@gmail.com',
       pass: 'your-app-password'
     }
   });
   ```
   
   **Note**: For Gmail, use an [App Password](https://support.google.com/accounts/answer/185833)

6. **Start the server**
   ```bash
   node index.js
   ```

Server will run on `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:3000
```

### 1. SQL-based CRUD Operations

#### Users

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/sql/users` | Get all users | - |
| GET | `/api/sql/users/:id` | Get user by ID | - |
| POST | `/api/sql/users` | Create new user | `{ "full_name": "John Doe", "address": "123 Main St" }` |
| PUT | `/api/sql/users/:id` | Update user | `{ "full_name": "John Doe", "address": "456 Oak Ave" }` |
| DELETE | `/api/sql/users/:id` | Delete user | - |

#### Products

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/sql/products` | Get all products | - |
| GET | `/api/sql/products/:id` | Get product by ID | - |
| POST | `/api/sql/products` | Create new product | `{ "product_name": "Laptop", "price": 999.99, "manufacturing_date": "2024-01-01" }` |
| PUT | `/api/sql/products/:id` | Update product | `{ "product_name": "Laptop Pro", "price": 1299.99 }` |
| DELETE | `/api/sql/products/:id` | Delete product | - |

#### Shopping Carts

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/sql/shopping-carts` | Get all carts | - |
| GET | `/api/sql/shopping-carts/:id` | Get cart by ID | - |
| POST | `/api/sql/shopping-carts` | Create cart item | `{ "user_id": 1, "product_id": 2, "quantity": 3 }` |
| PUT | `/api/sql/shopping-carts/:id` | Update cart item | `{ "user_id": 1, "product_id": 2, "quantity": 5 }` |
| DELETE | `/api/sql/shopping-carts/:id` | Delete cart item | - |

### 2. ORM-based CRUD Operations

Same endpoints as SQL-based, but with `/api/orm/` prefix:
- `/api/orm/users`
- `/api/orm/products`
- `/api/orm/shopping-carts`

### 3. Email Sending

#### Send Simple Email
```
POST /api/email/send
Content-Type: application/json

{
  "email": "recipient@example.com",
  "subject": "Hello",
  "content": "This is a test email"
}
```

#### Send Detailed Email
```
POST /api/email/send-detailed
Content-Type: application/json

{
  "to": "recipient@example.com",
  "subject": "Hello",
  "text": "Plain text content",
  "html": "<h1>HTML content</h1>",
  "cc": ["cc@example.com"],
  "bcc": ["bcc@example.com"]
}
```

### 4. Image Management

#### Upload Single Image
```
POST /api/images/upload
Content-Type: multipart/form-data

Form data:
- image: [file]
```

#### Upload Multiple Images
```
POST /api/images/upload-multiple
Content-Type: multipart/form-data

Form data:
- images: [file1, file2, ...]
```

#### View Image
```
GET /api/images/view/:filename
```

#### List All Images
```
GET /api/images/list
```

#### Delete Image
```
DELETE /api/images/:filename
```

### 5. External API Integration

#### Fetch and Save All Users
```
GET /api/external/fetch-and-save
```
Fetches all users from JSONPlaceholder API and saves to database.

#### Get All Saved API Users
```
GET /api/external/users
```

#### Get Single API User
```
GET /api/external/users/:id
```

#### Fetch and Save Single User
```
POST /api/external/fetch-user/:id
```

#### Delete All API Users
```
DELETE /api/external/users
```

## 📝 Example Requests

### Using cURL

#### Create User (SQL)
```bash
curl -X POST http://localhost:3000/api/sql/users \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Alice Johnson","address":"789 Elm St"}'
```

#### Get All Products (ORM)
```bash
curl http://localhost:3000/api/orm/products
```

#### Upload Image
```bash
curl -X POST http://localhost:3000/api/images/upload \
  -F "image=@/path/to/image.jpg"
```

#### Send Email
```bash
curl -X POST http://localhost:3000/api/email/send \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","subject":"Test","content":"Hello!"}'
```

#### Fetch External API Data
```bash
curl http://localhost:3000/api/external/fetch-and-save
```

## 🗂️ Project Structure

```
Lab5_Ex1/
├── config/
│   ├── database.js         # MySQL connection config
│   └── sequelize.js        # Sequelize ORM config
├── database/
│   └── init.sql           # Database initialization script
├── models/
│   ├── User.js            # User model (ORM)
│   ├── Product.js         # Product model (ORM)
│   ├── ShoppingCart.js    # ShoppingCart model (ORM)
│   ├── ApiUser.js         # API User model (ORM)
│   └── index.js           # Models export
├── routes/
│   ├── sql/
│   │   ├── users.js       # SQL-based users routes
│   │   ├── products.js    # SQL-based products routes
│   │   └── shoppingCarts.js # SQL-based carts routes
│   ├── orm/
│   │   ├── users.js       # ORM-based users routes
│   │   ├── products.js    # ORM-based products routes
│   │   └── shoppingCarts.js # ORM-based carts routes
│   ├── email.js           # Email routes
│   ├── images.js          # Image upload/management routes
│   └── api.js             # External API integration routes
├── uploads/               # Uploaded images directory
├── index.js               # Main application file
├── package.json           # Project dependencies
└── README.md             # This file
```

## 🧪 Testing

### Test with Postman

1. Import the following endpoints into Postman
2. Test each CRUD operation
3. Upload test images
4. Send test emails (configure email first)
5. Fetch external API data

### Sample Test Data

**User:**
```json
{
  "full_name": "John Smith",
  "address": "123 Main Street, New York"
}
```

**Product:**
```json
{
  "product_name": "MacBook Pro 16",
  "price": 2499.99,
  "manufacturing_date": "2024-01-15"
}
```

**Shopping Cart:**
```json
{
  "user_id": 1,
  "product_id": 2,
  "quantity": 2
}
```

## 📌 Important Notes

1. **Database**: Make sure MySQL is running and database is created before starting the server
2. **Email**: Configure email credentials in `routes/email.js` for email functionality
3. **Images**: Uploaded images are stored in the `uploads/` directory
4. **File Size**: Maximum upload size is 5MB per image
5. **API Data**: External API data is stored in a separate `api_users` table

## 🔒 Security Considerations

For production use, consider:
- Using environment variables for sensitive data
- Adding authentication/authorization
- Implementing rate limiting
- Validating and sanitizing all inputs
- Using HTTPS
- Adding proper error logging

## 📦 Dependencies

- **express**: Web framework
- **mysql2**: MySQL client
- **sequelize**: ORM for Node.js
- **nodemailer**: Email sending
- **multer**: File upload handling
- **axios**: HTTP client for API requests

## 🐛 Troubleshooting

### Database Connection Error
- Check MySQL is running
- Verify credentials in config files
- Ensure database `lab5_ex1` exists

### Email Not Sending
- Verify email credentials
- For Gmail, use App Password
- Check firewall settings

### Image Upload Error
- Check `uploads/` directory exists
- Verify file permissions
- Ensure file size is under 5MB

## 👨‍💻 Author

Lab5 Exercise 1 - Node.js REST API Implementation

## 📄 License

MIT

---

**Happy Coding! 🚀**
