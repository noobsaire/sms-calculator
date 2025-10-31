/**
 * Authentication Service
 * Manages admin credentials using SQLite database
 */

const db = require('../database/db');
const bcrypt = require('bcryptjs');

class AuthService {
  /**
   * Authenticate admin credentials
   * @param {string} username - Username
   * @param {string} password - Plain text password
   * @returns {boolean} True if credentials are valid
   */
  static authenticateAdmin(username, password) {
    try {
      const admin = db.prepare(`
        SELECT id, username, password_hash
        FROM admin_credentials
        WHERE username = ?
      `).get(username);

      if (!admin) {
        return false;
      }

      // Verify password
      return bcrypt.compareSync(password, admin.password_hash);
    } catch (error) {
      console.error('Authentication error:', error);
      return false;
    }
  }

  /**
   * Update admin password
   * @param {string} username - Username
   * @param {string} newPassword - New plain text password
   * @returns {boolean} True if update successful
   */
  static updatePassword(username, newPassword) {
    try {
      const passwordHash = bcrypt.hashSync(newPassword, 10);
      
      const result = db.prepare(`
        UPDATE admin_credentials
        SET password_hash = ?, updated_at = CURRENT_TIMESTAMP
        WHERE username = ?
      `).run(passwordHash, username);

      return result.changes > 0;
    } catch (error) {
      console.error('Password update error:', error);
      return false;
    }
  }

  /**
   * Get admin by username
   * @param {string} username - Username
   * @returns {Object|null} Admin object or null
   */
  static getAdmin(username) {
    try {
      return db.prepare(`
        SELECT id, username, created_at, updated_at
        FROM admin_credentials
        WHERE username = ?
      `).get(username);
    } catch (error) {
      console.error('Get admin error:', error);
      return null;
    }
  }
}

module.exports = AuthService;

