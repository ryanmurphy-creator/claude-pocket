# Deployment Checklist ✅

Use this to track your progress deploying Claude Pocket!

## Before You Start

- [ ] App is working locally (tested at http://localhost:3000)
- [ ] You have a GitHub account
- [ ] You have a Railway account (or ready to create one)
- [ ] You have a Vercel account (or ready to create one)

---

## Phase 1: Prepare Code

- [ ] Code is in the Claude Pocket directory
- [ ] Git is initialized (`git init`)
- [ ] All files are added (`git add .`)
- [ ] First commit is made (`git commit -m "Initial commit"`)

---

## Phase 2: GitHub

- [ ] Created repository on GitHub
- [ ] Named it `claude-pocket`
- [ ] Connected local repo to GitHub (`git remote add origin ...`)
- [ ] Pushed code to GitHub (`git push -u origin main`)
- [ ] Can see code on GitHub.com

---

## Phase 3: Deploy Backend (Railway)

- [ ] Signed up for Railway.app
- [ ] Created new project
- [ ] Selected GitHub repository
- [ ] Railway detected Node.js
- [ ] Deployment succeeded
- [ ] Generated domain
- [ ] **Saved Railway domain URL**: ___________________________
- [ ] Tested health endpoint (`/health` shows `{"status":"ok"}`)

---

## Phase 4: Configure Frontend

- [ ] Created `frontend/.env.production` file
- [ ] Added Railway URL to env file: `VITE_API_URL=https://...`
- [ ] Verified URL is correct (no typos!)
- [ ] Committed env file (`git add .env.production && git commit`)
- [ ] Pushed to GitHub (`git push`)

---

## Phase 5: Deploy Frontend (Vercel)

- [ ] Signed up for Vercel
- [ ] Imported GitHub repository
- [ ] Vercel detected Vite/React
- [ ] Build succeeded
- [ ] **Saved Vercel URL**: ___________________________
- [ ] Can access frontend in browser
- [ ] Frontend loads without errors

---

## Phase 6: Test Full App

- [ ] Opened Vercel URL in browser
- [ ] Pasted an article URL
- [ ] Clicked "Save"
- [ ] Article appeared in list (may take 5-10 seconds first time)
- [ ] Can click article to read it
- [ ] Can archive/favorite/delete articles

---

## Phase 7: Chrome Extension

- [ ] Opened extension settings
- [ ] Updated API URL to Railway domain
- [ ] Saved settings
- [ ] Tested saving an article from a webpage
- [ ] Article appeared in app

---

## Phase 8: Mobile Setup (Optional but Recommended)

### iPhone
- [ ] Opened Safari
- [ ] Went to Vercel URL
- [ ] Tapped Share button
- [ ] Selected "Add to Home Screen"
- [ ] Named it "Claude Pocket"
- [ ] Icon appeared on home screen
- [ ] Opened from home screen
- [ ] Can save and read articles

### iPad
- [ ] Opened Safari
- [ ] Went to Vercel URL
- [ ] Tapped Share button
- [ ] Selected "Add to Home Screen"
- [ ] Named it "Claude Pocket"
- [ ] Icon appeared on home screen
- [ ] Opened from home screen
- [ ] Can save and read articles

---

## Phase 9: Final Verification

- [ ] Can access app from Mac Chrome
- [ ] Can access app from iPhone
- [ ] Can access app from iPad
- [ ] Articles sync across all devices
- [ ] Extension works on Mac
- [ ] Can favorite/archive/delete on all devices
- [ ] Changes sync immediately

---

## Troubleshooting Checklist

If something doesn't work:

### Backend Issues
- [ ] Railway domain is correct
- [ ] Railway app is running (check dashboard)
- [ ] `/health` endpoint returns `{"status":"ok"}`
- [ ] No errors in Railway logs

### Frontend Issues
- [ ] Vercel build succeeded
- [ ] `.env.production` has correct Railway URL
- [ ] Frontend can reach backend (check browser console)
- [ ] No CORS errors

### Extension Issues
- [ ] API URL is set to Railway domain (not localhost)
- [ ] Extension has permissions
- [ ] Backend is accessible

---

## Success! 🎉

When everything is checked, you have:
- ✅ A fully deployed web application
- ✅ Access from any device, anywhere
- ✅ Data syncing across devices
- ✅ Free hosting (no credit card needed)
- ✅ Your own Pocket clone!

---

## URLs to Save

Write these down somewhere safe:

**Production URLs:**
- Frontend: ___________________________
- Backend: ___________________________

**Dashboards:**
- Railway: https://railway.app/dashboard
- Vercel: https://vercel.com/dashboard
- GitHub: https://github.com/YOUR-USERNAME/claude-pocket

**Health Check:**
- Backend health: YOUR-RAILWAY-URL/health

---

## Next Time You Deploy

Use this checklist to remember the process!

The good news: Railway and Vercel auto-deploy when you push to GitHub, so future updates are just:
```bash
git add .
git commit -m "Your changes"
git push
```

Both services will automatically rebuild and redeploy! 🚀
