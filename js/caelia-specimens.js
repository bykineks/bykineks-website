'use strict';
(() => {
  const scripts = document.getElementById('caelia-script');
  const specimen = document.getElementById('liveSpecimen');
  function showSample() {
    specimen.lang = scripts.value;
    specimen.textContent = scripts.selectedOptions[0].dataset.sample;
  }
  scripts.addEventListener('change', showSample);
})();
(() => {
  const gallery = document.getElementById('caelia-gallery-track');
  const dialog = document.getElementById('caelia-context-lightbox');
  if (!gallery || !dialog || typeof dialog.showModal !== 'function') return;
  const fullImage = document.getElementById('caelia-context-image');
  const caption = document.getElementById('caelia-context-caption');
  let opener;
  let previousOverflow;
  gallery.querySelectorAll('figure').forEach(figure => {
    const image = figure.querySelector('img');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'caelia-context-open';
    button.setAttribute('aria-label', 'Enlarge image: ' + image.alt);
    button.setAttribute('aria-haspopup', 'dialog');
    image.before(button);
    button.append(image);
    button.addEventListener('click', () => {
      opener = button;
      fullImage.src = image.src;
      fullImage.alt = image.alt;
      caption.textContent = figure.querySelector('figcaption').textContent;
      previousOverflow = document.documentElement.style.overflow;
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    });
  });
  dialog.querySelector('.caelia-context-close').addEventListener('click', () => dialog.close());
  let startedOutside = false;
  dialog.addEventListener('pointerdown', event => { startedOutside = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (startedOutside && event.target === dialog) dialog.close();
    startedOutside = false;
  });
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = previousOverflow;
    fullImage.removeAttribute('src');
    if (opener) opener.focus({preventScroll: true});
  });
})();

(() => {
  const toggle = document.getElementById('caeliaToolsToggle');
  const modes = document.querySelectorAll('[data-caelia-mode]');
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') === 'false'));
  });
  modes.forEach(button => button.addEventListener('click', () => {
    modes.forEach(mode => {
      const selected = mode === button;
      mode.setAttribute('aria-pressed', String(selected));
      document.getElementById(mode.getAttribute('aria-controls')).hidden = !selected;
    });
  }));
})();

(() => {
  const specimen = document.getElementById('liveSpecimen');
  const weight = document.getElementById('wghtRange');
  const value = document.getElementById('wghtValue');
  const preset = document.getElementById('weightPreset');
  const play = document.getElementById('playVariable');
  const minimum = Number(weight.min);
  const maximum = Number(weight.max);
  const styles = [...preset.options].filter(option => option.value !== 'custom');
  let frame = 0;

  function setWeight(next) {
    weight.value = next;
    const current = weight.value;
    specimen.style.fontWeight = current;
    value.textContent = current;
    const style = styles.find(option => option.value === current);
    preset.value = style?.value ?? 'custom';
    document.getElementById('selectedName').textContent = style ? 'Caelia ' + style.textContent : 'Caelia Custom';
    document.getElementById('selectedFile').textContent = 'Variable · WGHT ' + current;
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    play.setAttribute('aria-pressed', 'false');
    play.setAttribute('aria-label', 'Play weight animation');
    play.title = 'Play weight animation';
  }

  weight.addEventListener('input', () => { stop(); setWeight(weight.value); });
  preset.addEventListener('change', () => { stop(); setWeight(preset.value); });
  document.getElementById('resetWeight').addEventListener('click', () => { stop(); setWeight(400); });
  play.addEventListener('click', () => {
    if (frame) { stop(); return; }
    play.setAttribute('aria-pressed', 'true');
    play.setAttribute('aria-label', 'Pause weight animation');
    play.title = 'Pause weight animation';
    const phase = Math.acos(1 - 2 * (Number(weight.value) - minimum) / (maximum - minimum));
    const start = performance.now();
    function animate(now) {
      setWeight(Math.round(minimum + (maximum - minimum) * (1 - Math.cos(phase + (now - start) * Math.PI / 4500)) / 2));
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  });
  const system = document.getElementById('system');
  new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) stop(); }).observe(system);

  const cards = document.getElementById('weightCards');
  for (const style of styles) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'family-card';
    card.innerHTML = '<div class="family-card-head"><strong>Caelia ' + style.textContent + '</strong><span>' + style.value + '</span></div><div class="family-card-sample" aria-hidden="true">Aa</div>';
    card.querySelector('.family-card-sample').style.fontWeight = style.value;
    card.addEventListener('click', () => {
      stop();
      setWeight(style.value);
      system.scrollIntoView();
      document.getElementById('liveSpecimen').focus({preventScroll:true});
    });
    cards.append(card);
  }
  setWeight(weight.value);
})();
