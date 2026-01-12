import initSqlJs from 'sql.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync, writeFileSync, existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dbPath = join(__dirname, 'pocket.db');

let db;

// Initialize database
async function initDatabase() {
  const SQL = await initSqlJs();

  // Load existing database or create new one
  if (existsSync(dbPath)) {
    const buffer = readFileSync(dbPath);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
  }

  // Create articles table
  db.run(`
    CREATE TABLE IF NOT EXISTS articles (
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
    )
  `);

  // Create indexes for faster queries
  db.run(`CREATE INDEX IF NOT EXISTS idx_archived ON articles(archived)`);
  db.run(`CREATE INDEX IF NOT EXISTS idx_favorited ON articles(favorited)`);
  db.run(`CREATE INDEX IF NOT EXISTS idx_created_at ON articles(created_at DESC)`);

  return db;
}

// Save database to file
function saveDatabase() {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    writeFileSync(dbPath, buffer);
  }
}

// Wrapper functions for database operations
const database = {
  async init() {
    if (!db) {
      await initDatabase();
    }
    return db;
  },

  prepare(query) {
    return {
      run(...params) {
        const stmt = db.prepare(query);
        stmt.bind(params);
        stmt.step();
        const changes = db.getRowsModified();
        const lastId = db.exec('SELECT last_insert_rowid() as id')[0]?.values[0]?.[0];
        stmt.free();
        saveDatabase();
        return {
          changes,
          lastInsertRowid: lastId
        };
      },
      get(...params) {
        const stmt = db.prepare(query);
        stmt.bind(params);
        const result = stmt.step() ? stmt.getAsObject() : null;
        stmt.free();
        return result;
      },
      all(...params) {
        const stmt = db.prepare(query);
        stmt.bind(params);
        const results = [];
        while (stmt.step()) {
          results.push(stmt.getAsObject());
        }
        stmt.free();
        return results;
      }
    };
  }
};

export default database;
