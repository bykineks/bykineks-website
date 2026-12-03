(() => {
  const hero = document.querySelector('.kt-hero');
  const light = hero.querySelector('.kt-reading-light');

  function move(event) {
    if (!event.isPrimary || (event.pointerType !== 'mouse' && !event.buttons)) return;
    const { left, top, width, height } = hero.getBoundingClientRect();
    light.style.setProperty('--reading-x', (event.clientX - left - width / 2) * .52 + 'px');
    light.style.setProperty('--reading-y', (event.clientY - top - height / 2) * .45 + 'px');
  }

  function reset() {
    light.style.removeProperty('--reading-x');
    light.style.removeProperty('--reading-y');
  }

  for (const type of ['pointermove', 'pointerdown']) hero.addEventListener(type, move, { passive: true });
  for (const type of ['pointerleave', 'pointercancel', 'pointerup']) hero.addEventListener(type, reset, { passive: true });
})();
