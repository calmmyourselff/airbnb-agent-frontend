# Troubleshooting Blank Page

If you're seeing a blank white page, try these steps:

## Step 1: Check Browser Console

1. Open your browser's Developer Tools:
   - **Chrome/Edge**: Press `F12` or `Ctrl+Shift+I`
   - **Firefox**: Press `F12` or `Ctrl+Shift+I`
   - **Safari**: Press `Cmd+Option+I`

2. Go to the **Console** tab
3. Look for any **red error messages**
4. Take a screenshot or copy the error messages

## Step 2: Hard Refresh

The browser might be caching an old version:

- **Windows/Linux**: `Ctrl+Shift+R` or `Ctrl+F5`
- **Mac**: `Cmd+Shift+R`

## Step 3: Check Network Tab

1. In Developer Tools, go to the **Network** tab
2. Refresh the page
3. Look for any files that failed to load (they'll be red)
4. Check if `main.tsx` and other files are loading with status 200

## Step 4: Verify Server is Running

Make sure the Vite dev server is still running. You should see:
```
VITE v5.x.x ready in XXX ms
➜  Local:   http://localhost:5174/
```

If the server stopped, restart it:
```powershell
powershell -ExecutionPolicy Bypass -File .\start-dev.ps1
```

## Step 5: Check for Common Issues

### Issue: JavaScript Errors
- Check the browser console for errors
- Common errors:
  - `Cannot find module` - dependencies not installed (run `npm install`)
  - `Supabase error` - this is OK, the app will use mock data
  - `TypeError` - might indicate a code issue

### Issue: Port Changed
- If Vite uses a different port, make sure you're accessing the correct URL
- Check the terminal output for the actual port number

### Issue: CORS or Network Errors
- Make sure you're accessing `http://localhost:5174` (not `file://`)
- The dev server must be running

## Step 6: Test with Simple HTML

If nothing works, the issue might be with React itself. Check if the HTML is loading:

1. Right-click on the blank page
2. Select "View Page Source" or "Inspect"
3. You should see the HTML with `<div id="root"></div>`
4. If you don't see this, the server isn't serving the HTML correctly

## Step 7: Reinstall Dependencies

If all else fails:

```powershell
# Delete node_modules and package-lock.json
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json

# Reinstall
powershell -ExecutionPolicy Bypass -File .\setup.ps1
```

## Still Not Working?

Please provide:
1. Browser console errors (screenshot or copy-paste)
2. Network tab errors (if any)
3. Terminal output from the dev server
4. Browser name and version

