// PROTOTYPE - NOT FOR PRODUCTION
// Question: Bỏ máu me rồi thì cắt và xếp có còn vui không?
// Date: 2026-12-31
// Every figure, drawn in code: the jellies and their faces, the kitchen table, the enamel tray,
// the nap basket, the knife and the icons. Nothing here changes the game's state.
(function (root) {
'use strict';
// Fruit jellies: body, its light inside, its rim, and the coloured light it throws on the table.
const JELLY = [
  { name: 'Dâu', body: '#f0536b', light: '#ff9aa6', rim: '#b92f4b', ink: '#5a1326' },
  { name: 'Xoài', body: '#f9b22e', light: '#ffe08a', rim: '#c97d10', ink: '#5b3405' },
  { name: 'Kiwi', body: '#7cc043', light: '#c3ec8b', rim: '#4b8a24', ink: '#21420f' },
  { name: 'Việt quất', body: '#5a7be0', light: '#a5bdff', rim: '#3450a8', ink: '#16235a' },
  { name: 'Nho', body: '#a266d3', light: '#d9b0f7', rim: '#6f3aa0', ink: '#371257' },
  { name: 'Cam', body: '#f7813a', light: '#ffc08c', rim: '#bf5214', ink: '#57230a' },
  { name: 'Bạc hà', body: '#3dbfa8', light: '#9df0dd', rim: '#1d8573', ink: '#0b3f37' },
  { name: 'Đào', body: '#f78fb3', light: '#ffd0e0', rim: '#c4557f', ink: '#5e1c39' },
  { name: 'Vải', body: '#efe3dc', light: '#ffffff', rim: '#b89a90', ink: '#57403a' },
  { name: 'Dừa xanh', body: '#4db3e6', light: '#b0e6ff', rim: '#2179a8', ink: '#0d3c57' },
  { name: 'Chanh', body: '#d6d534', light: '#f8f6a4', rim: '#99971a', ink: '#434207' },
  { name: 'Ca cao', body: '#a9714b', light: '#dcae8a', rim: '#6f4425', ink: '#33190a' },
];

/** Corner points of a shape's outline, one loop, clockwise. */
const outlines = new Map();
function outline(cells) {
  const key = cells.join(' ');
  if (outlines.has(key)) return outlines.get(key);
  const has = new Set(cells.map(String)), edges = new Map();
  const add = (a, b) => { const k = String(a); if (!edges.has(k)) edges.set(k, []); edges.get(k).push(b); };
  for (const [x, y] of cells) {
    if (!has.has(String([x, y - 1]))) add([x, y], [x + 1, y]);
    if (!has.has(String([x + 1, y]))) add([x + 1, y], [x + 1, y + 1]);
    if (!has.has(String([x, y + 1]))) add([x + 1, y + 1], [x, y + 1]);
    if (!has.has(String([x - 1, y]))) add([x, y + 1], [x, y]);
  }
  const start = cells[0], pts = [start];
  let at = start, dir = [1, 0];
  for (let guard = 0; guard < 200; guard++) {
    const outs = edges.get(String(at));
    // Where two cells touch by a corner, turn right: it stays on the same cell.
    const right = [-dir[1], dir[0]];
    let i = outs.findIndex(q => q[0] - at[0] === right[0] && q[1] - at[1] === right[1]);
    if (i < 0) i = 0;
    const to = outs.splice(i, 1)[0], d = [to[0] - at[0], to[1] - at[1]];
    if (at !== start && (d[0] !== dir[0] || d[1] !== dir[1])) pts.push(at);
    dir = d; at = to;
    if (String(at) === String(start)) break;
  }
  outlines.set(key, pts);
  return pts;
}
/** Traces a shape with rounded corners; inset pulls the outline in. */
function trace(g, cells, u, inset, r) {
  const p = outline(cells), n = p.length, q = [];
  for (let i = 0; i < n; i++) {
    const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n];
    const n1 = [-Math.sign(b[1] - a[1]), Math.sign(b[0] - a[0])], n2 = [-Math.sign(c[1] - b[1]), Math.sign(c[0] - b[0])];
    q.push([b[0] * u + (n1[0] + n2[0]) * inset, b[1] * u + (n1[1] + n2[1]) * inset]);
  }
  g.beginPath();
  g.moveTo((q[n - 1][0] + q[0][0]) / 2, (q[n - 1][1] + q[0][1]) / 2);
  for (let i = 0; i < n; i++) g.arcTo(q[i][0], q[i][1], q[(i + 1) % n][0], q[(i + 1) % n][1], r);
  g.closePath();
}
/** The cell a face sits on: the most surrounded one nearest the middle. */
function faceCell(cells) {
  const mx = cells.reduce((s, c) => s + c[0], 0) / cells.length, my = cells.reduce((s, c) => s + c[1], 0) / cells.length;
  return cells.slice().sort((a, b) => Math.hypot(a[0] - mx, a[1] - my) - Math.hypot(b[0] - mx, b[1] - my))[0];
}
/** A face. style 0-5 is its owner's; mood: calm, happy, giggle, sleep, wow. look is where it peeks. */
function face(g, x, y, u, ink, style, mood, t, look) {
  g.save(); g.translate(x, y); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = ink; g.lineWidth = u * 0.06;
  const blink = (t * 0.9 + style * 1.7) % 4 < 0.13, gap = u * [0.2, 0.17, 0.23, 0.19, 0.21, 0.18][style], ey = -u * 0.06;
  const arc = (cx, cy, r, a, b) => { g.beginPath(); g.arc(cx, cy, r, a, b); g.stroke(); };
  for (const s of [-1, 1]) {
    if (mood === 'sleep' || (blink && mood === 'calm')) arc(s * gap, ey - u * 0.03, u * 0.08, 0.15 * Math.PI, 0.85 * Math.PI);
    else if (mood === 'giggle') arc(s * gap, ey + u * 0.05, u * 0.09, 1.15 * Math.PI, 1.85 * Math.PI);
    else {
      const r = u * [0.085, 0.1, 0.075, 0.09, 0.08, 0.095][style] * (mood === 'wow' ? 1.18 : 1);
      g.beginPath(); g.ellipse(s * gap + look[0] * u * 0.03, ey + look[1] * u * 0.03, r * (style === 2 ? 0.8 : 1), r * (style === 1 ? 0.92 : 1.15), 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(s * gap + look[0] * u * 0.05 - r * 0.3, ey - r * 0.4 + look[1] * u * 0.04, r * 0.36, 0, 7); g.fill(); g.fillStyle = ink;
      if (style === 3) arc(s * gap, ey - u * 0.12, u * 0.05, 1.25 * Math.PI, 1.75 * Math.PI);
    }
    if (style === 5) arc(s * gap, ey - u * 0.14, u * 0.07, 1.2 * Math.PI, 1.8 * Math.PI);
  }
  g.fillStyle = 'rgba(255,70,110,0.32)';
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (gap + u * 0.12), u * 0.1, u * 0.075, u * 0.045, 0, 0, 7); g.fill(); }
  g.fillStyle = ink;
  const my = u * 0.09;
  if (mood === 'happy' || mood === 'giggle' || mood === 'wow') {
    g.beginPath(); g.arc(0, my, u * (mood === 'wow' ? 0.1 : 0.12), 0, Math.PI); g.closePath(); g.fill();
    g.fillStyle = '#ff8c9c'; g.beginPath(); g.ellipse(0, my + u * 0.075, u * 0.055, u * 0.03, 0, 0, 7); g.fill();
  } else if (mood === 'sleep') { g.beginPath(); g.ellipse(0, my + u * 0.03, u * 0.035, u * (0.03 + 0.012 * Math.sin(t * 2)), 0, 0, 7); g.fill(); }
  else if (style === 4) { arc(-u * 0.045, my, u * 0.045, 0, Math.PI); arc(u * 0.045, my, u * 0.045, 0, Math.PI); }
  else if (style === 2) { g.beginPath(); g.moveTo(-u * 0.05, my + u * 0.03); g.quadraticCurveTo(u * 0.03, my + u * 0.07, u * 0.08, my); g.stroke(); }
  else arc(0, my - u * 0.03, u * 0.09, 0.15 * Math.PI, 0.85 * Math.PI);
  g.restore();
}
/** A jelly with its top left corner at x, y. o: { squash, mood, style, look, lift, t, alpha, glow } */
function jelly(g, cells, x, y, u, color, o = {}) {
  const c = JELLY[color % JELLY.length], t = o.t || 0, s = o.squash || 0, lift = o.lift || 0;
  const w = (Math.max(...cells.map(p => p[0])) + 1) * u, h = (Math.max(...cells.map(p => p[1])) + 1) * u, r = u * 0.26, inset = u * 0.035;
  g.save(); g.globalAlpha = o.alpha === undefined ? 1 : o.alpha;
  // The signature: morning light goes through the jelly and lands on the table in its colour.
  if (!o.flat) {
    const d = u * (0.13 + lift * 0.35);
    g.save(); g.translate(x + d, y + d * 1.1);
    g.fillStyle = 'rgba(60,28,10,0.26)'; trace(g, cells, u, inset, r); g.fill();
    g.translate(d * 0.7, d * 0.6); g.globalAlpha *= 0.34; g.fillStyle = c.light; trace(g, cells, u, inset + u * 0.07, r); g.fill();
    g.restore();
  }
  g.translate(x + w / 2, y + h / 2); g.scale(1 + s * 0.5, 1 - s * 0.5); g.translate(-w / 2, -h / 2);
  if (o.glow) { g.save(); g.lineWidth = u * 0.16; g.strokeStyle = `rgba(255,252,220,${0.55 + 0.4 * Math.sin(t * 6)})`; trace(g, cells, u, 0, r); g.stroke(); g.restore(); }
  g.fillStyle = c.rim; trace(g, cells, u, inset, r); g.fill();
  const body = g.createLinearGradient(0, 0, w * 0.35, h); body.addColorStop(0, c.light); body.addColorStop(0.45, c.body); body.addColorStop(1, c.body);
  g.save(); g.translate(0, -u * 0.035); trace(g, cells, u, inset + u * 0.035, r * 0.9); g.fillStyle = body; g.fill(); g.clip();
  const has = new Set(cells.map(String));
  // Soft creases show where the squares are.
  g.strokeStyle = c.rim; g.globalAlpha *= 0.3; g.lineWidth = Math.max(1, u * 0.025); g.beginPath();
  for (const [cx, cy] of cells) {
    if (has.has(String([cx + 1, cy]))) { g.moveTo((cx + 1) * u, (cy + 0.14) * u); g.lineTo((cx + 1) * u, (cy + 0.86) * u); }
    if (has.has(String([cx, cy + 1]))) { g.moveTo((cx + 0.14) * u, (cy + 1) * u); g.lineTo((cx + 0.86) * u, (cy + 1) * u); }
  }
  g.stroke(); g.globalAlpha = o.alpha === undefined ? 1 : o.alpha;
  // Light pooled low in the jelly, and bubbles caught in it.
  g.strokeStyle = c.light; g.globalAlpha *= 0.55; g.lineWidth = u * 0.07;
  for (const [cx, cy] of cells) if (!has.has(String([cx, cy + 1]))) { g.beginPath(); g.moveTo((cx + 0.2) * u, (cy + 0.86) * u); g.lineTo((cx + 0.8) * u, (cy + 0.86) * u); g.stroke(); }
  g.fillStyle = '#fff'; g.globalAlpha *= 0.7;
  cells.forEach(([cx, cy], i) => { const a = (i * 0.37 + color * 0.21) % 1; g.beginPath(); g.arc((cx + 0.2 + a * 0.6) * u, (cy + 0.72 - ((i * 0.53) % 1) * 0.45) * u, u * (0.025 + 0.02 * ((i * 0.71) % 1)), 0, 7); g.fill(); });
  g.restore(); g.globalAlpha = o.alpha === undefined ? 1 : o.alpha;
  // Gloss along the top edges.
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineCap = 'round'; g.lineWidth = u * 0.07;
  for (const [cx, cy] of cells) {
    if (has.has(String([cx, cy - 1])) || has.has(String([cx - 1, cy]))) continue;
    g.beginPath(); g.moveTo((cx + 0.17) * u, (cy + 0.36) * u); g.quadraticCurveTo((cx + 0.17) * u, (cy + 0.15) * u, (cx + 0.36) * u, (cy + 0.14) * u); g.stroke();
    g.beginPath(); g.moveTo((cx + 0.5) * u, (cy + 0.14) * u); g.lineTo((cx + 0.55) * u, (cy + 0.14) * u); g.stroke();
  }
  if (o.mood !== 'none') { const f = faceCell(cells); face(g, (f[0] + 0.5) * u, (f[1] + 0.52) * u, u * 1.08, c.ink, (o.style || 0) % 6, o.mood || 'calm', t, o.look || [0, 0]); }
  g.restore();
}

