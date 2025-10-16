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

// Header animations
document.addEventListener('DOMContentLoaded', function() {
    const logoIcon = document.querySelector('.logo-icon');
    const logoAccent = document.querySelector('.logo-accent');

    // Trigger header animations on load
    setTimeout(() => {
        logoIcon.style.animationPlayState = 'running';
        logoAccent.style.animationPlayState = 'running';
    }, 300);
});

// Hero animations
document.addEventListener('DOMContentLoaded', function() {
    const heroText = document.querySelector('.hero-text');
    const floatingElements = document.querySelectorAll('.floating-coffee, .floating-beans, .vintage-frame');

    // Trigger animations on load
    setTimeout(() => {
        heroText.style.animationPlayState = 'running';
    }, 500);

    floatingElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.animationPlayState = 'running';
        }, 1000 + index * 200);
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Menu tabs functionality
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        // Add active class to clicked button and corresponding content
        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        const targetContent = document.getElementById(tabId);
        targetContent.classList.add('active');

        // Reset menu item animations for the new tab
        const menuItems = targetContent.querySelectorAll('.menu-item');
        menuItems.forEach((item, index) => {
            item.style.animationDelay = `${0.1 + index * 0.1}s`;
            item.style.animationPlayState = 'running';
        });
    });
});

// 3D Gallery scroll effect
let scrollY = 0;
const galleryContainer = document.querySelector('.gallery-container');

function updateGallery() {
    if (galleryContainer) {
        const rotation = scrollY * 0.5; // Adjust rotation speed
        galleryContainer.style.transform = `rotateY(${rotation}deg)`;
    }
}

window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
    updateGallery();
});

// Add some animation on scroll (simple fade-in effect)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to sections
document.querySelectorAll('section > .container').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});
