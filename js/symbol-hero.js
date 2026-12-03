(() => {
  const hero = document.querySelector('.symbols-opening');
  const pattern = hero.querySelector('.symbols-hero-pattern');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function move(event) {
    if (!event.isPrimary || reducedMotion.matches) return;
    if (event.type === 'pointermove' && event.pointerType !== 'mouse' && !event.buttons) return;
    const { left, top, width, height } = hero.getBoundingClientRect();
    const x = (event.clientX - left) / width - .5;
    const y = (event.clientY - top) / height - .5;
    pattern.style.setProperty('--symbol-x', x * 92 + 'px');
    pattern.style.setProperty('--symbol-y', y * 76 + 'px');
    pattern.style.setProperty('--symbol-turn', x * 24 + 'deg');
  }

  function reset() {
    for (const property of ['--symbol-x', '--symbol-y', '--symbol-turn']) {
      pattern.style.removeProperty(property);
    }
  }

  for (const type of ['pointerdown', 'pointermove']) hero.addEventListener(type, move, { passive: true });
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) hero.addEventListener(type, reset, { passive: true });
  reducedMotion.addEventListener('change', reset);
})();
