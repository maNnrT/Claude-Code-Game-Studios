// PROTOTYPE - NOT FOR PRODUCTION
// Question: Bỏ máu me rồi thì cắt và xếp có còn vui không?
// Date: 2026-12-31
// The daily results: this browser's own, and the shared board when the page is opened from its
// claude.ai link. One shared document a player, daily/<player id> = { days: { <day>: { ms, hints,
// at } } }: access rules let each player write only their own. Opened as a file, only the first part works.
(function (root) {
'use strict';
const KEY = 'thach-tach-doi-ngay', DAY = /^\d{4}-\d{2}-\d{2}$/;
const good = r => r && Number.isFinite(r.ms) && r.ms > 0 && r.ms < 36e6 && Number.isInteger(r.hints) && r.hints >= 0 && r.hints < 1000 && Number.isFinite(r.at);
const clean = days => Object.fromEntries(Object.entries(days && typeof days === 'object' ? days : {}).filter(([d, r]) => DAY.test(d) && good(r)));
let local = { results: {}, open: null };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) local = { results: clean(s.results), open: s.open || null }; } catch (_) { /* a blocked storage: this visit only */ }
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(local)); } catch (_) { /* play goes on unsaved */ } };

let db = null, user = null, me = null;
const board = {
  /** wait: not answered yet. on: live. off: no shared board here. lost: it could not be reached. */
  status: root.claude && root.claude.use ? 'wait' : 'off',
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
  /** The unfinished run of a day: its time and hints survive a reload, so leaving never wins time. */
  open(day) { return local.open && local.open.day === day && Number.isFinite(local.open.ms) ? local.open : { day, ms: 0, hints: 0 }; },
  keepOpen(day, ms, hints) { local.open = { day, ms, hints }; keep(); },
  finish(day, ms, hints) { if (!board.mine(day)) local.results[day] = { ms, hints, at: Date.now() }; local.open = null; keep(); },
  /** Puts this browser's result for a day on the shared board. The first one stands. */
  async post(day) {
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
if (board.status === 'wait') connect().catch(() => { board.status = 'lost'; });
root.Board = board;
})(window);
