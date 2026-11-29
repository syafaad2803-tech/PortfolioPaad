// Shared background animation and sound controls

const $ = id => document.getElementById(id);
const cv = $('stars'), ctx = cv.getContext('2d');
let stars = [];
function resize() { cv.width = innerWidth; cv.height = innerHeight; stars = Array.from({ length: 120 }, () => [Math.random() * cv.width, Math.random() * cv.height, Math.random() * 1.5 + .3, Math.random()]); }
resize();
addEventListener('resize', resize);
function draw(t) { ctx.clearRect(0, 0, cv.width, cv.height); for (const [x, y, s, a] of stars) {
    ctx.fillStyle = `rgba(210,232,255,${.2 + a * .6 * (.7 + .3 * Math.sin(t / 1200 + x))})`;
    ctx.beginPath();
    ctx.arc(x, y, s, 0, 7);
    ctx.fill();
} let f = (t % 6500) / 6500; if (f < .25) {
    let x = cv.width * (.55 + f * 1.5), y = cv.height * f * 2;
    let g = ctx.createLinearGradient(x - 100, y - 100, x, y);
    g.addColorStop(0, 'transparent');
    g.addColorStop(1, '#a9dfff');
    ctx.strokeStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - 100, y - 100);
    ctx.lineTo(x, y);
    ctx.stroke();
} if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    requestAnimationFrame(draw); }
requestAnimationFrame(draw);
let audio;
$('sound').onclick = async () => { if (audio) {
    await audio.close();
    audio = null;
    $('sound').setAttribute('aria-pressed', 'false');
    return;
} try {
    audio = new AudioContext();
    const g = audio.createGain();
    g.gain.value = .018;
    g.connect(audio.destination);
    [110, 164.81, 220].forEach(f => { const o = audio.createOscillator(); o.frequency.value = f; o.connect(g); o.start(); });
    await audio.resume();
    $('sound').setAttribute('aria-pressed', 'true');
}
catch (e) {
    audio = null;
} };
