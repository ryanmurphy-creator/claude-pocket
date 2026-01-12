# Beginner's Guide to Claude Pocket

Welcome! Since you mentioned you haven't coded much, this guide will explain what everything is and how it all works together.

## What Did We Just Build?

We created a complete web application with three parts:

1. **Backend Server** - The "brain" that stores and processes your articles
2. **Frontend App** - The beautiful interface you see in your browser
3. **Chrome Extension** - A quick-save button for your browser

Think of it like this:
- **Backend** = The kitchen in a restaurant (where the work happens)
- **Frontend** = The dining room (where customers interact)
- **Extension** = A delivery service (convenient way to send orders to the kitchen)

## How Does It Work?

### When You Save an Article:

1. You paste a URL or click the extension
2. The backend server visits that webpage
3. It uses Mozilla's "Readability" library to extract the clean article text (removing ads, navigation, etc.)
4. It saves the article to a database file called `pocket.db`
5. The frontend shows you all your saved articles

### The Technology Stack

Don't worry if these terms are unfamiliar - here's what each piece does:

#### Backend Technologies:

- **Node.js** - Lets us write server code in JavaScript (same language as websites)
- **Express** - A tool that makes building web servers easy
- **SQLite** - A simple database stored in a single file (no complex setup needed)
- **Readability** - Mozilla's tool that extracts clean article text from messy webpages

#### Frontend Technologies:

- **React** - A library for building interactive user interfaces
- **Vite** - A fast development tool that bundles and serves your app
- **CSS** - Makes everything look pretty with colors, spacing, and layout

#### Chrome Extension:

- **Manifest V3** - The modern format for Chrome extensions
- **HTML/CSS/JavaScript** - Standard web technologies for the popup

## Project Structure Explained

```
claude-pocket/
├── backend/              ← The server
│   ├── server.js         ← Main server code (handles requests)
│   ├── database.js       ← Database setup (creates tables)
│   ├── extractor.js      ← Article extraction logic
│   ├── package.json      ← List of dependencies (libraries we use)
│   └── pocket.db         ← Your database (created when you first run it)
│
├── frontend/             ← The web interface
│   ├── src/
│   │   ├── App.jsx       ← Main app component (UI logic)
│   │   ├── main.jsx      ← Entry point (starts React)
│   │   └── index.css     ← All the styling
│   ├── public/           ← Static files
│   ├── index.html        ← The base HTML page
│   └── package.json      ← Frontend dependencies
│
├── chrome-extension/     ← Browser extension
│   ├── manifest.json     ← Extension configuration
│   ├── popup.html        ← Extension UI
│   └── popup.js          ← Extension logic
│
├── README.md             ← Full documentation
├── SETUP.md              ← Setup instructions
├── start.sh              ← Convenience script to start everything
└── package.json          ← Root project configuration
```

## Key Concepts for Beginners

### What is a Server?

A server is just a program that waits for requests and sends responses. When you save an article, your browser sends a request to the server saying "Hey, save this URL!" and the server responds with "Done!" or "Error: couldn't save".

### What is an API?

API stands for "Application Programming Interface" - it's just a set of URLs that do specific things. Our API has these endpoints:

- `GET /api/articles` - Give me all articles
- `POST /api/articles` - Save a new article
- `DELETE /api/articles/123` - Delete article #123

### What is a Database?

A database is like a smart filing cabinet. Instead of paper files, it stores digital data in organized tables. Our database has one table called `articles` with columns like:

- `id` - Unique number for each article
- `url` - The web address
- `title` - Article title
- `content` - The extracted text
- `archived` - Is it archived? (0 = no, 1 = yes)

### What is localhost?

`localhost` is your computer talking to itself. When you go to `http://localhost:3000`, you're accessing a server running on your own machine. The number (3000) is called a "port" - like an apartment number for different services.

### What are Dependencies?

Dependencies are code libraries written by other developers that we use in our project. Instead of writing everything from scratch, we use:

