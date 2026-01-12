import express from 'express';
import cors from 'cors';
import db from './database.js';
import { extractArticle } from './extractor.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize database
await db.init();

// Middleware
app.use(cors());
app.use(express.json());

// Get all articles
app.get('/api/articles', (req, res) => {
  try {
    const { archived, favorited, search } = req.query;

    let query = 'SELECT * FROM articles WHERE 1=1';
    const params = [];

    if (archived !== undefined) {
      query += ' AND archived = ?';
      params.push(archived === 'true' ? 1 : 0);
    }

    if (favorited !== undefined) {
      query += ' AND favorited = ?';
      params.push(favorited === 'true' ? 1 : 0);
    }

    if (search) {
      query += ' AND (title LIKE ? OR content LIKE ? OR excerpt LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    query += ' ORDER BY created_at DESC';

    const stmt = db.prepare(query);
    const articles = stmt.all(...params);

    res.json(articles);
  } catch (error) {
    console.error('Error fetching articles:', error);
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

// Get single article
app.get('/api/articles/:id', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM articles WHERE id = ?');
    const article = stmt.get(req.params.id);

    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    res.json(article);
  } catch (error) {
    console.error('Error fetching article:', error);
    res.status(500).json({ error: 'Failed to fetch article' });
  }
});

// Save new article
app.post('/api/articles', async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Check if article already exists
    const existingStmt = db.prepare('SELECT id FROM articles WHERE url = ?');
    const existing = existingStmt.get(url);

    if (existing) {
      return res.status(200).json({
        message: 'Article already saved',
        id: existing.id
      });
    }

    // Extract article content
    console.log('Extracting article from:', url);
    const articleData = await extractArticle(url);

    // Save to database
    const stmt = db.prepare(`
      INSERT INTO articles (
        url, title, content, excerpt, author, site_name,
        image_url, word_count, reading_time
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      url,
      articleData.title,
      articleData.content,
      articleData.excerpt,
      articleData.author,
      articleData.siteName,
      articleData.imageUrl,
      articleData.wordCount,
      articleData.readingTime
    );

    res.status(201).json({
      message: 'Article saved successfully',
      id: result.lastInsertRowid
    });
  } catch (error) {
    console.error('Error saving article:', error);
    res.status(500).json({ error: 'Failed to save article: ' + error.message });
  }
});

// Update article (archive, favorite, tags)
app.patch('/api/articles/:id', (req, res) => {
  try {
    const { archived, favorited, tags } = req.body;
    const updates = [];
    const params = [];

    if (archived !== undefined) {
      updates.push('archived = ?');
      params.push(archived ? 1 : 0);
    }

    if (favorited !== undefined) {
      updates.push('favorited = ?');
      params.push(favorited ? 1 : 0);
    }

    if (tags !== undefined) {
      updates.push('tags = ?');
      params.push(tags);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No updates provided' });
    }

    updates.push('updated_at = CURRENT_TIMESTAMP');
    params.push(req.params.id);

    const query = `UPDATE articles SET ${updates.join(', ')} WHERE id = ?`;
    const stmt = db.prepare(query);
    const result = stmt.run(...params);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Article not found' });
    }

    res.json({ message: 'Article updated successfully' });
  } catch (error) {
    console.error('Error updating article:', error);
    res.status(500).json({ error: 'Failed to update article' });
  }
});

// Delete article
app.delete('/api/articles/:id', (req, res) => {
  try {
    const stmt = db.prepare('DELETE FROM articles WHERE id = ?');
    const result = stmt.run(req.params.id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Article not found' });
    }

    res.json({ message: 'Article deleted successfully' });
  } catch (error) {
    console.error('Error deleting article:', error);
    res.status(500).json({ error: 'Failed to delete article' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Claude Pocket backend running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});
