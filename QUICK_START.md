# Quick Start - Get Running in 5 Minutes!

## Prerequisites

You need Node.js installed. If you don't have it:

**Mac:**
```bash
brew install node
```

Or download from [nodejs.org](https://nodejs.org)

## Installation

```bash
# Navigate to project
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket"

# Install all dependencies
cd backend && npm install
cd ../frontend && npm install
cd ..
```

## Running the App

### Option 1: Use the start script (easiest)

```bash
./start.sh
```

### Option 2: Start manually

**Terminal 1 (Backend):**
```bash
cd backend
npm start
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

## Access the App

Open your browser to: **http://localhost:3000**

## Try It Out

1. Copy any article URL (like a New York Times article)
2. Paste it in the top input field
3. Click "Save"
4. Wait 2-3 seconds for extraction
5. Your article appears!
6. Click to read it

## Install Chrome Extension

1. Go to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `chrome-extension` folder
5. Click the extension icon
6. Set API URL to: `http://localhost:3001`
7. Click "Save Settings"

Now you can save any webpage instantly!

## Need More Help?

- **First time coding?** Read `BEGINNER_GUIDE.md`
- **Detailed setup?** Read `SETUP.md`
- **Full documentation?** Read `README.md`
- **Having issues?** Check the troubleshooting section in `SETUP.md`

## What's Next?

- Deploy to the internet (see README.md deployment section)
- Customize the colors and design
- Add new features
- Learn and experiment!

---

**That's it! You're ready to go.** 🚀
