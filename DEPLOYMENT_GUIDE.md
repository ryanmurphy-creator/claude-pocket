# Deployment Guide - Put Claude Pocket Online!

This guide will help you deploy Claude Pocket so you can access it from anywhere - Mac, iPhone, iPad, or any device with a browser.

## What We're Going to Do

1. **Deploy Backend** to Railway.app (stores your articles, runs the API)
2. **Deploy Frontend** to Vercel (the interface you see)
3. **Connect them together**
4. **Install on iPhone/iPad** as a PWA (Progressive Web App)

**Total time**: 30-45 minutes
**Cost**: $0 (completely free!)

---

## Part 1: Deploy the Backend (Railway.app)

Railway is perfect for hosting Node.js apps with a free tier.

### Step 1: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click "Start a New Project" or "Login"
3. Sign up with GitHub (easiest) or email
4. Verify your email if needed

### Step 2: Install Railway CLI (Optional but Helpful)

Open Terminal and run:
```bash
npm install -g @railway/cli
```

### Step 3: Prepare Backend for Deployment

We need to add one file. In Terminal:

```bash
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/backend"
```

Create a `railway.json` file:
```bash
cat > railway.json << 'EOF'
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
EOF
```

### Step 4: Deploy to Railway

**Option A: Using Railway CLI (Recommended)**

1. Login to Railway:
   ```bash
   railway login
   ```

2. Initialize project:
   ```bash
   railway init
   ```
   - Name it "claude-pocket-backend"

3. Deploy:
   ```bash
   railway up
   ```

4. Get your URL:
   ```bash
   railway domain
   ```
   - This will give you a URL like: `https://claude-pocket-backend-production.up.railway.app`
   - **SAVE THIS URL!** You'll need it later.

**Option B: Using Railway Dashboard**

