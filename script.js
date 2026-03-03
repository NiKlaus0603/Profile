/* ============================================================
   F1 PORTFOLIO — SCRIPT.JS
   Racing lights intro, scroll animations, gauge fills,
   animated counters, theme toggle, mobile menu.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ===================== RACING LIGHTS START SEQUENCE =====================
    const overlay = document.getElementById('racing-lights-overlay');
    const lights = document.querySelectorAll('.light');
    const lightsText = document.querySelector('.lights-text');

    let lightIndex = 0;
    const lightInterval = setInterval(() => {
        if (lightIndex < lights.length) {
            lights[lightIndex].classList.add('on');
            lightIndex++;
        } else {
            clearInterval(lightInterval);
            // All lights on → short pause → lights out (green flash)
            setTimeout(() => {
                lights.forEach(l => {
                    l.classList.remove('on');
                    l.classList.add('go');
                });
                lightsText.classList.add('show');
                // Fade out overlay
                setTimeout(() => {
                    overlay.classList.add('hidden');
                    setTimeout(() => overlay.remove(), 600);
                }, 800);
            }, 600);
        }
    }, 400);

    // ===================== NAVBAR SCROLL EFFECT =====================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('.section, .hero-section');
    const navLinks = document.querySelectorAll('.nav-links a');

    function handleScroll() {
        const scrollY = window.scrollY;

        // Navbar background
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active nav link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ===================== SCROLL ANIMATIONS (Intersection Observer) =====================
    const animElements = document.querySelectorAll('.anim-element');

    const animObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                animObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animElements.forEach(el => animObserver.observe(el));

    // ===================== ANIMATED COUNTERS =====================
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                animateCounter(el, 0, target, 1500);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    function animateCounter(el, start, end, duration) {
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (end - start) * eased);
            el.textContent = current;
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // ===================== GAUGE ANIMATIONS =====================
    const gaugeFills = document.querySelectorAll('.gauge-fill');

    const gaugeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                gaugeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    gaugeFills.forEach(gauge => gaugeObserver.observe(gauge));

    // ===================== THEME TOGGLE =====================
    const themeToggle = document.getElementById('theme-toggle');
    const root = document.documentElement;

    // Load saved theme
    const savedTheme = localStorage.getItem('f1-theme') || 'dark';
    root.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('f1-theme', next);
    });

    // ===================== MOBILE MENU =====================
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    function closeMobileMenu() {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', toggleMobileMenu);
    mobileOverlay.addEventListener('click', closeMobileMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

    // ===================== 3D CARD TILT EFFECT =====================
    const cards3d = document.querySelectorAll('.card-3d');

    cards3d.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / centerY * -8;
            const rotateY = (x - centerX) / centerX * 8;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ===================== CONTACT FORM =====================
    window.handleContactForm = function (e) {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = '✓ Message Sent!';
        btn.style.background = 'var(--f1-green)';
        btn.style.borderColor = 'var(--f1-green)';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            btn.style.borderColor = '';
            e.target.reset();
        }, 2500);
    };

    // ===================== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
});
