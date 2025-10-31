/**
 * SMS Calculator Frontend Application
 * Handles calculator UI interactions and API communication
 */

const API_BASE_URL = 'http://localhost:3000/api';

// DOM Elements
const calculatorForm = document.getElementById('calculator-form');
const messageTextarea = document.getElementById('message');
const charCount = document.getElementById('char-count');
const segmentsCount = document.getElementById('segments-count');
const segmentPreview = document.getElementById('segment-preview');
const calculateBtn = document.getElementById('calculate-btn');
const resultsDiv = document.getElementById('results');
const errorMessage = document.getElementById('error-message');
const quantityInput = document.getElementById('quantity');

// Extended GSM-7 character codes
const EXTENDED_GSM = [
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

/**
 * Smart encoding character substitutions (same as backend)
 */
function getSmartEncodingMap() {
    return {
        '\u201C': '"', '\u201D': '"', '\u2018': "'", '\u2019': "'", '\u201A': "'", '\u201B': "'",
        '\u2014': '-', '\u2013': '-', '\u2026': '...',
        '\u2009': ' ', '\u2008': ' ', '\u2007': ' ', '\u2006': ' ',
        '\u2005': ' ', '\u2004': ' ', '\u2003': ' ', '\u2002': ' ',
        '\u2000': ' ', '\u2001': ' ', '\u200B': '', '\u200C': '',
        '\u200D': '', '\uFEFF': ''
    };
}

/**
 * Apply smart encoding by replacing Unicode characters with GSM-7 equivalents
 */
function applySmartEncoding(message, applySmartEncoding = true) {
    if (!applySmartEncoding) return message;
    
    const smartEncodingMap = getSmartEncodingMap();
    let result = message;
    
    for (const [unicode, gsm7] of Object.entries(smartEncodingMap)) {
        result = result.replace(new RegExp(unicode.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), gsm7);
    }
    
    return result;
}

/**
 * Check if message contains Unicode characters
 */
function containsUnicode(message) {
    for (let i = 0; i < message.length; i++) {
        const charCode = message.charCodeAt(i);
        
        if (charCode <= 0x007F) {
            continue; // GSM-7 basic set
        }
        
        if (charCode >= 0x0080 && charCode <= 0x00FF) {
            if (!EXTENDED_GSM.includes(charCode)) {
                return true; // Not in extended GSM-7, must be Unicode
            }
        } else {
            return true; // Any character above 0xFF is definitely Unicode
        }
    }
    
    return false;
}

/**
 * Calculate segments for a message (client-side for real-time preview)
 * Uses smart encoding to optimize segment count
 */
function calculateSegments(message, useSmartEncoding = true) {
    if (!message || message.length === 0) {
        return 1; // Empty message still counts as 1 segment
    }

    // Apply smart encoding if enabled
    const processedMessage = useSmartEncoding ? applySmartEncoding(message) : message;
    
    const isUnicode = containsUnicode(processedMessage);
    const charsPerSegment = isUnicode ? 70 : 160;
    
    return Math.ceil(processedMessage.length / charsPerSegment);
}

/**
 * Update real-time preview as user types
 */
function updatePreview() {
    const message = messageTextarea.value;
    const count = message.length;
    const segments = calculateSegments(message);
    
    charCount.textContent = count;
    segmentsCount.textContent = segments;
    
    // Show/hide segment preview
    if (count > 0) {
        segmentPreview.style.display = 'inline';
    } else {
        segmentPreview.style.display = 'none';
    }
}

// Character counter and segment preview on input
messageTextarea.addEventListener('input', updatePreview);

// Emoji picker data (common Android/iOS emojis)
const emojiData = {
    smileys: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓'],
    people: ['👶', '👧', '🧒', '👦', '👩', '🧑', '👨', '👵', '🧓', '👴', '👲', '👳', '👮', '👷', '💂', '🕵️', '👩‍⚕️', '👨‍⚕️', '👩‍🌾', '👨‍🌾', '👩‍🍳', '👨‍🍳', '👩‍🎓', '👨‍🎓', '👩‍🎤', '👨‍🎤', '👩‍🏫', '👨‍🏫', '👩‍🏭', '👨‍🏭', '👩‍💻', '👨‍💻', '👩‍💼', '👨‍💼', '👩‍🔧', '👨‍🔧', '👩‍🔬', '👨‍🔬', '👩‍🎨', '👨‍🎨', '👩‍🚀', '👨‍🚀', '👩‍✈️', '👨‍✈️', '👩‍🚒', '👨‍🚒', '👮‍♀️', '👮‍♂️'],
    animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐽', '🐸', '🐵', '🙈', '🙉', '🙊', '🐒', '🐔', '🐧', '🐦', '🐤', '🐣', '🐥', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞', '🐜', '🦟', '🦗', '🕷️', '🦂', '🐢', '🐍', '🦎', '🦖', '🦕', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡', '🐠', '🐟', '🐬', '🐳', '🐋', '🦈'],
    food: ['🍏', '🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🍆', '🥑', '🥦', '🥬', '🥒', '🌶️', '🌽', '🥕', '🥔', '🍠', '🥐', '🥯', '🍞', '🥖', '🥨', '🧀', '🥚', '🍳', '🥞', '🥓', '🥩', '🍗', '🍖', '🦴', '🌭', '🍔', '🍟', '🍕', '🥪', '🥙', '🌮', '🌯', '🥗', '🥘', '🥫', '🍝', '🍜', '🍲', '🍛', '🍣', '🍱', '🥟', '🍤'],
    travel: ['🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑', '🚒', '🚐', '🚚', '🚛', '🚜', '🛴', '🚲', '🛵', '🏍️', '🚨', '🚔', '🚍', '🚘', '🚖', '🚡', '🚠', '🚟', '🚃', '🚋', '🚞', '🚝', '🚄', '🚅', '🚈', '🚂', '🚆', '🚇', '🚊', '🚉', '✈️', '🛫', '🛬', '🛩️', '💺', '🚁', '🚟', '🚠', '🚀', '🛸', '🚤', '🛥️', '🛳️', '⛴️', '🚢'],
    activities: ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱', '🏓', '🏸', '🥅', '🏒', '🏑', '🏏', '⛳', '🏹', '🎣', '🥊', '🥋', '🎽', '🛷', '⛷️', '🏂', '🏋️‍♀️', '🏋️', '🤼‍♀️', '🤼‍♂️', '🤸‍♀️', '🤸‍♂️', '⛹️‍♀️', '⛹️', '🤺', '🤾‍♀️', '🤾‍♂️', '🏌️‍♀️', '🏌️', '🏇', '🧘‍♀️', '🧘‍♂️', '🏄‍♀️', '🏄', '🏊‍♀️', '🏊'],
    objects: ['⌚', '📱', '📲', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '🖲️', '🕹️', '🗜️', '💾', '💿', '📀', '📼', '📷', '📸', '📹', '🎥', '📽️', '🎞️', '📞', '☎️', '📟', '📠', '📺', '📻', '🎙️', '🎚️', '🎛️', '🧭', '⏱️', '⏲️', '⏰', '🕰️', '⌛', '⏳', '📡', '🔋', '🔌', '💡', '🔦', '🕯️', '🧯', '🛢️', '💸', '💵', '💴', '💶', '💷'],
    symbols: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '☮️', '✝️', '☪️', '🕉️', '☸️', '✡️', '🔯', '🕎', '☯️', '☦️', '🛐', '⛎', '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓', '🆔', '⚛️', '🉑', '☢️', '☣️', '📴', '📳', '🈶', '🈚', '🈸', '🈺', '🈷️', '✴️', '🆚', '💮', '🉐', '㊙️', '㊗️', '🈴', '🈵', '🈹', '🈲']
};

