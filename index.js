// Homepage typing animation and interactive ID card

const roles = ['Multimedia Technology Student', 'Web Design Enthusiast', '3D Creative', 'Programming Enthusiast'];
let r = 0, n = 0, del = false;
setInterval(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches)
    return; const t = roles[r]; n += del ? -1 : 1; $('typing').textContent = t.slice(0, n); if (n === t.length)
    del = true; if (n === 0) {
    del = false;
    r = (r + 1) % roles.length;
} }, 115);

// A damped spring drives the badge only while it is moving.
const card = document.getElementById('idcard');
const motion = document.getElementById('badge-motion');
const stage = motion.closest('.real-badge');
const ropes = stage.querySelectorAll('.badge-rope path');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let x = 0, y = 0, vx = 0, vy = 0;
let tx = 0, ty = 0, frame = 0, last = 0;
let dragging = false, flipped = false, moved = false;
let startX = 0, startY = 0, pointer = null;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function paintBadge() {
    motion.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${x * .11}deg)`;
    const scale = stage.clientWidth / 400;
    const endX = 200 + x / scale;
    const endY = (motion.offsetTop + y) / (stage.clientHeight / 600);
    const path = `M200 0 Q${200 + x / scale * .35} ${endY * .55} ${endX} ${endY}`;
    ropes.forEach(rope => rope.setAttribute('d', path));
}

function animateBadge(time) {
    const dt = last ? Math.min((time - last) / 16.67, 2) : 1;
    last = time;
    vx = (vx + (tx - x) * .065 * dt) * Math.pow(.82, dt);
    vy = (vy + (ty - y) * .065 * dt) * Math.pow(.82, dt);
    x += vx * dt;
    y += vy * dt;
    paintBadge();
    if (Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(vx)+Math.abs(vy) > .15) {
        frame = requestAnimationFrame(animateBadge);
    } else {
        frame = 0;
        last = 0;
        x = tx; y = ty; vx = 0; vy = 0;
        paintBadge();
    }
}

function wakeBadge() {
    if (reduced.matches) { x = tx; y = ty; paintBadge(); return; }
    if (!frame) frame = requestAnimationFrame(animateBadge);
}

function flipBadge() {
    flipped = !flipped;
    card.classList.toggle('is-flipped', flipped);
    card.setAttribute('aria-pressed', String(flipped));
    if (!reduced.matches) { vx += flipped ? 3 : -3; wakeBadge(); }
}

card.addEventListener('pointerdown', event => {
    if (event.button !== 0 || dragging) return;
    pointer = event.pointerId;
    dragging = true; moved = false;
    startX = event.clientX; startY = event.clientY;
    card.setPointerCapture(pointer);
    card.classList.add('is-dragging');
});
card.addEventListener('pointermove', event => {
    if (!dragging || event.pointerId !== pointer) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.hypot(dx,dy) > 7) moved = true;
    tx = clamp(dx, -Math.min(110, stage.clientWidth*.23), Math.min(110, stage.clientWidth*.23));
    ty = clamp(dy, -65, 65);
    wakeBadge();
});
function releaseBadge(event) {
    if (!dragging || event.pointerId !== pointer) return;
    dragging = false;
    card.classList.remove('is-dragging');
    if (event.type === 'pointerup' && (!moved || Math.abs(event.clientX-startX)>65)) flipBadge();
    tx = 0; ty = 0; wakeBadge();
}
card.addEventListener('pointerup', releaseBadge);
card.addEventListener('pointercancel', releaseBadge);
card.addEventListener('lostpointercapture', releaseBadge);
// Keyboard and assistive technology activation.
card.addEventListener('click', event => { if (event.detail === 0) flipBadge(); });
window.addEventListener('resize', paintBadge);
paintBadge();
