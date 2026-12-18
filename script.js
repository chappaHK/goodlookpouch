// NAVIGATION SCRIPT
function showSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (!targetSection || !targetSection.classList.contains('section')) return false;

    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.toggle('active', section === targetSection));
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
    });
    return true;
}

function initNavigation() {
    const sectionLinks = document.querySelectorAll('a[href^="#"]');

    sectionLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const sectionId = link.getAttribute('href').substring(1);
            if (!showSection(sectionId)) return;
            e.preventDefault();
            history.pushState(null, null, `#${sectionId}`);
        });
    });

    // Handle browser back/forward
    window.addEventListener('popstate', () => {
        const sectionId = location.hash.substring(1) || 'home';
        if (!showSection(sectionId)) showSection('home');
    });

    // Handle initial load
    const initialSection = location.hash.substring(1) || 'home';
    if (!showSection(initialSection)) showSection('home');
}

// CAROUSEL SCRIPT
function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    let currentSlide = 0;
    let autoSlideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Event listeners
    nextBtn.addEventListener('click', () => {
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        stopAutoSlide();
        prevSlide();
        startAutoSlide();
    });

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopAutoSlide();
            showSlide(index);
            startAutoSlide();
        });
    });

    // Start auto slide
    startAutoSlide();
}

function initWhatsAppQuoteForm() {
    const form = document.getElementById('whatsapp-quote-form');
    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        const name = String(formData.get('name') || '').trim();
        const pouchType = String(formData.get('pouchType') || '').trim();
        const quantity = String(formData.get('quantity') || '').trim();
        const product = String(formData.get('product') || '').trim();
        const size = String(formData.get('size') || '').trim();
        const message = [
            'Hello GoodLook Pouch, I would like a quote.',
            `Name: ${name}`,
            `Pouch type: ${pouchType}`,
            `Approximate quantity: ${quantity} pieces`,
            product ? `Product to pack: ${product}` : '',
            size ? `Approximate pouch size: ${size}` : ''
        ].filter(Boolean).join('\n');
        const whatsappUrl = `https://wa.me/919652480915?text=${encodeURIComponent(message)}`;

        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
}

// KEYBOARD NAVIGATION
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Tab navigation for carousel (when focused)
        const carousel = document.querySelector('.hero-carousel');
        if (document.activeElement.closest('.hero-carousel')) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                document.querySelector('.carousel-prev').click();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                document.querySelector('.carousel-next').click();
            }
        }
    });
}

// FAQ FUNCTIONALITY
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Close other open FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// MOBILE COMPATIBILITY IMPROVEMENTS
function initMobileCompatibility() {
    // Fix viewport height issues on mobile Safari
    function setVH() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', () => {
        setTimeout(setVH, 100);
    });

    // Prevent zoom on double tap
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (event) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);

    // Better mobile scrolling
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    // Improve mobile performance with throttled scroll handling
    let ticking = false;
    const throttledScroll = () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                // Performance optimizations can be added here if needed
                ticking = false;
            });
            ticking = true;
        }
    };

    // Use single scroll listener for better performance
    window.addEventListener('scroll', throttledScroll, { passive: true });

    // Detect mobile devices for specific behaviors
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
        document.body.classList.add('is-mobile');
    }

    // Handle iOS Safari bottom bar
    if (navigator.userAgent.includes('Safari') && !navigator.userAgent.includes('Chrome')) {
        document.body.classList.add('ios-safari');
    }
}

