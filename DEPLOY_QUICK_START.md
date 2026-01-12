# Deploy in 15 Minutes - Quick Start

The fastest way to get Claude Pocket online!

## Prerequisites

1. GitHub account (free - sign up at github.com)
2. Railway account (free - sign up at railway.app with GitHub)
3. Vercel account (free - sign up at vercel.com with GitHub)

---

## Step 1: Push Code to GitHub (5 minutes)

```bash
# Go to your project
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket"

# Initialize git
git init
git add .
git commit -m "Initial commit - Claude Pocket"

# Create a new repo on GitHub:
# 1. Go to github.com
# 2. Click "+" in top right > "New repository"
# 3. Name it "claude-pocket"
# 4. Don't initialize with README (we already have code)
# 5. Click "Create repository"

# Connect and push (replace YOUR-USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/claude-pocket.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend to Railway (5 minutes)

1. Go to [railway.app](https://railway.app)
2. Click "Start a New Project"
3. Choose "Deploy from GitHub repo"
4. Select your `claude-pocket` repository
5. Railway will auto-detect it's a Node.js app
6. Click "Deploy"
7. Wait for deployment (2-3 minutes)
8. Click "Settings" > "Generate Domain"
9. **COPY YOUR DOMAIN** (looks like: `claude-pocket-production.up.railway.app`)

**Test it:** Visit `https://YOUR-DOMAIN/health` - should see `{"status":"ok"}`

✅ Backend is live!

---

## Step 3: Deploy Frontend to Vercel (5 minutes)

### 3a. Create Environment Variable

1. Create file `frontend/.env.production`:
   ```bash
   cd frontend
   echo "VITE_API_URL=https://YOUR-RAILWAY-DOMAIN" > .env.production
   ```
   **Replace `YOUR-RAILWAY-DOMAIN` with your actual Railway domain!**

2. Commit this:
   ```bash
   git add .env.production
   git commit -m "Add production API URL"
   git push
   ```

### 3b. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." > "Project"
3. Import your `claude-pocket` repository
4. Vercel auto-detects settings
5. Click "Deploy"
6. Wait 2-3 minutes
7. **COPY YOUR URL** (looks like: `claude-pocket.vercel.app`)

✅ Frontend is live!

---

## Step 4: Test Everything (2 minutes)

1. **Visit your Vercel URL** in a browser
2. **Paste an article URL** in the input
3. **Click Save**
4. **Wait a few seconds**
5. **Article should appear!**

✅ Everything works!

---

## Step 5: Update Chrome Extension (1 minute)

1. Click the extension icon
2. Change API URL to: `https://YOUR-RAILWAY-DOMAIN`
3. Click "Save Settings"

Now you can save articles from anywhere!

---

## Step 6: Install on iPhone/iPad (2 minutes)

1. **Open Safari** on iPhone/iPad
2. **Go to your Vercel URL**
3. **Tap Share button** (square with arrow)
4. **Scroll down** > **"Add to Home Screen"**
5. **Name it** "Claude Pocket"
6. **Tap Add**

Now you have a native-looking app! 📱

---

## You're Done! 🎉

**Your app is now:**
- ✅ Running 24/7 on the internet
- ✅ Accessible from any device
- ✅ Syncing across Mac, iPhone, iPad
- ✅ Completely FREE

**Your URLs:**
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-app.railway.app`

---

## Updating Your App Later

When you make changes:

```bash
# Commit changes
git add .
git commit -m "Your changes"
git push

# Both Railway and Vercel auto-deploy on push!
```

---

## Troubleshooting

**Articles not saving?**
- Check that `.env.production` has correct Railway URL
- Redeploy frontend: `vercel --prod`

**Backend not responding?**
- Check Railway dashboard for errors
- Visit `/health` endpoint to verify it's running

**Need more help?**
- Read the full `DEPLOYMENT_GUIDE.md`
- Check Railway/Vercel logs
- Ask me!

---

## Next Steps

- Customize the design (colors, layout)
- Add new features from `FUTURE_IDEAS.md`
- Share the URL with friends!

**Congratulations on deploying your first app!** 🚀
