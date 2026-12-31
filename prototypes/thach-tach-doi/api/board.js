// PROTOTYPE - NOT FOR PRODUCTION
// Question: Bỏ máu me rồi thì cắt và xếp có còn vui không?
// Date: 2026-12-31
// The shared daily board on Vercel, kept in an Upstash Redis store connected to the project.
//   GET  api/board?day=YYYY-MM-DD&id=<player id>   { rows: [{ id, name, ms, hints, at }] }, fastest first
//   POST api/board { day, key, name, ms, hints }   the first result of a player for a day stands
// A player is a random key kept in their browser; only its hash is stored or sent out. Times are
// sent by the browser and cannot be proved, so this keeps out nonsense and floods, not cheats.
'use strict';
const { createHash } = require('crypto');
const DAY = /^\d{4}-\d{2}-\d{2}$/, KEY = /^[0-9a-f]{32}$/, ID = /^[0-9a-f]{16}$/;
const TOP = 50, POSTS_AN_HOUR = 20, KEEP = 400 * 86400;
const hash = (s, n) => createHash('sha256').update(s).digest('hex').slice(0, n);

/** Runs Redis commands as one transaction and returns their results. */
async function redis(commands) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw Object.assign(new Error('no store'), { status: 503 });
  const r = await fetch(url + '/multi-exec', { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: JSON.stringify(commands), signal: AbortSignal.timeout(8000) });
  const out = await r.json();
  if (!r.ok || !Array.isArray(out) || out.some(o => o.error)) throw new Error('store failed: ' + r.status);
  return out.map(o => o.result);
}
/** A day people can be playing now, in any time zone. */
const open = day => DAY.test(day) && Math.abs(Date.parse(day) - Date.parse(new Date().toISOString().slice(0, 10))) <= 86400000;
/** A name to show: one line, no control or direction marks, at most 16 letters. */
const tidy = s => Array.from(String(s || '').normalize('NFC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu, '').replace(/\s+/g, ' ').trim()).slice(0, 16).join('');
const row = s => { try { return JSON.parse(s); } catch (_) { return null; } };

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const { day, id } = req.query;
      if (!DAY.test(day || '')) return res.status(400).json({ error: 'day' });
      const [ids] = await redis([['ZRANGE', 'rank:' + day, 0, TOP - 1]]);
      if (ID.test(id || '') && !ids.includes(id)) ids.push(id);
      if (!ids.length) return res.status(200).json({ rows: [] });
      const [found] = await redis([['HMGET', 'day:' + day, ...ids]]);
      return res.status(200).json({ rows: found.map((s, i) => s && { id: ids[i], ...row(s) }).filter(r => r && r.ms) });
    }
    if (req.method === 'POST') {
      const b = req.body || {}, name = tidy(b.name);
      if (!open(String(b.day)) || !KEY.test(b.key || '') || !name || !Number.isInteger(b.ms) || b.ms < 2000 || b.ms >= 36e6 || !Number.isInteger(b.hints) || b.hints < 0 || b.hints >= 1000) return res.status(400).json({ error: 'result' });
      const hour = new Date().toISOString().slice(0, 13), from = `posts:${hour}:${hash(hour + (req.headers['x-real-ip'] || ''), 16)}`;
      const [posts] = await redis([['INCR', from], ['EXPIRE', from, 3600]]);
      if (posts > POSTS_AN_HOUR) return res.status(429).json({ error: 'slow down' });
      const id = hash(b.key, 16), rank = 'rank:' + b.day, day = 'day:' + b.day;
      await redis([['HSETNX', day, id, JSON.stringify({ name, ms: b.ms, hints: b.hints, at: Date.now() })], ['ZADD', rank, 'NX', b.ms, id], ['EXPIRE', day, KEEP], ['EXPIRE', rank, KEEP]]);
      return res.status(200).json({ id });
    }
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'method' });
  } catch (e) {
    if (!e.status) console.error(e.message);
    return res.status(e.status || 502).json({ error: 'store' });
  }
};
