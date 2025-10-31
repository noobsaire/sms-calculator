# API Test Script for SMS Calculator
# Uses PowerShell's Invoke-RestMethod instead of curl

$baseUrl = "http://localhost:3000"

Write-Host "Testing SMS Calculator API..." -ForegroundColor Green
Write-Host ""

# Test 1: Health check
Write-Host "Test 1: Health Check" -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/health" -Method Get
    Write-Host "✓ Health check passed" -ForegroundColor Green
    Write-Host "Response: $($response | ConvertTo-Json)" -ForegroundColor Cyan
} catch {
    Write-Host "✗ Health check failed: $_" -ForegroundColor Red
}
Write-Host ""

# Test 2: Get Settings
Write-Host "Test 2: Get Settings" -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/api/settings" -Method Get
    Write-Host "✓ Get settings passed" -ForegroundColor Green
    Write-Host "Response: $($response | ConvertTo-Json -Depth 3)" -ForegroundColor Cyan
} catch {
    Write-Host "✗ Get settings failed: $_" -ForegroundColor Red
    Write-Host "Error details: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# Test 3: Calculate (short message)
Write-Host "Test 3: Calculate - Short Message" -ForegroundColor Yellow
try {
    $body = @{
        message = "Hello World"
        quantity = 10
    } | ConvertTo-Json
    
    $response = Invoke-RestMethod -Uri "$baseUrl/api/calculate" -Method Post -Body $body -ContentType "application/json"
    Write-Host "✓ Calculate passed" -ForegroundColor Green
    Write-Host "Response: $($response | ConvertTo-Json -Depth 3)" -ForegroundColor Cyan
} catch {
    Write-Host "✗ Calculate failed: $_" -ForegroundColor Red
    Write-Host "Error details: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "Response body: $responseBody" -ForegroundColor Red
    }
}
Write-Host ""

# Test 4: Update Settings
Write-Host "Test 4: Update Settings" -ForegroundColor Yellow
try {
    $body = @{
        costPerSegment = 0.008
        carrierFee = 0.001
    } | ConvertTo-Json
    
    $response = Invoke-RestMethod -Uri "$baseUrl/api/settings" -Method Put -Body $body -ContentType "application/json"
    Write-Host "✓ Update settings passed" -ForegroundColor Green
    Write-Host "Response: $($response | ConvertTo-Json -Depth 3)" -ForegroundColor Cyan
} catch {
    Write-Host "✗ Update settings failed: $_" -ForegroundColor Red
    Write-Host "Error details: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# Test 5: Calculate with updated settings
Write-Host "Test 5: Calculate with Updated Settings" -ForegroundColor Yellow
try {
    $body = @{
        message = "This is a longer message that should be split into multiple segments when it exceeds the character limit"
        quantity = 5
    } | ConvertTo-Json
    
    $response = Invoke-RestMethod -Uri "$baseUrl/api/calculate" -Method Post -Body $body -ContentType "application/json"
    Write-Host "✓ Calculate with updated settings passed" -ForegroundColor Green
    Write-Host "Response: $($response | ConvertTo-Json -Depth 3)" -ForegroundColor Cyan
} catch {
    Write-Host "✗ Calculate failed: $_" -ForegroundColor Red
    Write-Host "Error details: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

Write-Host "All tests completed!" -ForegroundColor Green

