// Popup de intro con el flyer solidario. Se muestra una vez por sesión.
// Secuencia: fondo + corazón que late → apertura circular del flyer.
(() => {
    const KEY = 'dikar-promo-solidario-visto';
    const INTRO_MS = 1400;
    const dialog = document.getElementById('promo-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    try {
        if (sessionStorage.getItem(KEY)) return;
    } catch (e) { /* sessionStorage bloqueado: se muestra igual */ }

    const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const markSeen = () => { try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* noop */ } };

    const loadCss = () => new Promise((resolve) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/promo.v2.css';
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

    let revealTimer;

    const close = () => {
        clearTimeout(revealTimer);
        dialog.classList.remove('is-visible', 'is-intro');
        markSeen();
        setTimeout(() => dialog.close(), reduceMotion() ? 0 : 450);
    };

    const reveal = () => {
        dialog.classList.add('is-visible');
        dialog.classList.remove('is-intro');
        dialog.querySelector('.promo-close')?.focus();
    };

    const open = () => {
        dialog.showModal();
        if (reduceMotion()) { reveal(); return; }
        requestAnimationFrame(() => requestAnimationFrame(() => dialog.classList.add('is-intro')));
        revealTimer = setTimeout(reveal, INTRO_MS);
    };

    dialog.querySelector('.promo-close')?.addEventListener('click', close);
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
    dialog.querySelectorAll('a').forEach((a) => a.addEventListener('click', markSeen));

    const start = () => setTimeout(() => {
        Promise.all([loadCss(), loadImage()]).then(open);
    }, 1000);

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
})();
