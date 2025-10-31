/**
 * Settings Service
 * Manages admin settings (cost per segment, carrier fees) using SQLite database
 */

const db = require('../database/db');

class SettingsService {
  constructor() {
    this.defaultSettings = {
      costPerSegment: 0.0075, // Default Twilio cost per segment
      carrierFee: 0 // Default carrier fee
    };
  }

  /**
   * Load settings from database
   * @returns {Object} Settings object
   */
  getSettings() {
    try {
      const settings = db.prepare(`
        SELECT cost_per_segment as costPerSegment, carrier_fee as carrierFee
        FROM admin_settings
        WHERE id = 1
      `).get();

      if (!settings) {
        // No settings found, return defaults
        return this.defaultSettings;
      }

      return {
        costPerSegment: settings.costPerSegment || this.defaultSettings.costPerSegment,
        carrierFee: settings.carrierFee || this.defaultSettings.carrierFee
      };
    } catch (error) {
      console.error('Get settings error:', error);
      return this.defaultSettings;
    }
  }

  /**
   * Save settings to database
   * @param {Object} settings - Settings object
   * @param {string} updatedBy - Username of the user updating settings
   * @returns {boolean} True if save successful
   */
  saveSettings(settings, updatedBy = 'system') {
    try {
      // Validate settings
      this.validateSettings(settings);
      
      // Get existing settings to merge
      const existing = this.getSettings();
      const merged = { ...existing, ...settings };
      
      // Check if settings row exists
      const settingsExists = db.prepare('SELECT COUNT(*) as count FROM admin_settings WHERE id = 1').get();
      
      if (settingsExists.count > 0) {
        // Update existing settings
        db.prepare(`
          UPDATE admin_settings
          SET cost_per_segment = ?, carrier_fee = ?, updated_at = CURRENT_TIMESTAMP, updated_by = ?
          WHERE id = 1
        `).run(
          merged.costPerSegment,
          merged.carrierFee,
          updatedBy
        );
      } else {
        // Insert new settings row
        db.prepare(`
          INSERT INTO admin_settings (id, cost_per_segment, carrier_fee, updated_by)
          VALUES (1, ?, ?, ?)
        `).run(
          merged.costPerSegment,
          merged.carrierFee,
          updatedBy
        );
      }

      return true;
    } catch (error) {
      console.error('Save settings error:', error);
      throw new Error(`Failed to save settings: ${error.message}`);
    }
  }

  /**
   * Update settings
   * @param {Object} newSettings - Partial settings object to update
   * @param {string} updatedBy - Username of the user updating settings
   * @returns {Object} Updated settings
   */
  updateSettings(newSettings, updatedBy = 'system') {
    const currentSettings = this.getSettings();
    const updated = { ...currentSettings, ...newSettings };
    this.saveSettings(updated, updatedBy);
    return updated;
  }

  /**
   * Validate settings object
   * @param {Object} settings - Settings to validate
   * @throws {Error} If validation fails
   */
  validateSettings(settings) {
    if (!settings || typeof settings !== 'object') {
      throw new Error('Settings must be an object');
    }

    if (settings.costPerSegment !== undefined) {
      if (typeof settings.costPerSegment !== 'number' || isNaN(settings.costPerSegment)) {
        throw new Error('costPerSegment must be a number');
      }
      if (settings.costPerSegment < 0) {
        throw new Error('costPerSegment must be non-negative');
      }
    }

    if (settings.carrierFee !== undefined) {
      if (typeof settings.carrierFee !== 'number' || isNaN(settings.carrierFee)) {
        throw new Error('carrierFee must be a number');
      }
      if (settings.carrierFee < 0) {
        throw new Error('carrierFee must be non-negative');
      }
    }
  }
}

module.exports = SettingsService;
