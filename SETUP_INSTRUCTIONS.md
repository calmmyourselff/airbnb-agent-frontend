# Setup Instructions

## Why the page is blank

Opening `index.html` directly in a browser won't work with Vite. Vite requires a development server to:
- Compile TypeScript to JavaScript
- Bundle React components
- Handle module imports
- Provide hot module replacement

## Prerequisites

You need **Node.js** installed on your system. Node.js includes `npm` (Node Package Manager).

### Check if Node.js is installed

Open PowerShell or Command Prompt and run:
```bash
node --version
npm --version
```

If these commands work, you have Node.js installed. If not, you need to install it.

### Install Node.js

1. Go to [https://nodejs.org/](https://nodejs.org/)
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the instructions
4. **Restart your terminal/PowerShell** after installation
5. Verify installation:
   ```bash
   node --version
   npm --version
   ```

## Running the Application

Once Node.js is installed, follow these steps:

### Step 1: Install Dependencies

Open PowerShell or Command Prompt in this folder and run:
```bash
npm install
```

This will install all required packages (React, Vite, TypeScript, Supabase, etc.)

### Step 2: Set up Environment Variables (Optional for now)

Create a `.env` file in the root folder with:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

**Note:** The app will still work without Supabase initially, but you'll need it for the search functionality to work properly.

### Step 3: Start the Development Server

Run:
```bash
npm run dev
```

You should see output like:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 4: Open in Browser

Click on the `http://localhost:5173/` link or copy it into your browser.

The application will now load and you'll see the UI!

## Troubleshooting

### "npm is not recognized" or "running scripts is disabled"
If you see an error like:
```
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system
```

**Solution:** Refresh your PATH and set execution policy for the current session:
```powershell
# Refresh PATH
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# Set execution policy for current session
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process -Force

# Now try npm install again
npm install
```

**Alternative:** You can also run PowerShell as Administrator and set the execution policy permanently:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### "npm is not recognized" (PATH issue)
- Node.js is not installed or not in your PATH
- Install Node.js from nodejs.org
- Restart your terminal after installation
- Or refresh PATH as shown above

### Port already in use
- If port 5173 is busy, Vite will automatically use the next available port
- Check the terminal output for the correct URL

### Dependencies fail to install
- Make sure you have internet connection
- Try deleting `node_modules` folder (if it exists) and `package-lock.json`, then run `npm install` again

## Quick Start (Once Node.js is installed)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173/)

