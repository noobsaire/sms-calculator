/**
 * API Routes
 * Defines all API endpoints
 */

const express = require('express');
const router = express.Router();

const CalculateController = require('../controllers/calculateController');
const SettingsController = require('../controllers/settingsController');
const AuthController = require('../controllers/authController');
const { requireAuth } = require('../middleware/auth');

// Public endpoints
router.post('/calculate', CalculateController.calculate);
router.post('/auth/login', AuthController.login);

// Protected endpoints (require authentication)
router.get('/settings', requireAuth, SettingsController.getSettings);
router.put('/settings', requireAuth, SettingsController.updateSettings);

module.exports = router;

