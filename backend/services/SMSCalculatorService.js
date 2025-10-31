/**
 * SMS Calculator Service
 * Calculates SMS segments and costs based on Twilio's segment calculation rules
 * 
 * Twilio segment rules:
 * - GSM-7 encoding: 160 characters per segment
 * - Unicode encoding: 70 characters per segment
 * - Messages longer than the limit are split into multiple segments
 * 
 * Smart Encoding: Automatically replaces Unicode characters with GSM-7 equivalents
 * when possible to reduce segment count and costs.
 */

class SMSCalculatorService {
  /**
   * Smart encoding character substitutions
   * Maps Unicode characters to their GSM-7 equivalents
   */
  static getSmartEncodingMap() {
    return {
      // Smart quote replacements
      '\u201C': '"', // Left double quotation mark → Straight quote
      '\u201D': '"', // Right double quotation mark → Straight quote
      '\u2018': "'", // Left single quotation mark → Apostrophe
      '\u2019': "'", // Right single quotation mark → Apostrophe
      '\u201A': "'", // Single low-9 quotation mark → Apostrophe
      '\u201B': "'", // Single high-reversed-9 quotation mark → Apostrophe
      
      // Em dash and en dash
      '\u2014': '-', // Em dash → Hyphen
      '\u2013': '-', // En dash → Hyphen
      
      // Ellipsis
      '\u2026': '...', // Horizontal ellipsis → Three dots
      
      // Currency symbols (some can stay if in extended GSM)
      '€': '\u20AC', // Euro (already in extended GSM)
      
      // Other common Unicode substitutions
      '\u2009': ' ', // Thin space → Regular space
      '\u2008': ' ', // Punctuation space → Regular space
      '\u2007': ' ', // Figure space → Regular space
      '\u2006': ' ', // Six-per-em space → Regular space
      '\u2005': ' ', // Four-per-em space → Regular space
      '\u2004': ' ', // Three-per-em space → Regular space
      '\u2003': ' ', // Em space → Regular space
      '\u2002': ' ', // En space → Regular space
      '\u2000': ' ', // En quad → Regular space
      '\u2001': ' ', // Em quad → Regular space
      '\u200B': '', // Zero-width space → Remove
      '\u200C': '', // Zero-width non-joiner → Remove
      '\u200D': '', // Zero-width joiner → Remove
      '\uFEFF': '', // Zero-width no-break space → Remove
    };
  }

  /**
   * Apply smart encoding by replacing Unicode characters with GSM-7 equivalents
   * @param {string} message - The message text
   * @param {boolean} applySmartEncoding - Whether to apply smart encoding
   * @returns {string} - Message with smart encoding applied
   */
  static applySmartEncoding(message, applySmartEncoding = true) {
    if (!applySmartEncoding) {
      return message;
    }

    const smartEncodingMap = this.getSmartEncodingMap();
    let result = message;

    // Replace characters according to smart encoding map
    for (const [unicode, gsm7] of Object.entries(smartEncodingMap)) {
      result = result.replace(new RegExp(unicode, 'g'), gsm7);
    }

    return result;
  }
  /**
   * Detect if message contains Unicode characters
   * @param {string} message - The message text
   * @returns {boolean} - True if message contains Unicode characters
   */
  static containsUnicode(message) {
    // GSM-7 basic set includes ASCII characters 0-127
    // Extended GSM-7 includes additional European characters (0x80-0xFF)
    // Any character outside these ranges requires Unicode encoding
    
    for (let i = 0; i < message.length; i++) {
      const charCode = message.charCodeAt(i);
      
      // Characters in range 0-127 are GSM-7 basic set
      if (charCode <= 0x007F) {
        continue;
      }
      
      // Characters in range 0x80-0xFF might be extended GSM-7
      if (charCode >= 0x0080 && charCode <= 0x00FF) {
        // Check if it's in extended GSM-7 set
        if (!this.isExtendedGSM(charCode)) {
          return true; // Not in extended GSM-7, must be Unicode
        }
      } else {
        // Any character above 0xFF is definitely Unicode
        return true;
      }
    }
    
    return false;
  }

