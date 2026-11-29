// Edit this list to add, remove or rename your personal photographs.
// =========================================
// MY PERSONAL PHOTO GALLERY
// =========================================

const galleryPhotos = [

    {
        src: "img/gallery/photo-01.jpg",
        caption: "Interim booth"
    },

    {
        src: "img/gallery/photo-02.jpg",
        caption: "FKI Hiking"
    },

    {
        src: "img/gallery/photo-03.jpg",
        caption: "IoT Competition"
    },

    {
        src: "img/gallery/photo-04.jpg",
        caption: "MCM Competition"
    },

    {
        src: "img/gallery/photo-05.jpg",
        caption: "My Tshirt Design"
    },

    {
        src: "img/gallery/photo-06.jpg",
        caption: "AR Exibition"
    },

    {
        src: "img/gallery/photo-07.jpg",
        caption: "Bedroom Model"
    },

    {
        src: "img/gallery/photo-08.jpg",
        caption: "E-book"
    },

    {
        src: "img/gallery/photo-09.jpg",
        caption: "Joining BAF"
    },

    {
        src: "img/gallery/photo-10.jpg",
        caption: "Do Interview Company"
    },

    {
        src: "img/gallery/photo-11.jpg",
        caption: "Learned Mandarin"
    },

    {
        src: "img/gallery/photo-12.jpg",
        caption: "Bakar-bakar"
    }

];
function renderPhotoGallery(container) {
    const intro = document.createElement('div');
    intro.className = 'gallery-intro';
    intro.innerHTML = '<h3>Moments & Memories</h3><p>A little collection of my life. Tap a photo to explore.</p>';
    container.append(intro);

    const collage = document.createElement('div');
    collage.className = 'photo-collage';
    galleryPhotos.forEach((photo, index) => {
        const slot = document.createElement('div');
        slot.className = 'photo-slot';
        slot.style.setProperty('--rotation', `${[-8, 5, -4, 8, -6, 3][index % 6]}deg`);
        slot.style.setProperty('--offset', `${[24, -12, 34, 0][index % 4]}px`);
        slot.style.setProperty('--delay', `${-(index % 5)}s`);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'memory-photo';
        const image = document.createElement('img');
        image.src = photo.src;
        image.alt = photo.caption;
        image.loading = 'lazy';
        const caption = document.createElement('span');
        caption.textContent = photo.caption;
        button.append(image, caption);
        button.addEventListener('click', () => openGalleryPhoto(index));
        slot.append(button);
        collage.append(slot);
    });
    container.append(collage);
}

// Native dialog provides keyboard focus management and Escape to close.
let galleryIndex = 0;
const galleryDialog = document.createElement('dialog');
galleryDialog.className = 'gallery-dialog';
galleryDialog.innerHTML = `<button type="button" class="gallery-close" aria-label="Close photo">×</button>
    <img alt="">
    <div class="gallery-controls">
        <button type="button" data-step="-1" aria-label="Previous photo">←</button>
        <span></span>
        <button type="button" data-step="1" aria-label="Next photo">→</button>
    </div>`;
document.body.append(galleryDialog);
function openGalleryPhoto(index) {
    galleryIndex = (index + galleryPhotos.length) % galleryPhotos.length;
    const photo = galleryPhotos[galleryIndex];
    const image = galleryDialog.querySelector('img');
    image.src = photo.src;
    image.alt = photo.caption;
    galleryDialog.querySelector('span').textContent = `${photo.caption} · ${galleryIndex + 1} / ${galleryPhotos.length}`;
    if (!galleryDialog.open) galleryDialog.showModal();
}
galleryDialog.querySelector('.gallery-close').addEventListener('click', () => galleryDialog.close());
galleryDialog.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => openGalleryPhoto(galleryIndex + Number(button.dataset.step)));
});
galleryDialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') openGalleryPhoto(galleryIndex - 1);
    if (event.key === 'ArrowRight') openGalleryPhoto(galleryIndex + 1);
});
galleryDialog.addEventListener('click', event => {
    if (event.target === galleryDialog) galleryDialog.close();
});
