// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    feather.replace();
    initializeApp();
});

// Application state
let isGenerating = false;

function initializeApp() {
    // Set up event listeners
    document.getElementById('emailForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('emailContent').addEventListener('input', updateCharacterCount);
    
    // Check API health
    checkApiHealth();
    
    // Update character count initially
    updateCharacterCount();
}

function updateCharacterCount() {
    const textarea = document.getElementById('emailContent');
    const charCount = document.getElementById('charCount');
    const currentLength = textarea.value.length;
    
    charCount.textContent = currentLength;
    
    // Change color based on limit
    if (currentLength > 4500) {
        charCount.style.color = '#dc3545';
    } else if (currentLength > 4000) {
        charCount.style.color = '#ffc107';
    } else {
        charCount.style.color = '#6c757d';
    }
}

async function handleFormSubmit(event) {
    event.preventDefault();
    
    if (isGenerating) return;
    
    const emailContent = document.getElementById('emailContent').value.trim();
    const tone = document.getElementById('tone').value;
    
    // Validate input
    if (emailContent.length < 10) {
        showError('Email content must be at least 10 characters long.');
        return;
    }
    
    if (emailContent.length > 5000) {
        showError('Email content cannot exceed 5000 characters.');
        return;
    }
    
    // Start generation
    setLoadingState(true);
    
    try {
        const response = await generateEmailReply(emailContent, tone);
        
        if (response.success) {
            showSuccess(response.generatedEmail, response.originalTone);
        } else {
            showError(response.error || 'Unknown error occurred');
        }
        
    } catch (error) {
        console.error('Error generating email:', error);
        showError('Network error: Unable to connect to the email generation service. Please check your connection and try again.');
    } finally {
        setLoadingState(false);
    }
}

async function generateEmailReply(emailContent, tone) {
    const requestBody = {
        emailContent: emailContent,
        tone: tone || null
    };
    
    const response = await fetch('/api/email/generate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
    });
    
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
    }
    
    return await response.json();
}

async function checkApiHealth() {
    const statusIndicator = document.getElementById('statusIndicator');
    const statusText = document.getElementById('statusText');
    
    try {
        const response = await fetch('/api/email/health');
        
        if (response.ok) {
            statusIndicator.className = 'status-indicator online me-2';
            statusText.textContent = 'API service is online';
        } else {
            throw new Error('Service unavailable');
        }
    } catch (error) {
        statusIndicator.className = 'status-indicator offline me-2';
        statusText.textContent = 'API service is offline';
        console.error('Health check failed:', error);
    }
}

function setLoadingState(loading) {
    isGenerating = loading;
    const generateBtn = document.getElementById('generateBtn');
    const buttonText = document.getElementById('buttonText');
    const loadingSpinner = document.getElementById('loadingSpinner');
    
    if (loading) {
        generateBtn.disabled = true;
        buttonText.classList.add('d-none');
        loadingSpinner.classList.remove('d-none');
        hideAllStates();
    } else {
        generateBtn.disabled = false;
        buttonText.classList.remove('d-none');
        loadingSpinner.classList.add('d-none');
    }
}

function showSuccess(generatedEmail, tone) {
    hideAllStates();
    
    const successState = document.getElementById('successState');
    const emailDisplay = document.getElementById('generatedEmail');
    
    emailDisplay.textContent = generatedEmail;
    successState.classList.remove('d-none');
    
    feather.replace();
    console.log('Email generated successfully with tone:', tone);
}

function showError(errorMessage) {
    hideAllStates();
    
    const errorState = document.getElementById('errorState');
    const errorMessageElement = document.getElementById('errorMessage');
    
    errorMessageElement.textContent = errorMessage;
    errorState.classList.remove('d-none');
    
    feather.replace();
    console.error('Error generating email:', errorMessage);
}

function hideAllStates() {
    document.getElementById('emptyState').classList.add('d-none');
    document.getElementById('successState').classList.add('d-none');
    document.getElementById('errorState').classList.add('d-none');
}

function clearResults() {
    hideAllStates();
    document.getElementById('emptyState').classList.remove('d-none');
    feather.replace();
}

async function copyToClipboard() {
    const emailText = document.getElementById('generatedEmail').textContent;
    
    try {
        await navigator.clipboard.writeText(emailText);
        showCopyToast();
    } catch (error) {
        console.error('Failed to copy to clipboard:', error);
        alert('Failed to copy to clipboard. Please select and copy the text manually.');
    }
}

function showCopyToast() {
    const toast = new bootstrap.Toast(document.getElementById('copyToast'));
    toast.show();
    feather.replace();
}