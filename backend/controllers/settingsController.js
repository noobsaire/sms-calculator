/**
 * Settings Controller
 * Handles admin settings requests
 */

const SettingsService = require('../services/SettingsService');

const settingsService = new SettingsService();

class SettingsController {
  /**
   * Get current settings
   * GET /api/settings
   */
  static async getSettings(req, res) {
    try {
      const settings = settingsService.getSettings();
      return res.json({
        success: true,
        data: settings
      });
    } catch (error) {
      console.error('Get settings error:', error);
      // If settings don't exist or have issues, return defaults
      return res.json({
        success: true,
        data: settingsService.defaultSettings || {
          costPerSegment: 0.0075,
          carrierFee: 0
        }
      });
    }
  }

  /**
   * Update settings
   * PUT /api/settings
   */
  static async updateSettings(req, res) {
    try {
      const { costPerSegment, carrierFee } = req.body;
      const username = req.user?.username || 'system';

      // Validate input - at least one field must be provided
      if (costPerSegment === undefined && carrierFee === undefined) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'At least one setting field (costPerSegment, carrierFee) must be provided'
          }
        });
      }

      // Prepare update object
      const updates = {};
      if (costPerSegment !== undefined) updates.costPerSegment = costPerSegment;
      if (carrierFee !== undefined) updates.carrierFee = carrierFee;

      // Update settings (synchronous now with SQLite)
      const updatedSettings = settingsService.updateSettings(updates, username);

      return res.json({
        success: true,
        message: 'Settings updated successfully',
        data: updatedSettings
      });
    } catch (error) {
      console.error('Update settings error:', error);
      
      // Check if it's a validation error
      if (error.message.includes('must be')) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: error.message
          }
        });
      }

      return res.status(500).json({
        success: false,
        error: {
          code: 'SETTINGS_ERROR',
          message: error.message || 'Failed to update settings'
        }
      });
    }
  }
}

module.exports = SettingsController;

