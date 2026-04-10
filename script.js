// Smooth scrolling for navigation links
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

// Navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards for animation
document.addEventListener('DOMContentLoaded', function() {
    const featureCards = document.querySelectorAll('.feature-card');
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    // Set initial state for animations
    [...featureCards, ...galleryImages].forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.5;
    
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-active');
}

// Add click tracking for App Store button
document.querySelectorAll('.app-store-btn').forEach(button => {
    button.addEventListener('click', function() {
        // Analytics tracking could go here
        console.log('App Store button clicked');
    });
});

// Add hover effects for gallery images
document.querySelectorAll('.gallery-image').forEach(image => {
    image.addEventListener('mouseenter', function() {
        this.style.filter = 'brightness(1.1)';
    });
    
    image.addEventListener('mouseleave', function() {
        this.style.filter = 'brightness(1)';
    });
});

// Preload images for better performance
function preloadImages() {
    const imageUrls = [
        '460x998bb.webp',
        '460x998bb-2.webp',
        '460x998bb-3.webp',
        '460x998bb-4.webp',
        '460x998bb-5.webp'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Initialize preloading when page loads
window.addEventListener('load', preloadImages);