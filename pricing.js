/* =============================================
   Creation Hub — pricing.js
   ============================================= */

/* ── Nav scroll ── */
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ── Scroll Reveal ── */
const revealObs = new IntersectionObserver(
    entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObs.unobserve(entry.target);
        }
    }),
    { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── Auto-attach reveal to repeating card elements ── */
const autoReveal = [
    '.rate-card',
    '.service-item',
    '.membership-card',
];

autoReveal.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
        if (!el.classList.contains('reveal')) {
            el.classList.add('reveal', `reveal-delay-${(i % 4) + 1}`);
            revealObs.observe(el);
        }
    });
});

/* ── Active nav on scroll ── */
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
        const link = document.querySelector(`.nav__links a[href="#${section.id}"]`);
        if (!link) return;
        const inView = scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight;
        link.style.color = inView ? 'var(--white)' : '';
    });
}, { passive: true });
