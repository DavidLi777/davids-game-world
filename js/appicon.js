// ---------- Developer › App icon: a full editor for the site's app icon ----------
// The icon is drawn from settings (background + three artwork layers + an optional picture of your own),
// so it stays sharp at any size. "Apply to the site" saves the settings for everyone and updates the
// browser tab icon, the home-screen icon and (optionally) the mark in the top bar.
const AppIcon = (() => {
  const V = 4358, AC = { x: 2176, y: 2184 };
  const LAYERS = { controller: { name: 'Controller', box: ICON_BOX.controller }, king: { name: 'King', box: ICON_BOX.king }, card: { name: 'Ace card', box: ICON_BOX.card },
    custom: { name: 'Your picture', box: [AC.x - 1307, AC.y - 1307, 2614, 2614] },
    joystick: { name: 'Joystick', box: ICON_BOX.joystick }, pad: { name: 'Controller', box: ICON_BOX.pad }, card2: { name: 'Ace card', box: ICON_BOX.card2 } };
  // Two artworks: the king set (controller, king, card) and the joystick set (joystick, controller, card). Each has three parts.
  // Four pieces (plus your own picture). The controller and the card each come in two styles: the original drawing
  // and the new Recraft drawing. Layouts are quick starting points; every piece can then be shown, hidden, moved and resized.
  const SLOTS = ['joystick', 'controller', 'king', 'card', 'custom'], NAMES = { joystick: 'Joystick', controller: 'Controller', king: 'King', card: 'Ace card', custom: 'Your picture' };
  const SETS = { king: { name: 'King layout', c: { x: 2176, y: 2184 }, s: 100, ctl: 'old', card: 'old', show: { joystick: false, king: true, controller: true, card: true } },
    joystick: { name: 'Joystick layout', c: { x: ICON_OBOX.pad[0], y: ICON_OBOX.pad[1] }, s: 94, ctl: 'new', card: 'new', show: { joystick: true, king: false, controller: true, card: true } } };
  const ALL = SLOTS;
  const setOf = st => SETS[st.set] || SETS.king, live = (st, k) => k === 'custom' ? !!st.img : SLOTS.includes(k);
  const artKey = (st, k) => k === 'controller' ? (st.ctl === 'new' ? 'pad' : 'controller') : k === 'card' ? (st.cardStyle === 'new' ? 'card2' : 'card') : k;
  const PRESETS = {
    original: { name: 'Original', stops: ['#6d28d9', '#a62bd8', '#d9369f', '#ef4b82'], glow: '#ff8a4c' },
    sunset: { name: 'Sunset', stops: ['#7c2d92', '#d9367a', '#f9724a', '#ffb547'], glow: '#ffd36b' },
    ocean: { name: 'Ocean', stops: ['#1e3a8a', '#2563eb', '#06b6d4', '#2dd4bf'], glow: '#a7f3d0' },
    midnight: { name: 'Midnight', stops: ['#0f0a2e', '#2a1a6e', '#5b21b6', '#9333ea'], glow: '#f472b6' },
    forest: { name: 'Forest', stops: ['#064e3b', '#047857', '#10b981', '#a3e635'], glow: '#fde047' },
    candy: { name: 'Candy', stops: ['#f472b6', '#e879f9', '#a78bfa', '#60a5fa'], glow: '#ffffff' },
    ember: { name: 'Ember', stops: ['#450a0a', '#b91c1c', '#ea580c', '#facc15'], glow: '#fff7ae' },
    mono: { name: 'Graphite', stops: ['#111827', '#1f2937', '#374151', '#4b5563'], glow: '#a78bfa' } };
  const POS4 = [0, 45, 78, 100], preStops = k => PRESETS[k].stops.map((c, i) => [c, POS4[i]]);
  // Circle buttons: each of the 8 buttons on each controller has its own offset (x, y in drawing units) and size (%).
  const B8 = () => Array.from({ length: 8 }, () => ({ x: 0, y: 0, s: 100 })), BTN0 = () => ({ style: 'orig', old: B8(), new: B8(), dist: { old: 100, new: 100 }, distH: { old: 100, new: 100 }, distV: { old: 100, new: 100 }, rot: { old: 0, new: 0 } });
  // How far each controller drawing is tilted (degrees, measured from its mirror symmetry). Level = turn the piece by -tilt.
  const TILT = { controller: -18.03, pad: 0 };
  const levelR = st => -TILT[artKey(st, 'controller')] - (st.g.r || 0);
  const isLevel = st => Math.abs(((st.L.controller.r - levelR(st)) % 360 + 540) % 360 - 180) < 0.3;
  const BTN_NAMES = ['Left top', 'Left left', 'Left right', 'Left bottom', 'Right top', 'Right left', 'Right right', 'Right bottom'];
  const L0 = () => ({ x: 0, y: 0, s: 100, r: 0, flip: false, on: true, op: 100 });
  const DEF = () => ({ v: 2, bg: { mode: 'linear', stops: preStops('original'), angle: 135, glow: 55, glowColor: '#ff8a4c', glowAt: 'br', shine: 10, solid: '#7c3aed', grain: 1.2, img: null, imgFit: 'cover' },
    art: { main: '#ffffff', accent: '#e83e9c', buttons: '#9d2fd6', shadow: 0, shadowColor: '#2a0a4a' },
    g: { x: 0, y: 0, s: 100, r: 0, flip: false, on: true, op: 100 }, set: 'king', ctl: 'old', cardStyle: 'old', spacing: 0, gap: 1.2, btn: BTN0(), L: { joystick: { ...L0(), on: false }, controller: L0(), king: L0(), card: L0(), custom: { ...L0(), on: false } },
    order: ['joystick', 'controller', 'card', 'king', 'custom'], img: null, corner: 0, apply: { favicon: true, touch: true, header: true } });
  const clone = o => JSON.parse(JSON.stringify(o));
  const fix = s => { const d = DEF(); s = s && s.v ? s : d;
    if (s.v === 1) { s = JSON.parse(JSON.stringify(s)); const L = s.L || {}; if (s.set === 'joystick') { s.ctl = 'new'; s.cardStyle = 'new'; L.controller = L.pad || {}; L.card = L.card2 || {}; L.king = { ...(L.king || {}), on: false }; L.joystick = { ...(L.joystick || {}), on: true }; } else { s.ctl = 'old'; s.cardStyle = 'old'; L.joystick = { ...(L.joystick || {}), on: false }; } delete L.pad; delete L.card2; s.L = L; s.order = null; s.v = 2; } const m = { ...d, ...s, bg: { ...d.bg, ...(s.bg || {}) }, art: { ...d.art, ...(s.art || {}) }, g: { ...d.g, ...(s.g || {}) }, apply: { ...d.apply, ...(s.apply || {}) }, L: {} };
    if (!Array.isArray(m.bg.stops) || m.bg.stops.length < 2) m.bg.stops = d.bg.stops; m.bg.stops = m.bg.stops.map((x, i, a) => Array.isArray(x) ? [x[0], Math.max(0, Math.min(100, +x[1] || 0))] : [x, a.length === 4 ? POS4[i] : Math.round(i / (a.length - 1) * 100)]);
    for (const k in d.L) m.L[k] = { ...d.L[k], ...((s.L || {})[k] || {}) }; if (!SETS[m.set]) m.set = 'king'; m.spacing = Math.max(-25, Math.min(25, +m.spacing || 0)); m.gap = Math.max(0, Math.min(6, m.gap == null ? 1.2 : +m.gap)); { const b0 = BTN0(), b = s.btn || {}; const pc = (o, d) => Math.max(0, Math.min(300, +((o || {})[d] ?? 100))), q4 = (o, d) => ((Math.round(+((o || {})[d] || 0)) % 4) + 4) % 4;
      m.btn = { distH: { old: pc(b.distH, 'old'), new: pc(b.distH, 'new') }, distV: { old: pc(b.distV, 'old'), new: pc(b.distV, 'new') }, rot: { old: q4(b.rot, 'old'), new: q4(b.rot, 'new') }, dist: { old: Math.max(0, Math.min(300, +((b.dist || {}).old ?? 100))), new: Math.max(0, Math.min(300, +((b.dist || {}).new ?? 100))) }, style: b.style === 'circle' ? 'circle' : 'orig', old: b0.old.map((d, i) => ({ ...d, ...((b.old || [])[i] || {}) })), new: b0.new.map((d, i) => ({ ...d, ...((b.new || [])[i] || {}) })) }; } if (m.ctl !== 'new') m.ctl = 'old'; if (m.cardStyle !== 'new') m.cardStyle = 'old'; if (!Array.isArray(m.order)) m.order = d.order; m.order = m.order.filter(k => ALL.includes(k)); for (const k of d.order) if (!m.order.includes(k)) m.order.splice(m.order.indexOf('custom') < 0 ? m.order.length : m.order.indexOf('custom'), 0, k); return m; };

  // ----- drawing -----
  const imgCache = new Map();
  const loadImg = src => { if (imgCache.has(src)) return imgCache.get(src); const p = new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Could not load the picture.')); i.src = src; }); imgCache.set(src, p); if (imgCache.size > 60) imgCache.delete(imgCache.keys().next().value); return p; };
  const layerSVG = (k, st, px) => { k = artKey(st, k); let a = ICON_ART[k];
    if ((k === 'controller' || k === 'pad') && st.btn && st.btn.style === 'circle') { const which = k === 'pad' ? 'new' : 'old', set = st.btn[which], f = (st.btn.dist || {})[which] / 100, base = ICON_BTN[k];
      const ctr = [0, 1].map(c => { const g = base.slice(c * 4, c * 4 + 4); return [g.reduce((q, x) => q + x[0], 0) / 4, g.reduce((q, x) => q + x[1], 0) / 4]; });
      // Each button: offset from its cluster centre, scaled by the overall distance and by the left/right (buttons 2,3,6,7) or
      // top/bottom (1,4,5,8) distance -> the whole cluster turned by quarter turns clockwise -> plus the button's own nudge.
      const rq = ((st.btn.rot || {})[which] || 0) * Math.PI / 2, co = Math.cos(rq), si = Math.sin(rq), fH = ((st.btn.distH || {})[which] ?? 100) / 100, fV = ((st.btn.distV || {})[which] ?? 100) / 100, F = isFinite(f) ? f : 1;
      a = a.replace(/<path\b[^>]*fill="#9d2fd6"[^>]*\/>/g, '') + base.map(([cx0, cy0, r], i) => { const b = set[i] || { x: 0, y: 0, s: 100 }, [mx, my] = ctr[i < 4 ? 0 : 1];
        let vx = cx0 - mx, vy = cy0 - my; const hz = (i % 4 === 1 || i % 4 === 2), g = F * (hz ? fH : fV); vx *= g; vy *= g; [vx, vy] = [vx * co - vy * si, vx * si + vy * co];
        const ox = b.x * co - b.y * si, oy = b.x * si + b.y * co, cx = mx + vx + ox, cy = my + vy + oy;
        return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${Math.max(1, r * b.s / 100).toFixed(1)}" fill="#9d2fd6"/>`; }).join(''); } if (k === 'pad') a = a.replace(/fill="#9d2fd6"/g, `fill="${st.art.buttons}"`); if (k === 'card2') a = a.replace(/fill="#e83e9c"/g, `fill="${st.art.accent}"`); if (k === 'controller') a = a.replace(/fill="#9d2fd6"/g, `fill="${st.art.buttons}"`); if (k === 'card') a = a.replace(/fill="#e83e9c"/g, `fill="${st.art.accent}"`); a = a.replace(/fill="#fff"/g, `fill="${st.art.main}"`);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${V} ${V}" width="${px}" height="${px}">${a}</svg>`; };
  const svgURL = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  const at = { tl: [0, 0], tr: [1, 0], bl: [0, 1], br: [1, 1], c: [.5, .5], t: [.5, 0], b: [.5, 1] };
  const boxOf = (st, key) => { if (key !== 'custom') return LAYERS[artKey(st, key)].box; const c = setOf(st).c; return [c.x - 1307, c.y - 1307, 2614, 2614]; };
  // A piece's true centre and size in its own (possibly tilted) frame: [cx, cy, w, h, tilt].
  const ob = (st, key) => { if (key === 'custom') { const b = boxOf(st, 'custom'); return [b[0] + b[2] / 2, b[1] + b[3] / 2, b[2], b[3], 0]; } return ICON_OBOX[artKey(st, key)]; };
  // The point a selection turns and resizes around: a piece's true centre, or for "All together" the layout's centre
  // (in the joystick layout that is exactly the controller's centre).
  function pivotPt(st, tgt, n) { const k = n / V; if (tgt === 'g') { const c = setOf(st).c; return gMatrix(st, n).transformPoint(new DOMPoint(c.x * k, c.y * k)); } const o = ob(st, tgt); return lMatrix(st, tgt, n).transformPoint(new DOMPoint(o[0] * k, o[1] * k)); }
  function gMatrix(st, n) { const k = n / V, g = st.g, c = st.L && st.set ? setOf(st).c : AC; return new DOMMatrix().translate(n / 2 + g.x / 100 * n, n / 2 + g.y / 100 * n).rotate(g.r).scale((g.flip ? -1 : 1) * g.s / 100, g.s / 100).translate(-c.x * k, -c.y * k); }
  // Spacing: spreads the visible pieces apart (or pulls them into an overlap) from left to right, evenly around the middle.
  function spreadX(st, key) { if (!st.spacing || key === 'custom') return 0; const ks = SLOTS.filter(k => k !== 'custom' && st.L[k] && st.L[k].on); const i = ks.slice().sort((a, b) => { const A = boxOf(st, a), B = boxOf(st, b); return (ob(st, a)[0] + st.L[a].x / 100 * V) - (ob(st, b)[0] + st.L[b].x / 100 * V); }).indexOf(key); return i < 0 ? 0 : (i - (ks.length - 1) / 2) * st.spacing / 100 * V; }
  function lMatrix(st, key, n) { const k = n / V, L = st.L[key], o = ob(st, key), cx = o[0] + spreadX(st, key), cy = o[1];
    const sx = spreadX(st, key), ox = cx - sx; return gMatrix(st, n).translate((cx + L.x / 100 * V) * k, (cy + L.y / 100 * V) * k).rotate(L.r).scale((L.flip ? -1 : 1) * L.s / 100, L.s / 100).translate(-ox * k, -cy * k); }
  function drawBg(c, st, n, transparent) { const bg = st.bg; if (transparent || bg.mode === 'none') return;
    if (bg.mode === 'solid') { c.fillStyle = bg.solid; c.fillRect(0, 0, n, n); }
    else if (bg.mode === 'radial') { const gr = c.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n * .72); sorted(bg.stops).forEach(([c, p]) => gr.addColorStop(p / 100, c)); c.fillStyle = gr; c.fillRect(0, 0, n, n); }
    else { const a = (bg.angle - 90) * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a), h = (Math.abs(dx) + Math.abs(dy)) * n / 2; const gr = c.createLinearGradient(n / 2 - dx * h, n / 2 - dy * h, n / 2 + dx * h, n / 2 + dy * h); sorted(bg.stops).forEach(([c, p]) => gr.addColorStop(p / 100, c)); c.fillStyle = gr; c.fillRect(0, 0, n, n); }
    if (bg.glow > 0 && bg.glowAt !== 'off') { const [gx, gy] = at[bg.glowAt] || at.br, gr = c.createRadialGradient(gx * n, gy * n, 0, gx * n, gy * n, n * .78); gr.addColorStop(0, hexA(bg.glowColor, bg.glow / 100)); gr.addColorStop(1, hexA(bg.glowColor, 0)); c.fillStyle = gr; c.fillRect(0, 0, n, n); }
    if (bg.shine > 0) { const gr = c.createRadialGradient(n * .25, n * .15, 0, n * .25, n * .15, n * .6); gr.addColorStop(0, `rgba(255,255,255,${bg.shine / 100})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, n, n); } }
  const sorted = st => st.slice().sort((a, b) => a[1] - b[1]);
  const stripCSS = st => `linear-gradient(90deg, ${sorted(st).map(([c, p]) => `${c} ${p}%`).join(', ')})`;
  const colorAt = (st, p) => { const a = sorted(st); if (p <= a[0][1]) return a[0][0]; if (p >= a[a.length - 1][1]) return a[a.length - 1][0]; for (let i = 0; i < a.length - 1; i++) { const [c1, p1] = a[i], [c2, p2] = a[i + 1]; if (p >= p1 && p <= p2) { const t = (p - p1) / Math.max(.001, p2 - p1), A = parseInt(c1.slice(1), 16), B = parseInt(c2.slice(1), 16); return '#' + [16, 8, 0].map(sh => Math.round((A >> sh & 255) + ((B >> sh & 255) - (A >> sh & 255)) * t).toString(16).padStart(2, '0')).join(''); } } return a[0][0]; };
  const hexA = (h, a) => { const m = /^#?([\da-f]{6})$/i.exec(h || '') ; const v = m ? parseInt(m[1], 16) : 0xffffff; return `rgba(${v >> 16},${v >> 8 & 255},${v & 255},${a})`; };
  // A touch of noise removes the 8-bit "steps" (posterization) a smooth gradient would otherwise show.
  function dither(c, n, amt) { if (!amt) return; const d = c.getImageData(0, 0, n, n), p = d.data; let s = 12345; for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; s = (s * 1103515245 + 12345) >>> 0; const r = ((s >>> 8) / 16777216 * 2 - 1) * amt; p[i] += r; p[i + 1] += r; p[i + 2] += r; } c.putImageData(d, 0, 0); }
  async function render(st, n, o = {}) { st = fix(st); const cv = o.canvas || document.createElement('canvas'); cv.width = cv.height = n; const c = cv.getContext('2d'); c.clearRect(0, 0, n, n);
    c.save(); if (st.corner > 0 && o.corner !== false) { roundRect(c, 0, 0, n, n, st.corner / 100 * n / 2); c.clip(); }
    drawBg(c, st, n, o.transparent);
    if (st.bg.mode === 'image' && st.bg.img) { try { const im = await loadImg(st.bg.img), r = st.bg.imgFit === 'contain' ? Math.min(n / im.width, n / im.height) : Math.max(n / im.width, n / im.height); c.drawImage(im, (n - im.width * r) / 2, (n - im.height * r) / 2, im.width * r, im.height * r); } catch (e) {} }
    if (!o.transparent && n >= 64) dither(c, n, st.bg.grain);
    if (st.g.on) { const ac = document.createElement('canvas'); ac.width = ac.height = n; const a = ac.getContext('2d'), gp = st.gap / 100 * n;
      for (const key of st.order) { const L = st.L[key]; if (!L.on || !live(st, key)) continue; const m = lMatrix(st, key, n); let im, rect;
        if (key === 'custom') { try { im = await loadImg(st.img); const b = boxOf(st, 'custom'), cc = setOf(st).c, k = n / V, r = Math.min(b[2] / im.width, b[3] / im.height) * k, w = im.width * r, h = im.height * r; rect = [(cc.x * k) - w / 2, (cc.y * k) - h / 2, w, h]; } catch (e) { continue; } }
        else { const px = Math.min(4096, Math.max(64, Math.ceil(n * Math.max(1, st.g.s / 100 * L.s / 100) / 256) * 256)); im = await loadImg(svgURL(layerSVG(key, st, px))); rect = [0, 0, n, n]; }
        // Overlap gap: erase a slightly larger outline of this piece from the pieces behind it.
        if (gp > 0.3) { a.save(); a.globalCompositeOperation = 'destination-out'; for (let t = 0; t < 16; t++) { const ang = t / 16 * Math.PI * 2; a.setTransform(new DOMMatrix().translate(Math.cos(ang) * gp, Math.sin(ang) * gp).multiply(m)); a.drawImage(im, ...rect); } a.restore(); }
        a.save(); a.globalAlpha = L.op / 100; a.setTransform(m); a.drawImage(im, ...rect); a.restore(); }
      c.save(); c.globalAlpha = st.g.op / 100; if (st.art.shadow > 0) { c.shadowColor = hexA(st.art.shadowColor, .55); c.shadowBlur = st.art.shadow / 100 * n * .06; c.shadowOffsetY = st.art.shadow / 100 * n * .02; } c.drawImage(ac, 0, 0); c.restore(); }
    c.restore(); return cv; }
  function roundRect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  // Bounding box (in canvas pixels) of one layer or of the whole artwork.
  function bbox(st, target, n) { const keys = target === 'g' ? st.order.filter(k => st.L[k].on && live(st, k)) : [target]; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const k = n / V;
    for (const key of keys) { const [ocx, ocy, ow, oh, oa] = ob(st, key), m = lMatrix(st, key, n), ra = oa * Math.PI / 180, ca = Math.cos(ra), sa = Math.sin(ra); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const px = ocx + (sx * ow / 2) * ca - (sy * oh / 2) * sa, py = ocy + (sx * ow / 2) * sa + (sy * oh / 2) * ca; const p = m.transformPoint(new DOMPoint(px * k, py * k)); x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); } }
    return keys.length ? { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 } : null; }
  // Move a target by (dx, dy) canvas pixels.
  function moveBy(st, target, dx, dy, n) { if (target === 'g') { st.g.x += dx / n * 100; st.g.y += dy / n * 100; return; }
    const g = gMatrix(st, n); g.e = 0; g.f = 0; const p = g.inverse().transformPoint(new DOMPoint(dx, dy)), k = n / V; st.L[target].x += p.x / k / V * 100; st.L[target].y += p.y / k / V * 100; }
  const T = st => t => t === 'g' ? st.g : st.L[t];

  // ----- the site: tab icon, home-screen icon and the top-bar mark -----
  let appliedKey = '';
  async function applySite() { const s = Config.get().appIcon; const key = JSON.stringify(s || null); if (key === appliedKey) return; appliedKey = key;
    const brand = document.querySelector('.top .brand, a.brand'); if (!s || !s.v) { document.querySelectorAll('link[data-appicon]').forEach(l => { l.href = l.dataset.orig; l.removeAttribute('data-appicon'); }); if (brand) { const im = brand.querySelector('img.appmark'); if (im) { im.remove(); const sv = brand.querySelector('svg'); if (sv) sv.style.display = ''; } } return; }
    try { const st = fix(s); const set = (sel, url) => document.querySelectorAll(sel).forEach(l => { if (!l.dataset.appicon) { l.dataset.orig = l.getAttribute('href'); l.dataset.appicon = 1; } l.href = url; });
      if (st.apply.favicon) { const u = (await render(st, 64)).toDataURL('image/png'); set('link[rel="icon"]', u); }
      if (st.apply.touch) { const u = (await render(st, 180, { corner: false })).toDataURL('image/png'); set('link[rel="apple-touch-icon"]', u); }
      if (brand) { let im = brand.querySelector('img.appmark'); const sv = brand.querySelector('svg');
        if (st.apply.header) { if (!im) { im = document.createElement('img'); im.className = 'appmark'; im.alt = ''; brand.prepend(im); } im.src = (await render(st, 96)).toDataURL('image/png'); if (sv) sv.style.display = 'none'; }
        else if (im) { im.remove(); if (sv) sv.style.display = ''; } } } catch (e) { console.warn('app icon', e); } }
  setTimeout(applySite, 600); setInterval(applySite, 2000);

  // ----- downloads -----
  const blobOf = (cv, type = 'image/png', q) => new Promise((res, rej) => cv.toBlob(b => b ? res(b) : rej(new Error('Could not draw the icon.')), type, q));
  async function png(st, n, o) { return blobOf(await render(st, n, o)); }
  async function ico(st) { const sizes = [16, 32, 48, 64, 128, 256], bufs = []; for (const s of sizes) bufs.push(new Uint8Array(await (await png(st, s)).arrayBuffer()));
    const head = 6 + 16 * sizes.length, total = head + bufs.reduce((a, b) => a + b.length, 0), out = new Uint8Array(total), dv = new DataView(out.buffer); dv.setUint16(2, 1, true); dv.setUint16(4, sizes.length, true); let off = head;
    sizes.forEach((s, i) => { const e = 6 + 16 * i; out[e] = s >= 256 ? 0 : s; out[e + 1] = s >= 256 ? 0 : s; dv.setUint16(e + 4, 1, true); dv.setUint16(e + 6, 32, true); dv.setUint32(e + 8, bufs[i].length, true); dv.setUint32(e + 12, off, true); out.set(bufs[i], off); off += bufs[i].length; });
    return new Blob([out], { type: 'image/x-icon' }); }
  function svgFile(st) { st = fix(st); const n = 1024, k = n / V, bg = st.bg, stops = sorted(bg.stops).map(([c, p]) => `<stop offset="${p / 100}" stop-color="${c}"/>`).join(''); const a = (bg.angle - 90) * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a), h = (Math.abs(dx) + Math.abs(dy)) / 2;
    const [gx, gy] = at[bg.glowAt] || at.br; let defs = `<linearGradient id="bg" gradientUnits="userSpaceOnUse" x1="${(.5 - dx * h) * n}" y1="${(.5 - dy * h) * n}" x2="${(.5 + dx * h) * n}" y2="${(.5 + dy * h) * n}">${stops}</linearGradient><radialGradient id="rbg" cx=".5" cy=".5" r=".72">${stops}</radialGradient><radialGradient id="glow" cx="${gx}" cy="${gy}" r=".78"><stop offset="0" stop-color="${bg.glowColor}" stop-opacity="${bg.glow / 100}"/><stop offset="1" stop-color="${bg.glowColor}" stop-opacity="0"/></radialGradient><radialGradient id="shine" cx=".25" cy=".15" r=".6"><stop offset="0" stop-color="#fff" stop-opacity="${bg.shine / 100}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
    let body = bg.mode === 'none' ? '' : bg.mode === 'solid' ? `<rect width="${n}" height="${n}" fill="${bg.solid}"/>` : bg.mode === 'image' && bg.img ? `<image href="${bg.img}" width="${n}" height="${n}" preserveAspectRatio="xMidYMid ${bg.imgFit === 'contain' ? 'meet' : 'slice'}"/>` : `<rect width="${n}" height="${n}" fill="url(#${bg.mode === 'radial' ? 'rbg' : 'bg'})"/>`;
    if (bg.mode !== 'none' && bg.glow > 0 && bg.glowAt !== 'off') body += `<rect width="${n}" height="${n}" fill="url(#glow)"/>`; if (bg.mode !== 'none' && bg.shine > 0) body += `<rect width="${n}" height="${n}" fill="url(#shine)"/>`;
    if (st.art.shadow > 0) defs += `<filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="${st.art.shadow / 100 * n * .02}" stdDeviation="${st.art.shadow / 100 * n * .03}" flood-color="${st.art.shadowColor}" flood-opacity=".55"/></filter>`;
    if (st.g.on) { const ly = [];
      for (const key of st.order) { const L = st.L[key]; if (!L.on || !live(st, key)) continue; const m = lMatrix(st, key, n); const tf = `matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`, sc = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1;
        const inner = key === 'custom' ? (() => { const b = boxOf(st, 'custom'); return `<image href="${st.img}" x="${b[0] * k}" y="${b[1] * k}" width="${b[2] * k}" height="${b[3] * k}"/>`; })() : `<g transform="scale(${k})">${layerSVG(key, st, n).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`;
        ly.push({ tf, sc, inner, op: L.op / 100 }); }
      const gp = st.gap / 100 * n, f = st.art.shadow > 0 ? ' filter="url(#sh)"' : ''; let art = '';
      ly.forEach((l, i) => { const front = ly.slice(i + 1); let open = '', close = '';
        if (gp > 0.3 && front.length) { defs += `<mask id="mk${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${n}" height="${n}"><rect width="${n}" height="${n}" fill="#fff"/>${front.map((q, j) => `<filter id="dl${i}_${j}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology operator="dilate" radius="${(gp / q.sc).toFixed(2)}"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter><g transform="${q.tf}" filter="url(#dl${i}_${j})">${q.inner}</g>`).join('')}</mask>`; open = `<g mask="url(#mk${i})">`; close = '</g>'; }
        art += `${open}<g transform="${l.tf}" opacity="${l.op}">${l.inner}</g>${close}`; });
      body += `<g opacity="${st.g.op / 100}"${f}>${art}</g>`; }
    const r = st.corner / 100 * n / 2, clip = r > 0 ? `<clipPath id="cl"><rect width="${n}" height="${n}" rx="${r}"/></clipPath>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" width="${n}" height="${n}"><defs>${defs}${clip}</defs><g${r > 0 ? ' clip-path="url(#cl)"' : ''}>${body}</g></svg>`; }
  // Small "stored" ZIP writer, so the whole icon pack downloads as one file.
  const crcT = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = u => { let c = ~0; for (let i = 0; i < u.length; i++) c = crcT[(c ^ u[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
  function zip(files) { const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
    for (const [name, data] of files) { const nm = enc.encode(name), crc = crc32(data), lh = new DataView(new ArrayBuffer(30)); lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, nm.length, true);
      parts.push(new Uint8Array(lh.buffer), nm, data); const ch = new DataView(new ArrayBuffer(46)); ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, nm.length, true); ch.setUint32(42, off, true); cen.push(new Uint8Array(ch.buffer), nm); off += 30 + nm.length + data.length; }
    const cs = cen.reduce((a, b) => a + b.length, 0), end = new DataView(new ArrayBuffer(22)); end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cs, true); end.setUint32(16, off, true);
    return new Blob([...parts, ...cen, new Uint8Array(end.buffer)], { type: 'application/zip' }); }
  async function pack(st) { const f = [], u8 = async b => new Uint8Array(await b.arrayBuffer());
    for (const s of [16, 32, 48, 64, 96, 128, 152, 167, 180, 192, 256, 384, 512, 1024]) f.push([`icon-${s}.png`, await u8(await png(st, s))]);
    f.push(['apple-touch-icon.png', await u8(await png(st, 180, { corner: false }))]);
    const ms = fix(clone(st)); ms.g.s *= .8; f.push(['icon-maskable-512.png', await u8(await png(ms, 512, { corner: false }))]);
    f.push(['favicon.ico', await u8(await ico(st))]); f.push(['icon.svg', new TextEncoder().encode(svgFile(st))]);
    f.push(['manifest-icons.json', new TextEncoder().encode(JSON.stringify({ icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] }, null, 2))]);
    f.push(['README.txt', new TextEncoder().encode('David’s Game World app icon pack.\nfavicon.ico: browser tab. apple-touch-icon.png: iPhone and iPad home screen. icon-192/512: Android and installed web app. icon-maskable-512: Android adaptive icon (artwork kept inside the safe zone). icon-1024: App Store and Google Play listing. icon.svg: scalable master.\n')]);
    return zip(f); }

  // ----- the editor -----
  const Ed = { st: null, tgt: 'g', undo: [], redo: [], guides: true, safe: true, grid: false, snapped: { x: false, y: false }, busy: 0, N: 1024 };
  const draft = () => LS.get('iconDraft', null);
  function commit() { Ed.undo.push(JSON.stringify(Ed.st)); if (Ed.undo.length > 80) Ed.undo.shift(); Ed.redo = []; }
  const saveDraft = () => { try { LS.set('iconDraft', Ed.st); } catch (e) { const s = clone(Ed.st); s.img = null; s.bg.img = null; LS.set('iconDraft', s); } };
  let drawQ = null; function redraw(pane) { if (drawQ) return; drawQ = requestAnimationFrame(async () => { drawQ = null; const cv = pane.querySelector('#aicv'); if (!cv) return; const my = ++Ed.busy; const off = await render(Ed.st, Ed.N); if (my !== Ed.busy) return; cv.getContext('2d').drawImage(off, 0, 0); overlay(pane); previews(pane); syncUI(pane); saveDraft(); liveIcon(pane); }); }
  function overlay(pane) { const ov = pane.querySelector('#aiov'); if (!ov) return; const n = Ed.N, c = ov.getContext('2d'); c.clearRect(0, 0, n, n); c.lineWidth = 3;
    if (Ed.grid) { c.strokeStyle = 'rgba(255,255,255,.22)'; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(i * n / 8, 0); c.lineTo(i * n / 8, n); c.moveTo(0, i * n / 8); c.lineTo(n, i * n / 8); c.stroke(); } }
    if (Ed.safe) { c.setLineDash([14, 10]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(n / 2, n / 2, n * .4, 0, 7); c.stroke(); c.strokeStyle = 'rgba(255,214,90,.6)'; c.strokeRect(n * .1, n * .1, n * .8, n * .8); c.setLineDash([]); }
    if (Ed.guides) { c.strokeStyle = Ed.snapped.x ? '#22d3ee' : 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(n / 2, 0); c.lineTo(n / 2, n); c.stroke(); c.strokeStyle = Ed.snapped.y ? '#22d3ee' : 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(0, n / 2); c.lineTo(n, n / 2); c.stroke(); }
    const b = bbox(Ed.st, Ed.tgt, n); if (b) { c.strokeStyle = '#22d3ee'; c.lineWidth = 4; c.setLineDash([]); c.strokeRect(b.x0, b.y0, b.w, b.h); c.fillStyle = '#22d3ee'; for (const [x, y] of [[b.x0, b.y0], [b.x1, b.y0], [b.x0, b.y1], [b.x1, b.y1]]) c.fillRect(x - 9, y - 9, 18, 18); const pv = pivotPt(Ed.st, Ed.tgt, n); c.beginPath(); c.arc(pv.x, pv.y, 8, 0, 7); c.fill(); c.strokeStyle = '#0e7490'; c.lineWidth = 3; c.beginPath(); c.moveTo(pv.x - 16, pv.y); c.lineTo(pv.x + 16, pv.y); c.moveTo(pv.x, pv.y - 16); c.lineTo(pv.x, pv.y + 16); c.stroke(); } }
  let pvT = 0; function previews(pane) { clearTimeout(pvT); pvT = setTimeout(async () => { const box = pane.querySelector('#aipv'); if (!box) return; const big = await render(Ed.st, 512, { corner: false });
    box.querySelectorAll('canvas[data-s]').forEach(cv => { const s = +cv.dataset.s, d = Math.min(2, devicePixelRatio || 1); cv.width = cv.height = s * d; const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(big, 0, 0, s * d, s * d); }); }, 120); }
  const tgtObj = () => { if (Ed.tgt !== 'g' && !live(Ed.st, Ed.tgt) && Ed.tgt !== 'custom') Ed.tgt = 'g'; return T(Ed.st)(Ed.tgt); };
  function syncUI(pane) { const o = tgtObj(); pane.querySelectorAll('[data-tf]').forEach(i => { const k = i.dataset.tf; if (document.activeElement === i) return; if (i.type === 'checkbox') i.checked = !!o[k]; else i.value = Math.round(o[k] * 10) / 10; const out = pane.querySelector(`[data-out="${k}"]`); if (out) out.textContent = Math.round(o[k] * 10) / 10 + ({ s: '%', r: '°', op: '%', x: '%', y: '%' }[k] || ''); });
    pane.querySelectorAll('[data-tg]').forEach(b => b.classList.toggle('on', b.dataset.tg === Ed.tgt)); const b = bbox(Ed.st, Ed.tgt, Ed.N), inf = pane.querySelector('#aiinfo'); if (inf) inf.textContent = b ? `Selected: ${Ed.tgt === 'g' ? 'all pieces together' : NAMES[Ed.tgt]} · centre ${Math.round(b.cx / Ed.N * 1000) / 10}%, ${Math.round(b.cy / Ed.N * 1000) / 10}% · size ${Math.round(b.w / Ed.N * 100)}% × ${Math.round(b.h / Ed.N * 100)}% of the icon` : 'Nothing visible is selected.';
    const ub = pane.querySelector('#aiundo'), rb = pane.querySelector('#airedo'); if (ub) ub.disabled = !Ed.undo.length; if (rb) rb.disabled = !Ed.redo.length; }
  function align(how) { const n = Ed.N, b = bbox(Ed.st, Ed.tgt, n); if (!b) return toast('Turn on a layer first.'); const m = n * .1; let dx = 0, dy = 0;
    if (how === 'ch' || how === 'cc') dx = n / 2 - b.cx; if (how === 'cv' || how === 'cc') dy = n / 2 - b.cy; if (how === 'l') dx = m - b.x0; if (how === 'r') dx = n - m - b.x1; if (how === 't') dy = m - b.y0; if (how === 'b') dy = n - m - b.y1; moveBy(Ed.st, Ed.tgt, dx, dy, n); }
  function fit(frac) { const n = Ed.N, o = tgtObj(); for (let i = 0; i < 3; i++) { const b = bbox(Ed.st, Ed.tgt, n); if (!b) return; o.s *= (n * frac) / Math.max(b.w, b.h); } o.s = Math.max(5, Math.min(400, o.s)); align('cc'); }
  function spread() { const ks = SLOTS.filter(k => k !== 'custom' && Ed.st.L[k].on); if (ks.length < 2) return toast('Turn on at least two layers.'); const n = Ed.N; const bs = ks.map(k => ({ k, b: bbox(Ed.st, k, n) })).sort((a, b) => a.b.cx - b.b.cx);
    const tot = bs.reduce((a, x) => a + x.b.w, 0), g = bbox(Ed.st, 'g', n), gap = (g.w - tot) / (bs.length - 1); let x = g.x0; for (const { k, b } of bs) { moveBy(Ed.st, k, x - b.x0, 0, n); x += b.w + gap; } }

  function stripHTML(bg) { const g = Ed.gsel = Math.min(Ed.gsel || 0, bg.stops.length - 1), s = bg.stops[g];
    return `<div class="aigrad"><b>Colour spectrum</b><p class="small muted">Every colour point is on the bar. Drag a point to change the distance between colours (closer points blend faster, farther points give a colour more room). Click the bar to drop a new point. Pick a point to recolour or remove it.</p>
      <div class="gstrip" id="aistrip" style="background:${stripCSS(bg.stops)}" role="group" aria-label="Background colour spectrum">${bg.stops.map(([c, p], i) => `<button type="button" class="gstop ${i === g ? 'on' : ''}" data-gi="${i}" style="left:${p}%;--sc:${c}" aria-label="Colour point ${i + 1} at ${Math.round(p)}%"></button>`).join('')}</div>
      <div class="gscale"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
      <div class="gedit"><label class="fld inline">Colour <input type="color" id="aigc" value="${s[0]}"></label><label class="fld inline">Position <input type="number" id="aigp" min="0" max="100" step="1" value="${Math.round(s[1])}">%</label><button class="btn sm" data-gop="del" ${bg.stops.length <= 2 ? 'disabled' : ''}>Remove point</button><button class="btn sm" data-gop="add">Add point</button><button class="btn sm" data-gop="even">Space evenly</button><button class="btn sm" data-gop="rev">Reverse</button><button class="btn sm" data-gop="site">Use the site’s colours</button></div>
      <p class="small">${sorted(bg.stops).map(([c, p]) => `<code>${c} ${Math.round(p)}%</code>`).join(' · ')}</p></div>`; }
  function html() { const st = Ed.st, bg = st.bg, art = st.art, sl = (k, lab, min, max, step = 1) => `<label class="aisl"><span>${lab} <output data-out="${k}"></output></span><input type="range" data-tf="${k}" min="${min}" max="${max}" step="${step}"></label>`;
    const col = (path, lab, v) => `<label class="aicol"><input type="color" data-c="${path}" value="${v}"><span>${lab}</span></label>`;
    return `<div class="aied"><h2>App icon</h2><p>Edit the icon people see in the browser tab, on their phone’s home screen and when they install the app. It is drawn from layers, so it stays sharp at every size and the gradient has no colour banding. Drag on the icon to move the selected layer, use the mouse wheel or pinch to resize it, and double-click a part to select it. Arrow keys nudge (hold Shift for bigger steps), + and − resize, [ and ] rotate, Ctrl+Z undoes.</p>
      <div class="aiwrap"><div class="aistage"><div class="aicanv" tabindex="0" aria-label="App icon editor canvas"><canvas id="aicv" width="${Ed.N}" height="${Ed.N}"></canvas><canvas id="aiov" width="${Ed.N}" height="${Ed.N}"></canvas></div>
        <div class="row-btns"><button class="btn sm" id="aiundo">↶ Undo</button><button class="btn sm" id="airedo">↷ Redo</button><label class="chk"><input type="checkbox" data-view="guides" ${Ed.guides ? 'checked' : ''}> Centre lines</label><label class="chk"><input type="checkbox" data-view="safe" ${Ed.safe ? 'checked' : ''}> Safe zone</label><label class="chk"><input type="checkbox" data-view="grid" ${Ed.grid ? 'checked' : ''}> Grid</label></div><p class="small muted" id="aiinfo"></p>
        <h3>Previews</h3><div id="aipv" class="aipv">${[[16, 'sq', 'Tab'], [32, 'sq', 'Tab (sharp screens)'], [48, 'sq', 'Desktop'], [64, 'ios', 'iPhone'], [64, 'and', 'Android'], [64, 'sqc', 'Rounded square'], [120, 'ios', 'Home screen'], [120, 'sq', 'Store listing']].map(([s, sh, l]) => `<figure class="pv-${sh}"><canvas data-s="${s}" style="width:${s}px;height:${s}px"></canvas><figcaption>${l} · ${s}px</figcaption></figure>`).join('')}
          <div class="aiphone"><div class="aiph-app"><canvas data-s="58" style="width:58px;height:58px"></canvas><small>Game World</small></div>${['#34d399', '#60a5fa', '#fbbf24', '#f87171', '#a78bfa', '#f472b6', '#2dd4bf'].map(c => `<div class="aiph-app"><i style="background:${c}"></i><small>App</small></div>`).join('')}</div></div></div>
      <div class="aictl">
        <fieldset><legend>Pieces</legend><div class="segs">${Object.entries(SETS).map(([k, v]) => `<button class="seg ${st.set === k ? 'on' : ''}" data-set="${k}">${v.name}</button>`).join('')}</div>
          <p class="small muted">A layout sets up the pieces as a starting point. You can then show or hide any piece and move or resize it.</p>
          <div class="aiswitch"><span>Controller</span><div class="segs">${[['old', 'Original'], ['new', 'New']].map(([k, l]) => `<button class="seg ${st.ctl === k ? 'on' : ''}" data-ctl="${k}">${l}</button>`).join('')}</div><button class="btn sm ${isLevel(st) ? '' : 'hot'}" data-op="level">${isLevel(st) ? '✓ Level' : '⟲ Level it'}</button><button class="btn sm" data-op="ctlc">⊕ Centre the controller</button></div>
          <div class="aiswitch"><span>Ace card</span><div class="segs">${[['old', 'Original'], ['new', 'New']].map(([k, l]) => `<button class="seg ${st.cardStyle === k ? 'on' : ''}" data-cst="${k}">${l}</button>`).join('')}</div></div>
          <div class="aiswitch"><span>Show</span><div class="segs">${SLOTS.filter(k => k !== 'custom' || st.img).map(k => `<label class="chk"><input type="checkbox" data-show="${k}" ${st.L[k].on ? 'checked' : ''}> ${NAMES[k]}</label>`).join('')}</div></div>
          <label class="aisl"><span>Spacing between pieces <output>${st.spacing}%</output></span><input type="range" data-top="spacing" min="-25" max="25" step=".5" value="${st.spacing}"></label>
          <p class="small muted">Slide right to spread the pieces apart, left to pull them together so they overlap. 0% keeps them where you put them.</p>
          <label class="aisl"><span>Overlap gap <output>${st.gap}%</output></span><input type="range" data-top="gap" min="0" max="6" step=".1" value="${st.gap}"></label>
          <p class="small muted">Where one piece sits in front of another, a thin cut-out line separates them. 0% lets overlapping pieces merge. Use Bring to front / Send to back to choose which piece is on top.</p>
          <div class="row-btns"><button class="btn sm" data-sp="0">Spacing 0</button><button class="btn sm" data-sp="-3">Light overlap</button><button class="btn sm" data-sp="-7">Heavy overlap</button><button class="btn sm" data-sp="5">Spread out</button></div></fieldset>
        <fieldset><legend>Controller buttons</legend><div class="segs">${[['orig', 'Original buttons'], ['circle', 'Circle buttons']].map(([k, l]) => `<button class="seg ${st.btn.style === k ? 'on' : ''}" data-bst="${k}">${l}</button>`).join('')}</div>
          ${st.btn.style === 'circle' ? (() => { const set = st.btn[st.ctl === 'new' ? 'new' : 'old'], i = Ed.bsel = Math.min(8, Ed.bsel || 0), b = i < 8 ? set[i] : null, avg = Math.round(set.reduce((t, x) => t + x.s, 0) / 8);
            return `<p class="small muted">Editing the ${st.ctl === 'new' ? 'new' : 'original'} controller’s buttons (switch the controller above to edit the other one). Pick a button, then move and resize it.</p>
            <label class="aisl"><span>Distance from centre (both clusters) <output>${st.btn.dist[st.ctl === 'new' ? 'new' : 'old']}%</output></span><input type="range" data-bk="dist" min="0" max="300" step="1" value="${st.btn.dist[st.ctl === 'new' ? 'new' : 'old']}"></label>
            <p class="small muted">Moves all four circles of each cluster closer to (left) or farther from (right) the middle of their cluster. 100% is the original spacing.</p>
            <label class="aisl"><span>Distance: left & right buttons <output>${st.btn.distH[st.ctl === 'new' ? 'new' : 'old']}%</output></span><input type="range" data-bk="distH" min="0" max="300" step="1" value="${st.btn.distH[st.ctl === 'new' ? 'new' : 'old']}"></label>
            <label class="aisl"><span>Distance: top & bottom buttons <output>${st.btn.distV[st.ctl === 'new' ? 'new' : 'old']}%</output></span><input type="range" data-bk="distV" min="0" max="300" step="1" value="${st.btn.distV[st.ctl === 'new' ? 'new' : 'old']}"></label>
            <div class="row-btns"><button class="btn sm hot" data-bop="rot">↻ Rotate both clusters 90°</button><span class="small">Turned ${st.btn.rot[st.ctl === 'new' ? 'new' : 'old'] * 90}° clockwise</span>${st.btn.rot[st.ctl === 'new' ? 'new' : 'old'] ? '<button class="btn sm" data-bop="rot0">Reset turn</button>' : ''}</div>
            <p class="small muted">Each slider and the turn button change both clusters together.</p>
            <div class="segs aibtns">${BTN_NAMES.map((n, j) => `<button class="seg ${j === i ? 'on' : ''}" data-bi="${j}">${j + 1}. ${n}</button>`).join('')}<button class="seg ${i === 8 ? 'on' : ''}" data-bi="8">All buttons</button></div>
            ${b ? `<label class="aisl"><span>Left / right <output>${Math.round(b.x)}</output></span><input type="range" data-bk="x" min="-400" max="400" step="1" value="${b.x}"></label>
            <label class="aisl"><span>Up / down <output>${Math.round(b.y)}</output></span><input type="range" data-bk="y" min="-400" max="400" step="1" value="${b.y}"></label>
            <label class="aisl"><span>Size <output>${Math.round(b.s)}%</output></span><input type="range" data-bk="s" min="20" max="300" step="1" value="${b.s}"></label>`
            : `<label class="aisl"><span>Size of all buttons <output>${avg}%</output></span><input type="range" data-bk="all" min="20" max="300" step="1" value="${avg}"></label>`}
            <div class="row-btns"><button class="btn sm" data-bop="reset1" ${b ? '' : 'disabled'}>Reset this button</button><button class="btn sm" data-bop="resetall">Reset all buttons</button><button class="btn sm" data-bop="match">Same size for all</button></div>`; })() : '<p class="small muted">Circle buttons swaps the controller’s buttons for round ones you can move and resize one by one.</p>'}</fieldset>
        <fieldset><legend>Select what to edit</legend><div class="segs">${[['g', 'All together']].concat(SLOTS.map(k => [k, NAMES[k] + (k !== 'custom' && !st.L[k].on ? ' (hidden)' : '')])).map(([k, l]) => `<button class="seg" data-tg="${k}">${l}</button>`).join('')}</div><p class="small muted">Pick one piece to move it (drag, arrows or the Left/right and Up/down sliders) and resize it (Size slider, mouse wheel or pinch). Pick “All together” to move and resize every piece at once.</p>
          <label class="chk"><input type="checkbox" data-tf="on"> Show it</label> <label class="chk"><input type="checkbox" data-tf="flip"> Mirror</label>
          ${sl('x', 'Left / right', -60, 60, .1)}${sl('y', 'Up / down', -60, 60, .1)}${sl('s', 'Size', 5, 400, 1)}${sl('r', 'Rotation', -180, 180, 1)}${sl('op', 'Opacity', 0, 100, 1)}
          <div class="aigrid"><button class="btn sm hot" data-al="cc">⊕ Centre</button><button class="btn sm" data-al="ch">↔ Centre left-right</button><button class="btn sm" data-al="cv">↕ Centre up-down</button><button class="btn sm" data-al="l">⇤ Left</button><button class="btn sm" data-al="r">Right ⇥</button><button class="btn sm" data-al="t">⤒ Top</button><button class="btn sm" data-al="b">Bottom ⤓</button><button class="btn sm" data-fit=".8">Fit safe zone</button><button class="btn sm" data-fit=".66">Fit with padding</button><button class="btn sm" data-fit=".94">Fill</button><button class="btn sm" data-op="spread">Even spacing</button><button class="btn sm" data-op="r0">Straighten</button><button class="btn sm" data-op="front">Bring to front</button><button class="btn sm" data-op="back">Send to back</button><button class="btn sm" data-op="treset">Reset this part</button></div>
          <div class="ainudge" aria-label="Nudge"><button class="btn sm" data-nd="0,-1">▲</button><div><button class="btn sm" data-nd="-1,0">◀</button><button class="btn sm" data-nd="1,0">▶</button></div><button class="btn sm" data-nd="0,1">▼</button></div></fieldset>
        <fieldset><legend>Background</legend><div class="segs">${[['linear', 'Gradient'], ['radial', 'Radial'], ['solid', 'Solid'], ['image', 'Picture'], ['none', 'Transparent']].map(([k, l]) => `<button class="seg ${bg.mode === k ? 'on' : ''}" data-bgm="${k}">${l}</button>`).join('')}</div>
          <div class="aipre">${Object.entries(PRESETS).map(([k, p]) => `<button class="aiswatch" data-pre="${k}" title="${p.name}" style="background:linear-gradient(135deg,${p.stops.join(',')})"><span>${p.name}</span></button>`).join('')}</div>
          ${stripHTML(bg)}<div class="aicols">${col('bg.solid', 'Solid colour', bg.solid)}${col('bg.glowColor', 'Glow', bg.glowColor)}</div>
          <label class="aisl"><span>Angle <output>${bg.angle}°</output></span><input type="range" data-bg="angle" min="0" max="360" value="${bg.angle}"></label>
          <label class="aisl"><span>Glow strength <output>${bg.glow}%</output></span><input type="range" data-bg="glow" min="0" max="100" value="${bg.glow}"></label>
          <label class="fld inline">Glow position<select data-bg="glowAt">${[['br', 'Bottom right'], ['bl', 'Bottom left'], ['tr', 'Top right'], ['tl', 'Top left'], ['t', 'Top'], ['b', 'Bottom'], ['c', 'Centre'], ['off', 'Off']].map(([k, l]) => `<option value="${k}" ${bg.glowAt === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
          <label class="aisl"><span>Shine <output>${bg.shine}%</output></span><input type="range" data-bg="shine" min="0" max="40" value="${bg.shine}"></label>
          <label class="aisl"><span>Anti-banding grain <output>${bg.grain}</output></span><input type="range" data-bg="grain" min="0" max="4" step=".1" value="${bg.grain}"></label>
          <label class="btn sm">Background picture…<input type="file" accept="image/*" id="aibgimg" hidden></label> <label class="fld inline">Fit<select data-bg="imgFit"><option value="cover" ${bg.imgFit === 'cover' ? 'selected' : ''}>Fill the square</option><option value="contain" ${bg.imgFit === 'contain' ? 'selected' : ''}>Show all of it</option></select></label></fieldset>
        <fieldset><legend>Artwork colours & effects</legend><div class="aicols">${col('art.main', 'Pieces', art.main)}${col('art.accent', 'Spade', art.accent)}${col('art.buttons', 'Buttons', art.buttons)}${col('art.shadowColor', 'Shadow', art.shadowColor)}</div>
          <label class="aisl"><span>Drop shadow <output>${art.shadow}%</output></span><input type="range" data-art="shadow" min="0" max="100" value="${art.shadow}"></label>
          <label class="btn sm">Add your own picture…<input type="file" accept="image/*" id="aiimg" hidden></label> ${st.img ? '<button class="btn sm" data-op="rmimg">Remove your picture</button>' : ''}
          <label class="aisl"><span>Corner rounding in downloads <output>${st.corner}%</output></span><input type="range" data-top="corner" min="0" max="100" value="${st.corner}"></label><p class="small muted">0% keeps a full square with sharp corners (best for app stores, which round the corners themselves).</p></fieldset>
        <fieldset><legend>Download</legend><label class="fld inline">Size<select id="aisz">${[16, 32, 48, 64, 128, 180, 192, 256, 512, 1024, 2048, 4096].map(s => `<option ${s === LS.get('iconSz', 1024) ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
          <div class="row-btns"><button class="btn sm hot" data-dl="png">PNG</button><button class="btn sm" data-dl="tpng">PNG, no background</button><button class="btn sm" data-dl="jpg">JPG</button><button class="btn sm" data-dl="svg">SVG</button><button class="btn sm" data-dl="ico">favicon.ico</button><button class="btn sm" data-dl="pack">Full icon pack (.zip)</button><button class="btn sm" data-dl="json">Save settings</button><label class="btn sm">Load settings…<input type="file" accept=".json,application/json" id="aijson" hidden></label></div></fieldset>
        <fieldset><legend>Use on the site</legend><label class="chk"><input type="checkbox" data-ap="favicon" ${st.apply.favicon ? 'checked' : ''}> Browser tab icon</label><label class="chk"><input type="checkbox" data-ap="touch" ${st.apply.touch ? 'checked' : ''}> Home-screen icon (iPhone, iPad)</label><label class="chk"><input type="checkbox" data-ap="header" ${st.apply.header ? 'checked' : ''}> Show it in the top bar next to the site name</label>
          <div class="row-btns"><button class="btn hot" data-op="apply">Apply to the site for everyone</button><button class="btn" data-op="revert">Use the published icon</button><button class="btn" data-op="reset">Start over</button></div>
          <div class="ailive"><canvas id="ailivecv" width="128" height="128"></canvas><div><b>Live on ${window.B44 ? 'this website' : 'this copy of the site'} now</b><br><span class="small muted">${window.B44 ? 'Applying here changes the public website for everyone.' : 'Applying here changes the copy inside Claude. The public website keeps its own settings: open the Developer page there (or use Save settings here and Load settings there) to apply it on the public website too.'}</span></div></div><p class="small muted">${Config.get().appIcon ? 'A custom icon is live.' : 'The site is using the published icon files.'} Installed copies of the app keep the icon they were installed with until they are reinstalled; the full icon pack has every file the app stores need.</p></fieldset></div></div></div>`; }

  let liveKey = ''; async function liveIcon(pane) { const cv = pane.querySelector('#ailivecv'); if (!cv) return; const s = Config.get().appIcon, k = JSON.stringify(s || null); if (k === liveKey && cv.dataset.done) return; liveKey = k; cv.dataset.done = 1; const c = cv.getContext('2d'); c.clearRect(0, 0, 128, 128); if (s && s.v) c.drawImage(await render(s, 128), 0, 0); else { try { c.drawImage(await loadImg('icon-192.png'), 0, 0, 128, 128); } catch (e) {} } }
  function liveStrip(pane) { const strip = pane.querySelector('#aistrip'); if (!strip) return; const bg = Ed.st.bg; strip.style.background = stripCSS(bg.stops); const sp = bg.stops[Ed.gsel], h = strip.querySelector(`[data-gi="${Ed.gsel}"]`); if (h && sp) { h.style.left = sp[1] + '%'; h.style.setProperty('--sc', sp[0]); } const pi = pane.querySelector('#aigp'); if (pi && document.activeElement !== pi && sp) pi.value = Math.round(sp[1]); }
  function mount(pane) { Ed.st = fix(draft() || Config.get().appIcon || DEF()); Ed.undo = []; Ed.redo = []; pane.innerHTML = html(); bind(pane); redraw(pane); }
  function readImg(file, max) { return new Promise((res, rej) => { if (!file) return rej(new Error('No file.')); if (file.size > 15e6) return rej(new Error('That picture is over 15 MB.')); const r = new FileReader(); r.onload = async () => { try { const im = await loadImg(r.result), k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/webp', .9)); } catch (e) { rej(e); } }; r.onerror = () => rej(new Error('Could not read the file.')); r.readAsDataURL(file); }); }
  function bind(pane) { const cv = pane.querySelector('.aicanv'), st = () => Ed.st, ch = () => redraw(pane), setPath = (p, v) => { const ks = p.split('.'); let o = Ed.st; while (ks.length > 1) o = o[ks.shift()]; o[ks[0]] = v; };
    const refresh = () => { pane.innerHTML = html(); bind(pane); redraw(pane); };
    if (!pane._aiBound) { pane._aiBound = true;
    pane.addEventListener('input', e => { const t = e.target, o = tgtObj();
      if (t.dataset.tf && t.type === 'range') { o[t.dataset.tf] = +t.value; const out = pane.querySelector(`[data-out="${t.dataset.tf}"]`); if (out) out.textContent = t.value; ch(); }
      else if (t.dataset.bg && t.type === 'range') { st().bg[t.dataset.bg] = +t.value; t.previousElementSibling.querySelector('output').textContent = t.value + (t.dataset.bg === 'angle' ? '°' : t.dataset.bg === 'grain' ? '' : '%'); ch(); }
      else if (t.dataset.art) { st().art[t.dataset.art] = +t.value; t.previousElementSibling.querySelector('output').textContent = t.value + '%'; ch(); }
      else if (t.dataset.top) { st()[t.dataset.top] = +t.value; t.previousElementSibling.querySelector('output').textContent = t.value + '%'; ch(); }
      else if (t.id === 'aigc' || t.id === 'aigp') { const sp = st().bg.stops[Ed.gsel]; if (t.id === 'aigc') sp[0] = t.value; else sp[1] = Math.max(0, Math.min(100, +t.value || 0)); if (!['linear', 'radial'].includes(st().bg.mode)) st().bg.mode = 'linear'; liveStrip(pane); ch(); }
      else if (t.dataset.bk) { const k = artKey(st(), 'controller'), set = st().btn[k === 'pad' ? 'new' : 'old'], v = +t.value, out = t.previousElementSibling.querySelector('output');
        if (t.dataset.bk === 'all') { const avg = set.reduce((q, x) => q + x.s, 0) / 8 || 100; set.forEach(x => x.s = Math.max(20, Math.min(300, x.s * v / avg))); out.textContent = v + '%'; }
        else if (t.dataset.bk === 'distH' || t.dataset.bk === 'distV') { st().btn[t.dataset.bk][k === 'pad' ? 'new' : 'old'] = v; out.textContent = v + '%'; }
        else if (t.dataset.bk === 'dist') { st().btn.dist[k === 'pad' ? 'new' : 'old'] = v; out.textContent = v + '%'; }
        else if (t.dataset.bk === 'spread') { // push each button away from the centre of its cross (or pull in)
          const base = ICON_BTN[k], prev = Ed.bspread || 0, d = v - prev; Ed.bspread = v;
          for (let c = 0; c < 2; c++) { const g = base.slice(c * 4, c * 4 + 4), cx = g.reduce((q, x) => q + x[0], 0) / 4, cy = g.reduce((q, x) => q + x[1], 0) / 4;
            g.forEach(([bx, by], j) => { const i = c * 4 + j, dx = bx - cx, dy = by - cy, L = Math.hypot(dx, dy) || 1; set[i].x += dx / L * d; set[i].y += dy / L * d; }); }
          out.textContent = v; }
        else { set[Ed.bsel][t.dataset.bk] = v; out.textContent = Math.round(v) + (t.dataset.bk === 's' ? '%' : ''); }
        ch(); }
      else if (t.dataset.c) { setPath(t.dataset.c, t.value); if (t.dataset.c.startsWith('bg.stops') && !['linear', 'radial'].includes(st().bg.mode)) st().bg.mode = 'linear'; ch(); } });
    pane.addEventListener('pointerdown', e => { if (e.target.matches('input[type=range],input[type=color]')) commit(); }, true);
    pane.addEventListener('change', e => { if (e.target.id === 'aigp' || e.target.id === 'aigc') refresh(); });
    // The spectrum bar: drag a point to move it, click the bar to drop a new one.
    pane.addEventListener('pointerdown', e => { const strip = e.target.closest('#aistrip'); if (!strip) return; const r = strip.getBoundingClientRect(), pos = x => Math.max(0, Math.min(100, Math.round((x - r.left) / r.width * 100))), bg = st().bg, h = e.target.closest('[data-gi]');
      commit(); if (!['linear', 'radial'].includes(bg.mode)) bg.mode = 'linear';
      if (!h) { const p = pos(e.clientX); bg.stops.push([colorAt(bg.stops, p), p]); Ed.gsel = bg.stops.length - 1; return refresh(); }
      e.preventDefault(); Ed.gsel = +h.dataset.gi; strip.querySelectorAll('.gstop').forEach(x => x.classList.toggle('on', x === h)); h.setPointerCapture(e.pointerId); const sp = bg.stops[Ed.gsel]; let moved = false;
      const ci = pane.querySelector('#aigc'), pi = pane.querySelector('#aigp'); if (ci) ci.value = sp[0]; if (pi) pi.value = Math.round(sp[1]);
      h.onpointermove = ev => { moved = true; sp[1] = pos(ev.clientX); liveStrip(pane); ch(); };
      h.onpointerup = () => { h.onpointermove = null; h.onpointerup = null; refresh(); }; });
    pane.addEventListener('change', async e => { const t = e.target;
      if (t.dataset.tf && t.type === 'checkbox') { commit(); tgtObj()[t.dataset.tf] = t.checked; if (Ed.tgt === 'custom' && t.checked && !st().img) toast('Add your own picture first, below.'); t.dataset.tf === 'on' ? refresh() : ch(); }
      else if (t.dataset.show) { commit(); st().L[t.dataset.show].on = t.checked; Ed.tgt = t.dataset.show; refresh(); }
      else if (t.dataset.view) { Ed[t.dataset.view] = t.checked; overlay(pane); }
      else if (t.dataset.ap) { st().apply[t.dataset.ap] = t.checked; saveDraft(); }
      else if (t.dataset.bg && t.tagName === 'SELECT') { commit(); st().bg[t.dataset.bg] = t.value; ch(); }
      else if (t.id === 'aisz') LS.set('iconSz', +t.value);
      else if (t.id === 'aiimg' || t.id === 'aibgimg') { try { const u = await readImg(t.files[0], 640); commit(); if (t.id === 'aiimg') { st().img = u; st().L.custom.on = true; Ed.tgt = 'custom'; } else { st().bg.img = u; st().bg.mode = 'image'; } refresh(); toast('Picture added.'); } catch (er) { toast(er.message); } }
      else if (t.id === 'aijson') { try { const j = JSON.parse(await t.files[0].text()); commit(); Ed.st = fix(j); refresh(); toast('Settings loaded.'); } catch (er) { toast('That file is not an icon settings file.'); } } });
    pane.addEventListener('click', async e => { const b = e.target.closest('button'); if (!b) return; const s = st();
      if (b.dataset.bst) { if (s.btn.style === b.dataset.bst) return; commit(); s.btn.style = b.dataset.bst; Ed.bsel = 0; return refresh(); }
      if (b.dataset.bi != null) { Ed.bsel = +b.dataset.bi; Ed.bspread = 0; return refresh(); }
      if (b.dataset.bop) { commit(); const set = s.btn[s.ctl === 'new' ? 'new' : 'old'];
        const wk = s.ctl === 'new' ? 'new' : 'old';
        if (b.dataset.bop === 'rot') s.btn.rot[wk] = (s.btn.rot[wk] + 1) % 4;
        if (b.dataset.bop === 'rot0') s.btn.rot[wk] = 0;
        if (b.dataset.bop === 'reset1' && Ed.bsel < 8) set[Ed.bsel] = { x: 0, y: 0, s: 100 };
        if (b.dataset.bop === 'resetall') { s.btn[s.ctl === 'new' ? 'new' : 'old'] = B8(); s.btn.dist[wk] = 100; s.btn.distH[wk] = 100; s.btn.distV[wk] = 100; s.btn.rot[wk] = 0; }
        if (b.dataset.bop === 'match') { const v = Ed.bsel < 8 ? set[Ed.bsel].s : Math.round(set.reduce((t, x) => t + x.s, 0) / 8); set.forEach(x => x.s = v); }
        return refresh(); }
      if (b.dataset.sp != null) { commit(); s.spacing = +b.dataset.sp; return refresh(); }
      if (b.dataset.set) { commit(); const L = SETS[b.dataset.set]; s.set = b.dataset.set; s.ctl = L.ctl; s.cardStyle = L.card; s.g = { ...DEF().g, s: L.s }; for (const k of ['joystick', 'controller', 'king', 'card']) s.L[k] = { ...L0(), on: L.show[k] }; Ed.tgt = 'g'; toast(L.name + ' set up.'); return refresh(); }
      if (b.dataset.ctl || b.dataset.cst) { const slot = b.dataset.ctl ? 'controller' : 'card', key = b.dataset.ctl ? 'ctl' : 'cardStyle', v = b.dataset.ctl || b.dataset.cst; if (s[key] === v) return; commit();
        // Swap the drawing but keep the piece where it is and the same width.
        const wasLevel = slot === 'controller' && isLevel(s), before = bbox(s, slot, Ed.N); s[key] = v; const L = s.L[slot]; if (wasLevel) L.r = Math.round(levelR(s) * 100) / 100;
        if (before) { const after = bbox(s, slot, Ed.N); if (after && after.w > 0) L.s = Math.max(5, Math.min(400, L.s * before.w / after.w)); const a2 = bbox(s, slot, Ed.N); if (a2) moveBy(s, slot, before.cx - a2.cx, before.cy - a2.cy, Ed.N); }
        if (!L.on) L.on = true; Ed.tgt = slot; toast((slot === 'controller' ? 'Controller' : 'Ace card') + ': ' + (v === 'new' ? 'new drawing.' : 'original drawing.')); return refresh(); }
      if (b.dataset.tg) { Ed.tgt = b.dataset.tg; syncUI(pane); overlay(pane); return; }
      if (b.id === 'aiundo' && Ed.undo.length) { Ed.redo.push(JSON.stringify(s)); Ed.st = fix(JSON.parse(Ed.undo.pop())); return refresh(); }
      if (b.id === 'airedo' && Ed.redo.length) { Ed.undo.push(JSON.stringify(s)); Ed.st = fix(JSON.parse(Ed.redo.pop())); return refresh(); }
      if (b.dataset.al) { commit(); align(b.dataset.al); return ch(); }
      if (b.dataset.fit) { commit(); fit(+b.dataset.fit); return ch(); }
      if (b.dataset.nd) { commit(); const [x, y] = b.dataset.nd.split(',').map(Number), step = e.shiftKey ? 20 : 4; moveBy(s, Ed.tgt, x * step, y * step, Ed.N); return ch(); }
      if (b.dataset.bgm) { commit(); s.bg.mode = b.dataset.bgm; if (b.dataset.bgm === 'image' && !s.bg.img) toast('Choose a background picture below.'); return refresh(); }
      if (b.dataset.gi != null) { Ed.gsel = +b.dataset.gi; return refresh(); }
      if (b.dataset.gop) { commit(); const st2 = s.bg.stops; if (!['linear', 'radial'].includes(s.bg.mode)) s.bg.mode = 'linear';
        if (b.dataset.gop === 'del' && st2.length > 2) { st2.splice(Ed.gsel, 1); Ed.gsel = Math.max(0, Ed.gsel - 1); }
        if (b.dataset.gop === 'add') { const a = sorted(st2); let gap = -1, at2 = 50; for (let i = 0; i < a.length - 1; i++) if (a[i + 1][1] - a[i][1] > gap) { gap = a[i + 1][1] - a[i][1]; at2 = (a[i][1] + a[i + 1][1]) / 2; } st2.push([colorAt(st2, at2), Math.round(at2)]); Ed.gsel = st2.length - 1; }
        if (b.dataset.gop === 'even') { st2.sort((x, y) => x[1] - y[1]); st2.forEach((x, i) => x[1] = Math.round(i / (st2.length - 1) * 100)); }
        if (b.dataset.gop === 'rev') st2.forEach(x => x[1] = 100 - x[1]);
        if (b.dataset.gop === 'site') { try { const g = GradEd.current(GradEd.skin(), 'grad'); if (g) { s.bg.stops = g.stops.map(([c, p]) => [c, p]); s.bg.angle = g.angle; Ed.gsel = 0; } } catch (er) {} }
        return refresh(); }
      if (b.dataset.pre) { commit(); const p = PRESETS[b.dataset.pre]; s.bg.stops = preStops(b.dataset.pre); Ed.gsel = 0; s.bg.glowColor = p.glow; if (!['linear', 'radial'].includes(s.bg.mode)) s.bg.mode = 'linear'; return refresh(); }
      if (b.dataset.dl) { b.disabled = true; try { const n = +LS.get('iconSz', 1024), nm = 'davids-game-world-icon';
          if (b.dataset.dl === 'png') saveBlob(`${nm}-${n}.png`, await png(s, n));
          if (b.dataset.dl === 'tpng') saveBlob(`${nm}-${n}-transparent.png`, await png(s, n, { transparent: true }));
          if (b.dataset.dl === 'jpg') { const c = await render(s, n); saveBlob(`${nm}-${n}.jpg`, await blobOf(c, 'image/jpeg', .95)); }
          if (b.dataset.dl === 'svg') saveBlob(nm + '.svg', new Blob([svgFile(s)], { type: 'image/svg+xml' }));
          if (b.dataset.dl === 'ico') saveBlob('favicon.ico', await ico(s));
          if (b.dataset.dl === 'pack') saveBlob(nm + '-pack.zip', await pack(s));
          if (b.dataset.dl === 'json') saveBlob(nm + '-settings.json', new Blob([JSON.stringify(s, null, 1)], { type: 'application/json' })); } catch (er) { toast(er.message); } b.disabled = false; return; }
      const op = b.dataset.op; if (!op) return;
      if (op === 'ctlc') { commit(); s.L.controller.on = true; for (let i = 0; i < 3; i++) { const b2 = bbox(s, 'controller', Ed.N); moveBy(s, 'g', Ed.N / 2 - b2.cx, Ed.N / 2 - b2.cy, Ed.N); } toast('The controller is now in the exact centre of the icon; the other pieces moved with it.'); return refresh(); }
      if (op === 'level') { commit(); s.L.controller.r = Math.round(levelR(s) * 100) / 100; s.L.controller.on = true; Ed.tgt = 'controller'; toast('Controller levelled: its top and bottom are now horizontal.'); return refresh(); }
      if (op === 'spread') { commit(); spread(); return ch(); }
      if (op === 'r0') { commit(); tgtObj().r = 0; return ch(); }
      if (op === 'treset') { commit(); if (Ed.tgt === 'g') Ed.st.g = DEF().g; else Ed.st.L[Ed.tgt] = { ...L0(), on: Ed.tgt === 'custom' ? !!s.img : true }; return ch(); }
      if (op === 'front' || op === 'back') { if (Ed.tgt === 'g') return toast('Pick one part first.'); commit(); s.order = s.order.filter(k => k !== Ed.tgt); op === 'front' ? s.order.push(Ed.tgt) : s.order.unshift(Ed.tgt); toast(op === 'front' ? 'Brought to the front.' : 'Sent to the back.'); return ch(); }
      if (op === 'rmimg') { commit(); s.img = null; s.L.custom.on = false; if (Ed.tgt === 'custom') Ed.tgt = 'g'; return refresh(); }
      if (op === 'reset') { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Press again to start over'; return; } commit(); Ed.st = DEF(); Ed.tgt = 'g'; return refresh(); }
      if (op === 'apply') { b.disabled = true; try { await Config.save({ appIcon: null }); await Config.save({ appIcon: clone(s) }); appliedKey = ''; await applySite(); liveKey = ''; liveIcon(pane); toast(s.apply.header ? 'Applied. Your icon is now in the top bar and is the home-screen and tab icon.' : 'Applied. Your icon is now the home-screen and tab icon (the tab icon shows outside Claude).'); } catch (er) { toast(er.message || 'Could not save.'); } b.disabled = false; return; }
      if (op === 'revert') { await Config.save({ appIcon: null }); appliedKey = ''; await applySite(); toast('Back to the published icon files.'); return refresh(); } }); }
    // Drag to move, wheel to resize, double-click to pick a part, keys to nudge.
    const toCanvas = (ev) => { const r = cv.getBoundingClientRect(); return { x: (ev.clientX - r.left) / r.width * Ed.N, y: (ev.clientY - r.top) / r.height * Ed.N, k: Ed.N / r.width }; };
    let drag = null, pts = new Map(), pinch = null;
    cv.addEventListener('pointerdown', ev => { cv.focus(); cv.setPointerCapture(ev.pointerId); pts.set(ev.pointerId, ev); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), s: tgtObj().s }; drag = null; return; } commit(); drag = toCanvas(ev); });
    cv.addEventListener('pointermove', ev => { if (pts.has(ev.pointerId)) pts.set(ev.pointerId, ev);
      if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; tgtObj().s = Math.max(5, Math.min(400, pinch.s * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pinch.d)); return ch(); }
      if (!drag) return; const p = toCanvas(ev); moveBy(Ed.st, Ed.tgt, p.x - drag.x, p.y - drag.y, Ed.N); drag = p;
      const bb = bbox(Ed.st, Ed.tgt, Ed.N), sn = Ed.N * .012; Ed.snapped = { x: false, y: false }; if (bb && !ev.altKey) { if (Math.abs(bb.cx - Ed.N / 2) < sn) { moveBy(Ed.st, Ed.tgt, Ed.N / 2 - bb.cx, 0, Ed.N); Ed.snapped.x = true; } if (Math.abs(bb.cy - Ed.N / 2) < sn) { moveBy(Ed.st, Ed.tgt, 0, Ed.N / 2 - bb.cy, Ed.N); Ed.snapped.y = true; } } ch(); });
    const up = ev => { pts.delete(ev.pointerId); if (pts.size < 2) pinch = null; drag = null; Ed.snapped = { x: false, y: false }; overlay(pane); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', ev => { ev.preventDefault(); const o = tgtObj(); if (ev.shiftKey) o.r = ((o.r + (ev.deltaY > 0 ? 3 : -3) + 540) % 360) - 180; else o.s = Math.max(5, Math.min(400, o.s * (ev.deltaY > 0 ? .96 : 1.04))); ch(); }, { passive: false });
    cv.addEventListener('dblclick', ev => { const p = toCanvas(ev); const hit = Ed.st.order.slice().reverse().find(k => { if (!Ed.st.L[k].on || !live(Ed.st, k)) return false; const b = bbox(Ed.st, k, Ed.N); return b && p.x >= b.x0 && p.x <= b.x1 && p.y >= b.y0 && p.y <= b.y1; }); Ed.tgt = hit || 'g'; syncUI(pane); overlay(pane); });
    cv.addEventListener('keydown', ev => { const o = tgtObj(), step = ev.shiftKey ? 20 : 4, map = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z') { ev.preventDefault(); pane.querySelector(ev.shiftKey ? '#airedo' : '#aiundo').click(); return; }
      if (map[ev.key]) { ev.preventDefault(); commit(); moveBy(Ed.st, Ed.tgt, map[ev.key][0] * step, map[ev.key][1] * step, Ed.N); return ch(); }
      if (ev.key === '+' || ev.key === '=') { commit(); o.s = Math.min(400, o.s * 1.04); return ch(); } if (ev.key === '-') { commit(); o.s = Math.max(5, o.s / 1.04); return ch(); }
      if (ev.key === '[' || ev.key === ']') { commit(); o.r += ev.key === ']' ? 5 : -5; return ch(); } if (ev.key.toLowerCase() === 'c') { commit(); align('cc'); return ch(); } }); }
  return { SETS, zip, render, applySite, mount, svgFile, pack, ico, fix, DEF, PRESETS, bbox, Ed, align, fit };
})();
DEV_TABS.push(['appicon', 'App icon']);
{ const d0 = VIEWS.developer.render; VIEWS.developer.render = function (el, tab) { d0.call(this, el, tab); if (tab !== 'appicon' || !Dev.allowed()) return; const pane = el.querySelector('.apane'); if (!pane || pane.querySelector('.aied')) return; AppIcon.mount(pane); }; }
{ const dv = VIEWS.developer; const up = dv.update; dv.update = function (el, tab) { if (tab === 'appicon' && document.querySelector('.aied')) return; return up ? up.call(this, el, tab) : this.render(el, tab); }; }
// The design every visitor starts with (they can still pick their own in Settings). Saved site-wide.
// Re-apply only when the site-wide choice itself changes (never on a timer), so nothing flashes.
{ let want = null; setInterval(() => { try { if (LS.get('skin', '')) return; const w = Skin.cur(); if (want === null) { want = w; return; } if (w !== want) { want = w; Skin.apply(w); } } catch (e) {} }, 3000); }
{ const d0 = VIEWS.developer.render; VIEWS.developer.render = function (el, tab) { d0.call(this, el, tab); if (tab !== 'site' || !Dev.allowed()) return; const pane = el.querySelector('.apane'), lp = pane && pane.querySelector('.lookpane'); if (!lp || lp.querySelector('#defskin')) return; const cur = String((Config.get().look || {}).skin || '5');
    lp.querySelector('h2').insertAdjacentHTML('afterend', `<label class="fld inline">Design everyone starts with <select id="defskin">${SKINS.map(([v, n]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>Option ${v} · ${esc(n)}</option>`).join('')}</select></label><p class="small muted">Visitors see this design unless they choose another one in Settings.</p>`);
    lp.querySelector('#defskin').onchange = async e => { await Config.save({ look: { skin: e.target.value } }); LS.set('skin', ''); Skin.apply(e.target.value); toast('Saved. Everyone now starts with option ' + e.target.value + '.'); try { render(true); } catch (er) {} }; }; }