function round(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
/** The kitchen table in slanting morning light: drawn once. */
function table(W, H) {
  const cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2;
  const g = cv.getContext('2d'); g.scale(2, 2);
  let s = 7; const rnd = () => { s = (s * 48271) % 2147483647; return s / 2147483647; }; // paint only, never play
  const ph = H / 5;
  for (let i = 0; i < 5; i++) {
    g.fillStyle = ['#d59a63', '#cd905a', '#d8a06b', '#c98b56', '#d2975f'][i]; g.fillRect(0, i * ph, W, ph);
    for (let k = 0; k < 26; k++) {
      const y = (i + rnd()) * ph, x = rnd() * W - 200, len = 200 + rnd() * 700, b = (rnd() - 0.5) * 14;
      g.save(); g.beginPath(); g.rect(0, i * ph, W, ph); g.clip();
      g.strokeStyle = rnd() < 0.6 ? 'rgba(120,66,28,0.13)' : 'rgba(255,226,180,0.16)'; g.lineWidth = 0.8 + rnd() * 2;
      g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + len / 3, y + b, x + len * 0.66, y - b, x + len, y); g.stroke(); g.restore();
    }
    const kx = rnd() * W, ky = (i + 0.5) * ph;
    for (let r = 4; r > 0; r--) { g.strokeStyle = 'rgba(110,58,24,0.16)'; g.lineWidth = 2; g.beginPath(); g.ellipse(kx, ky, r * 9, r * 4, 0, 0, 7); g.stroke(); }
    g.fillStyle = 'rgba(80,40,16,0.4)'; g.fillRect(0, (i + 1) * ph - 2, W, 2); g.fillStyle = 'rgba(255,232,196,0.35)'; g.fillRect(0, i * ph, W, 1.5);
  }
  // Window light, with the shadow of the frame and of a branch.
  g.save(); g.transform(1, 0, -0.55, 1, 260, 0);
  for (const [x, w] of [[120, 250], [390, 250], [860, 210], [1090, 210]]) {
    const l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, 'rgba(255,240,190,0.42)'); l.addColorStop(1, 'rgba(255,232,180,0.12)');
    g.fillStyle = l; g.fillRect(x, 0, w, H * 0.46); g.fillRect(x, H * 0.49, w, H * 0.51);
  }
  g.restore();
  g.fillStyle = 'rgba(96,52,22,0.13)';
  for (let i = 0; i < 15; i++) { g.save(); g.translate(1010 + i * 21 - (i % 3) * 16, 30 + i * 8 + (i % 2) * 28); g.rotate(0.5 + (i % 4) * 0.5); g.beginPath(); g.moveTo(-26, 0); g.quadraticCurveTo(0, -14, 26, 0); g.quadraticCurveTo(0, 14, -26, 0); g.fill(); g.restore(); }
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H); v.addColorStop(0, 'rgba(90,40,10,0)'); v.addColorStop(1, 'rgba(90,40,10,0.32)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  return cv;
}
/** The enamel tray: white with a blue rim, two handles, a pressed square for each cell. */
function tray(g, x, y, n, u) {
  const w = n * u, p = 20;
  g.save(); g.fillStyle = 'rgba(60,28,10,0.3)'; round(g, x - p + 9, y - p + 13, w + p * 2, w + p * 2, 30); g.fill();
  for (const s of [0, 1]) { g.lineWidth = 9; g.strokeStyle = '#2f62a6'; const hx = s ? x + w + p - 2 : x - p + 2; g.beginPath(); g.arc(hx, y + w / 2, 21, s ? -Math.PI / 2 : Math.PI / 2, s ? Math.PI / 2 : Math.PI * 1.5); g.stroke(); }
  g.fillStyle = '#2f62a6'; round(g, x - p, y - p, w + p * 2, w + p * 2, 28); g.fill();
  const e = g.createLinearGradient(x, y, x + w, y + w); e.addColorStop(0, '#fbfaf4'); e.addColorStop(1, '#dfe5ea');
  g.fillStyle = e; round(g, x - p + 6, y - p + 6, w + p * 2 - 12, w + p * 2 - 12, 23); g.fill();
  for (let i = 0; i < n * n; i++) {
    const cx = x + (i % n) * u, cy = y + (i / n | 0) * u;
    g.fillStyle = '#b9c8d6'; round(g, cx + 3, cy + 3, u - 6, u - 6, u * 0.17); g.fill();
    g.fillStyle = '#d3dee8'; round(g, cx + 3, cy + 7, u - 6, u - 10, u * 0.17); g.fill();
  }
  g.fillStyle = 'rgba(255,255,255,0.85)'; round(g, x + 4, y - p + 9, w * 0.32, 4, 2); g.fill();
  // One chip in the enamel, as an old tray has.
  g.fillStyle = '#4a4f5c'; g.beginPath(); g.ellipse(x + w + p - 10, y + w + p - 34, 2.6, 5, 0.2, 0, 7); g.fill();
  g.restore();
}
/** The nap basket, centred on x, with its rim at y. open: 0 to 1, the blanket folded back. */
function basket(g, x, y, open, back) {
  g.save(); g.translate(x, y);
  if (back) {
    g.fillStyle = 'rgba(60,28,10,0.28)'; g.beginPath(); g.ellipse(10, 72, 118, 17, 0, 0, 7); g.fill();
    g.fillStyle = '#8a5527'; g.beginPath(); g.ellipse(0, 0, 112, 25, 0, 0, 7); g.fill();
    g.fillStyle = '#fdf6e6'; g.beginPath(); g.ellipse(0, 2, 98, 20, 0, 0, 7); g.fill();
    g.strokeStyle = '#e4d3b4'; g.lineWidth = 2; for (const k of [-46, 0, 46]) { g.beginPath(); g.arc(k, 14, 12, 1.2 * Math.PI, 1.8 * Math.PI); g.stroke(); }
    g.restore(); return;
  }
  const side = () => { g.beginPath(); g.moveTo(-112, 0); g.quadraticCurveTo(0, 50, 112, 0); g.lineTo(94, 60); g.quadraticCurveTo(0, 90, -94, 60); g.closePath(); };
  g.fillStyle = '#c98d4b'; side(); g.fill(); g.save(); g.clip();
  for (let r = 0; r < 7; r++) for (let k = -7; k < 8; k++) {
    g.fillStyle = (r + k) % 2 ? '#dba765' : '#b87a3a'; round(g, k * 17 - 8 + (r % 2) * 4, r * 13 + 4 - Math.abs(k) * 1.5, 16, 11, 5); g.fill();
  }
  g.restore(); g.strokeStyle = '#8a5527'; g.lineWidth = 3; side(); g.stroke();
  // A checked blanket: over the rim while shut, folded back when the tray is full.
  const d = 34 - open * 20;
  g.save(); g.beginPath(); g.moveTo(-104, 2 - (1 - open) * 14); g.quadraticCurveTo(0, 44 - (1 - open) * 70, 104, 2 - (1 - open) * 14); g.lineTo(96, d); g.quadraticCurveTo(0, d + 46, -96, d); g.closePath();
  g.fillStyle = '#fff3e4'; g.fill(); g.clip(); g.fillStyle = 'rgba(233,92,92,0.45)';
  for (let k = -6; k < 7; k++) g.fillRect(k * 22 - 5, -60, 10, 170); for (let k = -3; k < 6; k++) g.fillRect(-120, k * 20 - 4, 240, 9);
  g.restore(); g.restore();
}
/** The butter knife, round-tipped: a table knife, nothing sharp. */
function knife(g, x, y, s, angle) {
  g.save(); g.translate(x, y); g.rotate(angle); g.scale(s, s); g.lineJoin = 'round';
  g.fillStyle = '#e9f0f5'; g.strokeStyle = '#6b7f90'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-4, -8); g.lineTo(38, -9); g.quadraticCurveTo(56, -7, 54, 3); g.quadraticCurveTo(50, 10, 34, 8); g.lineTo(-4, 7); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(4, -4); g.lineTo(36, -5); g.stroke();
  g.fillStyle = '#e5574d'; g.strokeStyle = '#8f2a2c'; round(g, -44, -8, 42, 16, 8); g.fill(); g.stroke(); g.fillStyle = '#ffd9b8'; g.beginPath(); g.arc(-34, 0, 2.6, 0, 7); g.arc(-14, 0, 2.6, 0, 7); g.fill();
  g.restore();
}
/** Line icons for the buttons. */
function icon(g, kind, x, y, s, c, off) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = g.fillStyle = c; g.lineWidth = 3; g.lineCap = g.lineJoin = 'round'; g.beginPath();
  if (kind === 'bulb') { g.fillStyle = '#ffd34d'; g.arc(0, -3, 9, 0.75 * Math.PI, 2.25 * Math.PI); g.lineTo(4, 8); g.lineTo(-4, 8); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-3, 12.5); g.lineTo(3, 12.5); g.stroke(); }
  if (kind === 'undo') { g.moveTo(-9, -3); g.lineTo(3, -3); g.arc(3, 3, 6, -Math.PI / 2, Math.PI / 2); g.lineTo(-4, 9); g.moveTo(-4, -9); g.lineTo(-10, -3); g.lineTo(-4, 3); g.stroke(); }
  if (kind === 'again') { g.arc(0, 0, 9, -0.2 * Math.PI, 1.5 * Math.PI); g.moveTo(0, -14); g.lineTo(5, -9); g.lineTo(0, -4); g.stroke(); }
  if (kind === 'sound') { g.moveTo(-10, -4); g.lineTo(-5, -4); g.lineTo(1, -9); g.lineTo(1, 9); g.lineTo(-5, 4); g.lineTo(-10, 4); g.closePath(); g.fill(); g.beginPath(); if (off) { g.moveTo(6, -4); g.lineTo(13, 4); g.moveTo(13, -4); g.lineTo(6, 4); } else { g.arc(2, 0, 6, -0.9, 0.9); g.moveTo(9, -8); g.arc(2, 0, 11, -0.85, 0.85); } g.stroke(); }
  g.restore();
}
/** The pointing hand of the first lessons. */
function hand(g, x, y, press) {
  g.save(); g.translate(x, y); g.scale(1.25 - press * 0.12, 1.25 - press * 0.12); g.rotate(-0.25); g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = '#6d3b1f'; g.fillStyle = '#ffe2c4';
  g.beginPath(); g.moveTo(-5, 4); g.quadraticCurveTo(-5, -3, 0, -3); g.quadraticCurveTo(5, -3, 5, 4); g.lineTo(5, 17); g.lineTo(18, 20); g.quadraticCurveTo(25, 22, 23, 31); g.lineTo(20, 42); g.lineTo(0, 42); g.lineTo(-12, 27); g.quadraticCurveTo(-14, 20, -5, 24); g.closePath(); g.fill(); g.stroke(); g.restore();
}
function star(g, x, y, r, c, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * 0.48 : r, b = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(b) * q, Math.sin(b) * q); } g.closePath(); g.fill(); g.restore(); }

root.Art = { JELLY, jelly, trace, table, tray, basket, knife, icon, hand, star, round };
})(window);
