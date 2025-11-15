# PowerShell script to start both services in development mode
# Run this script from the project root

Write-Host "Starting NestJS Monorepo in development mode..." -ForegroundColor Green
Write-Host ""
Write-Host "Make sure MongoDB is running on localhost:27017" -ForegroundColor Yellow
Write-Host ""

# Start authentication microservice
Write-Host "Starting authentication microservice..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npm run start:dev:auth"

# Wait a bit for auth service to start
Start-Sleep -Seconds 3

# Start gateway
Write-Host "Starting gateway..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npm run start:dev:gateway"

Write-Host ""
Write-Host "Services started in separate windows!" -ForegroundColor Green
Write-Host "Close the windows to stop the services." -ForegroundColor Yellow

