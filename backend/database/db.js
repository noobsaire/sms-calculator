/**
 * Database Module
 * SQLite database initialization and connection
 */

const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Database path
const dbPath = process.env.DB_PATH || path.join(__dirname, '../storage/database.db');
const dbDir = path.dirname(dbPath);

// Ensure storage directory exists
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Initialize database
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

/**
 * Initialize database schema
 */
function initializeDatabase() {
  try {
    // Admin credentials table
    db.exec(`
      CREATE TABLE IF NOT EXISTS admin_credentials (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Admin settings table (single row table with id = 1)
    db.exec(`
      CREATE TABLE IF NOT EXISTS admin_settings (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        cost_per_segment REAL NOT NULL DEFAULT 0.0075,
        carrier_fee REAL NOT NULL DEFAULT 0,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_by TEXT
      );
    `);

    // Insert default admin if no admin exists
    const adminExists = db.prepare('SELECT COUNT(*) as count FROM admin_credentials').get();
    if (adminExists.count === 0) {
      const bcrypt = require('bcryptjs');
      const defaultPassword = process.env.ADMIN_PASSWORD || 'admin123';
      const passwordHash = bcrypt.hashSync(defaultPassword, 10);
      
      db.prepare(`
        INSERT INTO admin_credentials (username, password_hash)
        VALUES (?, ?)
      `).run(process.env.ADMIN_USERNAME || 'admin', passwordHash);
      
      console.log('Default admin created: username=admin, password=admin123');
    }

    // Insert default settings if no settings exist
    const settingsExists = db.prepare('SELECT COUNT(*) as count FROM admin_settings WHERE id = 1').get();
    if (settingsExists.count === 0) {
      db.prepare(`
        INSERT INTO admin_settings (id, cost_per_segment, carrier_fee)
        VALUES (1, ?, ?)
      `).run(0.0075, 0);
      
      console.log('Default settings created');
    }

    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}

// Initialize database on module load (with error handling)
try {
  initializeDatabase();
} catch (error) {
  console.error('Failed to initialize database:', error);
  // Don't throw - allow app to continue (database may be created on first query)
}

module.exports = db;

