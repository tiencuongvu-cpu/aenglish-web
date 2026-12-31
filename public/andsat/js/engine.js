/* AnDSAT engine: question lookup, test assembly, adaptive routing, scoring, saved progress. No page code here. */
(function (root) {
'use strict';
const MG = root.MathGen || require('./mathgen.js'), CT = root.Content || require('./content.js');
let RW = [], RI = {}; const cache = new Map();
const setRW = a => { RW = a; RI = Object.fromEntries(a.map(q => [q.id, q])); };
const setOf = q => q.id.split('.')[1];
const isMock = q => /^t\d/.test(setOf(q));
function get(id) {
  if (id[0] === 'r') return RI[id] || null;
  if (!cache.has(id)) { const [, t, s, spr] = id.split('.'); let q = null; try { q = MG.make(t, +s, !!spr); } catch (e) {} if (cache.size > 800) cache.clear(); cache.set(id, q); }
  return cache.get(id);
}
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return h >>> 0; };
const TB = {}; MG.templates.forEach(t => { (TB[t.skill] = TB[t.skill] || []).push(t); });
const ORDER = 'EMHX';
/* one math question id for a skill; tries to give a student-produced response when asked */
function mathId(tpl, seed, spr) { const id = `m.${tpl}.${seed}`; if (spr) { const q = MG.make(tpl, seed, true); if (q.type === 'spr') return id + '.s'; } return id; }
const PLAN = {
  1: { sk: ['LE1', 'LE1', 'LE2', 'LF', 'LF', 'SYS', 'SYS', 'INQ', 'EQV', 'EQV', 'NLE', 'NLE', 'NLF', 'NLF', 'NLF', 'P1', 'P2', 'P3', 'P4', 'G1', 'G2', 'G3'], d: 'EEEEEEEEMMMMMMMMMHHHHH' },
  E: { sk: ['LE1', 'LE2', 'LE2', 'LF', 'SYS', 'INQ', 'LF', 'EQV', 'EQV', 'NLE', 'NLE', 'NLE', 'NLF', 'NLF', 'NLF', 'P5', 'P6', 'P7', 'G1', 'G2', 'G3', 'G4'], d: 'EEEEEEEEEEMMMMMMMMMMHH' },
  H: { sk: ['LE1', 'LE2', 'LE2', 'LF', 'SYS', 'INQ', 'LF', 'EQV', 'EQV', 'NLE', 'NLE', 'NLE', 'NLF', 'NLF', 'NLF', 'P5', 'P6', 'P7', 'G1', 'G2', 'G3', 'G4'], d: 'MMMMMMMHHHHHHHHHHHXXXX' }
};
function buildMath(seed, which, used = new Set()) {
  const r = MG.kit(MG.rng(seed * 31 + ORDER.length + (which === 1 ? 1 : which === 'E' ? 2 : 3))), P = PLAN[which];
  const ps = MG.kit(MG.rng(seed * 77 + 5)).sh(['RAT', 'PCT', 'DAT1', 'DAT2', 'PRB', 'INFS', 'CLM']), gs = r.sh(['ARV', 'ANG', 'TRI', 'CIR']);
  const slots = r.sh(P.sk.map(s => s[0] === 'P' && s.length === 2 ? ps[+s[1] - 1] : s[0] === 'G' && s.length === 2 ? gs[+s[1] - 1] : s)), ds = P.d.split('');
  /* the skills with the fewest free templates choose first */
  const out = []; const want = r.sh(ds);
  slots.forEach((sk, i) => {
    const free = TB[sk].filter(t => !used.has(t.id)); const pool = free.length ? free : TB[sk]; const w = ORDER.indexOf(want[i]);
    const best = Math.min(...pool.map(t => Math.abs(ORDER.indexOf(t.d) - w) + (which !== 'H' && t.d === 'X' ? 3 : 0))); const t = r.p(pool.filter(t => Math.abs(ORDER.indexOf(t.d) - w) + (which !== 'H' && t.d === 'X' ? 3 : 0) === best)); used.add(t.id); out.push(t);
  });
  out.sort((a, b) => ORDER.indexOf(a.d) - ORDER.indexOf(b.d));
  const ids = out.map((t, i) => mathId(t.id, seed * 100 + i + (which === 1 ? 0 : 40), true)); const s = ids.map((id, i) => id.endsWith('.s') ? i : -1).filter(i => i >= 0); const keep = new Set(r.sh(s).slice(0, 6));
  return ids.map((id, i) => id.endsWith('.s') && !keep.has(i) ? id.slice(0, -2) : id);
}
const LIM = { R: 32 * 60, M: 35 * 60 };
const mod = (sec, title, qs, limit) => ({ sec, title, qs, limit, ans: {}, mark: {}, elim: {}, time: {}, left: limit });
const rwSet = s => RW.filter(q => setOf(q) === s).map(q => q.id);
const mocks = () => { const n = [...new Set(RW.filter(isMock).map(q => setOf(q).match(/^t\d+/)[0]))]; return n.filter(s => ['a', 'e', 'h'].every(x => RW.some(q => setOf(q) === s + x))).sort((a, b) => a.slice(1) - b.slice(1)); };
function start(kind, key) {
  const base = { kind, key, id: kind + '-' + key + '-' + Date.now().toString(36), began: Date.now(), mi: 0, qi: 0, practice: false, phase: 'intro' };
  if (kind === 'full') return { ...base, name: `Mock test ${key}`, mods: [mod('R', 'Reading and Writing, Module 1', rwSet('t' + key + 'a'), LIM.R)] };
  if (kind === 'rw') return { ...base, name: `Reading and Writing ${key}`, mods: [mod('R', 'Reading and Writing, Module 1', rwSet('t' + key + 'a'), LIM.R)] };
  if (kind === 'math') return { ...base, name: `Math test ${key}`, mods: [mod('M', 'Math, Module 1', buildMath(200 + +key, 1), LIM.M)] };
  throw new Error('kind');
}
const right = (q, a) => { if (!q || a === undefined || a === null || a === '') return false; if (q.type === 'spr') { const v = parseSpr(a); return v !== null && sprOk(q.ans, v, a); } return +a === q.ans; };
function parseSpr(s) { s = String(s).trim().replace(',', '.'); if (!/^-?(\d+\.?\d*|\.\d+)(\/(\d+\.?\d*|\.\d+))?$/.test(s)) return null; const [a, b] = s.split('/'); if (b !== undefined && +b === 0) return null; return b === undefined ? +a : +a / +b; }
/* exact, or a decimal that fills the box: truncated or rounded at the last digit that fits */
function sprOk(ans, v, raw) { if (Math.abs(v - ans) < 1e-9) return true; raw = String(raw).trim().replace(',', '.'); if (raw.includes('/') || !raw.includes('.')) return false; const body = raw.replace('-', ''); if (body.replace(/^0(?=\.)/, '').length < 5 && !(body[0] === '0' && body.length >= 5)) return false; const d = body.split('.')[1].length, k = 10 ** d; return Math.abs(v - Math.round(ans * k) / k) < 1e-9 || Math.abs(v - Math.trunc(ans * k) / k) < 1e-9; }
const sprErr = s => { s = String(s).trim(); if (!s) return ''; if (/[^\d./-]/.test(s.replace(',', '.'))) return 'Chỉ nhập số, dấu trừ, dấu chấm và dấu /'; if (s.replace('-', '').length > 5) return 'Tối đa 5 ký tự (6 nếu là số âm)'; return parseSpr(s) === null ? 'Chưa phải là một số hợp lệ' : ''; };
const B = { E: -1.3, M: 0, H: 1.2, X: 2 };
const count = m => m.qs.filter(id => right(get(id), m.ans[id])).length;
/* Our own rule: weighted share of module 1. College Board does not publish its threshold. */
const route = m => { let a = 0, b = 0; m.qs.forEach(id => { const q = get(id), w = { E: 1, M: 1.15, H: 1.3, X: 1.4 }[q.d]; b += w; if (right(q, m.ans[id])) a += w; }); return a / b >= .6 ? 'H' : 'E'; };
function next(S) {
  const m = S.mods[S.mi], n = S.mods.length, k = S.kind;
  if (k === 'full') {
    if (n === 1) { S.rR = route(m); S.mods.push(mod('R', 'Reading and Writing, Module 2', rwSet('t' + S.key + (S.rR === 'H' ? 'h' : 'e')), LIM.R)); return 'module'; }
    if (n === 2) { S.mods.push(mod('M', 'Math, Module 1', buildMath(100 + +S.key, 1), LIM.M)); return 'break'; }
    if (n === 3) { S.rM = route(m); const u = new Set(S.mods[2].qs.map(id => id.split('.')[1])); S.mods.push(mod('M', 'Math, Module 2', buildMath(100 + +S.key, S.rM, u), LIM.M)); return 'module'; }
    return 'end';
  }
  if (k === 'rw' && n === 1) { S.rR = route(m); S.mods.push(mod('R', 'Reading and Writing, Module 2', rwSet('t' + S.key + (S.rR === 'H' ? 'h' : 'e')), LIM.R)); return 'module'; }
  if (k === 'math' && n === 1) { S.rM = route(m); S.mods.push(mod('M', 'Math, Module 2', buildMath(200 + +S.key, S.rM, new Set(m.qs.map(id => id.split('.')[1]))), LIM.M)); return 'module'; }
  return 'end';
}
function eap(items) { let a = 0, b = 0; for (let t = -4; t <= 4.001; t += .1) { let l = -t * t / (2 * 1.7 * 1.7); for (const [d, c, ok] of items) { const p = c + (1 - c) / (1 + Math.exp(-1.25 * (t - d))); l += Math.log(ok ? p : 1 - p); } const w = Math.exp(l); a += t * w; b += w; } return a / b; }
/* estimate on the 200-800 scale: 800 needs every question right on the harder route */
function score(mods, hard) {
  const it = mods.flatMap(m => m.qs.map(id => { const q = get(id); return [B[q.d], q.type === 'spr' ? .02 : .2, right(q, m.ans[id])]; }));
  const all = n => Array.from({ length: n }, (_, i) => i); const N = mods[0].qs.length, lo = -4.3;
  const ref = all(N).map(i => [i < N * .32 ? -1.3 : i < N * .75 ? 0 : 1.2, .18, true]).concat(all(N).map(i => [i < N * .3 ? 0 : i < N * .82 ? 1.2 : 2, .18, true])); const hi = eap(ref);
  const th = eap(it), n = it.filter(x => x[2]).length; let s = 200 + 600 * (th - lo) / (hi - lo);
  if (n === it.length && hard) s = 800; else if (hard) s = Math.min(s, 790); else s = Math.min(s, 620); if (n === 0) s = 200;
  return Math.max(200, Math.min(800, Math.round(s / 10) * 10));
}
function result(S) {
  const R = { id: S.id, kind: S.kind, key: S.key, name: S.name, date: Date.now(), mods: S.mods.map(m => ({ sec: m.sec, title: m.title, qs: m.qs, ans: m.ans, time: m.time, n: count(m) })), rR: S.rR, rM: S.rM };
  const r = S.mods.filter(m => m.sec === 'R'), m = S.mods.filter(m => m.sec === 'M');
  if (['full', 'rw'].includes(S.kind)) R.rw = score(r, S.rR === 'H'); if (['full', 'math'].includes(S.kind)) R.math = score(m, S.rM === 'H'); if (R.rw && R.math) R.total = R.rw + R.math; return R;
}
/* practice sets */
const poolRW = (sk, D) => RW.filter(q => !isMock(q) && sk.includes(q.skill) && D.includes(q.d));
function pick(o) { /* {skills, diff:'MIX'|'E'..|'X'|'HX', n, seed, avoid:Set} : stable for one seed */
  const D = o.diff === 'MIX' ? 'EMH' : o.diff === 'ALL' ? 'EMHX' : o.diff; const sk = o.skills, out = [], used = new Set(); const rs = sk.filter(s => CT.SKILLS[s][0] === 'R'), ms = sk.filter(s => CT.SKILLS[s][0] === 'M');
  const rp = {}; rs.forEach(s => { rp[s] = poolRW([s], D).map(q => q.id).sort((a, b) => { const x = o.avoid ? (o.avoid.has(a) ? 1 : 0) - (o.avoid.has(b) ? 1 : 0) : 0; return x || hash(o.seed + a) - hash(o.seed + b); }); });
  const mp = {}; ms.forEach(s => { let c = TB[s].filter(t => D.includes(t.d)); if (!c.length) c = TB[s].filter(t => t.d === 'H'); mp[s] = c.sort((a, b) => hash(o.seed + a.id) - hash(o.seed + b.id)); });
  let i = 0, miss = 0; const ord = sk.slice().sort((a, b) => hash(o.seed + a) - hash(o.seed + b));
  while (out.length < o.n && miss < ord.length * 2) { const s = ord[i % ord.length], round = Math.floor(i / ord.length); i++; if (rp[s]) { const id = rp[s][round]; if (id) { out.push(id); miss = 0; } else miss++; } else { const t = mp[s][round % mp[s].length]; const id = mathId(t.id, 1000 + (hash(o.seed + ':' + s + round) % 89999), hash('s' + o.seed + round) % 4 === 0); if (!used.has(id)) { used.add(id); out.push(id); } miss = 0; } }
  const rank = id => { const q = get(id); return (q.sec === 'R' ? 0 : 100) + ORDER.indexOf(q.d); }; return out.sort((a, b) => rank(a) - rank(b));
}
function practice(name, ids, o = {}) { return { kind: o.kind || 'practice', key: o.key || '', code: o.code || '', id: 'p-' + Date.now().toString(36), began: Date.now(), name, mi: 0, qi: 0, practice: !o.timed, phase: 'run', shown: {}, mods: [mod('P', name, ids, o.timed || 0)] }; }
const codeOf = o => [...o.skills, o.diff, o.n, o.seed].join('-');
function readCode(s) { const p = String(s).trim().toUpperCase().replace(/^#?(SET-)?/, '').split('-').filter(Boolean); if (p.length < 4) return null; const seed = +p.pop(), n = +p.pop(), diff = p.pop(); if (!Number.isInteger(seed) || seed < 0 || seed > 999999 || !(n > 0 && n <= 40) || !['MIX', 'ALL', 'E', 'M', 'H', 'X', 'HX'].includes(diff) || !p.length || p.some(x => !CT.SKILLS[x])) return null; return { skills: [...new Set(p)], diff, n, seed }; }

/* ---------- saved progress (this browser) ---------- */
const KEY = 'andsat.v1', blank = () => ({ v: 1, name: '', att: {}, log: {}, err: {}, tests: [], cur: null, voc: {}, days: {}, plan: null, off: {}, read: {}, wk: {}, qt: {} });
let D = blank(), okStore = true;
const load = () => { try { const s = root.localStorage.getItem(KEY); if (s) D = { ...blank(), ...JSON.parse(s) }; } catch (e) { okStore = false; } return D; };
const save = () => { try { root.localStorage.setItem(KEY, JSON.stringify(D)); okStore = true; } catch (e) { okStore = false; } };
const day = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const plus = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return day(d.getTime()); };
const STEP = [2, 7, 21];
function record(id, ok, secs) {
  const q = get(id); if (!q) return; const a = D.att[id] || { n: 0, c: 0 }; a.n++; if (ok) a.c++; a.ok = ok; a.t = Date.now(); D.att[id] = a;
  const L = D.log[q.skill] = D.log[q.skill] || []; L.push([ORDER.indexOf(q.d), ok ? 1 : 0, Math.round(secs || 0)]); if (L.length > 40) L.shift();
  D.days[day()] = (D.days[day()] || 0) + 1; const e = D.err[id];
  if (!ok) D.err[id] = { cause: e ? e.cause : null, note: e ? e.note : '', box: 0, due: plus(STEP[0]), t: e ? e.t : Date.now(), back: e ? (e.back || 0) + 1 : 0 };
  else if (e && !e.done && e.due <= day()) { e.box++; if (e.box >= STEP.length) e.done = true; else e.due = plus(STEP[e.box]); }
}
const W = [.6, .85, 1.1, 1.25];
function mastery(s) { const L = (D.log[s] || []).slice(-20); if (L.length < 4) return { n: L.length, p: null, lv: 0 }; let a = 0, b = 0; L.forEach(([d, ok], i) => { const w = W[d] * (.5 + .5 * (i + 1) / L.length); a += ok ? w : 0; b += ok ? w : 1.7 - W[d] > .4 ? (1.7 - W[d]) * (.5 + .5 * (i + 1) / L.length) : .4; }); const p = a / b, hard = L.filter(x => x[0] >= 2 && x[1]).length; let lv = p < .5 ? 1 : p < .7 ? 2 : p < .87 ? 3 : 4; if (lv === 4 && hard < 3) lv = 3; return { n: L.length, p, lv }; }
const LV = ['Chưa đủ dữ liệu', 'Yếu', 'Đang lên', 'Khá', 'Vững'];
const due = () => Object.entries(D.err).filter(([id, e]) => !e.done && e.due <= day() && get(id)).map(([id]) => id);
const streak = () => { let n = 0; const d = new Date(); if (!D.days[day(d)]) d.setDate(d.getDate() - 1); while (D.days[day(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
const weakest = (sec, n = 3) => Object.keys(CT.SKILLS).filter(s => !sec || CT.SKILLS[s][0] === sec).map(s => ({ s, ...mastery(s) })).sort((a, b) => (a.p === null ? .62 : a.p) - (b.p === null ? .62 : b.p)).slice(0, n);
const api = { setRW, get, buildMath, start, next, route, score, result, right, parseSpr, sprErr, pick, practice, codeOf, readCode, mocks, count, load, save, record, mastery, LV, due, streak, weakest, day, plus, blank, hash, TB, get D() { return D; }, set D(x) { D = { ...blank(), ...x }; save(); }, get ok() { return okStore; }, get RW() { return RW; }, isMock, setOf };
if (typeof module !== 'undefined') module.exports = api; else root.Eng = api;
})(typeof window !== 'undefined' ? window : globalThis);
