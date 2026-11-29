// Project information: edit these entries to add your real work.
const projects = [
    {
        "title": "Personal Portfolio",
        "text": "A responsive personal website showcasing my interests, skills and creative work.",
        "tech": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "image": "img/web.png",
        "detail": "A personal digital showcase with five pages, animated navigation and multimedia.",
        "status": "Website project"
    },
    {
        "title": "3D Modelling & Animation",
        "text": "Creative project exploring 3D objects, lighting and animation.",
        "tech": [
            "3D Modelling",
            "Animation"
        ],
        "image": "img/model.png",
        "detail": "Explore object modelling, materials, lighting and camera movement in a 3D scene.",
        "status": "Proposed project / concept"
    },
    {
        "title": "Smart IoT",
        "text": "Visualising sensor readings and connected devices.",
        "tech": [
            "HTML",
            "CSS",
            "IoT"
        ],
        "image": "img/iot.png",
        "detail": "A concept dashboard for displaying temperature, humidity and device status.",
        "status": "Proposed project / concept"
    },
    {
        "title": "Interactive AR Experience",
        "text": "3D characters shown via printed images.",
        "tech": [
            "Java",
            "OOP"
        ],
        "image": "img/ar.png",
        "detail": "build a web page that opens the phone camera and follows a printed images at the same time.",
        "status": "Proposed project / concept"
    },
    {
        "title": "2D Animation",
        "text": "animated visual story using motion and timing.",
        "tech": [
            "2D Animation",
            "Storyboarding"
        ],
        "image": "img/animation.png",
        "detail": "A concept short animation exploring character movement, keyframes and visual storytelling.",
        "status": "Proposed project / concept"
    },
    {
        "title": "Create Tshirt Design",
        "text": "visual design for tshirt.",
        "tech": [
            "adobe Photoshop"
        ],
        "image": "img/ui.png",
        "detail": "A concept about the Tshirt and complete design.",
        "status": "Proposed project / concept"
    }
];

// Brand logos from the Devicon and Simple Icons public CDNs.
const technologyLogos = {
    'HTML': 'html5/html5-original.svg',
    'CSS': 'css3/css3-original.svg',
    'JavaScript': 'javascript/javascript-original.svg',
    'Java': 'java/java-original.svg',
    'Python': 'python/python-original.svg',
    'PHP': 'php/php-original.svg',
    'MySQL': 'mysql/mysql-original.svg',
    'XAMPP': 'https://cdn.simpleicons.org/xampp/FB7A24'
};

function createTechnologyLogo(name) {
    const path = technologyLogos[name];
    if (!path) return null;
    const image = document.createElement('img');
    image.className = 'technology-logo';
    image.alt = name + ' logo';
    image.src = path.startsWith('https://') ? path :
        'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/' + path;
    image.loading = 'lazy';
    image.addEventListener('error', () => {
        image.hidden = true;
    }, { once: true });
    return image;
}

function createTechnologyCard(name) {
    const card = projectElement('article', '', 'panel technology-card');
    const logo = createTechnologyLogo(name);
    if (logo) card.append(logo);
    card.append(projectElement('h3', name));
    return card;
}

// Create elements safely without inserting user text as HTML.
function projectElement(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) {
        element.className = className;
    }
    return element;
}

function renderPortfolio(tab) {
    const cards = document.getElementById('cards');
    cards.replaceChildren();
    cards.classList.toggle('technology-grid', tab === 'Tech Stack');
    cards.classList.toggle('gallery-grid', tab === 'My Gallery');
    if (tab === 'Projects') {
        projects.forEach((project, index) => {
            const card = projectElement('article', '', 'card project-card');
            const image = document.createElement('img');
            image.src = project.image;
            image.alt = project.title + ' concept illustration';
            const button = projectElement('button', 'Details  →', 'project-button');
            button.type = 'button';
            button.addEventListener('click', () => {
                location.hash = 'project-' + index;
            });
            card.append(image, projectElement('h3', project.title),
                projectElement('p', project.text), button);
            cards.append(card);
        });
    } else if (tab === 'My Gallery') {
        renderPhotoGallery(cards);
    } else if (tab === 'Tech Stack') {
        Object.keys(technologyLogos).forEach(name => {
            cards.append(createTechnologyCard(name));
        });
    } else {
        const items = ['No achievements added yet.'];
        items.forEach(item => cards.append(projectElement('div', item, 'panel')));
    }
    window.registerScrollReveal?.(cards);
}

