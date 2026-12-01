/* ═══════════════════════════════════════════════════════════
   SUSHANTH CHOWDARY — CODEBUCKS-INSPIRED INTERACTIONS
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── 1. LIGHT / DARK THEME TOGGLE (persisted) ────────────
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');
            localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
        });
    }

    // ── 2. MOBILE HAMBURGER MENU ─────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const mobileModal = document.getElementById('mobileModal');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (hamburger && mobileModal) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            mobileModal.classList.toggle('open');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                mobileModal.classList.remove('open');
            });
        });
    }

    // ── 3. WORD-BY-WORD HERO HEADING REVEAL ──────────────────
    const heading = document.querySelector('[data-animate-words]');
    if (heading) {
        const text = heading.textContent.trim();
        heading.innerHTML = '';
        text.split(/\s+/).forEach((word, i) => {
            const span = document.createElement('span');
            span.className = 'word';
            span.style.animationDelay = `${i * 75}ms`;
            span.textContent = word;
            heading.appendChild(span);
            heading.appendChild(document.createTextNode(' '));
        });
    }

    // ── 4. ACTIVE NAV LINK ON SCROLL ─────────────────────────
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = 'home';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 160) {
                current = sec.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    });

    // ── 5. SCROLL REVEAL ─────────────────────────────────────
    const revealEls = document.querySelectorAll(
        '.big-title, .about-layout, .timeline-entry, .featured-project, .small-project, .award-card, .certs-list, .contact-box'
    );
    revealEls.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(el => revealObserver.observe(el));

    // ── 6. ANIMATED METRIC COUNTERS ──────────────────────────
    const metrics = document.querySelectorAll('.metric-val');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'), 10);
            const start = performance.now();
            const duration = 1200;

            function tick(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(eased * target);
                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    el.textContent = target;
                }
            }
            requestAnimationFrame(tick);
            counterObserver.unobserve(el);
        });
    }, { threshold: 0.4 });

    metrics.forEach(m => counterObserver.observe(m));

    // ── 7. PROJECT CATEGORY FILTERS ──────────────────────────
    const filterPills = document.querySelectorAll('.filter-pill');
    const projectCards = document.querySelectorAll('.featured-project, .small-project');

    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            const filter = pill.getAttribute('data-filter');
            projectCards.forEach(card => {
                const cat = card.getAttribute('data-category');
                card.classList.toggle('hidden-card', filter !== 'all' && cat !== filter);
            });
        });
    });

    // ── 8. MARS ROVER GALLERY THUMBNAIL SWITCHER ─────────────
    const roverMainImg = document.getElementById('roverMainImg');
    const thumbBtns = document.querySelectorAll('.thumb-btn');
    if (roverMainImg && thumbBtns.length) {
        thumbBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                thumbBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                roverMainImg.src = btn.getAttribute('data-img');
                roverMainImg.alt = btn.getAttribute('data-alt');
            });
        });
    }

    // ── 9. SCROLL PROGRESS BAR & BACK TO TOP ─────────────────
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress && docHeight > 0) {
            scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;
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

    // ── 10. INVERTED-THEME MOUSE SPOTLIGHT LENS ──────────────
    const themeLens = document.getElementById('theme-lens');
    if (themeLens && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        let targetX = -200, targetY = -200;
        let curX = -200, curY = -200;

        document.addEventListener('mousemove', (e) => {
            targetX = e.clientX;
            targetY = e.clientY;
            themeLens.classList.add('active');
        });

        document.addEventListener('mouseleave', () => {
            themeLens.classList.remove('active');
        });

        const interactiveEls = document.querySelectorAll('a, button, .brutal-box, .skill-node');
        interactiveEls.forEach(el => {
            el.addEventListener('mouseenter', () => themeLens.classList.add('hovering'));
            el.addEventListener('mouseleave', () => themeLens.classList.remove('hovering'));
        });

        function renderLens() {
            curX += (targetX - curX) * 0.22;
            curY += (targetY - curY) * 0.22;
            themeLens.style.left = `${curX}px`;
            themeLens.style.top = `${curY}px`;
            requestAnimationFrame(renderLens);
        }
        renderLens();
    }

    // ── 11. HERO STAGE MOUSE PARALLAX ────────────────────────
    const heroStage = document.getElementById('heroStage');
    if (heroStage && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const depthItems = heroStage.querySelectorAll('[data-depth]');
        heroStage.addEventListener('mousemove', (e) => {
            const rect = heroStage.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            depthItems.forEach(item => {
                const depth = parseFloat(item.getAttribute('data-depth')) || 12;
                item.style.transform = `translate(${nx * depth}px, ${ny * depth}px)`;
            });
        });
        heroStage.addEventListener('mouseleave', () => {
            depthItems.forEach(item => {
                item.style.transform = '';
            });
        });
    }

    // ── 12. INTERACTIVE RUN BUTTON IN HERO WINDOW ────────────
    const runConfigBtn = document.getElementById('runConfigBtn');
    const termText = document.getElementById('termText');
    if (runConfigBtn && termText) {
        const logs = [
            'Mars Rover dual-PCB: OK (22.2V)',
            'LoRa AQI node: streaming 433MHz',
            'Full-Stack & AI pipelines: online',
            'node sushanth.config.js'
        ];
        let logIdx = 0;
        runConfigBtn.addEventListener('click', () => {
            termText.textContent = logs[logIdx];
            logIdx = (logIdx + 1) % logs.length;
        });
    }

});
