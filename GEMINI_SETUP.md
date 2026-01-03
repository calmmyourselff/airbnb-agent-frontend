# Google Gemini API Setup

## Step 1: Get Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Or visit: https://aistudio.google.com/app/apikey

2. Sign in with your Google account

3. Click **"Create API Key"**

4. Choose to create key in:
   - **New Google Cloud Project** (recommended for new users)
   - **Existing project** (if you have one)

5. Copy your API key (starts with `AIza...`)

## Step 2: Add to Environment Variables

1. Create or edit `.env` file in project root:

```env
VITE_GEMINI_API_KEY=AIzaSyC...your_key_here
```

2. **Important**: Never commit `.env` to GitHub (already in `.gitignore`)

## Step 3: Restart Development Server

```powershell
# Stop current server (Ctrl+C)
# Then restart:
powershell -ExecutionPolicy Bypass -File .\start-dev.ps1
```

## Step 4: Verify

1. Open your app
2. Try a search query
3. Check browser console - you should see:
   - `🤖 Agent: Query Understanding`
   - `🧠 Brain: Orchestrating agents`
   - `🤖 Agent: property_search`
   - etc.

## Pricing

- **Free tier**: 60 requests per minute
- **Paid**: $0.00025 per 1K characters (very affordable)
- More info: https://ai.google.dev/pricing

## Troubleshooting

### "API key not valid"
- Double-check your API key
- Make sure there are no extra spaces
- Restart dev server after adding key

### "Quota exceeded"
- You've hit the free tier limit
- Wait a minute or upgrade your plan
- Check usage at: https://aistudio.google.com/app/apikey

### "Model not found"
- Make sure you're using `gemini-pro` model
- Check Google AI Studio for available models

## What Gemini Does in This App

1. **Query Understanding**: Analyzes user's natural language query
2. **Agent Orchestration**: Decides which agents to activate
3. **Intelligent Extraction**: Extracts budget, guests, location, etc. better than regex

## Without Gemini

The app will still work using fallback regex parsing, but with less intelligence.

