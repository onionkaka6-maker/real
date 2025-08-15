// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initSmoothScrolling();
    initSkillBars();
    initPortfolioFilter();
    initTestimonialSlider();
    initContactForm();
    initScrollAnimations();
    initParticles();
    initTypingEffect();
    initFloatingElements();
    initMouseEffects();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        }
    });

    // Active nav link highlighting
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Skill bars animation
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const animateSkillBars = () => {
        skillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            }
        });
    };

    // Trigger animation on scroll
    window.addEventListener('scroll', animateSkillBars);
    // Trigger animation on load
    animateSkillBars();
}

// Portfolio filter functionality
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    // Function to apply filter
    function applyFilter(filterValue) {
        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                item.style.animation = 'fadeIn 0.5s ease';
            } else {
                item.style.display = 'none';
            }
        });
    }

    // Apply initial filter based on active button
    const activeBtn = document.querySelector('.filter-btn.active');
    if (activeBtn) {
        const initialFilter = activeBtn.getAttribute('data-filter');
        applyFilter(initialFilter);
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
            applyFilter(filterValue);
        });
    });
}

// Testimonial slider
function initTestimonialSlider() {
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    function showSlide(index) {
        // Hide all slides
        testimonialItems.forEach(item => item.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Show current slide
        testimonialItems[index].classList.add('active');
        dots[index].classList.add('active');
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Auto-slide functionality
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonialItems.length;
        showSlide(currentSlide);
    }, 5000);
}

// Contact form handling
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const service = formData.get('service');
        const message = formData.get('message');

        // Simple validation
        if (!name || !email || !service || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        // Simulate form submission
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        contactForm.reset();
    });
}

// Notification system
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        ${type === 'success' ? 'background: linear-gradient(135deg, #00ff88, #00cc6a);' : 'background: linear-gradient(135deg, #ff4444, #cc0000);'}
    `;

    document.body.appendChild(notification);

    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.service-card, .skill-item, .portfolio-item, .pricing-card, .stat');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
}

// Particle system enhancement
function initParticles() {
    const heroParticles = document.querySelector('.hero-particles');
    
    // Create additional floating particles
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: var(--primary-color);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatParticle ${5 + Math.random() * 10}s infinite linear;
            opacity: ${0.3 + Math.random() * 0.7};
        `;
        heroParticles.appendChild(particle);
    }
}

// Enhanced typing effect for hero title
function initTypingEffect() {
    const titleElement = document.querySelector('.hero-title .title-line:last-child');
    const text = 'Plugin Developer';
    let index = 0;

    titleElement.textContent = '';
    titleElement.style.borderRight = '2px solid var(--primary-color)';
    titleElement.style.animation = 'blink 1s infinite';

    function typeWriter() {
        if (index < text.length) {
            titleElement.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 150);
        } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
                titleElement.style.borderRight = 'none';
                titleElement.style.animation = 'none';
            }, 1000);
        }
    }

    // Start typing effect after a delay
    setTimeout(typeWriter, 2000);
}

// Floating elements animation
function initFloatingElements() {
    // Add floating icons around the hero section
    const heroSection = document.querySelector('.hero');
    const icons = ['🎮', '⚔️', '🏰', '💎', '🔥', '⭐'];

    icons.forEach((icon, index) => {
        const floatingIcon = document.createElement('div');
        floatingIcon.textContent = icon;
        floatingIcon.className = 'floating-icon';
        floatingIcon.style.cssText = `
            position: absolute;
            font-size: 2rem;
            opacity: 0.6;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatIcon ${8 + Math.random() * 4}s ease-in-out infinite;
            animation-delay: ${index * 0.5}s;
            z-index: 1;
        `;
        heroSection.appendChild(floatingIcon);
    });
}

