document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Mobile Navbar Toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.setAttribute('data-lucide', 'x');
                } else {
                    icon.setAttribute('data-lucide', 'menu');
                }
                lucide.createIcons();
            }
        });
    }

    // Close mobile menu when a link is clicked
    const links = document.querySelectorAll('.nav-link:not(.dropdown-btn), .dropdown-content a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            }
        });
    });

    // 3. Scroll spy - active nav link highlighting
    const sections = document.querySelectorAll('section[id], header[id], div[id="home"]');
    const navItems = document.querySelectorAll('.nav-link');

    const scrollSpy = () => {
        const scrollPosition = window.scrollY + 120; // offset

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${sectionId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', scrollSpy);

    // 4. Animate Skills Progress Bars when they enter the viewport
    const skillItems = document.querySelectorAll('.skill-item');
    
    const animateSkills = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.progress-bar');
                const level = entry.target.getAttribute('data-level');
                if (progressBar && level) {
                    progressBar.style.width = `${level}%`;
                }
                observer.unobserve(entry.target);
            }
        });
    };

    const skillObserver = new IntersectionObserver(animateSkills, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    skillItems.forEach(item => {
        skillObserver.observe(item);
    });

    // 5. Animate Language Progress Bars when they enter the viewport
    const langItems = document.querySelectorAll('.lang-bar-item');

    const animateLanguages = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.lang-progress-bar');
                const level = entry.target.getAttribute('data-level');
                if (progressBar && level) {
                    progressBar.style.width = `${level}%`;
                }
                observer.unobserve(entry.target);
            }
        });
    };

    const langObserver = new IntersectionObserver(animateLanguages, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    langItems.forEach(item => {
        langObserver.observe(item);
    });

    // 6. Add Scroll-reveal animations to sections
    const cards = document.querySelectorAll('.glass-card');
    
    cards.forEach((card, index) => {
        card.classList.add('reveal-hidden');
        if (index < 3) {
            card.style.transitionDelay = `${index * 100}ms`;
        }
    });

    const revealCards = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('reveal-hidden');
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    };

    const cardObserver = new IntersectionObserver(revealCards, {
        threshold: 0.05,
        rootMargin: '0px 0px -60px 0px'
    });

    cards.forEach(card => {
        cardObserver.observe(card);
    });

    // 7. Dynamic Scroll Progress Bar Indicator (UX)
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            scrollProgress.style.width = `${scrolled}%`;
        });
    }

    // Initialize subtle 3D card tilt
    init3DTilt();
});



// 3D Tilt Card Interaction
function init3DTilt() {
    if (window.innerWidth <= 768) return; // Disable on touch devices

    // Query de-boxed editorial blocks, contact badges, and experience cards
    const cards = document.querySelectorAll(
        '.project-card, .education-card, .skill-card-creative, .strength-card-creative, .contact-item, .timeline-content'
    );
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            e.stopPropagation();
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const width = rect.width;
            const height = rect.height;
            const centerX = width / 2;
            const centerY = height / 2;
            
            // Subtle 3D tilt (3 degrees max for clean professional look)
            const tiltX = (centerY - y) / centerY * 3;
            const tiltY = (x - centerX) / centerX * 3;
            
            card.classList.remove('card-resetting');
            
            // Adjust translation depending on element type (badges tilt and pop, sections tilt softly)
            const isBadge = card.classList.contains('contact-item');
            const depthTranslate = isBadge ? 'translateZ(10px)' : 'translateZ(6px)';
            
            card.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) ${depthTranslate}`;
        });

        card.addEventListener('mouseleave', (e) => {
            e.stopPropagation();
            card.classList.add('card-resetting');
            card.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
    });
}

