(() => {
  const hero = document.querySelector('.kc-hero');
  const planes = hero.querySelector('.kc-hero-planes');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function move(event) {
    if (reducedMotion.matches || !event.isPrimary) return;
    if (event.type === 'pointermove' && event.pointerType !== 'mouse' && !event.buttons) return;
    const { left, top, width, height } = hero.getBoundingClientRect();
    const x = (event.clientX - left) / width - .58;
    const y = (event.clientY - top) / height - .5;
    const pressure = Math.max(0, 1 - Math.hypot(x * 1.8, y) * 1.2);
    planes.style.setProperty('--kc-pressure', (pressure * 6).toFixed(2) + '%');
  }

  function reset() {
    planes.style.removeProperty('--kc-pressure');
  }

  for (const type of ['pointerdown', 'pointermove']) hero.addEventListener(type, move, { passive: true });
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) hero.addEventListener(type, reset, { passive: true });
  reducedMotion.addEventListener('change', reset);
})();
