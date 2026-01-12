# Claude Pocket

A modern read-it-later app inspired by Pocket, built with React, Node.js, and SQLite. Save articles from anywhere and read them later on any device.

## Features

- **Save articles** from any webpage with one click
- **Clean reading interface** with distraction-free article view
- **Cross-device sync** - access your articles from Mac, iPhone, and iPad
- **Organize** with favorites and archive
- **Search** through your saved articles
- **Chrome extension** for quick saving
- **PWA support** for iOS/iPad (install to home screen)
- **Automatic content extraction** - title, text, images, and metadata
- **Free and open source** - host it yourself

## Quick Start

### 1. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Start the Backend

```bash
cd backend
npm start
```

The backend will run on `http://localhost:3001`

### 3. Start the Frontend

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

### 4. Use the App

1. Open your browser to `http://localhost:3000`
2. Paste any article URL in the header input
3. Click "Save" to extract and save the article
4. Click on any article card to read it

## Chrome Extension Setup

### Installing the Extension

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `chrome-extension` folder from this project
5. The Claude Pocket extension will appear in your toolbar

### Configuring the Extension

1. Click the Claude Pocket extension icon
2. Enter your API URL: `http://localhost:3001`
3. Click "Save Settings"
4. Now you can save any webpage with one click!

### Using the Extension

1. Navigate to any article you want to save
2. Click the Claude Pocket extension icon
3. Click "Save to Claude Pocket"
4. The article will be extracted and saved to your library

## iOS/iPad Setup (PWA)

The app works as a Progressive Web App on iOS devices:

1. Open Safari on your iPhone or iPad
2. Navigate to your hosted app URL (see Deployment section)
3. Tap the Share button (square with arrow)
4. Scroll down and tap "Add to Home Screen"
5. Name it "Claude Pocket" and tap "Add"
6. The app will now appear on your home screen like a native app

**Note:** For local development, you'll need to access the app via your computer's local network IP (e.g., `http://192.168.1.100:3000`) since iOS devices can't access `localhost` from your computer.

## Project Structure

```
claude-pocket/
├── backend/
│   ├── server.js          # Express API server
│   ├── database.js        # SQLite database setup
│   ├── extractor.js       # Article content extraction
│   ├── package.json       # Backend dependencies
│   └── pocket.db          # SQLite database (created on first run)
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main React application
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Styles
│   ├── public/
│   │   └── manifest.json  # PWA manifest
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   └── package.json       # Frontend dependencies
└── chrome-extension/
    ├── manifest.json      # Extension configuration
    ├── popup.html         # Extension popup UI
    └── popup.js           # Extension logic
```

## API Endpoints

### Articles

- `GET /api/articles` - Get all articles
  - Query params: `archived`, `favorited`, `search`
- `GET /api/articles/:id` - Get single article
- `POST /api/articles` - Save new article
  - Body: `{ url: "https://..." }`
- `PATCH /api/articles/:id` - Update article
  - Body: `{ archived: true/false, favorited: true/false, tags: "tag1,tag2" }`
- `DELETE /api/articles/:id` - Delete article

### Health Check

- `GET /health` - Server health check

## Deployment

### Backend Deployment Options

#### Option 1: Railway.app (Recommended - Free Tier)

1. Create account at [railway.app](https://railway.app)
2. Create new project from GitHub repo
3. Railway will auto-detect Node.js and deploy
4. Add environment variable: `PORT=3001`
5. Your backend will be live at `https://your-app.railway.app`

#### Option 2: Render.com (Free Tier)

1. Create account at [render.com](https://render.com)
2. Create new Web Service
3. Connect your GitHub repo
4. Set build command: `cd backend && npm install`
5. Set start command: `cd backend && npm start`
6. Deploy!

#### Option 3: Fly.io (Free Tier)

1. Install Fly CLI: `curl -L https://fly.io/install.sh | sh`
2. Run `fly launch` in the backend directory
3. Follow the prompts
4. Your app will be deployed

### Frontend Deployment Options

#### Option 1: Vercel (Recommended - Free)

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the frontend directory
3. Follow the prompts
4. Update `vite.config.js` to point to your deployed backend URL

#### Option 2: Netlify (Free)

1. Run `npm run build` in frontend directory
2. Install Netlify CLI: `npm i -g netlify-cli`
3. Run `netlify deploy --prod --dir=dist`
4. Update environment variables to point to your backend

### Environment Variables

For production, update the frontend to use your deployed backend URL:

In `frontend/src/App.jsx`, change:
```javascript
const API_BASE = '/api';
```

To:
```javascript
const API_BASE = 'https://your-backend-url.railway.app/api';
```

Or use environment variables with Vite:
```javascript
const API_BASE = import.meta.env.VITE_API_URL || '/api';
```

## Development

### Backend Development

```bash
cd backend
npm run dev  # Uses Node.js watch mode for auto-restart
```

### Frontend Development

```bash
cd frontend
npm run dev  # Vite dev server with hot reload
```

### Building for Production

```bash
cd frontend
npm run build  # Creates optimized build in dist/
npm run preview  # Preview production build
```

## Database

The app uses SQLite (file-based database) for simplicity. The database file (`pocket.db`) is created automatically on first run.

### Database Schema

```sql
CREATE TABLE articles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  url TEXT UNIQUE NOT NULL,
  title TEXT,
  content TEXT,
  excerpt TEXT,
  author TEXT,
  site_name TEXT,
  image_url TEXT,
  word_count INTEGER,
  reading_time INTEGER,
  tags TEXT,
  archived INTEGER DEFAULT 0,
  favorited INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **better-sqlite3** - SQLite database
- **@mozilla/readability** - Article content extraction
- **jsdom** - HTML parsing

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS** - Styling (no framework needed!)

### Extension
- **Chrome Extension Manifest V3** - Modern extension format

## Troubleshooting

### "Failed to fetch articles"
- Make sure the backend is running on port 3001
- Check that CORS is enabled (it is by default)

### "Could not parse article"
- Some websites block automated content extraction
- Try a different article or website

### Extension not saving
- Make sure you've configured the API URL in the extension
- Check that the backend is running and accessible

### iOS PWA not working
- PWAs must be accessed via HTTPS in production
- For local testing, use your computer's local IP address
- Some features may be limited in iOS Safari

## Future Enhancements

Ideas for future development:

- [ ] User authentication and multi-user support
- [ ] Tags and collections
- [ ] Full-text search
- [ ] Reading statistics and history
- [ ] Dark mode
- [ ] Offline reading (service worker caching)
- [ ] Export to PDF/Markdown
- [ ] Browser bookmarklet as alternative to extension
- [ ] Android app
- [ ] Email integration (save via email)
- [ ] RSS feed imports

## Contributing

This is a learning project, but contributions are welcome! Feel free to:

- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## License

MIT License - feel free to use this project however you'd like!

## Credits

Built with Claude Code as a learning project to recreate the beloved Pocket app.

Inspired by:
- Pocket (RIP)
- Mozilla Readability
- Kevin Roose's recreation mentioned on Hard Fork podcast

---

Happy reading! 📚
