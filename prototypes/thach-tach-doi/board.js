// PROTOTYPE - NOT FOR PRODUCTION
// Question: Bỏ máu me rồi thì cắt và xếp có còn vui không?
// Date: 2026-12-31
// The daily results: this browser's own, and the shared board when the page is opened from its
// claude.ai link. One shared document a player, daily/<player id> = { days: { <day>: { ms, hints,
// at } } }: access rules let each player write only their own. On a web host the shared board is api/board.js, and the player types a name.
// Opened as a file, only the first part works.
(function (root) {
'use strict';
const KEY = 'thach-tach-doi-ngay', DAY = /^\d{4}-\d{2}-\d{2}$/;
const good = r => r && Number.isFinite(r.ms) && r.ms > 0 && r.ms < 36e6 && Number.isInteger(r.hints) && r.hints >= 0 && r.hints < 1000 && Number.isFinite(r.at);
const clean = days => Object.fromEntries(Object.entries(days && typeof days === 'object' ? days : {}).filter(([d, r]) => DAY.test(d) && good(r)));
let local = { results: {}, open: null, key: '', name: '' };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) local = { results: clean(s.results), open: s.open || null, key: /^[0-9a-f]{32}$/.test(s.key) ? s.key : '', name: String(s.name || '') }; } catch (_) { /* a blocked storage: this visit only */ }
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(local)); } catch (_) { /* play goes on unsaved */ } };

