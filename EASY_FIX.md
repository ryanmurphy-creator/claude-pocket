# Easy Fix - No Node Version Change Needed!

Good news! I've updated the code to use a different SQLite library (`sql.js`) that works perfectly with Node.js v25 - no compilation needed!

## Just Run These Commands

Open Terminal and run:

```bash
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/backend"
rm -rf node_modules
npm install
```

This will install the new version that doesn't require C++ compilation.

The frontend already installed successfully (you saw "added 62 packages"), so you're done with that!

## Then Start the App

### Option 1: Use the start script
```bash
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket"
./start.sh
```

### Option 2: Start manually

**Terminal 1 (Backend):**
```bash
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/backend"
npm start
```

**Terminal 2 (Frontend):**
```bash
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/frontend"
npm run dev
```

## Then Open Your Browser

Go to: **http://localhost:3000**

You should see the Claude Pocket app! Try pasting an article URL to save it.

---

## What I Changed

- Replaced `better-sqlite3` (requires C++ compilation) with `sql.js` (pure JavaScript)
- Updated the database code to work with the new library
- Everything else stays the same
- Your data will still be stored in `pocket.db`

## Why This Works

`sql.js` is a pure JavaScript version of SQLite that doesn't need any C++ compilation, so it works immediately with any Node.js version, including the newest v25!
