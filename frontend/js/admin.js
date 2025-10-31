/**
 * Admin Settings Frontend Application
 * Handles admin UI interactions and API communication
 */

const API_BASE_URL = 'http://localhost:3000/api';

// Check authentication on page load
window.addEventListener('DOMContentLoaded', () => {
    const token = sessionStorage.getItem('adminToken');
    if (!token) {
        // Redirect to login if not authenticated
        window.location.href = '/login';
        return;
    }
    // Continue initialization if authenticated
    if (initializeElements()) {
        setupEventListeners();
        loadCurrentSettings();
        
        // Add logout button
        const logoutBtn = document.createElement('button');
        logoutBtn.className = 'btn btn-primary';
        logoutBtn.style.marginTop = '20px';
        logoutBtn.textContent = 'Logout';
        logoutBtn.addEventListener('click', () => {
            sessionStorage.removeItem('adminToken');
            window.location.href = '/login';
        });
        const backLink = document.querySelector('a[href="/"]');
        if (backLink && backLink.parentElement) {
            backLink.parentElement.appendChild(logoutBtn);
        }
    }
});

// DOM Elements - wait for DOM to be ready
let settingsForm, saveSettingsBtn, settingsSuccess, settingsError;

// Initialize DOM elements
function initializeElements() {
    settingsForm = document.getElementById('settings-form');
    saveSettingsBtn = document.getElementById('save-settings-btn');
    settingsSuccess = document.getElementById('settings-success');
    settingsError = document.getElementById('settings-error');
    
    if (!settingsForm || !saveSettingsBtn) {
        console.error('Required DOM elements not found');
        return false;
    }
    return true;
}

// Settings form submission
function setupEventListeners() {
    if (!settingsForm) return;
    
    settingsForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const costPerSegment = parseFloat(document.getElementById('cost-per-segment').value);
        const carrierFee = parseFloat(document.getElementById('carrier-fee').value);

        // Validation
        if (isNaN(costPerSegment) || costPerSegment < 0) {
            showSettingsError('Cost per segment must be a non-negative number');
            return;
        }

        if (isNaN(carrierFee) || carrierFee < 0) {
            showSettingsError('Carrier fee must be a non-negative number');
            return;
        }

        // Disable button and show loading
        setLoading(saveSettingsBtn, true);

        try {
            const token = sessionStorage.getItem('adminToken');
            if (!token) {
                showSettingsError('Session expired. Please login again.');
                setTimeout(() => {
                    window.location.href = '/login';
                }, 2000);
                return;
            }

            const response = await fetch(`${API_BASE_URL}/settings`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ costPerSegment, carrierFee }),
            });

            const data = await response.json();

            if (data.success) {
                showSettingsSuccess('Settings updated successfully!');
                hideSettingsError();
                loadCurrentSettings();
                // Update form values
                document.getElementById('cost-per-segment').value = data.data.costPerSegment;
                document.getElementById('carrier-fee').value = data.data.carrierFee;
            } else {
                showSettingsError(data.error?.message || 'Failed to update settings');
            }
        } catch (error) {
            console.error('Error:', error);
            showSettingsError('Failed to connect to server. Make sure the backend is running.');
        } finally {
            setLoading(saveSettingsBtn, false);
        }
    });
}

// Load current settings
async function loadCurrentSettings() {
    try {
        const token = sessionStorage.getItem('adminToken');
        if (!token) {
            window.location.href = '/login';
            return;
        }

        const response = await fetch(`${API_BASE_URL}/settings`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        const data = await response.json();

        if (data.success) {
            // Update display
            document.getElementById('current-cost-per-segment').textContent = 
                `$${data.data.costPerSegment.toFixed(4)}`;
            document.getElementById('current-carrier-fee').textContent = 
                `$${data.data.carrierFee.toFixed(4)}`;

            // Update form values
            document.getElementById('cost-per-segment').value = data.data.costPerSegment;
            document.getElementById('carrier-fee').value = data.data.carrierFee;
        }
    } catch (error) {
        console.error('Error loading settings:', error);
        document.getElementById('current-cost-per-segment').textContent = 'Error loading';
        document.getElementById('current-carrier-fee').textContent = 'Error loading';
    }
}

function showSettingsSuccess(message) {
    settingsSuccess.textContent = message;
    settingsSuccess.style.display = 'block';
    setTimeout(() => {
        settingsSuccess.style.display = 'none';
    }, 3000);
}

function showSettingsError(message) {
    settingsError.textContent = message;
    settingsError.style.display = 'block';
}

function hideSettingsError() {
    settingsError.style.display = 'none';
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


