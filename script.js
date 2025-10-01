// Tab functionality
document.addEventListener('DOMContentLoaded', function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const navLinks = document.querySelectorAll('.nav-link');

    // Tab switching functionality
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabBtns.forEach(tab => tab.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // Navigation link functionality
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Handle internal navigation
            if (href.startsWith('#')) {
                e.preventDefault();
                
                // Remove active class from all nav links
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Handle special cases
                if (href === '#home') {
                    // Scroll to top for home
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                } else {
                    // For other sections, activate the corresponding tab
                    const tabId = href.substring(1); // Remove #
                    const targetTabBtn = document.querySelector(`[data-tab="${tabId}"]`);
                    
                    if (targetTabBtn) {
                        // Scroll to tab section
                        document.querySelector('.tab-section').scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                        
                        // Activate the tab after a short delay
                        setTimeout(() => {
                            targetTabBtn.click();
                        }, 500);
                    }
                }
            }
        });
    });

    // Smooth scrolling for hero buttons
    document.querySelectorAll('.hero-buttons .btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                
                if (href === '#executive-summary') {
                    // Scroll to tab section and activate executive summary
                    document.querySelector('.tab-section').scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    setTimeout(() => {
                        document.querySelector('[data-tab="executive-summary"]').click();
                    }, 500);
                } else if (href === '#evidence') {
                    // Scroll to tab section and activate evidence review
                    document.querySelector('.tab-section').scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    setTimeout(() => {
                        document.querySelector('[data-tab="evidence"]').click();
                    }, 500);
                }
            }
        });
    });

    // Mobile menu functionality (for future implementation)
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinksContainer.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Intersection Observer for navigation highlighting
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -50% 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                
                // Update navigation
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
                
                // Update tab buttons if in tab section
                if (entry.target.classList.contains('tab-content')) {
                    tabBtns.forEach(btn => {
                        btn.classList.remove('active');
                        if (btn.getAttribute('data-tab') === id) {
                            btn.classList.add('active');
                        }
                    });
                }
            }
        });
    }, observerOptions);

    // Observe sections
    const sections = document.querySelectorAll('section[id], .tab-content[id]');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Add loading animation for tab content
    function showTabContent(tabId) {
        const content = document.getElementById(tabId);
        if (content) {
            content.style.opacity = '0';
            content.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                content.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                content.style.opacity = '1';
                content.style.transform = 'translateY(0)';
            }, 50);
        }
    }

    // Enhanced tab switching with animation
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            showTabContent(targetTab);
        });
    });

    // Add scroll-based animations
    function animateOnScroll() {
        const animateElements = document.querySelectorAll('.summary-card, .insight-item, .stage');
        
        animateElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Initialize animation styles
    document.querySelectorAll('.summary-card, .insight-item, .stage').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Run animation on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Run animation on load
    animateOnScroll();

    // Study filtering functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const studyCards = document.querySelectorAll('.study-card');

    // Initialize filtering when tab is activated
    function initializeFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const studyCards = document.querySelectorAll('.study-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const filterType = this.getAttribute('data-filter');
                
                // Remove active class from all filter buttons
                filterBtns.forEach(filterBtn => filterBtn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Filter study cards
                studyCards.forEach(card => {
                    const cardType = card.getAttribute('data-type');
                    
                    if (filterType === 'all' || cardType === filterType) {
                        card.style.display = 'block';
                        // Add fade-in animation
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 100);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // Initialize filters when evidence tab is opened
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            if (targetTab === 'evidence') {
                setTimeout(initializeFilters, 100);
            }
        });
    });

    // Initialize filters on page load if evidence tab is active
    if (document.getElementById('evidence').classList.contains('active')) {
        initializeFilters();
    }

    // Also initialize filters after a short delay to ensure DOM is ready
    setTimeout(initializeFilters, 500);

    // Initialize study card animations
    studyCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Stagger the animation
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Utility function for smooth scrolling
function smoothScrollTo(target, duration = 1000) {
    const targetElement = document.querySelector(target);
    if (!targetElement) return;

    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}