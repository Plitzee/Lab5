# 🧪 Hướng Dẫn Test Lab5_Ex1

## 📋 Yêu Cầu Trước Khi Chạy
- MySQL đã cài đặt và đang chạy
- Node.js đã cài đặt
- Tất cả npm packages đã được cài (đã chạy `npm install`)

---

## 🚀 BƯỚC 1: Cấu Hình Database

### 1.1 Tạo Database từ MySQL Command Line:
```bash
mysql -u root -p
```

Sau đó chạy:
```sql
CREATE DATABASE IF NOT EXISTS lab5_ex1;
USE lab5_ex1;
SOURCE C:/Users/ASUS/Downloads/Lab5/Lab5_Ex1/database/init.sql
-- Hoặc copy nội dung init.sql và paste vào
```

### 1.2 Hoặc Import trực tiếp từ PowerShell:
```powershell
Get-Content .\database\init.sql | mysql -u root -p
```

---

## ⚙️ BƯỚC 2: Cấu Hình Kết Nối

### 2.1 Kiểm tra file `config/database.js`:
```javascript
// Đảm bảo thông tin khớp với MySQL của bạn
host: 'localhost',
user: 'root',           // Thay đổi nếu cần
password: 'password',   // ⚠️ Thay bằng password MySQL của bạn
database: 'lab5_ex1'
```

### 2.2 Kiểm tra file `config/sequelize.js`:
```javascript
// Cũng cần cập nhật password
password: 'password'  // ⚠️ Thay bằng password MySQL của bạn
```

### 2.3 (Tùy chọn) Cấu hình Email trong `routes/email.js`:
```javascript
// Nếu muốn test email thật, thay đổi:
user: 'your-email@gmail.com',
pass: 'your-app-password'
```

---

## ▶️ BƯỚC 3: Khởi Động Server

```powershell
cd Lab5_Ex1
node index.js
```

Nếu thành công, bạn sẽ thấy:
```
Server running on port 3000
Database connection successful!
```

---

## 🧪 BƯỚC 4: Test Các Endpoints

### Sử dụng trình duyệt hoặc Postman/Thunder Client

### 📌 **Test 1: CRUD với SQL - Users**

#### GET All Users:
```
http://localhost:3000/api/sql/users
```
Kết quả mong đợi:
```json
{
  "action": "view",
  "status": "success",
  "User": [...]
}
```

#### GET User by ID:
```
http://localhost:3000/api/sql/users/1
```

#### POST Create User (Dùng Postman):
```
POST http://localhost:3000/api/sql/users
Content-Type: application/json

{
  "full_name": "Test User",
  "address": "123 Test Street"
}
```

#### PUT Update User:
```
PUT http://localhost:3000/api/sql/users/1
Content-Type: application/json

{
  "full_name": "Updated Name",
  "address": "New Address"
}
```

#### DELETE User:
```
DELETE http://localhost:3000/api/sql/users/1
```

---

### 📌 **Test 2: CRUD với ORM - Products**

#### GET All Products:
```
http://localhost:3000/api/orm/products
```

#### GET Product by ID:
```
http://localhost:3000/api/orm/products/1
```

#### POST Create Product:
```
POST http://localhost:3000/api/orm/products
Content-Type: application/json

{
  "product_name": "New Product",
  "price": 99.99,
  "manufacturing_date": "2024-01-15"
}
```

#### PUT Update Product:
```
PUT http://localhost:3000/api/orm/products/1
Content-Type: application/json

{
  "product_name": "Updated Product",
  "price": 199.99
}
```

#### DELETE Product:
```
DELETE http://localhost:3000/api/orm/products/1
```

---

### 📌 **Test 3: Shopping Carts (có quan hệ)**

#### GET All Carts with User and Product info:
```
http://localhost:3000/api/orm/shopping-carts
```
Kết quả có thông tin User và Product liên quan

#### POST Create Cart:
```
POST http://localhost:3000/api/orm/shopping-carts
Content-Type: application/json

{
  "user_id": 1,
  "product_id": 2,
  "quantity": 3
}
```

---

### 📌 **Test 4: Email Sending**

