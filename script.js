document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once it's visible
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Fixed Footer CTA logic
    const footerCta = document.querySelector('.fixed-footer-cta');
    const heroSection = document.querySelector('.hero');

    const ctaObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0
    };

    const ctaObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Show fixed footer when hero section is out of view
            if (!entry.isIntersecting) {
                footerCta.classList.add('visible');
            } else {
                footerCta.classList.remove('visible');
            }
        });
    }, ctaObserverOptions);

    if (heroSection && footerCta) {
        ctaObserver.observe(heroSection);
    }

    // Optional Parallax Effect for Desktop on Scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(el => {
            const speed = 0.5;
            el.style.backgroundPositionY = -(scrolled * speed) + 'px';
        });
    });
});