// Initialize emoji picker
let currentCategory = 'smileys';
let emojiBtn, emojiPicker, emojiPickerBody, emojiCategories;

function initializeEmojiPicker() {
    emojiBtn = document.getElementById('emoji-btn');
    emojiPicker = document.getElementById('emoji-picker');
    emojiPickerBody = document.getElementById('emoji-picker-body');
    emojiCategories = document.querySelectorAll('.emoji-category');

    if (!emojiBtn || !emojiPicker || !emojiPickerBody) {
        console.error('Emoji picker elements not found');
        return;
    }

    // Toggle emoji picker
    emojiBtn.addEventListener('click', (e) => {
        e.preventDefault();
        emojiPicker.style.display = emojiPicker.style.display === 'none' ? 'block' : 'none';
        if (emojiPicker.style.display === 'block') {
            loadEmojis(currentCategory);
        }
    });

    // Category switching
    emojiCategories.forEach(category => {
        category.addEventListener('click', () => {
            emojiCategories.forEach(c => c.classList.remove('active'));
            category.classList.add('active');
            currentCategory = category.dataset.category;
            loadEmojis(currentCategory);
        });
    });
}

// Load emojis for a category
function loadEmojis(category) {
    emojiPickerBody.innerHTML = '';
    const emojis = emojiData[category] || [];
    
    emojis.forEach(emoji => {
        const emojiBtn = document.createElement('button');
        emojiBtn.type = 'button';
        emojiBtn.className = 'emoji-item';
        emojiBtn.textContent = emoji;
        emojiBtn.title = emoji;
        emojiBtn.addEventListener('click', () => insertEmoji(emoji));
        emojiPickerBody.appendChild(emojiBtn);
    });
}

