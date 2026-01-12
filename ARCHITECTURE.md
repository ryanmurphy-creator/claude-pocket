# Architecture Overview

This document explains how all the pieces of Claude Pocket work together.

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         YOUR DEVICES                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   Mac        │  │   iPhone     │  │   iPad       │    │
│  │   (Chrome)   │  │   (Safari)   │  │   (Safari)   │    │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘    │
│         │                  │                  │             │
│         └──────────────────┼──────────────────┘             │
│                            │                                │
└────────────────────────────┼────────────────────────────────┘
                             │
                             │ HTTP Requests
                             │
┌────────────────────────────▼────────────────────────────────┐
│                      FRONTEND (Port 3000)                   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              React Application                       │  │
│  │  ┌────────────┐ ┌────────────┐ ┌────────────┐      │  │
│  │  │  Article   │ │  Article   │ │  Reader    │      │  │
│  │  │  List      │ │  Card      │ │  View      │      │  │
│  │  └────────────┘ └────────────┘ └────────────┘      │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ API Calls (/api/articles)
                             │
┌────────────────────────────▼────────────────────────────────┐
│                      BACKEND (Port 3001)                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Express.js Server                       │  │
│  │                                                      │  │
│  │  ┌────────────────────────────────────────────┐    │  │
│  │  │           API Routes                       │    │  │
│  │  │  • GET /api/articles                       │    │  │
│  │  │  • POST /api/articles                      │    │  │
│  │  │  • PATCH /api/articles/:id                 │    │  │
│  │  │  • DELETE /api/articles/:id                │    │  │
│  │  └────────────────────────────────────────────┘    │  │
│  │                                                      │  │
│  │  ┌────────────────────────────────────────────┐    │  │
│  │  │        Article Extractor                   │    │  │
│  │  │  • Fetches webpage                         │    │  │
│  │  │  • Parses HTML (jsdom)                     │    │  │
│  │  │  • Extracts content (Readability)          │    │  │
│  │  │  • Gets metadata & images                  │    │  │
│  │  └────────────────────────────────────────────┘    │  │
│  │                                                      │  │
│  └──────────────────────────────────────────────────────┘  │
│                           │                                 │
│                           │ SQL Queries                     │
│                           ▼                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              SQLite Database                         │  │
│  │              (pocket.db)                             │  │
│  │                                                      │  │
│  │  ┌────────────────────────────────────────────┐    │  │
│  │  │         articles table                     │    │  │
│  │  │  • id, url, title, content                 │    │  │
│  │  │  • excerpt, author, site_name              │    │  │
│  │  │  • image_url, word_count                   │    │  │
│  │  │  • archived, favorited                     │    │  │
│  │  │  • created_at, updated_at                  │    │  │
│  │  └────────────────────────────────────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    CHROME EXTENSION                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  • Captures current tab URL                          │  │
│  │  • Sends to backend API                              │  │
│  │  • Shows save status                                 │  │
│  └──────────────────────────────────────────────────────┘  │
│                           │                                 │
│                           │ POST to /api/articles           │
│                           ▼                                 │
│                    Backend API (above)                      │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### Saving an Article

```
1. User Action
   ├─ Paste URL in frontend, OR
   └─ Click extension button on webpage

2. Frontend/Extension
   └─ Sends POST request to /api/articles
      Body: { url: "https://example.com/article" }

3. Backend Receives Request
   └─ server.js: app.post('/api/articles')

4. Backend Fetches & Extracts
   ├─ extractor.js: fetch(url)
   ├─ Parse HTML with jsdom
   ├─ Extract content with Readability
   └─ Extract metadata (title, author, image)

5. Backend Saves to Database
   └─ database.js: INSERT INTO articles

6. Backend Responds
   └─ Returns: { message: "Article saved", id: 123 }

7. Frontend Updates
   └─ Fetches updated article list
   └─ Displays new article in grid
```

### Reading an Article

