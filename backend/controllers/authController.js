/**
 * Authentication Controller
 * Handles admin login and authentication
 */

const { generateToken } = require('../middleware/auth');
const AuthService = require('../services/AuthService');

class AuthController {
  /**
   * Admin login
   * POST /api/auth/login
   */
  static async login(req, res) {
    try {
      const { username, password } = req.body;

      // Validate input
      if (!username || !password) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Username and password are required'
          }
        });
      }

      // Authenticate admin using database
      if (!AuthService.authenticateAdmin(username, password)) {
        return res.status(401).json({
          success: false,
          error: {
            code: 'AUTHENTICATION_ERROR',
            message: 'Invalid username or password'
          }
        });
      }

      // Generate token
      const token = generateToken(username);

      return res.json({
        success: true,
        message: 'Login successful',
        token
      });
    } catch (error) {
      console.error('Login error:', error);
      return res.status(500).json({
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: error.message || 'An error occurred during login'
        }
      });
    }
  }
}

module.exports = AuthController;