// Switch portfolio categories.
const portfolioTabs = document.querySelectorAll('[data-tab]');
portfolioTabs.forEach(button => {
    button.addEventListener('click', () => {
        portfolioTabs.forEach(tab => tab.classList.toggle('active', tab === button));
        renderPortfolio(button.dataset.tab);
    });
});
renderPortfolio('Projects');

// Display a full-page project view using the URL hash.
function showProject() {
    const match = location.hash.match(/^#project-(\d+)$/);
    const project = match && projects[Number(match[1])];
    const wasOpen = document.body.classList.contains('detail-open');
    document.body.classList.toggle('detail-open', Boolean(project));
    if (project) {
        document.getElementById('detailTitle').textContent = project.title;
        document.getElementById('detailText').textContent = project.detail;
        document.getElementById('detailStatus').textContent = project.status;
        document.getElementById('breadcrumbTitle').textContent = project.title;
        const image = document.getElementById('detailImage');
        image.src = project.image;
        image.alt = project.title + ' concept preview';
        document.getElementById('detailTech').replaceChildren(
            ...project.tech.map(technology => {
                const chip = projectElement('span', technology, 'chip technology-chip');
                const logo = createTechnologyLogo(technology);
                if (logo) chip.prepend(logo);
                return chip;
            })
        );
        window.scrollTo({top: 0, behavior: 'instant'});
        document.getElementById('back').focus({preventScroll: true});
    } else if (wasOpen || location.hash === '#portfolio') {
        requestAnimationFrame(() => document.getElementById('portfolio').scrollIntoView());
    }
}
window.addEventListener('hashchange', showProject);
document.getElementById('back').addEventListener('click', () => {
    location.hash = 'portfolio';
});
showProject();

// Lightweight liquid tilt: only the card under the pointer is updated.
(() => {
    const grid = document.getElementById('cards');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    let active = null;
    let bounds = null;
    let frame = 0;
    let point = null;

    function resetCard() {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        if (active) {
            active.style.removeProperty('--tilt-x');
            active.style.removeProperty('--tilt-y');
        }
        active = null;
    }

    grid.addEventListener('pointermove', event => {
        if (motion.matches || !finePointer.matches || event.pointerType === 'touch') return;
        const card = event.target.closest('.project-card');
        if (!card) { resetCard(); return; }
        if (card !== active) {
            resetCard();
            active = card;
            bounds = card.getBoundingClientRect();
        }
        point = { x: event.clientX, y: event.clientY };
        if (frame) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            if (!active || !active.isConnected) { resetCard(); return; }
            const x = Math.max(0, Math.min(1, (point.x - bounds.left) / bounds.width));
            const y = Math.max(0, Math.min(1, (point.y - bounds.top) / bounds.height));
            active.style.setProperty('--tilt-x', `${(0.5 - y) * 7}deg`);
            active.style.setProperty('--tilt-y', `${(x - 0.5) * 7}deg`);
            active.style.setProperty('--shine-x', `${x * 100}%`);
            active.style.setProperty('--shine-y', `${y * 100}%`);
        });
    });

    grid.addEventListener('pointerleave', resetCard);
    grid.addEventListener('pointercancel', resetCard);
    window.addEventListener('scroll', resetCard, { passive: true });
    window.addEventListener('resize', resetCard);
    portfolioTabs.forEach(tab => tab.addEventListener('click', resetCard));

    // Stop rainbow animation when the portfolio is outside the viewport.
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            grid.classList.toggle('motion-paused', !entries[0].isIntersecting);
        });
        observer.observe(grid);
    }
})();
