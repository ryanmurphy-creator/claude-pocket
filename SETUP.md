# Setup Guide for Claude Pocket

Since you're new to coding, here's a step-by-step guide to get everything running!

## Step 1: Install Node.js

Node.js is required to run both the backend server and frontend development tools.

### On Mac (easiest method):

1. Open Terminal (you can find it in Applications > Utilities)
2. Install Homebrew (a package manager) if you don't have it:
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
3. Install Node.js:
   ```bash
   brew install node
   ```
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Alternative: Download Installer

1. Go to [nodejs.org](https://nodejs.org)
2. Download the LTS (Long Term Support) version for Mac
3. Run the installer
4. Follow the installation wizard

## Step 2: Install Project Dependencies

Once Node.js is installed, open Terminal and navigate to this project:

```bash
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket"
```

### Install Backend Dependencies:
```bash
cd backend
npm install
```

This will download all the necessary packages for the backend server.

### Install Frontend Dependencies:
```bash
cd ../frontend
npm install
```

This will download all the necessary packages for the frontend app.

## Step 3: Start the Backend Server

In Terminal, from the project root:

```bash
cd backend
npm start
```

You should see:
```
Claude Pocket backend running on port 3001
API available at http://localhost:3001/api
```

**Keep this terminal window open!** The server needs to stay running.

## Step 4: Start the Frontend App

Open a **NEW** Terminal window (don't close the backend one!):

```bash
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/frontend"
npm run dev
```

You should see something like:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## Step 5: Open the App

1. Open your web browser (Chrome recommended)
2. Go to: `http://localhost:3000`
3. You should see the Claude Pocket app!

## Step 6: Try Saving an Article

1. Copy any article URL (try: `https://www.nytimes.com/` or any news article)
2. Paste it in the input field at the top
3. Click "Save"
4. Wait a few seconds while the article is extracted
5. Your article should appear in the grid!
6. Click on it to read

## Step 7: Install the Chrome Extension

1. Open Chrome
2. Go to `chrome://extensions/`
3. Enable "Developer mode" (toggle switch in top right corner)
4. Click "Load unpacked"
5. Navigate to and select: `/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/chrome-extension`
6. The extension icon should appear in your toolbar

### Configure the Extension:

1. Click the Claude Pocket extension icon
2. In the "API URL" field, enter: `http://localhost:3001`
3. Click "Save Settings"

Now you can save any webpage by clicking the extension icon!

## Step 8: Use on iPhone/iPad (Optional)

For local testing on your phone/tablet, you need your computer's local IP address:

1. On Mac, open System Settings > Network
2. Click on your active connection (Wi-Fi or Ethernet)
3. Note your IP address (looks like: 192.168.1.100)

Then on your iPhone/iPad:
1. Make sure you're on the same Wi-Fi network as your Mac
2. Open Safari
3. Go to: `http://YOUR-IP-ADDRESS:3000` (replace with your actual IP)
4. The app should load!

To add to home screen:
1. Tap the Share button
2. Scroll down and tap "Add to Home Screen"
3. Name it "Claude Pocket"

**Note:** This only works while your computer is running the servers!

## Common Issues

### "npm: command not found"
- Node.js isn't installed yet. Go back to Step 1.

### "Port 3001 is already in use"
- Another app is using that port. Either close it or change the port in `backend/server.js` (line 4).

### "Failed to fetch articles"
- Make sure the backend server is running (Step 3)
- Check that you're accessing the frontend on the correct port

### Chrome Extension not saving
- Make sure you configured the API URL in the extension settings
- Make sure the backend is running

### Can't access from iPhone
- Make sure both devices are on the same Wi-Fi network
- Check your Mac's firewall settings (System Settings > Network > Firewall)
- Try disabling the firewall temporarily for testing

## Stopping the Servers

To stop the servers:
1. Go to each Terminal window running a server
2. Press `Ctrl + C`

## Running Again Later

Whenever you want to use the app again:

1. Open Terminal
2. Start the backend:
   ```bash
   cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/backend"
   npm start
   ```
3. Open a new Terminal window
4. Start the frontend:
   ```bash
   cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/frontend"
   npm run dev
   ```

## Next Steps

Once you have it working locally and want to deploy it:

1. Read the "Deployment" section in README.md
2. Sign up for Railway.app (for backend)
3. Sign up for Vercel (for frontend)
4. Both have free tiers that are perfect for personal projects!

## Need Help?

If you run into issues:
1. Check the Terminal output for error messages
2. Read the error messages carefully - they often tell you what's wrong
3. Google the error message
4. Check the README.md for more details

---

**Welcome to coding!** 🎉 Don't worry if things seem confusing at first - that's totally normal. Take it step by step!