let db = null, user = null, me = null;
const web = !(root.claude && root.claude.use) && /^https?:$/.test(root.location.protocol);
const board = {
  /** wait: not answered yet. on: live. off: no shared board here. lost: it could not be reached. */
  status: web || (root.claude && root.claude.use) ? 'wait' : 'off',
  players: [], busy: false, note: '',
  /** This player's result for a day, from here or from another device, or null. */
  mine(day) { return board.myDays()[day] || null; },
  myDays() { const p = board.players.find(q => q.id === me); return { ...local.results, ...(p ? p.days : {}) }; },
  posted(day) { const p = board.players.find(q => q.id === me); return !!(p && p.days[day]); },
  /** A day's rows, fastest first; the earlier finish wins a tie. */
  day(day) {
    const rows = board.players.filter(p => p.days[day]).map(p => ({ name: p.id === me ? `${p.name || 'Bạn'} (bạn)` : p.name || 'Bạn chơi', me: p.id === me, ...p.days[day] }));
    if (local.results[day] && !board.posted(day)) rows.push({ name: board.status === 'on' ? 'Bạn (chưa ghi bảng)' : 'Bạn', me: true, ...local.results[day] });
    return rows.sort((a, b) => a.ms - b.ms || a.at - b.at);
  },
  /** Can a result for this day still go on the board? The web host takes only days being played now. */
  takes(day) { return board.status === 'on' && (!web || (!!read[day] && Math.abs(Date.parse(day) - Date.parse(new Date().toISOString().slice(0, 10))) <= 86400000)); },
  /** Asks the web host for a day's rows, at most every 20 seconds; the claude.ai board is live by itself. */
  load(day) { if (web && board.status !== 'off' && !(performance.now() - (asked[day] ?? -1e9) < 20000)) { asked[day] = performance.now(); fetchDay(day).catch(() => { if (board.status === 'wait') board.status = 'lost'; }); } },
  /** The unfinished run of a day: its time and hints survive a reload, so leaving never wins time. */
  open(day) { return local.open && local.open.day === day && Number.isFinite(local.open.ms) ? local.open : { day, ms: 0, hints: 0 }; },
  keepOpen(day, ms, hints) { local.open = { day, ms, hints }; keep(); },
  finish(day, ms, hints) { if (!board.mine(day)) local.results[day] = { ms, hints, at: Date.now() }; local.open = null; keep(); },
  /** Puts this browser's result for a day on the shared board. The first one stands. */
  async post(day) {
    if (web) return postWeb(day);
    if (board.busy || !db || !me || !local.results[day]) return;
    board.busy = true; board.note = '';
    const write = async () => {
      const ref = db.doc('daily/' + me), snap = await ref.get();
      if (snap.exists && clean(snap.data().days)[day]) return;
      const days = { [day]: local.results[day] };
      await (snap.exists ? ref.update({ days }) : ref.set({ days }));
    };
    try { try { await write(); } catch (e) { if (e.code !== 'unavailable') throw e; await new Promise(r => setTimeout(r, 500 + Math.random() * 500)); await write(); } } // a retry's wait, not play
    catch (e) { board.note = e.code === 'invalid_argument' ? 'Bạn chỉ có quyền xem, chưa ghi được' : 'Chưa ghi được, thử lại sau nhé'; }
    board.busy = false;
  },
};
// ---- The web host's board: api/board.js ----
const asked = {}, read = {};
const hex = b => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, '0')).join('');
/** This browser's key is its right to write; the board only ever sees the hash as the player's id. */
async function whoami() { if (!local.key) { local.key = hex(crypto.getRandomValues(new Uint8Array(16))); keep(); } me = me || hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(local.key))).slice(0, 16); }
async function fetchDay(day) {
  await whoami();
  const r = await fetch(`api/board?day=${day}&id=${me}`, { signal: AbortSignal.timeout(10000) });
  if (r.status === 404 || r.status === 503) { board.status = 'off'; return; } // no shared board on this host
  if (!r.ok) throw new Error('board ' + r.status);
  const { rows } = await r.json(), players = board.players.map(p => { const days = { ...p.days }; delete days[day]; return { ...p, days }; });
  for (const x of rows) {
    if (!good(x)) continue;
    let p = players.find(q => q.id === x.id); if (!p) players.push(p = { id: x.id, days: {} });
    p.name = String(x.name || '').slice(0, 24); p.days[day] = { ms: x.ms, hints: x.hints, at: x.at };
  }
  board.players = players; read[day] = true; board.status = 'on';
}
/** A small form over the game: the name to show, or null when the player backs out. */
function askName() {
  return new Promise(done => {
    const back = document.createElement('div'); back.className = 'ask';
    back.innerHTML = '<form><label for="who">Tên hiện trên bảng</label><input id="who" maxlength="16" autocomplete="nickname" required><p>Ai mở bảng cũng thấy tên này và thời gian của bạn. Nên dùng biệt danh.</p><div><button type="button">Thôi</button><button>Ghi lên bảng</button></div></form>';
    const form = back.firstChild, input = form.querySelector('input'), end = v => { back.remove(); done(v); };
    for (const k of ['keydown', 'keyup']) back.addEventListener(k, e => { e.stopPropagation(); if (k === 'keydown' && e.key === 'Escape') end(null); });
    form.querySelector('button').onclick = () => end(null);
    form.onsubmit = e => { e.preventDefault(); const v = input.value.trim(); if (v) end(v); };
    input.value = local.name; document.body.append(back); input.focus();
  });
}
async function postWeb(day) {
  const mine = local.results[day]; if (board.busy || !mine) return;
  board.busy = true; board.note = '';
  try {
    const name = await askName();
    if (name) {
      local.name = name; keep(); await whoami();
      const r = await fetch('api/board', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ day, key: local.key, name, ms: mine.ms, hints: mine.hints }), signal: AbortSignal.timeout(10000) });
      if (!r.ok) throw Object.assign(new Error('post'), { status: r.status });
      asked[day] = performance.now(); await fetchDay(day);
    }
  } catch (e) { board.note = e.status === 429 ? 'Ghi hơi nhiều lần rồi, một lát nữa thử lại nhé' : 'Chưa ghi được, thử lại sau nhé'; }
  board.busy = false;
}

async function connect() {
  const slow = setTimeout(() => { if (board.status === 'wait') board.status = 'lost'; }, 10000);
  db = await root.claude.use('db'); user = await root.claude.use('user');
  if (!db || !user) { clearTimeout(slow); board.status = 'off'; return; }
  me = await user.id();
  db.collection('daily').onSnapshot(async snap => {
    const found = snap.docs.map(d => ({ id: d.id, days: clean(d.data().days) }));
    const names = await user.profiles(found.map(p => p.id));
    board.players = found.map(p => ({ ...p, name: String((names[p.id] && names[p.id].name) || '').slice(0, 24) }));
    if (!snap.metadata.fromCache) { clearTimeout(slow); board.status = 'on'; }
  }, () => { clearTimeout(slow); board.status = 'lost'; });
}
if (board.status === 'wait' && !web) connect().catch(() => { board.status = 'lost'; });
root.Board = board;
})(window);
