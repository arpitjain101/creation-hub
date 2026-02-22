/* =============================================
   Creation Hub — community.js
   ============================================= */

/* ── Nav scroll ── */
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => mobileMenu.classList.remove('open'))
);

/* ── Particle canvas ── */
(function initCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, pts;
    const COUNT = 80;

    const resize = () => {
        W = canvas.width = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
    };

    const mkPt = () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.3 + 0.4,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.18,
        a: Math.random() * 0.4 + 0.06,
        hue: Math.random() < 0.7 ? 220 : 275,
    });

    resize();
    pts = Array.from({ length: COUNT }, mkPt);
    window.addEventListener('resize', () => { resize(); pts.forEach(p => { p.x = Math.random() * W; p.y = Math.random() * H; }); }, { passive: true });

    const MAX = 130;

    const loop = () => {
        ctx.clearRect(0, 0, W, H);

        // connections
        for (let i = 0; i < pts.length; i++) {
            for (let j = i + 1; j < pts.length; j++) {
                const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d < MAX) {
                    ctx.beginPath();
                    ctx.moveTo(pts[i].x, pts[i].y);
                    ctx.lineTo(pts[j].x, pts[j].y);
                    ctx.strokeStyle = `rgba(67,97,238,${(1 - d / MAX) * 0.08})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        // dots
        pts.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue},80%,65%,${p.a})`;
            ctx.fill();

            p.x += p.vx; p.y += p.vy;
            if (p.x < -4) p.x = W + 4;
            if (p.x > W + 4) p.x = -4;
            if (p.y < -4) p.y = H + 4;
            if (p.y > H + 4) p.y = -4;
        });

        requestAnimationFrame(loop);
    };

    loop();
})();

/* ── Counter animation for hero stats ── */
function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();
    const tick = now => {
        const t = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(ease * target) + (target >= 100 ? '+' : target >= 10 ? '+' : '');
        if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

const counterObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObs.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.c-hero__stat-num').forEach(el => counterObs.observe(el));

/* ── Scroll reveal ── */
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

/* Auto-attach reveal to repeating items not already tagged */
['.why-block', '.event-card', '.creator-card', '.benefits__col'].forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
        if (!el.classList.contains('reveal')) {
            el.classList.add('reveal', `reveal-delay-${(i % 4) + 1}`);
            revealObs.observe(el);
        }
    });
});

/* ── Active nav highlight ── */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
        const link = document.querySelector(`.nav__links a[href="#${sec.id}"]`);
        if (!link) return;
        link.style.color = (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight)
            ? 'var(--white)' : '';
    });
}, { passive: true });