// Insert emoji into textarea
function insertEmoji(emoji) {
    const textarea = messageTextarea;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const before = text.substring(0, start);
    const after = text.substring(end);
    
    textarea.value = before + emoji + after;
    textarea.selectionStart = textarea.selectionEnd = start + emoji.length;
    textarea.focus();
    
    // Update preview
    updatePreview();
    
    // Trigger input event to update preview
    textarea.dispatchEvent(new Event('input'));
}

// Close emoji picker when clicking outside
document.addEventListener('click', (e) => {
    if (emojiPicker && !emojiPicker.contains(e.target) && e.target !== emojiBtn) {
        emojiPicker.style.display = 'none';
    }
});

// Calculator form submission
calculatorForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const message = messageTextarea.value.trim();
    const quantity = parseInt(quantityInput.value);

    // Validation
    if (!message) {
        showError('Please enter a message');
        return;
    }

    if (quantity < 1 || !Number.isInteger(quantity)) {
        showError('Quantity must be a positive integer');
        return;
    }

    // Disable button and show loading
    setLoading(calculateBtn, true);

    try {
        const response = await fetch(`${API_BASE_URL}/calculate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message, quantity }),
        });

        const data = await response.json();

        if (data.success) {
            displayResults(data.data);
            hideError();
        } else {
            showError(data.error?.message || 'Calculation failed');
            hideResults();
        }
    } catch (error) {
        console.error('Error:', error);
        showError('Failed to connect to server. Make sure the backend is running.');
        hideResults();
    } finally {
        setLoading(calculateBtn, false);
    }
});

// Display calculation results
function displayResults(data) {
    document.getElementById('result-encoding').textContent = data.encoding;
    document.getElementById('result-length').textContent = `${data.messageLength} chars`;
    document.getElementById('result-segments-per').textContent = data.segmentsPerMessage;
    document.getElementById('result-total-segments').textContent = data.totalSegments;
    document.getElementById('result-cost-per').textContent = `$${data.costPerMessage.toFixed(4)}`;
    document.getElementById('result-total-cost').textContent = `$${data.totalCost.toFixed(4)}`;
    
    resultsDiv.style.display = 'block';
}

function hideResults() {
    resultsDiv.style.display = 'none';
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}

function hideError() {
    errorMessage.style.display = 'none';
}

function setLoading(button, isLoading) {
    const btnText = button.querySelector('.btn-text');
    const btnLoading = button.querySelector('.btn-loading');
    
    if (isLoading) {
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-flex';
        button.disabled = true;
    } else {
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        button.disabled = false;
    }
}

// Initialize preview and emoji picker on page load
window.addEventListener('DOMContentLoaded', () => {
    updatePreview();
    initializeEmojiPicker();
});

