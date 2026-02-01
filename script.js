/* ============================================
   Nova Horizon Academy - JavaScript
   ============================================
   Handles mobile navigation, active link states,
   and minor UX enhancements
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
    setActiveNavLink();
});

/**
 * Initialize mobile menu toggle functionality
 */
function initializeMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            if (nav) {
                nav.classList.toggle('open');
            }
        });
        
        // Close menu when a link is clicked
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                if (nav) {
                    nav.classList.remove('open');
                }
            });
        });
    }
}

/**
 * Set the active navigation link based on current page
 */
function setActiveNavLink() {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        // Get the href attribute
        const href = link.getAttribute('href');
        
        // Get the current page filename
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        // Compare and set active class
        if (href === currentPage || (href === 'index.html' && currentPage === '')) {
            link.classList.add('active');
        } else if (currentPage === '' && href === 'index.html') {
            link.classList.add('active');
        } else if (currentPage !== '' && currentPage !== 'index.html' && href.includes(currentPage)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Smooth scroll for anchor links (optional enhancement)
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

/**
 * Add loading state to forms (if any)
 */
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', function(e) {
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
        }
    });
});
