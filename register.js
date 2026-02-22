/* =============================================
   CREATORCORE — register.js
   ============================================= */

/* ── Nav scroll ── */
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
});

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ── Plan pre-selection via pricing buttons ── */
const planSelect = document.getElementById('plan');

document.querySelectorAll('[data-plan]').forEach(btn => {
    btn.addEventListener('click', e => {
        const plan = btn.getAttribute('data-plan');
        if (planSelect) planSelect.value = plan;
    });
});

/* ── FAQ Accordion ── */
document.querySelectorAll('.faq__question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.faq__item');
        const isOpen = item.classList.contains('open');

        // Close all
        document.querySelectorAll('.faq__item').forEach(el => {
            el.classList.remove('open');
            el.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
        });

        // Toggle clicked
        if (!isOpen) {
            item.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
        }
    });
});

/* ── Scroll Reveal ── */
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

reveals.forEach(el => revealObserver.observe(el));

/* ── Attach reveal classes dynamically ── */
function addReveal(selector, delayIndex = false) {
    document.querySelectorAll(selector).forEach((el, i) => {
        el.classList.add('reveal');
        if (delayIndex) el.classList.add(`reveal-delay-${(i % 4) + 1}`);
        revealObserver.observe(el);
    });
}

addReveal('.plan-card', true);
addReveal('.why-card', true);
addReveal('.faq__item', true);
addReveal('.apply__left');
addReveal('.apply__form-wrap');

/* ── Form Validation & Submission ── */
const form = document.getElementById('applicationForm');
const successEl = document.getElementById('applySuccess');

function showError(input) {
    input.classList.add('error');
}
function clearError(input) {
    input.classList.remove('error');
}

form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => clearError(field));
    field.addEventListener('change', () => clearError(field));
});

form.addEventListener('submit', e => {
    e.preventDefault();

    let valid = true;

    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        const val = field.value.trim();
        if (!val) {
            showError(field);
            valid = false;
        } else {
            clearError(field);
        }
    });

    // Email validation
    const emailField = document.getElementById('email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField.value && !emailPattern.test(emailField.value)) {
        showError(emailField);
        valid = false;
    }

    if (!valid) {
        // Scroll to first error
        const firstError = form.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
        return;
    }

    // Simulate submission — swap form for success state
    const submitBtn = form.querySelector('.form-submit');
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Submitting…';

    setTimeout(() => {
        form.style.display = 'none';
        successEl.classList.add('visible');
        successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 900);
});
