const caeliaOpening = document.querySelector('.caelia-opening');
const caeliaGlyphs = caeliaOpening.querySelector('.caelia-hero-glyphs');
const caeliaReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function moveCaeliaGlyphs(event) {
  if (caeliaReducedMotion.matches || !event.isPrimary) return;
  if (event.type === 'pointermove' && event.pointerType !== 'mouse' && !event.buttons) return;
  const bounds = caeliaOpening.getBoundingClientRect();
  caeliaGlyphs.style.setProperty('--glyph-x', ((event.clientX - bounds.left) / bounds.width - .5) * 64 + 'px');
  caeliaGlyphs.style.setProperty('--glyph-y', ((event.clientY - bounds.top) / bounds.height - .5) * 64 + 'px');
}

function resetCaeliaGlyphs() {
  caeliaGlyphs.style.removeProperty('--glyph-x');
  caeliaGlyphs.style.removeProperty('--glyph-y');
}

for (const type of ['pointerdown', 'pointermove']) {
  caeliaOpening.addEventListener(type, moveCaeliaGlyphs, { passive: true });
}
for (const type of ['pointerleave', 'pointerup', 'pointercancel']) {
  caeliaOpening.addEventListener(type, resetCaeliaGlyphs, { passive: true });
}

const caeliaMotion = caeliaOpening.querySelector('.caelia-motion');
let caeliaPaused = false;

function updateCaeliaMotion() {
  caeliaMotion.hidden = caeliaReducedMotion.matches;
  caeliaOpening.classList.toggle('is-paused', caeliaPaused);
  caeliaMotion.textContent = caeliaPaused ? 'Play weight animation' : 'Pause weight animation';
}
caeliaMotion.addEventListener('click', () => {
  caeliaPaused = !caeliaPaused;
  updateCaeliaMotion();
});
caeliaReducedMotion.addEventListener('change', updateCaeliaMotion);
new IntersectionObserver(([entry]) => {
  caeliaOpening.classList.toggle('is-visible', entry.isIntersecting);
}).observe(caeliaOpening);
updateCaeliaMotion();
