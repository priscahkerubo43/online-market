// Registration Form Handler
class RegistrationForm {
    constructor() {
        this.form = document.getElementById('registration-form');
        this.successMessage = document.getElementById('success-message');
        
        if (this.form) {
            this.setupEventListeners();
            this.setupRealTimeValidation();
        }
    }

    setupEventListeners() {
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Form reset
        const resetBtn = document.getElementById('reset-form');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetForm());
        }
        
        // Password strength indicator
        const passwordInput = document.getElementById('password');
        if (passwordInput) {
            passwordInput.addEventListener('input', () => this.checkPasswordStrength());
        }
        
        // Login link
        const loginLink = document.getElementById('login-link');
        if (loginLink) {
            loginLink.addEventListener('click', (e) => {
                e.preventDefault();
                alert('Login functionality would be implemented in a full application. For now, please continue with registration.');
            });
        }
    }

    setupRealTimeValidation() {
        const inputs = this.form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    validateField(input) {
        const errorId = `${input.id}-error`;
        const errorElement = document.getElementById(errorId);
        
        if (!errorElement) return;
        
        ValidationUtils.hideError(errorElement);
        
        switch(input.type) {
            case 'text':
                if (input.id === 'fullName' && input.value.trim().length < 2) {
                    ValidationUtils.showError(errorElement, 'Full name must be at least 2 characters');
                }
                break;
                
            case 'email':
                if (!ValidationUtils.validateEmail(input.value)) {
                    ValidationUtils.showError(errorElement, 'Please enter a valid email address');
                }
                break;
                
            case 'tel':
                if (!ValidationUtils.validatePhone(input.value)) {
                    ValidationUtils.showError(errorElement, 'Please enter a valid phone number (format: +254 700000000)');
                }
                break;
                
            case 'password':
                if (input.id === 'password') {
                    this.validatePassword();
                } else if (input.id === 'confirmPassword') {
                    this.validateConfirmPassword();
                }
                break;
        }
        
        if (input.required && !input.value.trim()) {
            ValidationUtils.showError(errorElement, 'This field is required');
        }
    }

    clearFieldError(input) {
        const errorId = `${input.id}-error`;
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            ValidationUtils.hideError(errorElement);
        }
    }

    validatePassword() {
        const password = document.getElementById('password');
        const errorElement = document.getElementById('password-error');
        
        if (!password || !errorElement) return;
        
        if (!ValidationUtils.validatePassword(password.value)) {
            ValidationUtils.showError(errorElement, 
                'Password must be at least 8 characters with uppercase, lowercase, and number'
            );
            return false;
        }
        
        ValidationUtils.hideError(errorElement);
        return true;
    }

    validateConfirmPassword() {
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        const errorElement = document.getElementById('confirm-password-error');
        
        if (!password || !confirmPassword || !errorElement) return;
        
        if (password.value !== confirmPassword.value) {
            ValidationUtils.showError(errorElement, 'Passwords do not match');
            return false;
        }
        
        ValidationUtils.hideError(errorElement);
        return true;
    }

    validateInterests() {
        const checkboxes = this.form.querySelectorAll('input[name="interests"]:checked');
        const errorElement = document.getElementById('interests-error');
        
        if (!errorElement) return true;
        
        if (checkboxes.length === 0) {
            ValidationUtils.showError(errorElement, 'Please select at least one interest');
            return false;
        }
        
        ValidationUtils.hideError(errorElement);
        return true;
    }

    validateConsent() {
        const consent = document.getElementById('consent');
        const errorElement = document.getElementById('consent-error');
        
        if (!consent || !errorElement) return true;
        
        if (!consent.checked) {
            ValidationUtils.showError(errorElement, 'You must agree to the privacy terms');
            return false;
        }
        
        ValidationUtils.hideError(errorElement);
        return true;
    }

    checkPasswordStrength() {
        const password = document.getElementById('password');
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        
        if (!password || !strengthBar || !strengthText) return;
        
        const passwordValue = password.value;
        let strength = 0;
        
        // Check length
        if (passwordValue.length >= 8) strength += 25;
        
        // Check for uppercase
        if (/[A-Z]/.test(passwordValue)) strength += 25;
        
        // Check for lowercase
        if (/[a-z]/.test(passwordValue)) strength += 25;
        
        // Check for numbers
        if (/[0-9]/.test(passwordValue)) strength += 25;
        
        // Update strength bar
        strengthBar.style.width = `${strength}%`;
        
        // Update strength text and color
        if (strength === 0) {
            strengthBar.style.backgroundColor = '#ddd';
            strengthText.textContent = 'No password';
        } else if (strength <= 50) {
            strengthBar.style.backgroundColor = '#dc3545';
            strengthText.textContent = 'Weak password';
        } else if (strength <= 75) {
            strengthBar.style.backgroundColor = '#ffc107';
            strengthText.textContent = 'Moderate password';
        } else {
            strengthBar.style.backgroundColor = '#28a745';
            strengthText.textContent = 'Strong password';
        }
    }

    validateAll() {
        let isValid = true;
        
        // Validate all fields
        const inputs = this.form.querySelectorAll('input[required], select[required]');
        inputs.forEach(input => {
            this.validateField(input);
            const errorId = `${input.id}-error`;
            const errorElement = document.getElementById(errorId);
            if (errorElement && errorElement.textContent) {
                isValid = false;
            }
        });
        
        // Validate password
        if (!this.validatePassword()) isValid = false;
        
        // Validate confirm password
        if (!this.validateConfirmPassword()) isValid = false;
        
        // Validate interests
        if (!this.validateInterests()) isValid = false;
        
        // Validate consent
        if (!this.validateConsent()) isValid = false;
        
        return isValid;
    }

    handleSubmit(e) {
        e.preventDefault();
        
        if (!this.validateAll()) {
            alert('Please fix the errors in the form before submitting.');
            return;
        }
        
        // Collect form data
        const formData = new FormData(this.form);
        const userData = {};
        
        for (let [key, value] of formData.entries()) {
            if (key === 'interests') {
                if (!userData[key]) userData[key] = [];
                userData[key].push(value);
            } else {
                userData[key] = value;
            }
        }
        
        // Store user data in localStorage (simulating backend storage)
        localStorage.setItem('userData', JSON.stringify(userData));
        
        // Set cookie for user greeting
        const fullName = document.getElementById('fullName').value;
        CookieManager.setCookie('user-name', fullName.split(' ')[0], 30);
        
        // Show success message
        this.showSuccessMessage();
        
        // Log registration data (for demonstration)
        console.log('Registration successful:', {
            userData,
            timestamp: new Date().toISOString(),
            compliance: 'Data Protection Act (2019) compliant'
        });
    }

    showSuccessMessage() {
        if (this.form && this.successMessage) {
            this.form.style.display = 'none';
            this.successMessage.style.display = 'block';
            
            // Update user greeting immediately
            const cookieConsent = new CookieConsent();
            cookieConsent.loadUserPreferences();
        }
    }

    resetForm() {
        // Clear all error messages
        const errorElements = this.form.querySelectorAll('.error-message');
        errorElements.forEach(element => {
            ValidationUtils.hideError(element);
        });
        
        // Reset password strength indicator
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        if (strengthBar && strengthText) {
            strengthBar.style.width = '0%';
            strengthBar.style.backgroundColor = '#ddd';
            strengthText.textContent = 'Password strength';
        }
    }
}

// Initialize registration form
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('registration-form')) {
        new RegistrationForm();
    }
});