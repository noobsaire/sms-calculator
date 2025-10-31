/**
 * Authentication Middleware
 * Validates admin authentication tokens
 */

const jwt = require('jsonwebtoken');

// Simple token secret (in production, use environment variable)
const JWT_SECRET = process.env.JWT_SECRET || 'sms-calculator-secret-key-change-in-production';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

/**
 * Generate JWT token for authenticated admin
 * @param {string} username - Admin username
 * @returns {string} JWT token
 */
function generateToken(username) {
    return jwt.sign({ username, role: 'admin' }, JWT_SECRET, { expiresIn: '24h' });
}

/**
 * Verify JWT token
 * @param {string} token - JWT token
 * @returns {Object|null} Decoded token or null if invalid
 */
function verifyToken(token) {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        return null;
    }
}

/**
 * Authenticate admin credentials
 * @param {string} username - Username
 * @param {string} password - Password
 * @returns {boolean} True if credentials are valid
 */
function authenticateAdmin(username, password) {
    return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
}

/**
 * Authentication middleware
 * Checks for valid JWT token in Authorization header
 */
function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            error: {
                code: 'UNAUTHORIZED',
                message: 'Authentication required'
            }
        });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    const decoded = verifyToken(token);

    if (!decoded) {
        return res.status(401).json({
            success: false,
            error: {
                code: 'UNAUTHORIZED',
                message: 'Invalid or expired token'
            }
        });
    }

    // Add user info to request
    req.user = decoded;
    next();
}

module.exports = {
    generateToken,
    verifyToken,
    authenticateAdmin,
    requireAuth,
    ADMIN_USERNAME,
    ADMIN_PASSWORD
};

