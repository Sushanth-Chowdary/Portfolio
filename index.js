/* ═══════════════════════════════════════════════════════════
   SUSHANTH CHOWDARY — PORTFOLIO INTERACTIONS
   Clean · Elegant · Dynamic
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ══════════════════════════════════════════════════════════
    // 1. CURSOR GLOW EFFECT
    // ══════════════════════════════════════════════════════════
    const cursorGlow = document.getElementById('cursor-glow');
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateGlow() {
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
        requestAnimationFrame(animateGlow);
    }
    animateGlow();

    // ══════════════════════════════════════════════════════════
    // 2. NAVBAR — Scroll Effect & Active Link Tracking
    // ══════════════════════════════════════════════════════════
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        // Shrink navbar on scroll
        navbar.classList.toggle('scrolled', window.scrollY > 50);

        // Highlight active nav link
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ══════════════════════════════════════════════════════════
    // 3. MOBILE MENU TOGGLE
    // ══════════════════════════════════════════════════════════
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ══════════════════════════════════════════════════════════
    // 4. SCROLL REVEAL ANIMATIONS
    // ══════════════════════════════════════════════════════════
    const revealElements = document.querySelectorAll(
        '.section-title, .about-text, .stat-card, .timeline-item, ' +
        '.exp-card, .project-card, .skill-category-card, ' +
        '.achievement-card, .cert-card, .contact-card, ' +
        '.hero-badge, .hero-title, .hero-subtitle, .hero-cta, .hero-socials, .hero-visual'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger the animation for sibling elements
                const delay = Array.from(entry.target.parentElement.children)
                    .filter(c => c.classList.contains('reveal'))
                    .indexOf(entry.target) * 80;

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, Math.min(delay, 400));

                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // ══════════════════════════════════════════════════════════
    // 5. ANIMATED NUMBER COUNTERS
    // ══════════════════════════════════════════════════════════
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                const duration = 1500;
                const start = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out cubic
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.floor(eased * target);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        el.textContent = target;
                    }
                }

                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    // ══════════════════════════════════════════════════════════
    // 6. PROJECT FILTERS
    // ══════════════════════════════════════════════════════════
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden-card');
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                } else {
                    card.classList.add('hidden-card');
                }
            });
        });
    });

    // ══════════════════════════════════════════════════════════
    // 7. SMOOTH SCROLL FOR NAV LINKS
    // ══════════════════════════════════════════════════════════
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ══════════════════════════════════════════════════════════
    // 8. TILT EFFECT ON CARDS (subtle)
    // ══════════════════════════════════════════════════════════
    const tiltCards = document.querySelectorAll('.project-card, .stat-card, .skill-category-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -3;
            const rotateY = ((x - centerX) / centerX) * 3;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ══════════════════════════════════════════════════════════
    // 9. SCROLL PROGRESS BAR & BACK TO TOP
    // ══════════════════════════════════════════════════════════
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (scrollProgress) {
            scrollProgress.style.width = `${progress}%`;
        }
        if (backToTop) {
            backToTop.classList.toggle('visible', scrollTop > 400);
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ══════════════════════════════════════════════════════════
    // 10. DYNAMIC ROLE TYPING EFFECT ON HERO BADGE
    // ══════════════════════════════════════════════════════════
    const typedRole = document.getElementById('typed-role');
    if (typedRole) {
        const roles = [
            'Electrical Engineering · IIT Tirupati',
            'Hardware & Robotics Builder',
            'Full-Stack Web Developer',
            'AI & Algorithmic Trading Explorer'
        ];
        let roleIndex = 0;
        let charIndex = roles[0].length;
        let isDeleting = false;

        function typeLoop() {
            const current = roles[roleIndex];
            if (isDeleting) {
                charIndex--;
                typedRole.textContent = current.substring(0, charIndex);
                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(typeLoop, 400);
                    return;
                }
                setTimeout(typeLoop, 30);
            } else {
                charIndex++;
                typedRole.textContent = current.substring(0, charIndex);
                if (charIndex === current.length) {
                    isDeleting = true;
                    setTimeout(typeLoop, 2200);
                    return;
                }
                setTimeout(typeLoop, 55);
            }
        }
        setTimeout(() => {
            isDeleting = true;
            typeLoop();
        }, 2000);
    }

    // ══════════════════════════════════════════════════════════
    // 11. FUN SPARKLE BURST ON PROFILE IMAGE CLICK
    // ══════════════════════════════════════════════════════════
    const heroImg = document.querySelector('.hero-image-wrapper');
    if (heroImg) {
        heroImg.style.cursor = 'pointer';
        heroImg.addEventListener('click', (e) => {
            const colors = ['#818cf8', '#f472b6', '#22d3ee', '#34d399', '#fb923c', '#facc15'];
            const rect = heroImg.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;

            for (let i = 0; i < 18; i++) {
                const dot = document.createElement('span');
                const angle = (Math.PI * 2 * i) / 18;
                const dist = 80 + Math.random() * 80;
                dot.style.cssText = `
                    position: fixed;
                    left: ${cx}px;
                    top: ${cy}px;
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: ${colors[i % colors.length]};
                    pointer-events: none;
                    z-index: 9999;
                    transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.7s ease;
                `;
                document.body.appendChild(dot);
                requestAnimationFrame(() => {
                    dot.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) scale(0)`;
                    dot.style.opacity = '0';
                });
                setTimeout(() => dot.remove(), 750);
            }
        });
    }

});

// ══════════════════════════════════════════════════════════
// KEYFRAME for filter animation (injected dynamically)
// ══════════════════════════════════════════════════════════
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to   { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);
