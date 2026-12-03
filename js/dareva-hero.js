(() => {
  const hero = document.querySelector('.dareva-opening');
  const print = hero.querySelector('.dareva-print');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let x = 62, y = 54, targetX = x, targetY = y;
  let frame = 0;

  function render() {
    x += (targetX - x) * .14;
    y += (targetY - y) * .14;
    print.style.setProperty('--print-x', x + '%');
    print.style.setProperty('--print-y', y + '%');
    const settled = Math.abs(targetX - x) + Math.abs(targetY - y) < .2;
    frame = settled ? 0 : requestAnimationFrame(render);
  }

  function update(event) {
    if (!event.isPrimary || reducedMotion.matches) return;
    if (event.pointerType !== 'mouse' && event.type === 'pointermove' && !event.buttons) return;
    const bounds = hero.getBoundingClientRect();
    targetX = ((event.clientX - bounds.left) / bounds.width) * 100;
    targetY = ((event.clientY - bounds.top) / bounds.height) * 100;
    if (!frame) frame = requestAnimationFrame(render);
  }

  function reset() {
    targetX = 62;
    targetY = 54;
    if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(render);
  }

  for (const event of ['pointermove', 'pointerdown']) hero.addEventListener(event, update, { passive: true });
  for (const event of ['pointerleave', 'pointerup', 'pointercancel']) hero.addEventListener(event, reset, { passive: true });
  reducedMotion.addEventListener('change', () => {
    cancelAnimationFrame(frame);
    frame = 0;
    x = targetX = 62;
    y = targetY = 54;
    print.style.removeProperty('--print-x');
    print.style.removeProperty('--print-y');
  });
})();
