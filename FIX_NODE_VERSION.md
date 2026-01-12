# Fix Node.js Version Issue

You have Node.js v25.2.1 installed, but `better-sqlite3` needs Node.js v20 LTS for better compatibility.

## Quick Fix

### Option 1: Use Node Version Manager (Recommended)

This lets you easily switch between Node versions:

```bash
# Install nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Close and reopen your terminal, then:
nvm install 20
nvm use 20

# Verify
node --version  # Should show v20.x.x

# Now try installing again
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/backend"
npm install

cd ../frontend
npm install
```

### Option 2: Reinstall Node.js v20 via Homebrew

```bash
# Uninstall current version
brew uninstall node

# Install Node 20 LTS
brew install node@20

# Link it
brew link node@20

# Verify
node --version  # Should show v20.x.x

# Now try installing again
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/backend"
npm install

cd ../frontend
npm install
```

### Option 3: Use a Different SQLite Package (Easiest)

Instead of changing Node.js, we can use a simpler SQLite package:

I can update the code to use `sql.js` instead, which doesn't require compilation.
Let me know if you want me to do this!

## Recommended: Option 1 (nvm)

I recommend Option 1 because:
- You can switch Node versions anytime
- Node 20 is the LTS (Long Term Support) version
- Most stable for development
- Won't have these compilation issues

## After Installing Node 20

Once you have Node 20 installed, run:

```bash
cd "/Users/ryanmurphy/Desktop/Claude Code/Claude Pocket/backend"
rm -rf node_modules
npm install

cd ../frontend
npm install
```

Then you should be good to go!
