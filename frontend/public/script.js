// Global variables
let countdownInterval;
let caseStudiesIndex = 0;
let testimonialsIndex = 0;

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCountdown();
    initializeCarousels();
    initializeAnimations();
    console.log('DirectSell landing page initialized');
});

// Countdown Timer Functions
function initializeCountdown() {
    // Set initial countdown time (2 hours, 59 minutes, 58 seconds)
    let timeLeft = {
        hours: 2,
        minutes: 59,
        seconds: 58
    };

    // Update countdown every second
    countdownInterval = setInterval(() => {
        if (timeLeft.seconds > 0) {
            timeLeft.seconds--;
        } else if (timeLeft.minutes > 0) {
            timeLeft.minutes--;
            timeLeft.seconds = 59;
        } else if (timeLeft.hours > 0) {
            timeLeft.hours--;
            timeLeft.minutes = 59;
            timeLeft.seconds = 59;
        } else {
            // Timer reached zero
            clearInterval(countdownInterval);
            return;
        }

        // Update display
        updateCountdownDisplay(timeLeft);
    }, 1000);
}

function updateCountdownDisplay(timeLeft) {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');

    if (hoursElement) hoursElement.textContent = String(timeLeft.hours).padStart(2, '0');
    if (minutesElement) minutesElement.textContent = String(timeLeft.minutes).padStart(2, '0');
    if (secondsElement) secondsElement.textContent = String(timeLeft.seconds).padStart(2, '0');
}

// Carousel Functions
function initializeCarousels() {
    const caseStudiesCarousel = document.getElementById('caseStudiesCarousel');
    
    if (caseStudiesCarousel) {
        // Auto-rotate case studies every 3 seconds
        setInterval(() => {
            nextSlide('caseStudiesCarousel');
        }, 3000);
    }
}

function nextSlide(carouselId) {
    const carousel = document.getElementById(carouselId);
    if (!carousel) return;

    const images = carousel.querySelectorAll('.carousel-image');
    const currentActive = carousel.querySelector('.carousel-image.active');
    
    if (currentActive) {
        currentActive.classList.remove('active');
    }

    if (carouselId === 'caseStudiesCarousel') {
        caseStudiesIndex = (caseStudiesIndex + 1) % images.length;
        images[caseStudiesIndex].classList.add('active');
    }
}

function previousSlide(carouselId) {
    const carousel = document.getElementById(carouselId);
    if (!carousel) return;

    const images = carousel.querySelectorAll('.carousel-image');
    const currentActive = carousel.querySelector('.carousel-image.active');
    
    if (currentActive) {
        currentActive.classList.remove('active');
    }

    if (carouselId === 'caseStudiesCarousel') {
        caseStudiesIndex = caseStudiesIndex > 0 ? caseStudiesIndex - 1 : images.length - 1;
        images[caseStudiesIndex].classList.add('active');
    }
}

// FAQ Functions
function toggleFAQ(index) {
    const faqItems = document.querySelectorAll('.faq-item');
    const faqItem = faqItems[index];
    
    if (!faqItem) return;

    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    faqItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't already active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Registration and Form Handling
function handleRegistration() {
    // Mock registration handling
    alert('Дякуємо за реєстрацію! Ви будете переспрямовані на сторінку оплати.\n\n(Це тестова версія сайту)');
    
    // Add some visual feedback
    const button = event.target.closest('.cta-button');
    if (button) {
        const originalText = button.innerHTML;
        button.innerHTML = 'Реєстрація...';
        button.disabled = true;
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    }
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Get form values
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const phone = form.querySelector('input[type="tel"]').value;
    
    // Basic validation
    if (!name || !email || !phone) {
        alert('Будь ласка, заповніть всі поля форми');
        return;
    }
    
    // Mock form submission
    const submitButton = form.querySelector('.form-submit');
    const originalText = submitButton.innerHTML;
    
    submitButton.innerHTML = 'Відправляємо...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        alert(`Дякуємо, ${name}! Ваша заявка прийнята.\nМи зв'яжемося з вами за адресою ${email}\n\n(Це тестова версія)`);
        
        // Reset form
        form.reset();
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
    }, 1500);
}

// Animation Functions
function initializeAnimations() {
    // Add fade-in animation to sections as they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Smooth scrolling for anchor links
function smoothScrollTo(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Utility Functions
function formatPrice(price) {
    return new Intl.NumberFormat('uk-UA', {
        style: 'currency',
        currency: 'UAH'
    }).format(price);
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\+]?[0-9\-\(\)\s]+$/;
    return phoneRegex.test(phone) && phone.length >= 10;
}

// Add loading states for images
function addImageLoadingStates() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
        
        img.addEventListener('error', function() {
            this.classList.add('error');
            console.warn('Failed to load image:', this.src);
        });
    });
}

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add resize handler for responsive adjustments
window.addEventListener('resize', debounce(() => {
    // Handle any responsive adjustments here
    console.log('Window resized');
}, 250));

// Add scroll handler for navbar (if needed)
let lastScrollTop = 0;
window.addEventListener('scroll', debounce(() => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add scroll-based animations or effects here
    if (scrollTop > lastScrollTop) {
        // Scrolling down
    } else {
        // Scrolling up
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, 100));

// Error handling
window.addEventListener('error', (event) => {
    console.error('JavaScript error:', event.error);
});

// Cleanup function
window.addEventListener('beforeunload', () => {
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        handleRegistration,
        handleFormSubmit,
        toggleFAQ,
        nextSlide,
        previousSlide,
        validateEmail,
        validatePhone
    };
}