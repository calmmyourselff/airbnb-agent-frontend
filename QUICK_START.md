# Quick Start Guide

## Option 1: Use the Setup Scripts (Recommended)

### First Time Setup:
Double-click `setup.ps1` or run in PowerShell:
```powershell
powershell -ExecutionPolicy Bypass -File .\setup.ps1
```

### Start the Development Server:
Double-click `start-dev.ps1` or run in PowerShell:
```powershell
powershell -ExecutionPolicy Bypass -File .\start-dev.ps1
```

Or use the batch file:
```cmd
start-dev.bat
```

## Option 2: Manual Setup (If scripts don't work)

### Step 1: Open PowerShell in this folder
Right-click in the folder → "Open in Terminal" or "Open PowerShell window here"

### Step 2: Run these commands one by one:

```powershell
# Refresh PATH
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# Set execution policy for this session
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process -Force

# Install dependencies (only needed first time)
npm install

# Start the development server
npm run dev
```

### Step 3: Open your browser
Look for a line like:
```
➜  Local:   http://localhost:5173/
```

Click that link or copy it into your browser.

## Option 3: Use Command Prompt (cmd.exe) instead

If PowerShell keeps giving you trouble, you can use Command Prompt:

1. Open Command Prompt (cmd.exe)
2. Navigate to this folder:
   ```cmd
   cd C:\Users\pc\airbnb-agent-project\airbnb-agent-frontend
   ```
3. Run:
   ```cmd
   npm install
   npm run dev
   ```

## Troubleshooting

### "npm is not recognized"
- Make sure Node.js is installed from https://nodejs.org/
- Restart your terminal after installing Node.js
- Try refreshing PATH as shown in Option 2

### "Execution policy" error
- Use the scripts with `-ExecutionPolicy Bypass` flag
- Or use Command Prompt (cmd.exe) instead of PowerShell
- Or run the manual setup commands from Option 2

### Port already in use
- Vite will automatically use the next available port
- Check the terminal for the actual URL

