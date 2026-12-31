// PROTOTYPE - NOT FOR PRODUCTION
// Question: Bỏ máu me rồi thì cắt và xếp có còn vui không?
// Date: 2026-12-31
// The rules with no drawing: shapes, cuts, the solver, the level generator and the hint.
// A shape is a list of [x, y] cells, normalised: smallest x and y are 0, sorted by row.
(function (root) {
'use strict';

const sortCells = cells => cells.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
/** Moves a shape to 0,0. Returns { cells, x, y }: the shape and where it stood. */
function norm(cells) {
  const x = Math.min(...cells.map(c => c[0])), y = Math.min(...cells.map(c => c[1]));
  return { cells: sortCells(cells.map(c => [c[0] - x, c[1] - y])), x, y };
}
const keyOf = cells => cells.map(c => c[0] + ',' + c[1]).join(' ');
const size = cells => ({ w: Math.max(...cells.map(c => c[0])) + 1, h: Math.max(...cells.map(c => c[1])) + 1 });
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

/** Every legal cut: one straight stroke along a grid line that parts the shape in two.
 *  Each is { o: 'h'|'v', k, from, to, a, b }; a and b keep the parent's coordinates. */
const cutCache = new Map();
function cutsOf(cells) {
  const key = keyOf(cells);
  if (cutCache.has(key)) return cutCache.get(key);
  const has = new Set(cells.map(String)), { w, h } = size(cells), out = [];
  for (const o of ['h', 'v']) {
    const lines = o === 'h' ? h : w, span = o === 'h' ? w : h;
    const at = (k, i) => (o === 'h' ? [i, k] : [k, i]);
    for (let k = 1; k < lines; k++) {
      for (let i = 0; i < span; i++) {
        const joined = j => j < span && has.has(String(at(k - 1, j))) && has.has(String(at(k, j)));
        if (!joined(i)) continue;
        const from = i; while (joined(i)) i++;
        const to = i;
        // Flood one side without crossing the stroke; both sides must end up apart.
        const crosses = (p, q) => {
          const [m, n, r] = o === 'h' ? [p[1], q[1], p[0]] : [p[0], q[0], p[1]];
          return Math.max(m, n) === k && Math.min(m, n) === k - 1 && r >= from && r < to;
        };
        const seen = new Set([String(at(k - 1, from))]), todo = [at(k - 1, from)];
        while (todo.length) {
          const p = todo.pop();
          for (const d of DIRS) {
            const q = [p[0] + d[0], p[1] + d[1]], s = String(q);
            if (has.has(s) && !seen.has(s) && !crosses(p, q)) { seen.add(s); todo.push(q); }
          }
        }
        if (seen.size < cells.length) {
          out.push({ o, k, from, to, a: cells.filter(c => seen.has(String(c))), b: cells.filter(c => !seen.has(String(c))) });
        }
      }
    }
  }
  cutCache.set(key, out);
  return out;
}

/** Fits a shape with its corner at x, y on an n by n board. */
function fits(n, occ, cells, x, y) {
  for (const c of cells) {
    const cx = c[0] + x, cy = c[1] + y;
    if (cx < 0 || cy < 0 || cx >= n || cy >= n || occ[cy * n + cx]) return false;
  }
  return true;
}
function mark(n, occ, cells, x, y, v) { for (const c of cells) occ[(c[1] + y) * n + c[0] + x] = v; }

/** Exhaustive search for ways to fill every empty cell. items: { id, cells, whole }.
 *  The first empty cell must hold some piece's first cell, so each piece has one try a step.
 *  Returns { count, first, capped, nodes }; first is a list of { id, x, y, cut?, half? }. */
function solve(n, occ0, items, cuts, opt = {}) {
  const limit = opt.limit || 1, cap = opt.cap || 400000;
  const occ = Uint8Array.from(occ0), pool = items.map(i => ({ id: i.id, cells: i.cells, key: keyOf(i.cells), whole: i.whole }));
  const steps = [], res = { count: 0, first: null, capped: false, nodes: 0 };
  let empty = 0, area = 0;
  for (const v of occ) if (!v) empty++;
  for (const p of pool) area += p.cells.length;
  const stop = () => res.count >= limit || res.capped;
  function tryAt(at, cells, step, left) {
    const x = at % n - cells[0][0], y = (at / n | 0) - cells[0][1];
    if (!fits(n, occ, cells, x, y)) return;
    mark(n, occ, cells, x, y, 1); empty -= cells.length; area -= cells.length;
    steps.push({ ...step, x, y });
    rec(at + 1, left);
    steps.pop(); mark(n, occ, cells, x, y, 0); empty += cells.length; area += cells.length;
  }
  function rec(at, left) {
    if (++res.nodes > cap) { res.capped = true; return; }
    if (!empty) { res.count++; if (!res.first) res.first = steps.slice(); return; }
    if (area < empty) return;
    while (occ[at]) at++;
    const tried = new Set();
    for (let i = 0; i < pool.length && !stop(); i++) {
      const p = pool[i];
      if (p.used || tried.has(p.key)) continue;
      tried.add(p.key); p.used = true;
      tryAt(at, p.cells, { id: p.id }, left);
      p.used = false;
    }
    if (!left) return;
    for (let i = 0; i < pool.length && !stop(); i++) {
      const p = pool[i];
      if (p.used || !p.whole || tried.has('cut ' + p.key)) continue;
      tried.add('cut ' + p.key); p.used = true;
      cutsOf(p.cells).forEach((c, ci) => {
        for (const half of ['a', 'b']) {
          if (stop()) return;
          const mine = norm(c[half]).cells, other = half === 'a' ? 'b' : 'a', rest = norm(c[other]).cells;
          pool.push({ id: p.id + other, cells: rest, key: keyOf(rest), whole: false });
          tryAt(at, mine, { id: p.id + half, cut: ci, parent: p.id }, left - 1);
          pool.pop();
        }
      });
      p.used = false;
    }
  }
  rec(0, cuts);
  return res;
}

// ---- The generator: from the answer back to the puzzle -------------------------------------
const pick = (rng, list) => list[Math.floor(rng() * list.length)];
/** Grows a random connected shape of `want` cells from a start, over cells `free` allows. */
function grow(rng, start, want, free) {
  const cells = [start], has = new Set([String(start)]);
  while (cells.length < want) {
    const edge = [];
    for (const c of cells) for (const d of DIRS) {
      const q = [c[0] + d[0], c[1] + d[1]];
      if (!has.has(String(q)) && free(q)) edge.push(q);
    }
    if (!edge.length) break;
    const q = pick(rng, edge); has.add(String(q)); cells.push(q);
  }
  return cells;
}
/** Cuts the full tray into connected shapes of min to max cells, or null when it got stuck. */
function partition(rng, n, min, max) {
  const occ = new Uint8Array(n * n), out = [];
  for (let i = 0; i < n * n; i++) {
    if (occ[i]) continue;
    const want = min + Math.floor(rng() * (max - min + 1));
    const cells = grow(rng, [i % n, i / n | 0], want, q => q[0] >= 0 && q[1] >= 0 && q[0] < n && q[1] < n && !occ[q[1] * n + q[0]]);
    if (cells.length < min) return null;
    mark(n, occ, cells, 0, 0, 1); out.push(cells);
  }
  return out;
}
function hasHole(cells) {
  const has = new Set(cells.map(String)), { w, h } = size(cells);
  const out = grow(() => 0, [-1, -1], Infinity, q => q[0] >= -1 && q[1] >= -1 && q[0] <= w && q[1] <= h && !has.has(String(q)));
  return out.length + cells.length < (w + 2) * (h + 2);
}
/** Sticks an extra lump on a shape so that one legal cut gives the shape back. */
function fatten(rng, cells, maxExtra, maxSpan) {
  const has = new Set(cells.map(String));
  const edge = [];
  for (const c of cells) for (const d of DIRS) { const q = [c[0] + d[0], c[1] + d[1]]; if (!has.has(String(q))) edge.push(q); }
  const extra = grow(rng, pick(rng, edge), 1 + Math.floor(rng() * maxExtra), q => !has.has(String(q)));
  const whole = norm(cells.concat(extra)), { w, h } = size(whole.cells);
  if (w > maxSpan || h > maxSpan || hasHole(whole.cells)) return null;
  const want = keyOf(norm(cells).cells), cuts = cutsOf(whole.cells);
  // At least two places to cut, so where to cut is a choice.
  if (cuts.length < 2) return null;
  return cuts.some(c => keyOf(norm(c.a).cells) === want || keyOf(norm(c.b).cells) === want) ? whole.cells : null;
}
/** One level. spec: { n, cuts, decoys, min, max, maxSolutions }. The level is kept only when the
 *  solver proves it can be filled with spec.cuts cuts and cannot be with fewer. */
function generate(seed, spec) {
  let s = seed | 0;
  const rng = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const { n } = spec, none = new Uint8Array(n * n);
  for (let tries = 1; tries <= 600; tries++) {
    const parts = partition(rng, n, spec.min, spec.max);
    if (!parts || parts.length + spec.decoys + spec.cuts > 12) continue;
    const shapes = parts.map(p => norm(p).cells);
    if (shapes.some(hasHole)) continue;
    const order = shapes.map((_, i) => i).sort((a, b) => a - b);
    let ok = true;
    for (let c = 0; c < spec.cuts && ok; c++) {
      const i = order.splice(Math.floor(rng() * order.length), 1)[0];
      let fat = null;
      for (let k = 0; k < 12 && !fat; k++) fat = fatten(rng, shapes[i], 3, Math.min(5, n));
      if (fat) shapes[i] = fat; else ok = false;
    }
    if (!ok) continue;
    for (let d = 0; d < spec.decoys; d++) shapes.push(norm(grow(rng, [0, 0], 3 + Math.floor(rng() * 3), () => true)).cells);
    if (new Set(shapes.map(keyOf)).size < shapes.length - 1) continue; // little repetition
    for (let i = shapes.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [shapes[i], shapes[j]] = [shapes[j], shapes[i]]; }
    const items = shapes.map((cells, i) => ({ id: 'p' + i, cells, whole: true }));
    if (spec.cuts) {
      const fewer = solve(n, none, items, spec.cuts - 1, { cap: 60000 });
      if (fewer.count || fewer.capped) continue;
    }
    // Counting is only a difficulty knob: one answer found is the proof, so a capped count is kept.
    const all = solve(n, none, items, spec.cuts, { limit: spec.maxSolutions + 1, cap: 80000 });
    if (!all.count || all.count > spec.maxSolutions) continue;
    return { n, cuts: spec.cuts, items, solutions: all.count, tries, solution: all.first };
  }
  return null; // the caller takes a FALLBACK level
}

/** The next step from any state. items: { id, cells, whole, parent?, x, y } with x null when it
 *  is out of the tray; parent is the uncut item. Returns one of
 *  { do: 'place', id, x, y } { do: 'cut', id, cut, half, x, y } (that half then goes to x, y) { do: 'lift', id } { do: 'join', parent } or null. */
function hint(n, items, cuts) {
  const CAP = 1500000;
  const from = kept => {
    const occ = new Uint8Array(n * n), loose = [];
    for (const i of items) if (kept.includes(i)) mark(n, occ, i.cells, i.x, i.y, 1); else loose.push(i);
    for (let c = 0; c <= cuts; c++) { const r = solve(n, occ, loose, c, { cap: CAP }); if (r.count) return r.first; }
    return null;
  };
  const inTray = items.filter(i => i.x !== null);
  const go = steps => {
    const p = steps.find(s => s.cut === undefined && items.some(i => i.id === s.id));
    if (p) return { do: 'place', id: p.id, x: p.x, y: p.y };
    const c = steps.find(s => s.cut !== undefined);
    return { do: 'cut', id: c.parent, cut: c.cut, half: c.id.slice(-1), x: c.x, y: c.y };
  };
  let r = from(inTray);
  if (r) return go(r);
  const bare = inTray.length ? from([]) : null;
  if (!bare) { // a wrong cut: join the one that mends it, else any, and ask again
    const parents = [...new Map(items.filter(i => i.parent).map(i => [i.parent.id, i.parent])).values()];
    for (const p of parents) {
      const back = items.filter(i => !i.parent || i.parent.id !== p.id).concat(p);
      for (let c = 0; c <= cuts + 1; c++) if (solve(n, new Uint8Array(n * n), back, c, { cap: CAP }).count) return { do: 'join', parent: p.id };
    }
    return parents.length ? { do: 'join', parent: parents[0].id } : null;
  }
  for (const i of inTray) if (from(inTray.filter(j => j !== i))) return { do: 'lift', id: i.id };
  // No single piece mends it: lift one that the full answer puts elsewhere.
  const wrong = inTray.find(i => !bare.some(s => s.id === i.id && s.x === i.x && s.y === i.y));
  return { do: 'lift', id: (wrong || inTray[0]).id };
}

// ---- Hand-made levels: 1 and 2 teach; FALLBACK is there if the generator ever gives up -------
const art = rows => { // '#' cells to a shape
  const cells = []; rows.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#') cells.push([x, y]); }));
  return norm(cells).cells;
};
const level = (n, cuts, shapes) => ({ n, cuts, items: shapes.map((s, i) => ({ id: 'p' + i, cells: art(s), whole: true })) });
const HAND = [
  level(4, 0, [['##', '##', '#.'], ['.#.', '###'], ['##', '##', '.#'], ['.##.', '####'], ['##.', '.##']]),
  level(4, 1, [['##', '##', '.#'], ['.#', '.#', '.#', '.#', '##'], ['###', '#..'], ['.##', '##.'], ['#.', '##']]),
];
const FALLBACK = { 4: HAND[1] };

const api = { norm, keyOf, size, cutsOf, fits, mark, solve, generate, hint, HAND, FALLBACK };
if (typeof module !== 'undefined') module.exports = api; else root.Logic = api;
})(this);