```
1. User clicks article card

2. Frontend
   └─ Sets selectedArticle state
   └─ Renders ArticleReader component

3. Display
   ├─ Shows title, author, metadata
   └─ Renders HTML content
```

### Syncing Between Devices

All devices connect to the same backend:

```
Mac (Chrome) ────┐
                 ├──> Backend API ──> SQLite Database
iPhone (Safari)──┤
                 │
iPad (Safari)────┘
```

When any device:
- Saves an article → All devices can see it
- Archives/favorites → All devices reflect the change
- Deletes → Removed for all devices

## Technology Decisions Explained

### Why SQLite?
- **Simple**: Just a file, no server needed
- **Fast**: Great for personal use
- **Portable**: Easy to backup (copy one file)
- **Free**: No hosting costs

### Why React?
- **Popular**: Huge community, lots of resources
- **Component-based**: Reusable UI pieces
- **Fast**: Virtual DOM for efficient updates
- **Modern**: Industry standard

### Why Express?
- **Simple**: Minimal API code needed
- **Flexible**: Easy to add features
- **Popular**: Tons of tutorials and help
- **Fast**: Handles requests efficiently

### Why Vite?
- **Fast**: Lightning-quick development server
- **Modern**: Uses native ES modules
- **Simple**: Minimal configuration
- **Great DX**: Hot module replacement

## Security Considerations

### Current Setup (Local Development)
- ✅ Only accessible from your computer
- ✅ No authentication needed
- ✅ Data stored locally

### For Production Deployment
You should add:
- 🔒 HTTPS (SSL certificates)
- 🔒 User authentication (login/signup)
- 🔒 API rate limiting
- 🔒 Input validation
- 🔒 CORS restrictions

## Scaling Considerations

### Current Capacity
- **Articles**: Thousands (SQLite handles this easily)
- **Users**: 1 (no authentication)
- **Concurrent requests**: ~10

### If You Want to Scale
- Switch to PostgreSQL (multiple users)
- Add authentication (JWT tokens)
- Add caching (Redis)
- Use a CDN for images
- Add background job processing

## File Organization

```
backend/
├── server.js       → Routes + Server setup
├── database.js     → Database connection + schema
├── extractor.js    → Content extraction logic
└── package.json    → Dependencies

frontend/
├── src/
│   ├── App.jsx     → Main component with all logic
│   ├── main.jsx    → React initialization
│   └── index.css   → All styles
└── public/         → Static assets

chrome-extension/
├── manifest.json   → Extension config
├── popup.html      → UI layout
└── popup.js        → Extension logic
```

## API Reference

### GET /api/articles
```
Query Parameters:
- archived (boolean): Filter by archived status
- favorited (boolean): Filter by favorited status
- search (string): Search in title/content/excerpt

Response: Array of article objects
```

### POST /api/articles
```
Body: { url: string }

Response: { message: string, id: number }
```

### PATCH /api/articles/:id
```
Body: {
  archived?: boolean,
  favorited?: boolean,
  tags?: string
}

Response: { message: string }
```

### DELETE /api/articles/:id
```
Response: { message: string }
```

## Development Workflow

```
1. Make changes to code
2. Save file
3. Vite/Node auto-reload (hot reload)
4. Test in browser
5. Repeat!
```

No build step needed for development - everything runs in real-time.

## Deployment Architecture (Future)

```
┌─────────────┐
│   Users     │
└──────┬──────┘
       │
┌──────▼───────────────────────────────┐
│  Frontend on Vercel/Netlify          │
│  (Static files + React app)          │
└──────┬───────────────────────────────┘
       │
       │ API Calls
       │
┌──────▼───────────────────────────────┐
│  Backend on Railway/Render           │
│  (Node.js + Express)                 │
│                                      │
│  ┌────────────────────────────────┐ │
│  │  Database (SQLite or Postgres) │ │
│  └────────────────────────────────┘ │
└──────────────────────────────────────┘
```

---

This architecture keeps everything simple and maintainable while being powerful enough for thousands of articles and fast enough for instant access!