// ENHANCED CUSTOMER EXPERIENCE FEATURES
function initEnhancedUX() {
    // Combined scroll handler for better performance
    const progressBar = document.querySelector('.progress-bar');
    const readingProgress = document.querySelector('.reading-progress');
    const scrollToTopBtn = document.querySelector('.scroll-to-top');

    let scrollTicking = false;
    function handleScroll() {
        if (!scrollTicking) {
            requestAnimationFrame(() => {
                const scrollTop = window.pageYOffset;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;

                // Update progress bar
                if (progressBar && docHeight > 0) {
                    const scrollPercent = (scrollTop / docHeight) * 100;
                    progressBar.style.width = scrollPercent + '%';
                }

                // Show/hide progress bar
                if (readingProgress) {
                    if (scrollTop > 100) {
                        readingProgress.classList.add('visible');
                    } else {
                        readingProgress.classList.remove('visible');
                    }
                }

                // Toggle scroll to top button
                if (scrollToTopBtn) {
                    if (scrollTop > 300) {
                        scrollToTopBtn.style.display = 'flex';
                    } else {
                        scrollToTopBtn.style.display = 'none';
                    }
                }

                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }

    // Single throttled scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initialize on load
    handleScroll();

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', scrollToTop);
    }

    // Interactive Tooltips
    const tooltipElements = document.querySelectorAll('[data-tooltip]');

    tooltipElements.forEach(element => {
        const tooltip = document.createElement('div');
        tooltip.className = 'interactive-tooltip';
        tooltip.textContent = element.dataset.tooltip;
        document.body.appendChild(tooltip);

        element.addEventListener('mouseenter', (e) => {
            const rect = element.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) + 'px';
            tooltip.style.top = rect.top - 40 + 'px';
            tooltip.classList.add('visible');
        });

        element.addEventListener('mouseleave', () => {
            tooltip.classList.remove('visible');
        });
    });


    // Cookie Consent Banner
    const cookieConsent = document.querySelector('.cookie-consent');
    const cookieAccept = document.querySelector('.cookie-accept');
    const cookieDecline = document.querySelector('.cookie-decline');

    // Check if user has already made a choice
    if (cookieConsent && !localStorage.getItem('cookieConsent')) {
        setTimeout(() => {
            cookieConsent.style.display = 'block';
        }, 2000);
    }

    if (cookieAccept) {
        cookieAccept.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'accepted');
            if (cookieConsent) cookieConsent.style.display = 'none';
            showNotification('Cookies accepted! 🎉', 'success');
        });
    }

    if (cookieDecline) {
        cookieDecline.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'declined');
            if (cookieConsent) cookieConsent.style.display = 'none';
            showNotification('Only essential cookies will be used.', 'info');
        });
    }

    // Notification System
    function showNotification(message, type = 'info') {
        const notificationContainer = document.querySelector('.notification-container');
        if (!notificationContainer) return;

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span class="notification-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" aria-label="Close notification">×</button>
        `;

        notificationContainer.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);

        // Manual close
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
    }

    // Enhanced button interactions
    document.querySelectorAll('.cta-button').forEach(button => {
        button.addEventListener('click', function(e) {
            // Add loading state
            this.classList.add('loading');

            // Remove loading state after animation
            setTimeout(() => {
                this.classList.remove('loading');
            }, 1000);

            // Show success message for demo
            if (this.classList.contains('cta-primary')) {
                setTimeout(() => {
                    showNotification('Thanks for your interest! Our team will contact you within 1 hour.', 'success');
                }, 500);
            }
        });
    });

    // Smart form validation (if forms exist)
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const email = this.value;
            const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            if (email && !isValid) {
                this.classList.add('invalid');
                showNotification('Please enter a valid email address.', 'error');
            } else {
                this.classList.remove('invalid');
            }
        });
    });

    // Scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.feature-item, .process-step, .testimonial-card, .trust-stat').forEach(el => {
        observer.observe(el);
    });

    // Enhanced mobile touch feedback
    if ('ontouchstart' in window) {
        document.querySelectorAll('.cta-button, .feature-item, .process-step').forEach(el => {
            el.addEventListener('touchstart', function() {
                this.classList.add('touch-active');
            });

            el.addEventListener('touchend', function() {
                this.classList.remove('touch-active');
            });
        });
    }

    // Performance monitoring
    let lastScrollTime = 0;
    window.addEventListener('scroll', () => {
        const now = Date.now();
        if (now - lastScrollTime > 16) { // Throttle to ~60fps
            // Update scroll-dependent elements
            lastScrollTime = now;
        }
    });

    // Welcome message
    setTimeout(() => {
        showNotification('👋 Welcome! Explore our premium packaging solutions.', 'info');
    }, 3000);
}

// MOBILE MENU FUNCTIONALITY
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navOverlay = document.getElementById('nav-overlay');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (!mobileMenuToggle || !navOverlay || !mobileNav) return;

    // Toggle mobile menu
    function toggleMobileMenu() {
        const isActive = mobileMenuToggle.classList.contains('active');

        if (isActive) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }

    function openMobileMenu() {
        mobileMenuToggle.classList.add('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'true');
        navOverlay.classList.add('active');
        mobileNav.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        mobileMenuToggle.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        navOverlay.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Event listeners
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking overlay
    navOverlay.addEventListener('click', (e) => {
        if (e.target === navOverlay) {
            closeMobileMenu();
        }
    });

    // Close the menu after section navigation has handled the click.
    mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenuToggle.classList.contains('active')) {
            closeMobileMenu();
        }
    });

}

// INITIALIZE EVERYTHING
document.addEventListener('DOMContentLoaded', () => {
    initMobileCompatibility();
    initNavigation();
    initCarousel();
    initWhatsAppQuoteForm();
    initKeyboardNavigation();
    initFAQ();
    initEnhancedUX();
    initMobileMenu();
});
