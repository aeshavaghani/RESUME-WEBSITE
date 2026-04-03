// Contact Page JavaScript

// Form validation and submission
const contactForm = document.getElementById('contactForm');
const charCount = document.getElementById('charCount');
const messageTextarea = document.getElementById('message');

// Character counter
messageTextarea.addEventListener('input', () => {
    const currentLength = messageTextarea.value.length;
    const maxLength = 500;
    
    charCount.textContent = currentLength;
    
    if (currentLength > maxLength) {
        messageTextarea.value = messageTextarea.value.substring(0, maxLength);
        charCount.textContent = maxLength;
    }
    
    // Change color based on character count
    if (currentLength > 450) {
        charCount.style.color = '#ff6b35';
    } else if (currentLength > 400) {
        charCount.style.color = '#ffa500';
    } else {
        charCount.style.color = 'var(--text-secondary)';
    }
});

// Form validation
function validateForm() {
    let isValid = true;
    const errors = {};
    
    // First Name validation
    const firstName = document.getElementById('firstName');
    const firstNameError = firstName.nextElementSibling;
    if (!firstName.value.trim()) {
        errors.firstName = 'First name is required';
        firstNameError.textContent = errors.firstName;
        firstNameError.classList.add('show');
        isValid = false;
    } else if (firstName.value.trim().length < 2) {
        errors.firstName = 'First name must be at least 2 characters';
        firstNameError.textContent = errors.firstName;
        firstNameError.classList.add('show');
        isValid = false;
    } else {
        firstNameError.textContent = '';
        firstNameError.classList.remove('show');
    }
    
    // Last Name validation
    const lastName = document.getElementById('lastName');
    const lastNameError = lastName.nextElementSibling;
    if (!lastName.value.trim()) {
        errors.lastName = 'Last name is required';
        lastNameError.textContent = errors.lastName;
        lastNameError.classList.add('show');
        isValid = false;
    } else if (lastName.value.trim().length < 2) {
        errors.lastName = 'Last name must be at least 2 characters';
        lastNameError.textContent = errors.lastName;
        lastNameError.classList.add('show');
        isValid = false;
    } else {
        lastNameError.textContent = '';
        lastNameError.classList.remove('show');
    }
    
    // Email validation
    const email = document.getElementById('email');
    const emailError = email.nextElementSibling;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email.value.trim()) {
        errors.email = 'Email is required';
        emailError.textContent = errors.email;
        emailError.classList.add('show');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        errors.email = 'Please enter a valid email address';
        emailError.textContent = errors.email;
        emailError.classList.add('show');
        isValid = false;
    } else {
        emailError.textContent = '';
        emailError.classList.remove('show');
    }
    
    // Phone validation (optional)
    const phone = document.getElementById('phone');
    const phoneError = phone.nextElementSibling;
    if (phone.value.trim()) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(phone.value)) {
            errors.phone = 'Please enter a valid phone number';
            phoneError.textContent = errors.phone;
            phoneError.classList.add('show');
            isValid = false;
        } else {
            phoneError.textContent = '';
            phoneError.classList.remove('show');
        }
    } else {
        phoneError.textContent = '';
        phoneError.classList.remove('show');
    }
    
    // Subject validation
    const subject = document.getElementById('subject');
    const subjectError = subject.nextElementSibling;
    if (!subject.value) {
        errors.subject = 'Please select a subject';
        subjectError.textContent = errors.subject;
        subjectError.classList.add('show');
        isValid = false;
    } else {
        subjectError.textContent = '';
        subjectError.classList.remove('show');
    }
    
    // Message validation
    const message = document.getElementById('message');
    const messageError = message.nextElementSibling;
    if (!message.value.trim()) {
        errors.message = 'Message is required';
        messageError.textContent = errors.message;
        messageError.classList.add('show');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        errors.message = 'Message must be at least 10 characters';
        messageError.textContent = errors.message;
        messageError.classList.add('show');
        isValid = false;
    } else {
        messageError.textContent = '';
        messageError.classList.remove('show');
    }
    
    return isValid;
}

// Real-time validation
document.getElementById('firstName').addEventListener('blur', function() {
    const error = this.nextElementSibling;
    if (!this.value.trim()) {
        error.textContent = 'First name is required';
        error.classList.add('show');
    } else if (this.value.trim().length < 2) {
        error.textContent = 'First name must be at least 2 characters';
        error.classList.add('show');
    } else {
        error.textContent = '';
        error.classList.remove('show');
    }
});

document.getElementById('lastName').addEventListener('blur', function() {
    const error = this.nextElementSibling;
    if (!this.value.trim()) {
        error.textContent = 'Last name is required';
        error.classList.add('show');
    } else if (this.value.trim().length < 2) {
        error.textContent = 'Last name must be at least 2 characters';
        error.classList.add('show');
    } else {
        error.textContent = '';
        error.classList.remove('show');
    }
});

document.getElementById('email').addEventListener('blur', function() {
    const error = this.nextElementSibling;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!this.value.trim()) {
        error.textContent = 'Email is required';
        error.classList.add('show');
    } else if (!emailRegex.test(this.value)) {
        error.textContent = 'Please enter a valid email address';
        error.classList.add('show');
    } else {
        error.textContent = '';
        error.classList.remove('show');
    }
});

document.getElementById('phone').addEventListener('blur', function() {
    const error = this.nextElementSibling;
    if (this.value.trim()) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(this.value)) {
            error.textContent = 'Please enter a valid phone number';
            error.classList.add('show');
        } else {
            error.textContent = '';
            error.classList.remove('show');
        }
    } else {
        error.textContent = '';
        error.classList.remove('show');
    }
});

