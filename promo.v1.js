// Popup de intro con el flyer solidario. Se muestra una vez por sesión.
(() => {
    const KEY = 'dikar-promo-solidario-visto';
    const dialog = document.getElementById('promo-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    try {
        if (sessionStorage.getItem(KEY)) return;
    } catch (e) { /* sessionStorage bloqueado: se muestra igual */ }

    const loadCss = () => new Promise((resolve) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/promo.v1.css';
        link.onload = resolve;
        link.onerror = resolve;
        document.head.appendChild(link);
    });

    const loadImage = () => {
        const img = dialog.querySelector('img');
        if (!img) return Promise.resolve();
        img.loading = 'eager';
        return (img.decode ? img.decode() : Promise.resolve()).catch(() => {});
    };

    const close = () => {
        dialog.classList.remove('is-visible');
        try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* noop */ }
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setTimeout(() => dialog.close(), reduce ? 0 : 350);
    };

    const open = () => {
        dialog.showModal();
        requestAnimationFrame(() => requestAnimationFrame(() => dialog.classList.add('is-visible')));
        dialog.querySelector('.promo-close')?.focus();
    };

    dialog.querySelector('.promo-close')?.addEventListener('click', close);
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
    dialog.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
        try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* noop */ }
    }));

    const start = () => setTimeout(() => {
        Promise.all([loadCss(), loadImage()]).then(open);
    }, 1200);

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
})();
