// Smooth Scroll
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

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        navbar.style.boxShadow = 'none';
    } else {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    }

    lastScroll = currentScroll;
});

// Scroll Progress Indicator
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight);
    scrollProgress.style.transform = `scaleX(${scrolled})`;
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
const animateElements = document.querySelectorAll('.problem-card, .feature-card, .team-card, .step-card, .tech-card, .pricing-card, .timeline-item');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Cookie Banner
const cookieBanner = document.getElementById('cookieBanner');
const cookieAccept = document.getElementById('cookieAccept');
const cookieReject = document.getElementById('cookieReject');
const cookieLearnMore = document.getElementById('cookieLearnMore');

// Safe localStorage wrapper (handles file:// protocol)
const safeStorage = {
    getItem: (key) => {
        try {
            return localStorage.getItem(key);
        } catch (e) {
            return null;
        }
    },
    setItem: (key, value) => {
        try {
            localStorage.setItem(key, value);
        } catch (e) {
            console.log('Storage not available (file:// protocol)');
        }
    }
};

// Check if user has already made a choice
if (!safeStorage.getItem('cookieConsent')) {
    setTimeout(() => {
        cookieBanner.classList.add('show');
    }, 2000); // Show after 2 seconds
}

cookieAccept.addEventListener('click', () => {
    safeStorage.setItem('cookieConsent', 'accepted');
    cookieBanner.classList.remove('show');
    console.log('Cookies accepted');
});

cookieReject.addEventListener('click', () => {
    safeStorage.setItem('cookieConsent', 'rejected');
    cookieBanner.classList.remove('show');
    console.log('Cookies rejected');
});

cookieLearnMore.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Privacy Policy:\n\nWe use cookies to improve your browsing experience and analyze site traffic. Your data is encrypted and never sold to third parties. You can manage your cookie preferences at any time.\n\nFor more information, contact us at hello@snscreation.com');
});

// Privacy & Terms Links
document.getElementById('privacyLink').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Privacy Policy:\n\nS&S Creation is committed to protecting your privacy. We collect minimal data necessary to provide our service. All data is encrypted, GDPR compliant, and never sold to third parties.\n\nFor full details, contact: hello@snscreation.com');
});

document.getElementById('termsLink').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Terms of Service:\n\nBy using S&S Creation, you agree to our terms. The app is provided "as is" for students at no cost. Restaurant partners must comply with partnership agreements.\n\nFor full terms, contact: hello@snscreation.com');
});

// Add parallax effect to hero elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-container');
    const circuits = document.querySelector('.circuit-lines');

    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight);
    }

    if (circuits && scrolled < window.innerHeight) {
        circuits.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// EASTER EGG: Konami Code (↑ ↑ ↓ ↓ ← → ← → B A)
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    // Create neon rain effect
    const colors = ['#00FFFF', '#FF00FF', '#00FF00', '#FFFF00'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const drop = document.createElement('div');
            drop.style.cssText = `
                position: fixed;
                top: -50px;
                left: ${Math.random() * 100}vw;
                width: 3px;
                height: ${Math.random() * 100 + 50}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                box-shadow: 0 0 10px currentColor;
                z-index: 10001;
                animation: dropFall 2s linear;
                pointer-events: none;
            `;
            document.body.appendChild(drop);
            setTimeout(() => drop.remove(), 2000);
        }, i * 50);
    }

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes dropFall {
            to { transform: translateY(100vh); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // Show message
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.9);
        border: 3px solid var(--neon-cyan);
        padding: 3rem;
        border-radius: 16px;
        text-align: center;
        z-index: 10002;
        font-family: 'Orbitron', sans-serif;
        color: var(--neon-cyan);
        font-size: 2rem;
        box-shadow: 0 0 50px var(--neon-cyan);
        animation: easterEggPulse 1s ease infinite;
    `;
    message.innerHTML = `
        <div style="font-size: 4rem; margin-bottom: 1rem;">🎮</div>
        <div>KONAMI CODE ACTIVATED!</div>
        <div style="font-size: 1rem; margin-top: 1rem; color: var(--text-secondary);">
            You found the secret! 🎉
        </div>
    `;

    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes easterEggPulse {
            0%, 100% { box-shadow: 0 0 50px var(--neon-cyan); }
            50% { box-shadow: 0 0 80px var(--neon-cyan), 0 0 120px rgba(0, 255, 255, 0.5); }
        }
    `;
    document.head.appendChild(pulseStyle);

    document.body.appendChild(message);
    setTimeout(() => message.remove(), 4000);

    console.log('%c🎮 EASTER EGG ACTIVATED! 🎮', 'font-size: 24px; font-weight: bold; color: #00FFFF; text-shadow: 0 0 10px #00FFFF;');
}

