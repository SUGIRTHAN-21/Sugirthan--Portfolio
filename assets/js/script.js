// ── AOS ──
AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic' });

// ── NAV SCROLL EFFECT ────────────────────────────
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
});

// ── MOBILE NAV ───────────────────────────────────
const navToggle = document.getElementById('nav-toggle');
const navClose  = document.getElementById('nav-close');
const navMenu   = document.getElementById('nav-menu');
navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'));
navClose.addEventListener('click',  () => navMenu.classList.remove('show-menu'));
document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('show-menu'));
});

// ── ACTIVE NAV LINK ON SCROLL ────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__link');
const observer  = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            navLinks.forEach(l => l.classList.remove('active'));
            const active = document.querySelector(`.nav__link[href="#${e.target.id}"]`);
            if (active) active.classList.add('active');
        }
    });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

// ── REVEAL-UP OBSERVER ───────────────────────────
const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 80);
            revealObs.unobserve(e.target);
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal-up').forEach(el => revealObs.observe(el));

// ── CERTIFICATE MODAL ────────────────────────────
const modal     = document.getElementById('certificate-modal');
const modalImg  = document.getElementById('modal-certificate-image');
const modalClose = modal.querySelector('.certificate-modal__close');
const modalOverlay = modal.querySelector('.certificate-modal__overlay');
function openModal(src) {
    modalImg.src = src;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}
document.querySelectorAll('.view-achievement-cert').forEach(btn => {
    btn.addEventListener('click', () => openModal(`assets/images/${btn.dataset.image}`));
});
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── TSPARTICLES ──
(async () => {
    if (typeof tsParticles === 'undefined') return;
    await tsParticles.load('tsparticles', {
        fullScreen: { enable: false },
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        particles: {
            number: { value: 90, density: { enable: true, area: 900 } },
            color: { value: ['#5b6ef5', '#22d3ee', '#a78bfa', '#e2e8ff'] },
            shape: { type: 'circle' },
            opacity: {
                value: { min: 0.1, max: 0.55 },
                animation: { enable: true, speed: 0.6, minimumValue: 0.05, sync: false }
            },
            size: { value: { min: 0.5, max: 2 } },
            links: {
                enable: true,
                distance: 130,
                color: '#5b6ef5',
                opacity: 0.08,
                width: 1
            },
            move: {
                enable: true,
                speed: 0.3,
                direction: 'none',
                random: true,
                outModes: { default: 'out' }
            }
        },
        interactivity: {
            detectsOn: 'window',
            events: {
                onHover: { enable: true, mode: 'grab' },
                resize: true
            },
            modes: {
                grab: { distance: 140, links: { opacity: 0.2 } }
            }
        },
        detectRetina: true
    });
})();
