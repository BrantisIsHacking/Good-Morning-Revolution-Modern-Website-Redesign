/**
 * Poem Website Interactive Features
 * Modern JavaScript for enhanced UX
 */

// ============================================================
// DARK MODE TOGGLE
// ============================================================

(function initDarkMode() {
    // Check if user has a saved preference
    const savedTheme = localStorage.getItem('theme') || 'system';
    
    // Set initial theme
    if (savedTheme === 'dark') {
        document.documentElement.style.colorScheme = 'dark';
    } else if (savedTheme === 'light') {
        document.documentElement.style.colorScheme = 'light';
    }
    
    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addListener((e) => {
        if (localStorage.getItem('theme') === 'system') {
            document.documentElement.style.colorScheme = e.matches ? 'dark' : 'light';
        }
    });
})();

// ============================================================
// SCROLL PROGRESS INDICATOR
// ============================================================

(function initScrollProgress() {
    const createProgressBar = () => {
        const progressBar = document.createElement('div');
        progressBar.id = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, 
                var(--color-accent), 
                var(--color-accent-light));
            width: 0;
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
        return progressBar;
    };
    
    const progressBar = createProgressBar();
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
})();

// ============================================================
// SMOOTH NAVIGATION WITH OFFSET
// ============================================================

(function initSmoothNavigation() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#' || href === '#!') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const navHeight = document.querySelector('nav')?.offsetHeight || 0;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
})();

// ============================================================
// READING PROGRESS & ANALYTICS
// ============================================================

(function initReadingProgress() {
    const poemStanzas = document.querySelectorAll('.poem-stanza');
    let stanzasViewed = new Set();
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stanzaIndex = Array.from(poemStanzas).indexOf(entry.target);
                stanzasViewed.add(stanzaIndex);
                
                // Add a subtle highlight effect
                entry.target.style.borderLeftColor = 'var(--color-accent)';
            }
        });
    }, {
        threshold: 0.5
    });
    
    poemStanzas.forEach(stanza => observer.observe(stanza));
})();

// ============================================================
// ENHANCED BUTTON INTERACTIONS
// ============================================================

(function initButtonEnhancements() {
    const buttons = document.querySelectorAll('.cta-button');
    
    buttons.forEach(button => {
        button.addEventListener('mousedown', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                pointer-events: none;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                left: ${x}px;
                top: ${y}px;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation to stylesheet if not exists
    if (!document.querySelector('style[data-ripple]')) {
        const style = document.createElement('style');
        style.setAttribute('data-ripple', 'true');
        style.textContent = `
            @keyframes ripple-animation {
                from {
                    width: 0;
                    height: 0;
                    opacity: 1;
                }
                to {
                    width: 300px;
                    height: 300px;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
})();

// ============================================================
// INTERSECTION OBSERVER FOR LAZY LOADING IMAGES
// ============================================================

(function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                    }
                    if (img.dataset.srcset) {
                        img.srcset = img.dataset.srcset;
                    }
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            observer.observe(img);
        });
    }
})();

// ============================================================
// KEYBOARD NAVIGATION
// ============================================================

(function initKeyboardNavigation() {
    const sections = {
        'p': 'poem',
        'a': 'author',
        'm': 'about'
    };
    
    document.addEventListener('keydown', (e) => {
        // Only if not typing in input/textarea
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }
        
        if (sections[e.key]) {
            const target = document.getElementById(sections[e.key]);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
})();

// ============================================================
// PERFORMANCE MONITORING (Development)
// ============================================================

(function initPerformanceMonitoring() {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.addEventListener('load', () => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page Load Time: ${pageLoadTime}ms`);
        });
    }
})();

// ============================================================
// UTILITY: REDUCE MOTION DETECTION
// ============================================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
    document.documentElement.style.setProperty('scroll-behavior', 'auto');
}

// ============================================================
// UTILITY: FEATURE DETECTION
// ============================================================

const hasCSSSupportCheck = (property, value) => {
    const element = document.createElement('div');
    element.style.setProperty(property, value);
    return element.style.getPropertyValue(property) !== '';
};

console.log('CSS Grid Support:', CSS.supports('display', 'grid'));
console.log('Backdrop Filter Support:', CSS.supports('backdrop-filter', 'blur(8px)'));