document.getElementById('subject').addEventListener('change', function() {
    const error = this.nextElementSibling;
    if (!this.value) {
        error.textContent = 'Please select a subject';
        error.classList.add('show');
    } else {
        error.textContent = '';
        error.classList.remove('show');
    }
});

document.getElementById('message').addEventListener('blur', function() {
    const error = this.nextElementSibling;
    if (!this.value.trim()) {
        error.textContent = 'Message is required';
        error.classList.add('show');
    } else if (this.value.trim().length < 10) {
        error.textContent = 'Message must be at least 10 characters';
        error.classList.add('show');
    } else {
        error.textContent = '';
        error.classList.remove('show');
    }
});

// Form submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
        // Scroll to first error
        const firstError = document.querySelector('.form-error.show');
        if (firstError) {
            firstError.parentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }
    
    const submitBtn = document.querySelector('.submit-btn');
    const originalContent = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    
    // Simulate form submission (replace with actual submission logic)
    setTimeout(() => {
        // Success state
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        submitBtn.style.background = 'var(--gradient-secondary)';
        
        // Show success message
        showNotification('Message sent successfully! I\'ll get back to you within 24 hours.', 'success');
        
        // Reset form after delay
        setTimeout(() => {
            contactForm.reset();
            charCount.textContent = '0';
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalContent;
            submitBtn.style.background = '';
        }, 2000);
    }, 2000);
});

// Reset button functionality
document.querySelector('.reset-btn').addEventListener('click', () => {
    if (confirm('Are you sure you want to reset the form?')) {
        contactForm.reset();
        charCount.textContent = '0';
        
        // Clear all error messages
        document.querySelectorAll('.form-error').forEach(error => {
            error.textContent = '';
            error.classList.remove('show');
        });
        
        showNotification('Form has been reset', 'info');
    }
});

// FAQ functionality
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other FAQ items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active');
        
        // Smooth scroll to question if opening
        if (!isActive) {
            setTimeout(() => {
                question.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }
    });
});

// Alternative contact methods
function scheduleCall() {
    showNotification('Great! Please send me a message with your preferred time and I\'ll get back to you to schedule a call.', 'info');
    
    // Scroll to contact form
    document.querySelector('.contact-form-section').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
    
    // Pre-fill subject
    document.getElementById('subject').value = 'project';
}

function downloadResume() {
    showNotification('Resume download feature coming soon! In the meantime, feel free to contact me directly.', 'info');
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        max-width: 400px;
        background: var(--bg-card);
        border: 1px solid var(--border-color);
        border-radius: 15px;
        padding: 20px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(10px);
        z-index: 10000;
        transform: translateX(450px);
        transition: transform 0.3s ease;
    `;
    
    const notificationContent = notification.querySelector('.notification-content');
    notificationContent.style.cssText = `
        display: flex;
        align-items: center;
        gap: 15px;
        color: var(--text-primary);
    `;
    
    const icon = notification.querySelector('i');
    icon.style.cssText = `
        font-size: 1.2rem;
        color: ${getNotificationColor(type)};
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: var(--text-secondary);
        cursor: pointer;
        font-size: 1rem;
        padding: 5px;
        border-radius: 5px;
        transition: all 0.3s ease;
        margin-left: 15px;
    `;
    
    closeBtn.addEventListener('click', () => {
        hideNotification(notification);
    });
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.color = 'var(--text-primary)';
        closeBtn.style.background = 'var(--bg-secondary)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.color = 'var(--text-secondary)';
        closeBtn.style.background = 'none';
    });
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideNotification(notification);
    }, 5000);
}

function hideNotification(notification) {
    notification.style.transform = 'translateX(450px)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

function getNotificationColor(type) {
    switch(type) {
        case 'success': return 'var(--secondary-color)';
        case 'error': return '#ff4444';
        case 'warning': return '#ffa500';
        default: return 'var(--primary-color)';
    }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form field animations
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.style.transform = 'scale(1.02)';
        input.parentElement.style.transition = 'transform 0.3s ease';
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.style.transform = 'scale(1)';
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.contact-method, .alt-contact-card, .faq-item').forEach(el => {
    contactObserver.observe(el);
});

// Add animation class
const style = document.createElement('style');
style.textContent = `
    .contact-method.animate-in,
    .alt-contact-card.animate-in,
    .faq-item.animate-in {
        animation: slideInUp 0.6s ease-out;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open notifications
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notification => {
            hideNotification(notification);
        });
        
        // Close FAQ items
        faqItems.forEach(item => {
            item.classList.remove('active');
        });
    }
});

// Initialize tooltips (bonus feature)
function addTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = e.target.getAttribute('data-tooltip');
            
            tooltip.style.cssText = `
                position: absolute;
                background: var(--bg-dark);
                color: var(--text-primary);
                padding: 8px 12px;
                border-radius: 8px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 1000;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.3s ease;
                border: 1px solid var(--border-color);
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = e.target.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            
            setTimeout(() => {
                tooltip.style.opacity = '1';
            }, 10);
            
            e.target.addEventListener('mouseleave', () => {
                tooltip.remove();
            }, { once: true });
        });
    });
}

// Add tooltips to form elements
document.getElementById('firstName').setAttribute('data-tooltip', 'Enter your first name');
document.getElementById('lastName').setAttribute('data-tooltip', 'Enter your last name');
document.getElementById('email').setAttribute('data-tooltip', 'Enter your email address');
document.getElementById('phone').setAttribute('data-tooltip', 'Optional: Enter your phone number');
document.getElementById('subject').setAttribute('data-tooltip', 'Select the purpose of your message');
document.getElementById('message').setAttribute('data-tooltip', 'Tell me about your project or question');

addTooltips();

console.log('%c📧 Contact page loaded successfully!', 'color: #ff6b35; font-size: 16px; font-weight: bold;');
