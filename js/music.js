import { h, loadCollection, icon } from './lib.js';

/* ---------- Colour maths ---------- */
function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex).trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const rgbToHex = ([r, g, b]) =>
  '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();

function hsvToRgb(hDeg, s, v) {
  const f = (n) => {
    const k = (n + hDeg / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return [f(5) * 255, f(3) * 255, f(1) * 255];
}
function rgbToHsv([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let hue = 0;
  if (d) {
    if (max === r) hue = ((g - b) / d) % 6;
    else if (max === g) hue = (b - r) / d + 2;
    else hue = (r - g) / d + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return { h: hue, s: max ? d / max : 0, v: max };
}
// sRGB -> CIE Lab, so "similar" means similar to the human eye
function rgbToLab([r, g, b]) {
  const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const X = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  const Y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  const Z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
}
const deltaE = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/* ---------- Page ---------- */
export async function renderMusic(app, p) {
  const songs = (await loadCollection('music'))
    .map((s) => ({ ...s, rgb: hexToRgb(s.hex) }))
    .filter((s) => {
      if (!s.rgb) console.warn(`Song "${s.title}" has an invalid hex value: ${s.hex}`);
      return s.rgb;
    })
    .map((s) => ({ ...s, lab: rgbToLab(s.rgb) }));

  const start = rgbToHsv(hexToRgb(p.startColor) || [251, 157, 82]);
  const state = { h: start.h, s: start.s, v: start.v };

  /* wheel */
  const canvas = h('canvas', { 'aria-hidden': 'true' });
  const marker = h('div', { class: 'wheel-marker' });
  const wheel = h('div', {
    class: 'wheel-wrap', tabindex: '0', role: 'application',
    'aria-label': p.wheelAriaLabel || 'Colour wheel. Use arrow keys to change the colour.',
  }, canvas, marker);

  const slider = h('input', { type: 'range', id: 'brightness', min: '0', max: '100', value: String(Math.round(state.v * 100)) });
  const hexInput = h('input', { type: 'text', id: 'hex', maxlength: '7', spellcheck: 'false', 'aria-label': p.hexLabel || 'Hex colour' });
  const pickedSwatch = h('div', { class: 'picked-swatch' });

  const wheelPanel = h('div', { class: 'wheel-panel' },
    h('h2', { text: p.wheelTitle }),
    h('p', { class: 'wheel-hint', text: p.wheelHint }),
    wheel,
    h('div', { class: 'slider-row' }, h('label', { for: 'brightness', text: p.brightnessLabel }), slider),
    h('div', { class: 'hex-row' }, pickedSwatch, hexInput)
  );

  /* result */
  const badge = h('div', { class: 'match-badge' });
  const sentence = h('p', { class: 'result-sentence', 'aria-live': 'polite' });
  const compare = h('div', { class: 'compare' });
  const actions = h('div', { class: 'result-actions' });
  const alsoList = h('div', { class: 'also-list' });
  const also = h('div', { class: 'also-close' }, h('h3', { text: p.alsoCloseLabel }), alsoList);

  const resultCard = h('div', { class: 'result-card' },
    h('div', { class: 'result-body' }, badge, sentence, compare, actions, also)
  );

  app.replaceChildren(
    h('section', { class: 'page-head container' },
      h('h1', { text: p.heading }), h('p', { text: p.subtitle }), h('hr')
    ),
    h('div', { class: 'container page-body' },
      h('div', { class: 'music-layout' }, wheelPanel, songs.length ? resultCard : h('p', { text: p.emptyText }))
    )
  );

  /* drawing */
  let size = 0;
  function drawWheel() {
    const css = canvas.clientWidth || 380;
    const dpr = window.devicePixelRatio || 1;
    size = Math.round(css * dpr);
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(size, size);
    const c = size / 2, R = size / 2;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = x + 0.5 - c, dy = y + 0.5 - c;
        const d = Math.hypot(dx, dy);
        const i = (y * size + x) * 4;
        if (d > R) continue;
        const hue = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
        const [r, g, b] = hsvToRgb(hue, d / R, state.v);
        imgData.data[i] = r; imgData.data[i + 1] = g; imgData.data[i + 2] = b;
        imgData.data[i + 3] = Math.max(0, Math.min(1, R - d + 0.5)) * 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  function currentRgb() { return hsvToRgb(state.h, state.s, state.v); }

  function placeMarker() {
    const a = (state.h * Math.PI) / 180;
    marker.style.left = `${50 + Math.cos(a) * state.s * 50}%`;
    marker.style.top = `${50 + Math.sin(a) * state.s * 50}%`;
  }

  function fillSentence(song) {
    const parts = String(p.resultTemplate).split(/(\{song\}|\{artist\}|\{intent\})/);
    const nodes = parts.map((part) => {
      if (part === '{song}') return h('span', { class: 'song', style: `--hl:${song.hex}55`, text: song.title });
      if (part === '{artist}') return h('span', { class: 'artist', text: song.artist });
      if (part === '{intent}') return h('span', { class: 'intent', text: song.intent });
      return part;
    });
    sentence.replaceChildren(...nodes);
  }

  let shownKey = '';
  function updateResult() {
    if (!songs.length) return;
    const rgb = currentRgb();
    const lab = rgbToLab(rgb);
    const ranked = songs.map((s) => ({ s, d: deltaE(lab, s.lab) })).sort((a, b) => a.d - b.d);
    const best = ranked[0];
    const key = best.s.title + '|' + best.s.artist;

    const pct = Math.max(0, Math.round(100 - Math.min(100, best.d)));
    badge.textContent = (p.matchLabel || '{percent}% match').replace('{percent}', pct);

    if (key !== shownKey) {
      shownKey = key;
      fillSentence(best.s);
      actions.replaceChildren(
        best.s.url ? h('a', { class: 'btn', href: best.s.url, target: '_blank', rel: 'noopener' }, icon('music'), p.listenLabel) : null
      );
      alsoList.replaceChildren(
        ...ranked.slice(1, 1 + (p.alsoCloseCount ?? 3)).map(({ s }) =>
          h('button', {
            class: 'also-item', type: 'button', title: s.hex,
            onclick: () => { setFromRgb(s.rgb); },
          }, h('i', { style: `background:${s.hex}` }), `${s.title} · ${s.artist}`)
        )
      );
      also.hidden = !alsoList.children.length;
    }
    compare.replaceChildren(
      h('span', { class: 'pair' }, h('i', { style: `background:${rgbToHex(rgb)}` }), `${p.yourColorLabel} ${rgbToHex(rgb)}`),
      h('span', { class: 'pair' }, h('i', { style: `background:${best.s.hex}` }), `${p.songColorLabel} ${best.s.hex.toUpperCase()}`)
    );
  }

  function refreshUI({ skipHexField = false } = {}) {
    const hex = rgbToHex(currentRgb());
    pickedSwatch.style.background = hex;
    if (!skipHexField) { hexInput.value = hex; hexInput.removeAttribute('aria-invalid'); }
    placeMarker();
    updateResult();
  }

  function setFromRgb(rgb) {
    const hsv = rgbToHsv(rgb);
    const vChanged = Math.abs(hsv.v - state.v) > 0.001;
    Object.assign(state, hsv);
    slider.value = String(Math.round(state.v * 100));
    if (vChanged) drawWheel();
    refreshUI();
  }

  /* interaction */
  function pointerToState(ev) {
    const r = wheel.getBoundingClientRect();
    const dx = ev.clientX - (r.left + r.width / 2);
    const dy = ev.clientY - (r.top + r.height / 2);
    state.h = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
    state.s = Math.min(1, Math.hypot(dx, dy) / (r.width / 2));
    refreshUI();
  }
  let dragging = false;
  wheel.addEventListener('pointerdown', (ev) => { dragging = true; wheel.setPointerCapture(ev.pointerId); pointerToState(ev); });
  wheel.addEventListener('pointermove', (ev) => { if (dragging) pointerToState(ev); });
  wheel.addEventListener('pointerup', () => { dragging = false; });
  wheel.addEventListener('pointercancel', () => { dragging = false; });
  wheel.addEventListener('keydown', (ev) => {
    const step = ev.shiftKey ? 10 : 3;
    if (ev.key === 'ArrowLeft') state.h = (state.h - step + 360) % 360;
    else if (ev.key === 'ArrowRight') state.h = (state.h + step) % 360;
    else if (ev.key === 'ArrowUp') state.s = Math.min(1, state.s + step / 100);
    else if (ev.key === 'ArrowDown') state.s = Math.max(0, state.s - step / 100);
    else return;
    ev.preventDefault();
    refreshUI();
  });

  let raf = 0;
  slider.addEventListener('input', () => {
    state.v = Number(slider.value) / 100;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { drawWheel(); refreshUI(); });
  });

  hexInput.addEventListener('input', () => {
    const rgb = hexToRgb(hexInput.value);
    if (!rgb) { hexInput.setAttribute('aria-invalid', 'true'); return; }
    hexInput.removeAttribute('aria-invalid');
    const hsv = rgbToHsv(rgb);
    const vChanged = Math.abs(hsv.v - state.v) > 0.001;
    Object.assign(state, hsv);
    slider.value = String(Math.round(state.v * 100));
    if (vChanged) drawWheel();
    refreshUI({ skipHexField: true });
  });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawWheel, 150);
  });

  drawWheel();
  refreshUI();
}
