# Supabase Setup Guide

## Step 1: Create Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" or "Sign up"
3. Sign up with GitHub, Google, or email

## Step 2: Create a New Project

1. Click "New Project"
2. Fill in:
   - **Name**: `airbnb-agent-project` (or your preferred name)
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free tier is fine for development
3. Click "Create new project"
4. Wait 2-3 minutes for project to be created

## Step 3: Get Your API Keys

1. In your Supabase project dashboard, click on **Settings** (gear icon)
2. Click on **API** in the left sidebar
3. You'll see:
   - **Project URL**: Copy this (looks like `https://xxxxx.supabase.co`)
   - **anon/public key**: Copy this (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

## Step 4: Set Up Database Table

1. In Supabase dashboard, click on **SQL Editor** in the left sidebar
2. Click **New query**
3. Copy the contents of `supabase-setup.sql` from this project
4. Paste it into the SQL editor
5. Click **Run** (or press `Ctrl+Enter`)
6. You should see "Success. No rows returned"

## Step 5: Configure Environment Variables

1. In your project root, create a `.env` file (if it doesn't exist)
2. Add your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Important**: 
- Replace `your-project-id` with your actual project ID
- Replace `your-anon-key-here` with your actual anon key
- Never commit `.env` to GitHub (it's already in `.gitignore`)

## Step 6: Restart Development Server

1. Stop your current dev server (`Ctrl+C`)
2. Restart it:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\start-dev.ps1
   ```

## Step 7: Verify Connection

1. Open your app in the browser
2. Open browser console (F12)
3. You should see: "Properties initialized successfully" or "Properties already initialized"
4. Try searching for a property - it should work with real database data

## Troubleshooting

### "Invalid API key" error
- Double-check your `.env` file
- Make sure there are no extra spaces or quotes
- Restart the dev server after changing `.env`

### "Table does not exist" error
- Make sure you ran the SQL script in Step 4
- Check the SQL Editor for any errors

### Properties not showing
- Check browser console for errors
- Verify Row Level Security (RLS) policies are set correctly
- Make sure the `properties` table exists in your database

