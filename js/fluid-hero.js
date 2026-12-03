/* Opt in with .fluid-hero and a decorative .fluid-hero-art canvas.
   Override the --fluid-* properties per specimen to tune the effect. */
document.querySelectorAll('.fluid-hero').forEach(hero => {
  const art = hero.querySelector('.fluid-hero-art');
  const canvas = art?.querySelector('canvas');
  const context = canvas?.getContext('2d', { alpha: true });
  if (!context) return;

  const matrix = hero.dataset.fluidShape === "matrix";
  const layers = hero.dataset.fluidShape === "layers";
  const flowers = hero.dataset.fluidShape === "flowers";
  const glass = hero.dataset.fluidShape === "glass";
  const ink = hero.dataset.fluidShape === "ink";
  const orbit = hero.dataset.fluidShape === "orbit";
  const blocks = hero.dataset.fluidShape === "blocks";
  const bloom = hero.dataset.fluidShape === "bloom";
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const target = { x: 0, y: 0 };
  const position = { x: 0, y: 0 };
  const velocity = { x: 0, y: 0 };
  let pointer = null;
  let visible = !('IntersectionObserver' in window);
  let frame = 0;
  let last = 0;
  let time = 0;
  let settings;
  let palette;
  let intensity;

  function readSettings() {
    const style = getComputedStyle(hero);
    settings = {
      colors: ['rose', 'violet', 'blue', 'mint'].map(name =>
        style.getPropertyValue('--fluid-' + name).trim().split(/\s+/).map(Number)),
      intensity: Number(style.getPropertyValue('--fluid-intensity')),
      speed: Number(style.getPropertyValue('--fluid-speed')),
      sensitivity: Number(style.getPropertyValue('--fluid-sensitivity')),
      slope: Number(style.getPropertyValue('--fluid-slope').trim() || '-.28'),
      phase: Number(style.getPropertyValue('--fluid-phase').trim() || '0')
    };
    palette ??= settings.colors.map(color => [...color]);
    intensity ??= settings.intensity;
  }

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    const scale = Math.min(1, 850 / Math.max(width, height), Math.sqrt(400000 / (width * height)));
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    readSettings();
    sync();
  }

  function move(event) {
    if (event.pointerType !== 'mouse' && event.pointerId !== pointer) return;
    const rect = art.getBoundingClientRect();
    target.x = Math.max(-1, Math.min(1, 2 * (event.clientX - rect.left) / rect.width - 1));
    target.y = Math.max(-1, Math.min(1, 2 * (event.clientY - rect.top) / rect.height - 1));
  }

  function release(event) {
    if (event.pointerType !== 'mouse' && event.pointerId !== pointer) return;
    pointer = null;
    target.x = target.y = 0;
  }

  function draw(now) {
    frame = 0;
    const step = last ? Math.min(2, (now - last) / 16.67) : 1;
    last = now;
    time += step * .009 * settings.speed;
    const mix = 1 - Math.exp(-step * .08);
    for (const axis of ['x', 'y']) {
      velocity[axis] = (velocity[axis] + (target[axis] - position[axis]) * .038 * step) * Math.pow(.79, step);
      position[axis] += velocity[axis] * step;
    }
    intensity += (settings.intensity - intensity) * mix;

    const { width, height } = canvas;
    context.clearRect(0, 0, width, height);
    const dx = position.x * settings.sensitivity;
    const dy = position.y * settings.sensitivity;
    if (layers) drawLayers(width, height, dx, dy);
    else if (flowers) drawFlowers(width, height, dx, dy);
    else if (glass) drawGlass(width, height, dx, dy);
    else if (ink) drawInk(width, height, dx, dy);
    else if (orbit) drawOrbit(width, height, dx, dy);
    else if (blocks) drawBlocks(width, height, dx, dy);
    else palette.forEach((color, index) => {
      color.forEach((channel, i) => { color[i] += (settings.colors[index][i] - channel) * mix; });
      if (bloom) {
        drawBloom(color, index, width, height, dx, dy);
        return;
      }
      const gradient = context.createLinearGradient(0, height * .72, width, height * .3);
      const tint = color.map(Math.round).join(',');
      const accent = palette[(index + 1) % palette.length].map(Math.round).join(',');
      gradient.addColorStop(0, 'rgba(' + tint + ',0)');
      gradient.addColorStop(.20, 'rgba(' + tint + ',' + (.86 * intensity) + ')');
      gradient.addColorStop(.50, 'rgba(' + accent + ',' + (.62 * intensity) + ')');
      gradient.addColorStop(.77, 'rgba(' + tint + ',' + (.92 * intensity) + ')');
      gradient.addColorStop(1, 'rgba(' + tint + ',0)');
      context.fillStyle = gradient;

      // Each ribbon narrows and flares independently as the wave folds.
      for (let layer = 0; layer < 7; layer++) {
        context.globalAlpha = .08 + layer * .014;
        context.beginPath();
        for (const side of [-1, 1]) {
          for (let point = 0; point <= 40; point++) {
            const x = (side === -1 ? point : 40 - point) / 40;
            const envelope = Math.sin(Math.PI * x);
            const fold = Math.sin(x * 6.8 + time + index * .39 + settings.phase) * .14;
            const wake = Math.sin(x * 12 - time * .7 + dx * 2.8) * .044;
            const center =  .53 + (x - .5) * settings.slope + fold + wake + (index - 1.5) * .048
              + envelope * (dy * .16 + dx * (x - .5) * .16);
            const flare = .60 + .40 * Math.cos(x * 5.4 + index * .65 - time);
            const spread = (.125 - layer * .017) * envelope * flare;
            context.lineTo(x * width, (center + side * spread) * height);
          }
        }
        context.closePath();
        context.fill();
      }
    });
    context.globalAlpha = 1;
    art.classList.add('is-rendered');
    sync();
  }

  function drawMatrix(width, height, dx, dy) {
    const pitch = Math.max(12, width / 44);
    const scale = Math.min(width, height);
    const centerX = width * (.5 + dx * .28);
    const centerY = height * (.53 + dy * .26);
    const colors = palette.map(color => 'rgb(' + color.map(Math.round).join(',') + ')');
    for (let y = height % pitch / 2; y < height; y += pitch) {
      for (let x = width % pitch / 2; x < width; x += pitch) {
        const distance = Math.hypot(x - centerX, y - centerY) / scale;
        const vertical = 1 - Math.min(1, Math.abs(y / height - .53) * 2.1);
        // Give each cell a stable phase so nearby pixels flicker independently.
        const seed = Math.sin(x / pitch * 127.1 + y / pitch * 311.7) * 43758.5453;
        const phase = seed - Math.floor(seed);
        const shimmer = .5 + .5 * Math.sin(time * (1.8 + phase * 3) + phase * Math.PI * 2);
        const proximity = Math.exp(-distance * distance * 24);
        const pulse = proximity * Math.max(0, (shimmer - .67) / .33) ** 2;
        const size = pitch * (pulse > .58 ? .44 : pulse > .2 ? .27 : .085);
        context.fillStyle = colors[Math.floor(phase * colors.length)];
        context.globalAlpha = vertical * (.055 + pulse * .945) * intensity;
        context.fillRect(x - size / 2, y - size / 2, size, size);
      }
    }
  }

  function drawLayers(width, height, dx, dy) {
    const sheets = [[.16,.52,-.25], [.50,.46,.12], [.84,.56,-.15]];
    for (const [index, [x, y, tilt]] of sheets.entries()) {
      const depth = (index - 1) * .065;
      const sheetWidth = width * .62;
      const sheetHeight = height * .65;
      context.save();
      context.translate(width * (x + dx * depth), height * (y + dy * depth));
      context.rotate(tilt + dx * .06 + Math.sin(time + index) * .024);
      const tint = palette[index].map(Math.round).join(',');
      const wash = context.createLinearGradient(0, -sheetHeight / 2, 0, sheetHeight / 2);
      wash.addColorStop(0, 'rgba(' + tint + ',' + intensity * .22 + ')');
      wash.addColorStop(.48, 'rgba(' + tint + ',' + intensity * .74 + ')');
      wash.addColorStop(1, 'rgba(' + tint + ',' + intensity * .30 + ')');
      context.fillStyle = wash;
      context.fillRect(-sheetWidth / 2, -sheetHeight / 2, sheetWidth, sheetHeight);
      context.restore();
    }
  }

  function drawFlowers(width, height, dx, dy) {
    const unit = Math.min(width, height);
    const pointerX = width * (.5 + dx * .5);
    const pointerY = height * (.5 + dy * .5);
    const flowers = [[.12,.63,.27,6], [.46,.28,.22,5], [.73,.67,.30,7], [.91,.32,.17,5]];
    for (const [index, [x, y, size, lobes]] of flowers.entries()) {
      const centerX = width * x;
      const centerY = height * y;
      const distance = Math.hypot(centerX - pointerX, centerY - pointerY) / unit;
      const opening = Math.exp(-distance * distance * 9);
      const radius = unit * size * (1 + opening * .28);
      const rotation = time * .32 * (index % 2 ? 1 : -1) + dx * opening * .9;
      context.fillStyle = 'rgb(' + palette[index].map(Math.round).join(',') + ')';
      context.globalAlpha = (.46 + opening * .25) * intensity;
      context.beginPath();
      for (let step = 0; step <= 96; step++) {
        const angle = step / 96 * Math.PI * 2;
        const edge = radius * (.78 + (.15 + opening * .06) * Math.cos(lobes * angle));
        context.lineTo(centerX + Math.cos(angle + rotation) * edge, centerY + Math.sin(angle + rotation) * edge);
      }
      context.closePath();
      context.fill();

      context.fillStyle = 'rgb(' + palette[(index + 1) % 4].map(Math.round).join(',') + ')';
      context.globalAlpha = .75 * intensity;
      context.beginPath();
      context.arc(centerX, centerY, radius * .24, 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawGlass(width, height, dx, dy) {
    const unit = Math.min(width, height);
    const panes = [[.12,.72,-.52], [.39,.56,-.25], [.65,.48,.24], [.88,.67,.50]];
    for (const [index, [x, y, tilt]] of panes.entries()) {
      const reach = unit * (.30 + index * .025);
      const depth = .055 + index * .022;
      const drift = Math.sin(time * .45 + index) * unit * .023;
      context.save();
      context.translate(width * x + dx * unit * depth, height * y + dy * unit * depth + drift);
      context.rotate(tilt + dx * .09);
      const tint = palette[index].map(Math.round).join(',');
      const glass = context.createLinearGradient(-reach, -reach, reach, reach * 1.5);
      glass.addColorStop(0, 'rgba(' + tint + ',' + intensity * .12 + ')');
      glass.addColorStop(.48, 'rgba(' + tint + ',' + intensity * .70 + ')');
      glass.addColorStop(1, 'rgba(' + tint + ',' + intensity * .35 + ')');
      context.fillStyle = glass;
      context.beginPath();
      context.moveTo(0, -reach * 1.7);
      context.bezierCurveTo(reach * 1.46, -reach * .63, reach * .95, reach * 1.30, 0, reach * 1.7);
      context.bezierCurveTo(-reach * .95, reach * 1.30, -reach * 1.46, -reach * .63, 0, -reach * 1.7);
      context.fill();
      context.restore();
    }
  }

  function drawInk(width, height, dx, dy) {
    const pools = [[.13,.60,.31,.37], [.40,.70,.26,.32], [.69,.38,.34,.39], [.93,.60,.24,.29]];
    for (const [index, [x, y, spreadX, spreadY]] of pools.entries()) {
      const drift = time * .28 + index * 1.8;
      context.save();
      context.translate(width * (x + dx * .11), height * (y + dy * .13));
      context.scale(width * spreadX, height * spreadY);
      const tint = palette[index].map(Math.round).join(',');
      const wash = context.createRadialGradient(-.16, .09, 0, 0, 0, 1);
      wash.addColorStop(0, 'rgba(' + tint + ',' + intensity * .76 + ')');
      wash.addColorStop(.68, 'rgba(' + tint + ',' + intensity * .38 + ')');
      wash.addColorStop(1, 'rgba(' + tint + ',0)');
      context.fillStyle = wash;
      context.beginPath();
      for (let step = 0; step < 64; step++) {
        const angle = step / 64 * Math.PI * 2;
        const edge = .85 + Math.sin(angle * 3 + drift) * .15
          + Math.cos(angle * 7 - drift) * .07 + Math.sin(angle * 13 + index) * .035;
        context.lineTo(Math.cos(angle) * edge, Math.sin(angle) * edge);
      }
      context.closePath();
      context.fill();
      context.restore();
    }
  }

  function drawOrbit(width, height, dx, dy) {
    const unit = Math.min(width, height);
    const discs = [
      [.19, .56, .24, 0],
      [.71, .37, .28, 1],
      [.63, .71, .16, 2],
      [.91, .68, .12, 3]
    ];
    for (const [x, y, radius, index] of discs) {
      const angle = time * .67 + index * 2.1;
      const centerX = width * x + unit * (Math.cos(angle) * .055 + dx * (.08 + index * .025));
      const centerY = height * y + unit * (Math.sin(angle) * .057 + dy * (.08 + index * .025));
      const tint = palette[index].map(Math.round).join(',');
      context.fillStyle = 'rgb(' + tint + ')';
      context.globalAlpha = (.53 + index % 2 * .08) * intensity;
      context.beginPath();
      context.arc(centerX, centerY, radius * unit, 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawBlocks(width, height, dx, dy) {
    const tile = Math.min(width, height) * .24;
    const pointerX = width * (.5 + dx * .5);
    const pointerY = height * (.5 + dy * .5);
    // Overscan the outer tiles so blur and motion reach the edge of the hero.
    const tiles = [
      [-.12, -.14, .40, .83, 0, "y"],
      [.30, -.15, .45, .56, 1, "x"],
      [.29, .43, .23, .72, 2, "y"],
      [.54, .44, .28, .73, 0, "x"],
      [.77, -.12, .34, .54, 3, "y"],
      [.84, .45, .29, .71, 1, "y"],
      [-.10, .71, .37, .42, 3, "x"]
    ];

    for (const [left, top, tileWidth, tileHeight, color, axis] of tiles) {
      const x = left * width;
      const y = top * height;
      const w = tileWidth * width;
      const h = tileHeight * height;
      const offsetX = x + w / 2 - pointerX;
      const offsetY = y + h / 2 - pointerY;
      const proximity = Math.exp(-Math.hypot(offsetX, offsetY) / (tile * 1.8));
      const travel = tile * .55 * proximity * (axis === "x" ? dx : dy);
      context.fillStyle = 'rgb(' + palette[color].map(Math.round).join(',') + ')';
      context.globalAlpha = (.43 + proximity * .30) * intensity;
      context.fillRect(x + (axis === "x" ? travel : 0), y + (axis === "y" ? travel : 0), w, h);
    }
  }

  function drawBloom(color, index, width, height, dx, dy) {
    const angle = time * .46 + index * Math.PI / 2;
    const radius = Math.min(width * .49, height * .36);
    context.save();
    context.translate(
      width * (.5 + dx * .15 + Math.cos(angle) * .13),
      height * (.52 + dy * .13 + Math.sin(angle) * .11)
    );
    context.rotate(-.48 + Math.sin(angle) * .18 + dx * .22);
    context.scale(1.48, .78 + Math.cos(angle) * .14);
    const glow = context.createRadialGradient(-radius * .23, -radius * .12, 0, 0, 0, radius);
    const tint = color.map(Math.round).join(',');
    glow.addColorStop(0, 'rgba(' + tint + ',' + (.77 * intensity) + ')');
    glow.addColorStop(.43, 'rgba(' + tint + ',' + (.42 * intensity) + ')');
    glow.addColorStop(1, 'rgba(' + tint + ',0)');
    context.fillStyle = glow;
    context.fillRect(-radius, -radius, radius * 2, radius * 2);
    context.restore();
  }

  function sync() {
    const active = visible && !document.hidden && !reduced.matches;
    if (active && !frame) frame = requestAnimationFrame(draw);
    if (!active) {
      cancelAnimationFrame(frame);
      frame = last = 0;
    }
    if (reduced.matches) art.classList.remove('is-rendered');
  }

  hero.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    if (event.pointerType !== 'mouse') pointer = event.pointerId;
    move(event);
  }, { passive: true });
  hero.addEventListener('pointermove', move, { passive: true });
  for (const event of ['pointerup', 'pointercancel', 'pointerleave']) {
    hero.addEventListener(event, release, { passive: true });
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        pointer = null;
        target.x = target.y = 0;
      }
      sync();
    }).observe(hero);
  }
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(hero);
  else window.addEventListener('resize', resize);
  new MutationObserver(readSettings).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-theme']
  });
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  resize();
});
