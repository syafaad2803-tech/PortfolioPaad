// Homepage navigation and section tracking

const navLinks = [...document.querySelectorAll('nav a')];
const sections = [...document.querySelectorAll('main > section')];
function updateNavigation() {
    if (document.body.classList.contains('detail-open'))
        return;
    let current = sections[0];
    for (const section of sections) {
        if (section.getBoundingClientRect().top <= innerHeight * .4)
            current = section;
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 5)
        current = sections.at(-1);
    navLinks.forEach(a => { const active = a.hash === '#' + current.id; a.classList.toggle('active', active); if (active)
        a.setAttribute('aria-current', 'location');
    else
        a.removeAttribute('aria-current'); });
}
addEventListener('scroll', updateNavigation, { passive: true });
addEventListener('resize', updateNavigation);
addEventListener('hashchange', () => { if (location.hash === '#portfolio')
    requestAnimationFrame(() => document.getElementById('portfolio').scrollIntoView()); updateNavigation(); });
updateNavigation();