- `express` - Someone already figured out how to build web servers easily
- `react` - Facebook built an amazing UI library
- `better-sqlite3` - Database experts made this database tool

When you run `npm install`, it downloads all these libraries into a `node_modules` folder.

## How to Make Changes

### Want to change colors?

Edit `frontend/src/index.css`

Look for colors like `#ef4444` (that's red) and change them. Try `#3b82f6` for blue!

### Want to add a feature?

1. Add it to the backend API (`backend/server.js`) if it needs data
2. Add it to the frontend UI (`frontend/src/App.jsx`) if it needs to be visible
3. Update the database if you need to store new information

### Want to change how articles are displayed?

Edit the `ArticleCard` or `ArticleReader` components in `frontend/src/App.jsx`

## Common Questions

### "Where is my data stored?"

In `backend/pocket.db` - it's a single file! You can back it up by copying this file.

### "Can other people access my articles?"

Not unless you give them access to your computer or deploy it to the internet. Right now it's only on your machine.

### "What if I break something?"

Don't worry! You can always:
1. Delete the project folder
2. Ask me to recreate it
3. Or check out the error message and Google it - that's what all developers do!

### "How do I learn more?"

Great resources for beginners:
- [freeCodeCamp.org](https://www.freecodecamp.org) - Free coding courses
- [MDN Web Docs](https://developer.mozilla.org) - Best web development reference
- [JavaScript.info](https://javascript.info) - Excellent JavaScript tutorial
- [React.dev](https://react.dev) - Official React documentation

## Next Steps for Learning

Now that you have a working app, try these exercises:

### Easy:
1. Change the app name from "Claude Pocket" to something else
2. Change the red color to your favorite color
3. Add more filter buttons (like "Recently Added")

### Medium:
1. Add a dark mode toggle
2. Add a search bar that filters articles
3. Change the grid layout to a list view

### Advanced:
1. Add user authentication (login/signup)
2. Add categories for organizing articles
3. Create a mobile app version

## Troubleshooting Tips

When something goes wrong:

1. **Read the error message** - It usually tells you what's wrong
2. **Check the Terminal** - Both backend and frontend show helpful errors
3. **Open Browser DevTools** - Press F12 in Chrome to see console errors
4. **Google it** - Copy the error message and search. You'll find solutions!
5. **Ask for help** - Programming communities are friendly (Stack Overflow, Reddit's r/learnprogramming)

## Understanding the Code

### Backend (backend/server.js)

```javascript
app.get('/api/articles', (req, res) => {
  // This is called when someone visits /api/articles
  // req = request (what they're asking for)
  // res = response (what we send back)
});
```

This is called a "route" - it handles requests to specific URLs.

### Frontend (frontend/src/App.jsx)

```javascript
const [articles, setArticles] = useState([]);
```

This is React "state" - it's like a variable that, when changed, automatically updates the UI.

### Database (backend/database.js)

```javascript
db.prepare('SELECT * FROM articles').all();
```

This is SQL - a language for talking to databases. This one says "SELECT all columns FROM the articles table".

## Deployment Basics

Right now your app only works on your computer. To make it accessible anywhere:

1. **Backend** needs a server (like Railway.app)
2. **Frontend** needs hosting (like Vercel)
3. **Database** can stay SQLite for personal use, or upgrade to PostgreSQL for multiple users

The README has detailed deployment instructions when you're ready!

## Final Thoughts

You've just built a real, working web application! This is the same technology used by companies like:

- Netflix (uses React for their UI)
- Spotify (uses Express for their API)
- Thousands of startups and apps

The hardest part is getting started - you've done that! Now you can build anything.

Remember: Every developer started as a beginner. The ones who succeed are the ones who keep experimenting, breaking things, and learning from errors.

Have fun coding! 🚀

---

**Questions?** Feel free to modify this project, experiment, and break things - that's how you learn best!