// EASTER EGG: Triple-click logo for surprise
const logo = document.querySelector('.logo-text');
let clickCount = 0;
let clickTimer;

logo.addEventListener('click', () => {
    clickCount++;
    clearTimeout(clickTimer);

    if (clickCount === 3) {
        // Make everything rainbow
        document.body.style.animation = 'rainbowBG 3s linear';
        const rainbowStyle = document.createElement('style');
        rainbowStyle.textContent = `
            @keyframes rainbowBG {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(rainbowStyle);

        setTimeout(() => {
            document.body.style.animation = '';
        }, 3000);

        console.log('%c🌈 RAINBOW MODE! 🌈', 'font-size: 20px; font-weight: bold; background: linear-gradient(90deg, red, orange, yellow, green, blue, purple); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
        clickCount = 0;
    }

    clickTimer = setTimeout(() => {
        clickCount = 0;
    }, 500);
});

// Enhanced logo glitch effect
let glitchInterval;

logo.addEventListener('mouseenter', () => {
    glitchInterval = setInterval(() => {
        logo.style.textShadow = `
            ${Math.random() * 5 - 2.5}px ${Math.random() * 5 - 2.5}px 10px var(--neon-cyan),
            ${Math.random() * 5 - 2.5}px ${Math.random() * 5 - 2.5}px 20px var(--neon-cyan),
            ${Math.random() * 5 - 2.5}px ${Math.random() * 5 - 2.5}px 30px var(--neon-pink)
        `;
    }, 50);
});

logo.addEventListener('mouseleave', () => {
    clearInterval(glitchInterval);
    logo.style.textShadow = '0 0 10px var(--neon-cyan), 0 0 20px var(--neon-cyan)';
});

// Keyboard Shortcut: Ctrl/Cmd + K for quick contact
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
        console.log('Quick navigation to Contact section!');
    }
});

// Add typing effect to hero subtitle (optional enhancement)
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
    const originalText = heroSubtitle.textContent;
    heroSubtitle.textContent = '';

    let charIndex = 0;
    const typeSpeed = 30;

    setTimeout(() => {
        const typingInterval = setInterval(() => {
            if (charIndex < originalText.length) {
                heroSubtitle.textContent += originalText.charAt(charIndex);
                charIndex++;
            } else {
                clearInterval(typingInterval);
            }
        }, typeSpeed);
    }, 1500); // Start after hero title animation
}

// Mobile menu toggle (for hamburger menu if needed)
const createMobileMenu = () => {
    if (window.innerWidth <= 640) {
        const navLinks = document.querySelector('.nav-links');
        const navContainer = document.querySelector('.nav-container');

        if (!document.querySelector('.menu-toggle')) {
            const menuToggle = document.createElement('button');
            menuToggle.className = 'menu-toggle';
            menuToggle.innerHTML = '☰';
            menuToggle.style.cssText = `
                background: none;
                border: 2px solid var(--neon-cyan);
                color: var(--neon-cyan);
                font-size: 1.5rem;
                padding: 0.5rem 1rem;
                border-radius: 4px;
                cursor: pointer;
                position: absolute;
                top: 1rem;
                right: 1rem;
            `;

            navContainer.appendChild(menuToggle);

            menuToggle.addEventListener('click', () => {
                navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            });
        }
    }
};

// Initialize mobile menu on load and resize
window.addEventListener('load', createMobileMenu);
window.addEventListener('resize', createMobileMenu);

// Console easter egg
console.log('%c🚀 S&S Creation', 'font-size: 24px; font-weight: bold; color: #00FFFF; text-shadow: 0 0 10px #00FFFF;');
console.log('%cSmart Suggestions for Students', 'font-size: 14px; color: #B8B8C8;');
console.log('%cLooking for a developer role? Contact us at hello@snscreation.com', 'font-size: 12px; color: #00FFFF; font-style: italic;');
console.log('%c\n💡 Easter Eggs:\n- Try the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A\n- Triple-click the logo\n- Press Ctrl/Cmd + K for quick contact', 'font-size: 11px; color: #B8B8C8;');