```
POST http://localhost:3000/api/email/send
Content-Type: application/json

{
  "to": "recipient@example.com",
  "subject": "Test Email",
  "text": "This is a test email"
}
```

---

### 📌 **Test 5: Image Upload**

#### Upload Single Image (dùng form-data):
```
POST http://localhost:3000/api/images/upload
Content-Type: multipart/form-data

Key: image
Value: [chọn file ảnh]
```

#### Upload Multiple Images:
```
POST http://localhost:3000/api/images/upload-multiple
Content-Type: multipart/form-data

Key: images
Value: [chọn nhiều file ảnh]
```

#### View Image:
```
http://localhost:3000/api/images/view/filename.jpg
```

#### List All Images:
```
http://localhost:3000/api/images/list
```

#### Delete Image:
```
DELETE http://localhost:3000/api/images/delete/filename.jpg
```

---

### 📌 **Test 6: External API Integration**

```
http://localhost:3000/api/external/users
```
Kéo dữ liệu từ JSONPlaceholder và lưu vào database

---

## 🛠️ Test Nhanh Bằng PowerShell

Tạo file `test.ps1` trong thư mục Lab5_Ex1:

```powershell
# Test các endpoints cơ bản
Write-Host "Testing GET all users..." -ForegroundColor Green
Invoke-RestMethod -Uri "http://localhost:3000/api/sql/users" -Method GET | ConvertTo-Json

Write-Host "`nTesting GET all products..." -ForegroundColor Green
Invoke-RestMethod -Uri "http://localhost:3000/api/orm/products" -Method GET | ConvertTo-Json

Write-Host "`nTesting external API..." -ForegroundColor Green
Invoke-RestMethod -Uri "http://localhost:3000/api/external/users" -Method GET | ConvertTo-Json

Write-Host "`nTesting create user..." -ForegroundColor Green
$body = @{
    full_name = "Test User"
    address = "Test Address"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/sql/users" -Method POST -Body $body -ContentType "application/json" | ConvertTo-Json
```

Chạy:
```powershell
.\test.ps1
```

---

## 🐛 Xử Lý Lỗi Thường Gặp

### ❌ Lỗi: "ECONNREFUSED"
- **Nguyên nhân**: MySQL chưa chạy
- **Giải pháp**: Khởi động MySQL service

### ❌ Lỗi: "Access denied for user"
- **Nguyên nhân**: Sai username/password MySQL
- **Giải pháp**: Kiểm tra và sửa trong `config/database.js` và `config/sequelize.js`

### ❌ Lỗi: "Unknown database 'lab5_ex1'"
- **Nguyên nhân**: Chưa tạo database
- **Giải pháp**: Chạy lại Bước 1

### ❌ Lỗi: "Port 3000 already in use"
- **Nguyên nhân**: Cổng 3000 đã bị chiếm
- **Giải pháp**: 
  ```powershell
  # Tìm và kill process
  Get-NetTCPConnection -LocalPort 3000 | Select-Object -Property OwningProcess -Unique
  Stop-Process -Id <PID>
  ```

---

## ✅ Checklist Test Hoàn Chỉnh

- [ ] Database đã được tạo và có dữ liệu mẫu
- [ ] Server chạy thành công trên port 3000
- [ ] GET all users trả về danh sách
- [ ] GET all products trả về danh sách
- [ ] POST tạo user mới thành công
- [ ] PUT cập nhật product thành công
- [ ] DELETE xóa shopping cart thành công
- [ ] POST gửi email (nếu đã cấu hình)
- [ ] POST upload ảnh và xem được
- [ ] GET external API lấy được dữ liệu

---

## 📊 Test Kết Quả Trả Về

Tất cả API đều trả về format:
```json
{
  "action": "view/create/update/delete",
  "status": "success/error",
  "User/Product/ShoppingCart": {...}
}
```

Ví dụ:
- View: `{"action": "view", "status": "success", "User": [...]}`
- Create: `{"action": "create", "status": "success", "Product": {...}}`
- Delete: `{"action": "delete", "status": "success", "ShoppingCart": {...}}`