1. Go to [railway.app/new](https://railway.app/new)
2. Click "Deploy from GitHub repo"
3. Connect your GitHub account
4. Create a new repo for your project first:
   ```bash
   cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket"
   git init
   git add .
   git commit -m "Initial commit"
   # Then push to GitHub (you'll need to create a repo on github.com first)
   ```
5. Select your repository
6. Railway will auto-detect Node.js and deploy
7. Click on your project > "Settings" > "Generate Domain"
8. **SAVE YOUR DOMAIN URL!**

### Step 5: Verify Backend is Running

Visit your Railway URL in a browser:
```
https://your-backend-url.railway.app/health
```

You should see: `{"status":"ok"}`

✅ **Backend deployed!** Your API is now live on the internet!

---

## Part 2: Deploy the Frontend (Vercel)

Vercel is perfect for React apps and has excellent free tier.

### Step 1: Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Sign up with GitHub (recommended)

### Step 2: Update Frontend to Use Production Backend

We need to tell the frontend where the backend is. Open Terminal:

```bash
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/frontend"
```

Create a `.env.production` file:
```bash
cat > .env.production << 'EOF'
VITE_API_URL=YOUR_RAILWAY_URL_HERE
EOF
```

**Replace `YOUR_RAILWAY_URL_HERE` with your actual Railway URL!**

Example:
```
VITE_API_URL=https://claude-pocket-backend-production.up.railway.app
```

Now update the frontend code to use this environment variable:

```bash
# We'll do this in the next step
```

### Step 3: Update Frontend Code for Production

I'll create an updated version of App.jsx that uses the environment variable.

### Step 4: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 5: Deploy to Vercel

From the frontend directory:

```bash
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/frontend"
vercel login
```

Then deploy:
```bash
vercel
```

Answer the prompts:
- Set up and deploy? **Y**
- Which scope? (choose your account)
- Link to existing project? **N**
- What's your project's name? **claude-pocket**
- In which directory is your code? **./** (just press Enter)
- Want to override settings? **N**

Vercel will build and deploy! You'll get a URL like:
```
https://claude-pocket.vercel.app
```

For production deployment:
```bash
vercel --prod
```

✅ **Frontend deployed!** Your app is now live!

---

## Part 3: Configure Everything

### Update Chrome Extension

1. Open the extension settings
2. Change API URL from `http://localhost:3001` to your Railway URL:
   ```
   https://your-backend-url.railway.app
   ```
3. Save settings

Now you can save articles from anywhere!

### Test Your Deployed App

1. Go to your Vercel URL: `https://claude-pocket.vercel.app`
2. Try saving an article
3. Check if it appears in your list

---

## Part 4: Install on iPhone/iPad

### Make It a Progressive Web App (PWA)

1. **On iPhone/iPad**, open Safari
2. Go to your Vercel URL
3. Tap the **Share** button (square with arrow)
4. Scroll down and tap **"Add to Home Screen"**
5. Name it "Claude Pocket"
6. Tap **"Add"**

Now you have a native-looking app icon on your home screen! 📱

### Features You Get:
- ✅ Looks like a native app
- ✅ Full screen (no browser UI)
- ✅ Fast loading
- ✅ Can save articles from Safari Share Sheet
- ✅ Works offline (for reading saved articles)

---

## Part 5: Optional Improvements

### Add a Custom Domain (Optional)

**Free options:**
1. Get a free domain from [Freenom](https://www.freenom.com)
2. Or use a subdomain from [freedns.afraid.org](https://freedns.afraid.org)

Then in Vercel:
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Follow the DNS instructions

### Enable HTTPS (Already Done!)

Both Railway and Vercel automatically provide HTTPS! 🔒

### Monitor Your App

- **Railway Dashboard**: See backend logs, database size, usage
- **Vercel Dashboard**: See frontend analytics, build logs

---

## Troubleshooting

### Frontend Can't Reach Backend

**Check:**
1. Backend URL is correct in `.env.production`
2. Railway app is running (check dashboard)
3. CORS is enabled (it is by default in our code)

**Fix:**
Redeploy frontend:
```bash
cd frontend
vercel --prod
```

### Articles Not Saving

**Check:**
1. Backend health endpoint: `https://your-backend-url/health`
2. Check Railway logs for errors
3. Make sure database is being created

**Fix:**
Check Railway logs:
```bash
railway logs
```

### Extension Not Working

**Check:**
1. Extension API URL is set to Railway URL (not localhost)
2. Backend is accessible
3. Extension permissions are granted

---

## Cost Breakdown (All Free!)

| Service | Free Tier | What You Get |
|---------|-----------|--------------|
| **Railway** | 500 hours/month | More than enough for personal use |
| **Vercel** | Unlimited | 100GB bandwidth, unlimited projects |
| **Total** | **$0/month** | Full app, unlimited articles! |

### When You Might Need to Upgrade:

- **Railway**: If you get >10,000 requests/month (very unlikely for personal use)
- **Vercel**: If you get >100GB bandwidth/month (also very unlikely)

For personal use with 3 devices, you'll never hit these limits!

---

## What You've Accomplished! 🎉

You now have:
- ✅ A fully deployed web application
- ✅ Backend API running 24/7
- ✅ Beautiful frontend accessible from anywhere
- ✅ Chrome extension for saving articles
- ✅ PWA installed on iPhone/iPad
- ✅ All your articles synced across devices
- ✅ Everything for FREE!

---

## Next Steps

1. **Save some articles** and see them sync across devices
2. **Share the URL** with friends if you want
3. **Customize the design** (colors, layout) if you want
4. **Add new features** from the FUTURE_IDEAS.md file

---

## Quick Reference

### Important URLs

Save these somewhere:

- **Backend**: https://your-backend-url.railway.app
- **Frontend**: https://your-app-name.vercel.app
- **Railway Dashboard**: https://railway.app/dashboard
- **Vercel Dashboard**: https://vercel.com/dashboard

### Common Commands

**Redeploy backend:**
```bash
cd backend
railway up
```

**Redeploy frontend:**
```bash
cd frontend
vercel --prod
```

**View backend logs:**
```bash
railway logs
```

**View backend status:**
Visit: https://your-backend-url.railway.app/health

---

## Need Help?

If something doesn't work:
1. Check the Troubleshooting section above
2. Check Railway/Vercel logs for errors
3. Make sure all URLs are correct
4. Ask me for help!

---

**Congratulations!** You've just deployed a full-stack web application to the internet! 🚀

This is a huge accomplishment, especially for someone new to coding. You now have all the skills to deploy future projects too!
