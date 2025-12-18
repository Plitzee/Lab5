# PowerShell Script để Test Lab5_Ex1 REST API
# Chạy lệnh: .\test.ps1

$baseUrl = "http://localhost:3000"

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Lab5_Ex1 API Testing Script" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Kiểm tra server có đang chạy không
try {
    Write-Host "[1/8] Checking if server is running..." -ForegroundColor Yellow
    $response = Invoke-RestMethod -Uri "$baseUrl/api/sql/users" -Method GET -TimeoutSec 5
    Write-Host "✓ Server is running!" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "✗ Server is NOT running!" -ForegroundColor Red
    Write-Host "Please start the server first: node index.js" -ForegroundColor Yellow
    exit
}

# Test 1: GET all users (SQL)
Write-Host "[2/8] Testing GET all users (SQL)..." -ForegroundColor Yellow
try {
    $users = Invoke-RestMethod -Uri "$baseUrl/api/sql/users" -Method GET
    Write-Host "✓ Success!" -ForegroundColor Green
    Write-Host "  Action: $($users.action)" -ForegroundColor Gray
    Write-Host "  Status: $($users.status)" -ForegroundColor Gray
    Write-Host "  Users count: $($users.User.Count)" -ForegroundColor Gray
    Write-Host ""
} catch {
    Write-Host "✗ Failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
}

# Test 2: GET all products (ORM)
Write-Host "[3/8] Testing GET all products (ORM)..." -ForegroundColor Yellow
try {
    $products = Invoke-RestMethod -Uri "$baseUrl/api/orm/products" -Method GET
    Write-Host "✓ Success!" -ForegroundColor Green
    Write-Host "  Action: $($products.action)" -ForegroundColor Gray
    Write-Host "  Status: $($products.status)" -ForegroundColor Gray
    Write-Host "  Products count: $($products.Product.Count)" -ForegroundColor Gray
    Write-Host ""
} catch {
    Write-Host "✗ Failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
}

# Test 3: GET all shopping carts (ORM with associations)
Write-Host "[4/8] Testing GET shopping carts with associations..." -ForegroundColor Yellow
try {
    $carts = Invoke-RestMethod -Uri "$baseUrl/api/orm/shopping-carts" -Method GET
    Write-Host "✓ Success!" -ForegroundColor Green
    Write-Host "  Action: $($carts.action)" -ForegroundColor Gray
    Write-Host "  Status: $($carts.status)" -ForegroundColor Gray
    Write-Host "  Carts count: $($carts.ShoppingCart.Count)" -ForegroundColor Gray
    Write-Host ""
} catch {
    Write-Host "✗ Failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
}

# Test 4: POST create new user (SQL)
Write-Host "[5/8] Testing POST create new user (SQL)..." -ForegroundColor Yellow
try {
    $body = @{
        full_name = "Test User $(Get-Date -Format 'HHmmss')"
        address = "Test Address"
    } | ConvertTo-Json

    $newUser = Invoke-RestMethod -Uri "$baseUrl/api/sql/users" -Method POST -Body $body -ContentType "application/json"
    Write-Host "✓ Success!" -ForegroundColor Green
    Write-Host "  Action: $($newUser.action)" -ForegroundColor Gray
    Write-Host "  Status: $($newUser.status)" -ForegroundColor Gray
    Write-Host "  New user ID: $($newUser.User.user_id)" -ForegroundColor Gray
    $testUserId = $newUser.User.user_id
    Write-Host ""
} catch {
    Write-Host "✗ Failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
}

# Test 5: PUT update user (SQL)
if ($testUserId) {
    Write-Host "[6/8] Testing PUT update user (SQL)..." -ForegroundColor Yellow
    try {
        $body = @{
            full_name = "Updated Test User"
            address = "Updated Address"
        } | ConvertTo-Json

        $updatedUser = Invoke-RestMethod -Uri "$baseUrl/api/sql/users/$testUserId" -Method PUT -Body $body -ContentType "application/json"
        Write-Host "✓ Success!" -ForegroundColor Green
        Write-Host "  Action: $($updatedUser.action)" -ForegroundColor Gray
        Write-Host "  Status: $($updatedUser.status)" -ForegroundColor Gray
        Write-Host ""
    } catch {
        Write-Host "✗ Failed: $($_.Exception.Message)" -ForegroundColor Red
        Write-Host ""
    }
}

# Test 6: External API
Write-Host "[7/8] Testing External API integration..." -ForegroundColor Yellow
try {
    $externalUsers = Invoke-RestMethod -Uri "$baseUrl/api/external/users" -Method GET
    Write-Host "✓ Success!" -ForegroundColor Green
    Write-Host "  Fetched external users: $($externalUsers.apiUsers.Count)" -ForegroundColor Gray
    Write-Host "  Saved to database: $($externalUsers.savedToDatabase)" -ForegroundColor Gray
    Write-Host ""
} catch {
    Write-Host "✗ Failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
}

# Test 7: List images
Write-Host "[8/8] Testing list images..." -ForegroundColor Yellow
try {
    $images = Invoke-RestMethod -Uri "$baseUrl/api/images/list" -Method GET
    Write-Host "✓ Success!" -ForegroundColor Green
    Write-Host "  Images count: $($images.images.Count)" -ForegroundColor Gray
    Write-Host ""
} catch {
    Write-Host "✗ Failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
}

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Testing Complete!" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📌 Quick Test Results:" -ForegroundColor Yellow
Write-Host "  - SQL CRUD: Check above" -ForegroundColor White
Write-Host "  - ORM CRUD: Check above" -ForegroundColor White
Write-Host "  - External API: Check above" -ForegroundColor White
Write-Host "  - Image endpoints: Check above" -ForegroundColor White
Write-Host ""
Write-Host "📝 To test more features:" -ForegroundColor Yellow
Write-Host "  - Email: Use Postman/Thunder Client" -ForegroundColor White
Write-Host "  - Image upload: Use Postman with form-data" -ForegroundColor White
Write-Host "  - DELETE operations: Use Postman" -ForegroundColor White
Write-Host ""
Write-Host "📖 See TESTING_GUIDE.md for detailed instructions" -ForegroundColor Cyan
