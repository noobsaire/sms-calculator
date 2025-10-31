/**
 * Calculate Controller
 * Handles SMS calculation requests
 */

const SMSCalculatorService = require('../services/SMSCalculatorService');
const SettingsService = require('../services/SettingsService');

const settingsService = new SettingsService();

class CalculateController {
  /**
   * Calculate SMS segments and cost
   * POST /api/calculate
   */
  static async calculate(req, res) {
    try {
      const { message, quantity } = req.body;

      // Validate input
      if (!message || typeof message !== 'string') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Message is required and must be a string'
          }
        });
      }

      if (!quantity || typeof quantity !== 'number' || quantity <= 0 || !Number.isInteger(quantity)) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Quantity must be a positive integer'
          }
        });
      }

      // Get settings
      const settings = await settingsService.getSettings();

      // Calculate cost
      const result = SMSCalculatorService.calculateCost(message, quantity, settings);

      return res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Calculation error:', error);
      return res.status(500).json({
        success: false,
        error: {
          code: 'CALCULATION_ERROR',
          message: error.message || 'An error occurred during calculation'
        }
      });
    }
  }
}

module.exports = CalculateController;

