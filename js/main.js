document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const mobileCloseBtn = document.querySelector('.mobile-close-btn');
    const header = document.querySelector('.header');

    const setMenuState = (isOpen) => {
        if (!navLinks || !hamburger) return;
        navLinks.classList.toggle('active', isOpen);
        hamburger.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));

        const spans = hamburger.querySelectorAll('span');
        if (spans.length === 3) {
            if (isOpen) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    };

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = !navLinks.classList.contains('active');
            setMenuState(isOpen);
        });
    }

    if (mobileCloseBtn) {
        mobileCloseBtn.addEventListener('click', () => {
            setMenuState(false);
            if (hamburger) hamburger.focus();
        });
    }

    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setMenuState(false));
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks && navLinks.classList.contains('active')) {
            setMenuState(false);
            if (hamburger) hamburger.focus();
        }
    });

    // Sticky Header
    const updateHeaderScroll = () => {
        if (!header) return;
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    updateHeaderScroll();
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });

    // Product Catalog Filtering & Search
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('#products-container .product-card');
    const productSearch = document.getElementById('productSearch');
    const catalogCount = document.getElementById('catalogCount');
    const catalogEmpty = document.getElementById('catalogEmpty');

    if (productCards.length > 0) {
        let activeCategory = 'all';

        const applyCatalogFilter = () => {
            const query = productSearch ? productSearch.value.trim().toLowerCase() : '';
            let visibleCount = 0;

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                const text = card.textContent.toLowerCase();
                const matchesCategory = activeCategory === 'all' || category === activeCategory;
                const matchesQuery = !query || text.includes(query);
                const isVisible = matchesCategory && matchesQuery;

                card.classList.toggle('hide', !isVisible);
                if (isVisible) visibleCount += 1;
            });

            if (catalogCount) {
                catalogCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'Product' : 'Products'}`;
            }

            if (catalogEmpty) {
                catalogEmpty.classList.toggle('visible', visibleCount === 0);
            }
        };

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                activeCategory = btn.getAttribute('data-filter') || 'all';
                applyCatalogFilter();
            });
        });

        if (productSearch) {
            productSearch.addEventListener('input', applyCatalogFilter);
        }

        applyCatalogFilter();
    }

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    const contactFeedback = document.getElementById('contactFeedback');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;

            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                if (contactFeedback) {
                    contactFeedback.textContent = 'Thank you for your inquiry! We will get back to you shortly.';
                    contactFeedback.classList.add('visible');
                }
                contactForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 900);
        });
    }

    // Newsletter Forms
    document.querySelectorAll('.newsletter-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input[type="email"]');
            const feedback = form.querySelector('.newsletter-feedback');
            if (feedback) {
                feedback.textContent = 'Subscribed! Thank you for joining our updates.';
                feedback.classList.add('visible');
            }
            if (input) input.value = '';
        });
    });

    // Scroll Reveal (below-the-fold sections only, respecting reduced motion)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sections = document.querySelectorAll('main section:not(.hero):not(.page-header)');

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        sections.forEach(section => {
            section.classList.add('reveal-section');
            observer.observe(section);
        });
    }
});
