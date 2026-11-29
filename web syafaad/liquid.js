// Liquid glass navigation shared by all five pages.
(() => {
    const navigation = document.querySelector('nav');
    if (!navigation) return;

    const pill = document.createElement('span');
    pill.className = 'liquid-pill';
    pill.setAttribute('aria-hidden', 'true');
    navigation.prepend(pill);

    // Match the moving glass capsule to the currently selected link.
    function movePill() {
        const active = navigation.querySelector('a.active');
        if (!active || !active.offsetWidth) return;
        pill.style.width = `${active.offsetWidth}px`;
        pill.style.transform = `translateX(${active.offsetLeft}px)`;
        if (!navigation.classList.contains('liquid-ready')) {
            navigation.classList.add('liquid-ready');
        }
    }

    // The homepage changes the active link while scrolling.
    // Observe only links, never the navigation element we modify.
    let pending = false;
    function schedulePill() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            pending = false;
            movePill();
        });
    }
    const observer = new MutationObserver(schedulePill);
    navigation.querySelectorAll('a').forEach(link => {
        observer.observe(link, {
            attributes: true,
            attributeFilter: ['class']
        });
    });

    navigation.addEventListener('pointermove', event => {
        const bounds = navigation.getBoundingClientRect();
        navigation.style.setProperty('--light-x', `${event.clientX - bounds.left}px`);
        navigation.style.setProperty('--light-y', `${event.clientY - bounds.top}px`);
    });

    navigation.addEventListener('pointerleave', () => {
        navigation.style.setProperty('--light-x', '50%');
        navigation.style.setProperty('--light-y', '0%');
    });

    window.addEventListener('resize', movePill);
    if (document.fonts) document.fonts.ready.then(movePill);
    movePill();
})();
