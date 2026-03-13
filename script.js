/**
 * Portfolio Website - Main JavaScript
 * Handles navigation, smooth scrolling, form validation, and animations
 */

'use strict';

// ============================================
// DOM Elements
// ============================================
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');
const contactForm = document.getElementById('contact-form');
const scrollIndicator = document.querySelector('.scroll-indicator');

// ============================================
// Mobile Navigation Toggle
// ============================================
function toggleMobileMenu() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Update ARIA attribute for accessibility
    const isExpanded = navToggle.classList.contains('active');
    navToggle.setAttribute('aria-expanded', isExpanded);
}

// Close mobile menu when clicking outside
function closeMobileMenu(event) {
    if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    }
}

// Close mobile menu when clicking a link
function handleNavLinkClick() {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
}

// ============================================
// Header Scroll Effect
// ============================================
let lastScrollY = window.scrollY;

function handleHeaderScroll() {
    const currentScrollY = window.scrollY;
    
    // Add scrolled class when page is scrolled down
    if (currentScrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Hide scroll indicator when scrolled down
    if (scrollIndicator && currentScrollY > window.innerHeight * 0.5) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.visibility = 'hidden';
    } else if (scrollIndicator) {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.visibility = 'visible';
    }
    
    lastScrollY = currentScrollY;
}

// ============================================
// Active Navigation Link on Scroll
// ============================================
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100; // Offset for header
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
function handleSmoothScroll(event) {
    const href = event.currentTarget.getAttribute('href');
    
    // Only handle internal anchor links
    if (href.startsWith('#')) {
        event.preventDefault();
        const targetId = href.slice(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }
}

// ============================================
// Contact Form Handling
// ============================================
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormSuccess() {
    // Create success message element if it doesn't exist
    let successMessage = document.querySelector('.form-success');
    
    if (!successMessage) {
        successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.innerHTML = `
            <h3>Thank You!</h3>
            <p>Your message has been sent successfully. I'll get back to you soon!</p>
        `;
        contactForm.parentNode.insertBefore(successMessage, contactForm.nextSibling);
    }
    
    successMessage.classList.add('active');
    contactForm.reset();
    
    // Hide success message after 5 seconds
    setTimeout(() => {
        successMessage.classList.remove('active');
    }, 5000);
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const message = formData.get('message').trim();
    
    // Validate inputs
    if (!name || name.length < 2) {
        showInputError('name', 'Please enter your name (at least 2 characters)');
        return;
    }
    
    if (!email || !validateEmail(email)) {
        showInputError('email', 'Please enter a valid email address');
        return;
    }
    
    if (!message || message.length < 10) {
        showInputError('message', 'Please enter a message (at least 10 characters)');
        return;
    }
    
    // Clear any existing errors
    clearAllErrors();
    
    // Simulate form submission (replace with actual API call)
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.disabled = true;
    submitButton.innerHTML = `
        <span>Sending...</span>
        <svg class="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="60">
                <animate attributeName="stroke-dashoffset" from="60" to="0" dur="1s" repeatCount="indefinite"/>
            </circle>
        </svg>
    `;
    
    // Simulate API delay
    setTimeout(() => {
        // Reset button
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
        
        // Show success message
        showFormSuccess();
        
        // Log form data (in production, send to server)
        console.log('Form submitted:', { name, email, message });
    }, 1500);
}

function showInputError(inputId, errorMessage) {
    clearAllErrors();
    
    const input = document.getElementById(inputId);
    const formGroup = input.closest('.form-group');
    
    // Add error class to input
    input.classList.add('input-error');
    
    // Create and append error message
    const errorElement = document.createElement('span');
    errorElement.className = 'form-error';
    errorElement.textContent = errorMessage;
    errorElement.style.cssText = `
        color: #ef4444;
        font-size: 0.875rem;
        margin-top: 0.25rem;
        display: block;
    `;
    
    formGroup.appendChild(errorElement);
    input.focus();
}

function clearAllErrors() {
    // Remove error class from all inputs
    document.querySelectorAll('.form-input').forEach(input => {
        input.classList.remove('input-error');
    });
    
    // Remove all error messages
    document.querySelectorAll('.form-error').forEach(error => {
        error.remove();
    });
}

// ============================================
// Intersection Observer for Animations
// ============================================
function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('.skill-card, .project-card');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// Typing Effect for Hero Subtitle (Optional)
// ============================================
function setupTypingEffect() {
    const subtitle = document.querySelector('.hero__subtitle');
    if (!subtitle) return;
    
    const originalText = subtitle.textContent;
    const words = originalText.split(' ');
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    // Uncomment to enable typing effect
    // type();
    
    function type() {
        const current = words[wordIndex];
        
        if (isDeleting) {
            subtitle.textContent = words.slice(0, wordIndex).join(' ') + 
                                   current.substring(0, charIndex - 1);
            charIndex--;
        } else {
            subtitle.textContent = words.slice(0, wordIndex).join(' ') + 
                                   current.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === current.length) {
            typeSpeed = 1000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }
        
        setTimeout(type, typeSpeed);
    }
}

// ============================================
// Keyboard Navigation Support
// ============================================
function handleKeyboardNavigation(event) {
    // Close mobile menu on Escape key
    if (event.key === 'Escape' && navMenu.classList.contains('active')) {
        toggleMobileMenu();
        navToggle.focus();
    }
}

// ============================================
// Debounce Function for Performance
// ============================================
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

// ============================================
// Initialize All Functions
// ============================================
function init() {
    // Event Listeners
    navToggle.addEventListener('click', toggleMobileMenu);
    document.addEventListener('click', closeMobileMenu);
    navLinks.forEach(link => link.addEventListener('click', handleNavLinkClick));
    window.addEventListener('scroll', debounce(handleHeaderScroll, 10));
    window.addEventListener('scroll', debounce(updateActiveNavLink, 10));
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', handleSmoothScroll);
    });
    
    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
        
        // Clear errors on input
        contactForm.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('input-error');
                const error = input.parentElement.querySelector('.form-error');
                if (error) error.remove();
            });
        });
    }
    
    // Setup animations
    setupScrollAnimations();
    
    // Optional typing effect
    // setupTypingEffect();
    
    // Initial header state
    handleHeaderScroll();
    
    console.log('Portfolio website initialized successfully!');
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============================================
// Service Worker Registration (Optional PWA)
// ============================================
// Uncomment to enable PWA functionality
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker registration successful');
            })
            .catch(err => {
                console.log('ServiceWorker registration failed: ', err);
            });
    });
}
*/
