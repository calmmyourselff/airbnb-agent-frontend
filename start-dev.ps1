# Start development server script
# This script handles PowerShell execution policy and starts the dev server

Write-Host "Starting development server..." -ForegroundColor Cyan

# Refresh PATH
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# Set execution policy for current process
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process -Force

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Dependencies not installed. Running setup first..." -ForegroundColor Yellow
    & .\setup.ps1
}

# Start dev server
Write-Host "`nStarting Vite development server..." -ForegroundColor Cyan
npm run dev

