// Contact Us Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = 'Thank you for your message! We will get back to you soon.';
    contactForm.parentNode.insertBefore(successMessage, contactForm);

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Basic form validation
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();

        let isValid = true;
        let errorMessage = '';

        // Clear previous error styles
        clearErrorStyles();

        // Name validation
        if (!name) {
            markFieldError('name', 'Please enter your name');
            isValid = false;
        } else if (name.length < 2) {
            markFieldError('name', 'Name must be at least 2 characters long');
            isValid = false;
        }

        // Email validation
        if (!email) {
            markFieldError('email', 'Please enter your email address');
            isValid = false;
        } else if (!isValidEmail(email)) {
            markFieldError('email', 'Please enter a valid email address');
            isValid = false;
        }

        // Subject validation
        if (!subject) {
            markFieldError('subject', 'Please select a subject');
            isValid = false;
        }

        // Message validation
        if (!message) {
            markFieldError('message', 'Please enter your message');
            isValid = false;
        } else if (message.length < 10) {
            markFieldError('message', 'Message must be at least 10 characters long');
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        // Here you would typically send the form data to a server
        // For now, we'll simulate a successful submission
        simulateFormSubmission();
    });

    // Add real-time validation
    const formFields = ['name', 'email', 'message'];
    formFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        field.addEventListener('blur', function() {
            validateField(this);
        });
        
        field.addEventListener('input', function() {
            clearFieldError(this);
        });
    });

    // Phone number formatting
    const phoneField = document.getElementById('phone');
    phoneField.addEventListener('input', function(e) {
        const x = e.target.value.replace(/\D/g, '').match(/(\d{0,3})(\d{0,3})(\d{0,4})/);
        e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
    });

    // Add animation to contact methods
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach(method => {
        method.style.opacity = '0';
        method.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            method.style.transition = 'opacity 0.5s, transform 0.5s';
            method.style.opacity = '1';
            method.style.transform = 'translateX(0)';
        }, 300);
    });

    // Function to validate email format
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Function to mark field with error
    function markFieldError(fieldId, message) {
        const field = document.getElementById(fieldId);
        field.style.borderColor = '#dc3545';
        
        // Create or update error message
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.style.color = '#dc3545';
            errorElement.style.fontSize = '0.875rem';
            errorElement.style.marginTop = '0.25rem';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    // Function to clear error styles
    function clearErrorStyles() {
        const fields = document.querySelectorAll('input, textarea, select');
        fields.forEach(field => {
            field.style.borderColor = '#ddd';
        });
        
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());
    }

    // Function to clear field error
    function clearFieldError(field) {
        field.style.borderColor = '#ddd';
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    // Function to validate individual field
    function validateField(field) {
        const value = field.value.trim();
        const fieldId = field.id;
        
        if (fieldId === 'name') {
            if (!value) {
                markFieldError(fieldId, 'Please enter your name');
            } else if (value.length < 2) {
                markFieldError(fieldId, 'Name must be at least 2 characters long');
            }
        } else if (fieldId === 'email') {
            if (!value) {
                markFieldError(fieldId, 'Please enter your email address');
            } else if (!isValidEmail(value)) {
                markFieldError(fieldId, 'Please enter a valid email address');
            }
        } else if (fieldId === 'message') {
            if (!value) {
                markFieldError(fieldId, 'Please enter your message');
            } else if (value.length < 10) {
                markFieldError(fieldId, 'Message must be at least 10 characters long');
            }
        }
    }

    // Function to simulate form submission
    function simulateFormSubmission() {
        // Show loading state
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Show success message
            successMessage.style.display = 'block';
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
            
            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 1500);
    }
});