# GitHub Setup Guide

## Step 1: Create GitHub Repository

1. Go to [https://github.com](https://github.com)
2. Click the **+** icon in the top right → **New repository**
3. Fill in:
   - **Repository name**: `airbnb-agent-frontend` (or your preferred name)
   - **Description**: "Multi-agent Airbnb property finder with Gemini LLM and N8n"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **Create repository**

## Step 2: Initialize Git (if not already done)

Open PowerShell in your project folder and run:

```powershell
# Check if git is initialized
git status

# If not initialized, run:
git init
```

## Step 3: Add Files to Git

```powershell
# Add all files
git add .

# Make your first commit
git commit -m "Initial commit: Multi-agent Airbnb property finder"
```

## Step 4: Connect to GitHub

```powershell
# Add your GitHub repository as remote
# Replace YOUR_USERNAME and YOUR_REPO_NAME with your actual values
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Verify remote was added
git remote -v
```

## Step 5: Push to GitHub

```powershell
# Push to main branch
git branch -M main
git push -u origin main
```

If prompted for credentials:
- Use a **Personal Access Token** (not your password)
- Create one at: https://github.com/settings/tokens
- Select scopes: `repo` (full control of private repositories)

## Step 6: Verify

1. Go to your GitHub repository page
2. You should see all your files
3. The repository is now live!

## Future Updates

To push future changes:

```powershell
git add .
git commit -m "Your commit message describing the changes"
git push
```

## Important Files Already in .gitignore

- `node_modules/` - Dependencies (don't commit)
- `.env` - Environment variables with secrets (don't commit)
- `dist/` - Build output (don't commit)

