const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.join(__dirname, 'data', 'phishing.db');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
db.serialize(() => {
  // Admin user table
  db.run(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Victims data table
  db.run(`
    CREATE TABLE IF NOT EXISTS victims (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      password TEXT NOT NULL,
      ip_address TEXT,
      user_agent TEXT,
      latitude REAL,
      longitude REAL,
      location_accuracy INTEGER,
      city TEXT,
      country TEXT,
      address TEXT,
      referrer TEXT,
      screen_resolution TEXT,
      time_on_page INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Page visits table
  db.run(`
    CREATE TABLE IF NOT EXISTS visits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ip_address TEXT,
      user_agent TEXT,
      page_url TEXT,
      referrer TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create default admin user (username: admin, password: 36545280)
  const hashedPassword = bcrypt.hashSync('36545280', 10);
  
  db.run(
    `INSERT OR IGNORE INTO admin_users (username, password) VALUES (?, ?)`,
    ['admin', hashedPassword]
  );
});

module.exports = db;