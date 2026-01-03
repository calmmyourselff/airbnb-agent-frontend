# Free Hosting Options

## Option 1: Vercel (Recommended - Easiest)

### Why Vercel?
- Free tier with generous limits
- Automatic deployments from GitHub
- Built-in environment variable management
- Zero configuration needed for Vite/React

### Setup Steps:

1. **Push your code to GitHub** (see GITHUB_SETUP.md)

2. **Sign up for Vercel**
   - Go to [https://vercel.com](https://vercel.com)
   - Click "Sign up" and use your GitHub account

3. **Import Project**
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Click "Import"

4. **Configure Environment Variables**
   - In project settings, go to "Environment Variables"
   - Add:
     - `VITE_SUPABASE_URL` = your Supabase URL
     - `VITE_SUPABASE_ANON_KEY` = your Supabase anon key
   - Also add any Gemini API keys if you have them

5. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes
   - Your app will be live at `your-project.vercel.app`

6. **Automatic Updates**
   - Every time you push to GitHub, Vercel automatically deploys!

### Custom Domain (Optional)
- In project settings → Domains
- Add your custom domain (free)

---

## Option 2: Netlify

### Setup Steps:

1. **Push to GitHub** (see GITHUB_SETUP.md)

2. **Sign up for Netlify**
   - Go to [https://netlify.com](https://netlify.com)
   - Sign up with GitHub

3. **Deploy**
   - Click "Add new site" → "Import an existing project"
   - Select your GitHub repository
   - Build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click "Deploy site"

4. **Environment Variables**
   - Site settings → Environment variables
   - Add your Supabase and API keys

---

## Option 3: GitHub Pages (Free but Limited)

### Setup Steps:

1. **Install gh-pages package**
   ```powershell
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add to scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. **Deploy**
   ```powershell
   npm run deploy
   ```

4. **Enable GitHub Pages**
   - Go to repository → Settings → Pages
   - Source: `gh-pages` branch
   - Your site will be at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

**Note**: GitHub Pages doesn't support environment variables easily. You'd need to use a different approach for secrets.

---

## Option 4: Render (Good for Full-Stack)

### Setup Steps:

1. **Sign up**: [https://render.com](https://render.com)

2. **Create Static Site**
   - New → Static Site
   - Connect GitHub repository
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **Add Environment Variables**
   - In site settings → Environment

---

## Recommendation

**Use Vercel** - It's the easiest and most developer-friendly option with:
- ✅ Zero configuration
- ✅ Automatic deployments
- ✅ Free SSL
- ✅ Global CDN
- ✅ Environment variable management
- ✅ Preview deployments for pull requests

## Post-Deployment Checklist

- [ ] Test the live URL
- [ ] Verify environment variables are set
- [ ] Test search functionality
- [ ] Check mobile responsiveness
- [ ] Update README with live URL

