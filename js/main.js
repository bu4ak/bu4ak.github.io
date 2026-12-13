const toggle = document.getElementById('theme-toggle');
const root = document.documentElement;
toggle.addEventListener('click', () => {
    const next = getComputedStyle(root).colorScheme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
});
toggle.hidden = false;

function portraitTransform(x, y) {
    const limit = 9 / Math.max(1, Math.hypot(x, y));
    return 'rotateY(' + x * limit + 'deg) rotateX(' + -y * limit + 'deg)';
}

const scene = document.querySelector('.avatar-scene');
const portrait = document.querySelector('.avatar');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
if (scene && portrait) {
    const isPhoto = !!portrait.querySelector('img');
    const reset = () => { portrait.style.transform = ''; };
    scene.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse' || (!isPhoto && !motion.matches)) return;
        const rect = scene.getBoundingClientRect();
        const x = 2 * (event.clientX - rect.left) / rect.width - 1;
        const y = 2 * (event.clientY - rect.top) / rect.height - 1;
        portrait.style.transform = portraitTransform(x, y);
    });
    scene.addEventListener('pointerleave', reset);
    scene.addEventListener('pointercancel', reset);
    if (!isPhoto) motion.addEventListener('change', reset);
}
