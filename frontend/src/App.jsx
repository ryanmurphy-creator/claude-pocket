import { useState, useEffect } from 'react';

// Use environment variable for production, fallback to /api for development
const API_BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [newUrl, setNewUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    fetchArticles();
  }, [filter]);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      setError(null);

      let url = `${API_BASE}/articles`;
      const params = new URLSearchParams();

      if (filter === 'archived') {
        params.append('archived', 'true');
      } else if (filter === 'favorites') {
        params.append('favorited', 'true');
      } else if (filter === 'unread') {
        params.append('archived', 'false');
      }

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch articles');

      const data = await response.json();
      setArticles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddArticle = async (e) => {
    e.preventDefault();
    if (!newUrl.trim()) return;

    try {
      setSaving(true);
      setError(null);

      const response = await fetch(`${API_BASE}/articles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: newUrl })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to save article');
      }

      setNewUrl('');
      fetchArticles();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleArchive = async (id, archived) => {
    try {
      const response = await fetch(`${API_BASE}/articles/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ archived: !archived })
      });

      if (!response.ok) throw new Error('Failed to update article');

      fetchArticles();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleFavorite = async (id, favorited) => {
    try {
      const response = await fetch(`${API_BASE}/articles/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ favorited: !favorited })
      });

      if (!response.ok) throw new Error('Failed to update article');

      fetchArticles();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this article?')) return;

    try {
      const response = await fetch(`${API_BASE}/articles/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete article');

      fetchArticles();
    } catch (err) {
      setError(err.message);
    }
  };

  if (selectedArticle) {
    return (
      <div className="app">
        <div className="header">
          <div className="header-content">
            <h1>Claude Pocket</h1>
          </div>
        </div>
        <div className="main-content">
          <ArticleReader
            article={selectedArticle}
            onBack={() => setSelectedArticle(null)}
            onArchive={handleArchive}
            onFavorite={handleFavorite}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="header">
        <div className="header-content">
          <h1>Claude Pocket</h1>
          <div className="header-actions">
            <form className="add-article-form" onSubmit={handleAddArticle}>
              <input
                type="url"
                placeholder="Paste article URL..."
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                disabled={saving}
                required
              />
              <button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="filters">
        <div className="filters-content">
          <button
            className={`filter-button ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-button ${filter === 'unread' ? 'active' : ''}`}
            onClick={() => setFilter('unread')}
          >
            Unread
          </button>
          <button
            className={`filter-button ${filter === 'favorites' ? 'active' : ''}`}
            onClick={() => setFilter('favorites')}
          >
            Favorites
          </button>
          <button
            className={`filter-button ${filter === 'archived' ? 'active' : ''}`}
            onClick={() => setFilter('archived')}
          >
            Archive
          </button>
        </div>
      </div>

      <div className="main-content">
        {error && <div className="error">{error}</div>}

        {loading ? (
          <div className="loading">Loading articles...</div>
        ) : articles.length === 0 ? (
          <div className="empty-state">
            <h2>No articles yet</h2>
            <p>Save your first article by pasting a URL above</p>
          </div>
        ) : (
          <div className="articles-grid">
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onRead={() => setSelectedArticle(article)}
                onArchive={() => handleArchive(article.id, article.archived)}
                onFavorite={() => handleFavorite(article.id, article.favorited)}
                onDelete={() => handleDelete(article.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ArticleCard({ article, onRead, onArchive, onFavorite, onDelete }) {
  return (
    <div className="article-card">
      {article.image_url && (
        <img
          src={article.image_url}
          alt={article.title}
          className="article-image"
          onClick={onRead}
        />
      )}
      <div className="article-content" onClick={onRead}>
        <div className="article-meta">
          {article.site_name && <span>{article.site_name}</span>}
          {article.reading_time && <span>{article.reading_time} min read</span>}
        </div>
        <h3 className="article-title">{article.title || 'Untitled'}</h3>
        {article.excerpt && (
          <p className="article-excerpt">{article.excerpt}</p>
        )}
      </div>
      <div className="article-actions">
        <button
          className="action-button"
          onClick={(e) => {
            e.stopPropagation();
            onArchive();
          }}
        >
          {article.archived ? 'Unarchive' : 'Archive'}
        </button>
        <button
          className="action-button"
          onClick={(e) => {
            e.stopPropagation();
            onFavorite();
          }}
        >
          {article.favorited ? '★' : '☆'}
        </button>
        <button
          className="action-button danger"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

function ArticleReader({ article, onBack, onArchive, onFavorite }) {
  return (
    <div className="article-reader">
      <div className="reader-header">
        <button className="back-button" onClick={onBack}>
          ← Back to List
        </button>
        <h1 className="reader-title">{article.title || 'Untitled'}</h1>
        <div className="reader-meta">
          {article.author && <span>By {article.author}</span>}
          {article.site_name && <span>{article.site_name}</span>}
          {article.reading_time && <span>{article.reading_time} min read</span>}
          {article.word_count && <span>{article.word_count} words</span>}
        </div>
        <div className="article-actions" style={{ marginTop: '1rem' }}>
          <button
            className="action-button"
            onClick={() => onArchive(article.id, article.archived)}
          >
            {article.archived ? 'Unarchive' : 'Archive'}
          </button>
          <button
            className="action-button"
            onClick={() => onFavorite(article.id, article.favorited)}
          >
            {article.favorited ? '★ Favorited' : '☆ Favorite'}
          </button>
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="action-button"
            style={{ textDecoration: 'none', display: 'inline-block' }}
          >
            View Original
          </a>
        </div>
      </div>
      <div
        className="reader-content"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </div>
  );
}

export default App;
