(() => {
    'use strict';

    document.documentElement.classList.add('js-enabled');

    // Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const primaryNav = document.getElementById('primary-nav');

    if (navToggle && primaryNav) {
        const closeNav = () => {
            primaryNav.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        };

        navToggle.addEventListener('click', () => {
            const isOpen = primaryNav.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && primaryNav.classList.contains('open')) {
                closeNav();
                navToggle.focus();
            }
        });

        document.addEventListener('click', (e) => {
            if (
                primaryNav.classList.contains('open') &&
                !primaryNav.contains(e.target) &&
                !navToggle.contains(e.target)
            ) {
                closeNav();
            }
        });
    }

    // Toast Notification Helper
    let toastTimer;
    const showToast = (message) => {
        let toast = document.getElementById('toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast';
            toast.className = 'toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2400);
    };

    // Copy-to-Clipboard Buttons
    document.querySelectorAll('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy');
            if (!value) return;

            try {
                await navigator.clipboard.writeText(value);
                const originalText = btn.textContent;
                btn.classList.add('is-copied');
                if (btn.classList.contains('copy-btn')) {
                    btn.textContent = 'Copied';
                }
                showToast(`Copied ${value} to clipboard`);
                setTimeout(() => {
                    btn.classList.remove('is-copied');
                    if (btn.classList.contains('copy-btn')) {
                        btn.textContent = originalText;
                    }
                }, 1800);
            } catch {
                showToast(`Copy manually: ${value}`);
            }
        });
    });

    // Subtle Scroll Reveal
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
        );

        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Contact Page Quick Email Composer
    const composer = document.getElementById('contact-composer');
    if (composer) {
        const subjectInput = document.getElementById('composer-subject');
        const messageInput = document.getElementById('composer-message');
        const chips = composer.querySelectorAll('.topic-chip');

        chips.forEach((chip) => {
            chip.addEventListener('click', () => {
                chips.forEach((c) => c.classList.remove('active'));
                chip.classList.add('active');
                const preset = chip.getAttribute('data-subject');
                if (subjectInput && preset) {
                    subjectInput.value = preset;
                }
            });
        });

        composer.addEventListener('submit', (e) => {
            e.preventDefault();
            const subject = (subjectInput?.value || 'Hello Krushna').trim();
            const body = (messageInput?.value || '').trim();
            const mailtoUrl =
                `mailto:hardekrushna88@gmail.com?subject=${encodeURIComponent(subject)}` +
                (body ? `&body=${encodeURIComponent(body)}` : '');
            window.location.href = mailtoUrl;
            showToast('Opening your email client...');
        });
    }
})();
