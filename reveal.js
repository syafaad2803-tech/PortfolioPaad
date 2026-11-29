// Reveal content once it enters the viewport. No continuous scroll loop.
(() => {
    if (!('IntersectionObserver' in window) ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const selector = 'main section > h2, .about-grid > div, .interest-grid > div, .schedule, .tabs, .cards > *, .video-panel, .contact-grid > div, .standalone-link';
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const element = entry.target;
            element.classList.add('reveal-visible');
            observer.unobserve(element);
            // Restore original hover transitions after the entrance completes.
            setTimeout(() => {
                element.classList.remove('reveal-pending', 'reveal-visible');
                element.style.removeProperty('--reveal-delay');
            }, 950);
        }
    }, { threshold: 0, rootMargin: '0px 0px -35px 0px' });

    const registered = new WeakSet();
    window.registerScrollReveal = (root = document) => {
        root.querySelectorAll(selector).forEach(element => {
            if (registered.has(element)) return;
            registered.add(element);
            const siblings = Array.from(element.parentElement.children);
            element.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(element), 3) * 75}ms`);
            element.classList.add('reveal-pending');
            observer.observe(element);
        });
    };
    window.registerScrollReveal();
})();