// Add CSS animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes fadeInUp {
        from { 
            opacity: 0; 
            transform: translateY(30px); 
        }
        to { 
            opacity: 1; 
            transform: translateY(0); 
        }
    }
    
    @keyframes floatParticle {
        0% { 
            transform: translateY(100vh) rotate(0deg); 
            opacity: 0; 
        }
        10% { 
            opacity: 1; 
        }
        90% { 
            opacity: 1; 
        }
        100% { 
            transform: translateY(-100px) rotate(360deg); 
            opacity: 0; 
        }
    }
    
    .hamburger.active .bar:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active .bar:nth-child(1) {
        transform: translateY(8px) rotate(45deg);
    }
    
    .hamburger.active .bar:nth-child(3) {
        transform: translateY(-8px) rotate(-45deg);
    }
    
    .nav-link.active {
        color: var(--primary-color);
    }
    
    .nav-link.active::after {
        width: 100%;
    }

    /* Custom Cursor Styles */
    .custom-cursor {
        position: fixed;
        width: 10px;
        height: 10px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: transform 0.1s ease;
        box-shadow: 0 0 10px var(--primary-color);
    }

    .cursor-follower {
        position: fixed;
        width: 30px;
        height: 30px;
        border: 2px solid var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        transform: translate(-50%, -50%);
        transition: all 0.3s ease;
        opacity: 0.5;
    }

    .custom-cursor.cursor-hover {
        transform: translate(-50%, -50%) scale(1.5);
        background: #fff;
        box-shadow: 0 0 20px var(--primary-color);
    }

    .cursor-follower.cursor-hover {
        transform: translate(-50%, -50%) scale(1.5);
        border-color: #fff;
        opacity: 0.8;
    }

    .mouse-particle {
        position: fixed;
        width: 4px;
        height: 4px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9997;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 6px var(--primary-color);
    }

    @keyframes floatIcon {
        0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.6;
        }
        50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 0.8;
        }
    }

    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }

    /* Simple Working Preloader */
    .simple-preloader {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #0a0a0a, #1a1a1a);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        transition: opacity 0.8s ease;
    }

    .loader-bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background:
            radial-gradient(circle at 20% 80%, rgba(0, 255, 136, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(0, 255, 136, 0.1) 0%, transparent 50%);
        animation: bgPulse 4s ease-in-out infinite;
    }

    .loader-content {
        text-align: center;
        z-index: 2;
        position: relative;
    }

    .logo-text {
        font-family: 'Orbitron', monospace;
        font-size: 3rem;
        font-weight: bold;
        margin-bottom: 2rem;
        color: var(--primary-color);
        text-shadow: 0 0 20px var(--primary-color);
    }

    .letter {
        display: inline-block;
        animation: letterBounce 1.5s ease-in-out infinite;
        margin: 0 0.1em;
    }

    .letter:nth-child(1) { animation-delay: 0s; }
    .letter:nth-child(2) { animation-delay: 0.1s; }
    .letter:nth-child(3) { animation-delay: 0.2s; }
    .letter:nth-child(4) { animation-delay: 0.3s; }
    .letter:nth-child(5) { animation-delay: 0.4s; }
    .letter:nth-child(6) { animation-delay: 0.5s; }
    .letter:nth-child(7) { animation-delay: 0.6s; }
    .letter:nth-child(8) { animation-delay: 0.7s; }

    .loading-bar {
        width: 300px;
        height: 4px;
        background: rgba(0, 255, 136, 0.2);
        border-radius: 2px;
        margin: 0 auto 1rem;
        overflow: hidden;
        position: relative;
    }

    .loading-progress {
        height: 100%;
        background: linear-gradient(90deg, var(--primary-color), #00ffff, var(--primary-color));
        border-radius: 2px;
        width: 0%;
        animation: progressFill 3s ease-in-out forwards;
        box-shadow: 0 0 10px var(--primary-color);
    }

    .loading-text {
        color: var(--primary-color);
        font-family: 'Courier New', monospace;
        font-size: 1rem;
        animation: textPulse 2s ease-in-out infinite;
    }

    @keyframes letterBounce {
        0%, 100% {
            transform: translateY(0px);
            text-shadow: 0 0 20px var(--primary-color);
        }
        50% {
            transform: translateY(-10px);
            text-shadow: 0 0 30px var(--primary-color), 0 0 40px var(--primary-color);
        }
    }

    @keyframes progressFill {
        0% { width: 0%; }
        100% { width: 100%; }
    }

    @keyframes textPulse {
        0%, 100% { opacity: 0.7; }
        50% { opacity: 1; }
    }

    @keyframes bgPulse {
        0%, 100% { opacity: 0.5; }
        50% { opacity: 0.8; }
    }

    .simple-preloader.fade-out {
        opacity: 0;
        visibility: hidden;
    }






`;

document.head.appendChild(style);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.minecraft-cube, .hero-particles');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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

// Apply throttling to scroll events
const throttledScrollHandler = throttle(() => {
    // Scroll-based animations and effects
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);

// Simple Working Preloader
window.addEventListener('DOMContentLoaded', () => {
    const simplePreloader = document.querySelector('.simple-preloader');

    if (simplePreloader) {
        // Simple 3-second loading
        setTimeout(() => {
            simplePreloader.classList.add('fade-out');
            setTimeout(() => {
                simplePreloader.style.display = 'none';
            }, 800);
        }, 3000);
    }
});





// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s infinite';
        showNotification('🎮 Konami Code Activated! You found the secret!', 'success');
        
        // Add rainbow animation
        const rainbowStyle = document.createElement('style');
        rainbowStyle.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(rainbowStyle);
        
        setTimeout(() => {
            document.body.style.animation = '';
            document.head.removeChild(rainbowStyle);
        }, 5000);
        
        konamiCode = [];
    }
});

// Mouse Effects - Cool cursor and particle trail
function initMouseEffects() {
    // Create custom cursor
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    document.body.appendChild(cursorFollower);

    // Mouse position tracking
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    // Particle trail array
    const particles = [];
    const maxParticles = 15;

    // Mouse move event
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Update cursor position
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';

        // Create particle trail
        createParticle(mouseX, mouseY);
    });

    // Smooth follower animation
    function animateFollower() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;

        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';

        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Create particle function
    function createParticle(x, y) {
        if (particles.length >= maxParticles) {
            const oldParticle = particles.shift();
            if (oldParticle && oldParticle.element.parentNode) {
                oldParticle.element.parentNode.removeChild(oldParticle.element);
            }
        }

        const particle = document.createElement('div');
        particle.className = 'mouse-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        document.body.appendChild(particle);

        const particleObj = {
            element: particle,
            life: 1,
            decay: 0.02
        };

        particles.push(particleObj);

        // Animate particle
        function animateParticle() {
            particleObj.life -= particleObj.decay;

            if (particleObj.life <= 0) {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
                const index = particles.indexOf(particleObj);
                if (index > -1) {
                    particles.splice(index, 1);
                }
                return;
            }

            particle.style.opacity = particleObj.life;
            particle.style.transform = `scale(${particleObj.life})`;

            requestAnimationFrame(animateParticle);
        }
        animateParticle();
    }

    // Hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, .service-card, .pricing-card');

    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
            cursorFollower.classList.add('cursor-hover');
        });

        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
            cursorFollower.classList.remove('cursor-hover');
        });
    });

    // Hide default cursor
    document.body.style.cursor = 'none';

    // Show default cursor on mobile
    if (window.innerWidth <= 768) {
        document.body.style.cursor = 'auto';
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
    }
}