  /**
   * Check if character is in extended GSM-7 set
   * @param {number} charCode - Character code
   * @returns {boolean}
   */
  static isExtendedGSM(charCode) {
    // Extended GSM-7 characters (European characters, etc.)
    const extendedGSM = [
      0x00A3, 0x00A5, 0x00A7, 0x00A0, 0x00A1, 0x00A4, 0x00A6, 0x00A8,
      0x00A9, 0x00AA, 0x00AB, 0x00AC, 0x00AE, 0x00AF, 0x00B0, 0x00B1,
      0x00B2, 0x00B3, 0x00B4, 0x00B5, 0x00B6, 0x00B7, 0x00B8, 0x00B9,
      0x00BA, 0x00BB, 0x00BC, 0x00BD, 0x00BE, 0x00BF, 0x00C0, 0x00C1,
      0x00C2, 0x00C4, 0x00C5, 0x00C6, 0x00C7, 0x00C8, 0x00C9, 0x00CA,
      0x00CB, 0x00CC, 0x00CD, 0x00CE, 0x00CF, 0x00D0, 0x00D1, 0x00D2,
      0x00D3, 0x00D4, 0x00D6, 0x00D8, 0x00D9, 0x00DA, 0x00DB, 0x00DC,
      0x00DD, 0x00DE, 0x00DF, 0x00E0, 0x00E1, 0x00E2, 0x00E4, 0x00E5,
      0x00E6, 0x00E7, 0x00E8, 0x00E9, 0x00EA, 0x00EB, 0x00EC, 0x00ED,
      0x00EE, 0x00EF, 0x00F0, 0x00F1, 0x00F2, 0x00F3, 0x00F4, 0x00F6,
      0x00F8, 0x00F9, 0x00FA, 0x00FB, 0x00FC, 0x00FD, 0x00FE
    ];
    return extendedGSM.includes(charCode);
  }

  /**
   * Calculate the number of segments required for a message
   * @param {string} message - The message text
   * @param {boolean} useSmartEncoding - Whether to apply smart encoding (default: true)
   * @returns {number} - Number of segments required
   */
  static calculateSegments(message, useSmartEncoding = true) {
    if (!message || message.length === 0) {
      return 1; // Empty message still counts as 1 segment
    }

    // Apply smart encoding if enabled
    const processedMessage = useSmartEncoding ? this.applySmartEncoding(message) : message;

    const isUnicode = this.containsUnicode(processedMessage);
    const charsPerSegment = isUnicode ? 70 : 160;
    
    // Calculate segments needed
    const segments = Math.ceil(processedMessage.length / charsPerSegment);
    return segments;
  }

  /**
   * Calculate the total cost for a message
   * @param {string} message - The message text
   * @param {number} quantity - Number of messages to send
   * @param {Object} settings - Cost settings { costPerSegment, carrierFee }
   * @param {boolean} useSmartEncoding - Whether to apply smart encoding (default: true)
   * @returns {Object} - Calculation results
   */
  static calculateCost(message, quantity, settings, useSmartEncoding = true) {
    const { costPerSegment = 0.0075, carrierFee = 0 } = settings || {};
    
    if (!message || message.trim().length === 0) {
      throw new Error('Message cannot be empty');
    }

    if (quantity <= 0 || !Number.isInteger(quantity)) {
      throw new Error('Quantity must be a positive integer');
    }

    if (costPerSegment < 0) {
      throw new Error('Cost per segment must be non-negative');
    }

    if (carrierFee < 0) {
      throw new Error('Carrier fee must be non-negative');
    }

    // Apply smart encoding if enabled
    const processedMessage = useSmartEncoding ? this.applySmartEncoding(message) : message;

    // Calculate segments per message (with smart encoding applied)
    const segmentsPerMessage = this.calculateSegments(message, useSmartEncoding);
    
    // Calculate total segments for all messages
    const totalSegments = segmentsPerMessage * quantity;
    
    // Calculate costs
    const costPerMessage = (segmentsPerMessage * costPerSegment) + carrierFee;
    const totalCost = (totalSegments * costPerSegment) + (quantity * carrierFee);
    
    // Determine encoding type (after smart encoding)
    const encoding = this.containsUnicode(processedMessage) ? 'Unicode' : 'GSM-7';
    
    return {
      segmentsPerMessage,
      totalSegments,
      costPerMessage: parseFloat(costPerMessage.toFixed(4)),
      totalCost: parseFloat(totalCost.toFixed(4)),
      encoding,
      messageLength: message.length,
      processedMessageLength: processedMessage.length,
      quantity,
      smartEncodingApplied: useSmartEncoding && (message !== processedMessage)
    };
  }
}

module.exports = SMSCalculatorService;

