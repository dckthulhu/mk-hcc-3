const header = document.querySelector('[data-site-header]');
const nav = document.querySelector('[data-site-nav]');
const toggle = document.querySelector('[data-nav-toggle]');

if (header) {
    const syncHeaderState = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 16);
    };

    syncHeaderState();
    window.addEventListener('scroll', syncHeaderState, { passive: true });
}

if (toggle && nav) {
    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            nav.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    },
    {
        rootMargin: '0px 0px -12% 0px',
        threshold: 0.15,
    },
);

document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));

document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
});

document.querySelectorAll('[data-mailto-form]').forEach((form) => {
    const status = form.querySelector('[data-form-status]');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const data = new FormData(form);
        const target = form.getAttribute('data-mailto-target');
        const subject = form.getAttribute('data-mailto-subject') || 'Website enquiry';
        const lines = [];

        data.forEach((value, key) => {
            if (!value) {
                return;
            }

            lines.push(`${key.replace(/[-_]/g, ' ')}: ${String(value).trim()}`);
        });

        if (status) {
            status.textContent = 'Opening your email client now.';
        }

        window.location.href =
            `mailto:${encodeURIComponent(target)}?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(lines.join('\n'))}`;
    });
});
