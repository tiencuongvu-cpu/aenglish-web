/* ADSAT engine: question lookup, test assembly, adaptive routing, scoring, saved progress. No page code here. */
(function (root) {
'use strict';
const MG = root.MathGen || require('./mathgen.js'), CT = root.Content || require('./content.js');
let RW = [], RI = {}; const cache = new Map();
const setRW = a => { RW = a; RI = Object.fromEntries(a.filter(q => !q.lock).map(q => [q.id, q])); };
const setOf = q => q.id.split('.')[1];
const isMock = q => /^t\d/.test(setOf(q));
/* The browser gets a light list of every question first, and the full text in parts when a page needs it (Bank in js/sync.js):
   one part for each mock test, each Reading & Writing skill, and all written Math questions together. */
const partOf = q => isMock(q) ? setOf(q).match(/^t\d+/)[0] : q.sec === 'M' ? 'M' : q.skill;
/* whole bank -> { q: the light list, parts: { name: questions with their text } }; used by the server and the book printer */
const split = a => { const parts = {}; a.forEach(q => { if (!q.lock) (parts[partOf(q)] = parts[partOf(q)] || []).push(q); }); return { q: a.map(q => [q.id, q.skill, q.d, q.v || 0, q.type || 0, q.lock || 0]), parts }; };
const fill = a => a.forEach(q => { if (RI[q.id]) Object.assign(RI[q.id], q); });
function get(id) {
  if (id[0] === 'v') return root.Videos && root.Videos.q ? root.Videos.q(id) || null : null;
  if (id[0] === 'r') return RI[id] || null;
  if (!cache.has(id)) { const [, t, s, spr] = id.split('.'); let q = null; try { q = MG.make(t, +s, !!spr); } catch (e) {} if (cache.size > 800) cache.clear(); cache.set(id, q); }
  return cache.get(id);
}
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return h >>> 0; };
/* The bank grows, but a code or a test must keep its questions. BANK[v] = how many math templates release v has;
   a Reading & Writing question added after release 1 carries its release in `v`. Written by scripts/andsat/freeze.js. */
const BANK = [0, 281, 281, 281, 378, 378, 378, 467, 582, 582], NOW = BANK.length - 1; const TIX = {}; MG.templates.forEach((t, i) => { TIX[t.id] = i; });
/* from release RET on, sets leave out the templates in MathGen.retired */
const RET = 7;
const TB = {}; MG.templates.forEach(t => { (TB[t.skill] = TB[t.skill] || []).push(t); });
const ORDER = 'EMHX';
/* one math question id for a skill; tries to give a student-produced response when asked */
function mathId(tpl, seed, spr) { const id = `m.${tpl}.${seed}`; if (spr) { const q = MG.make(tpl, seed, true); if (q.type === 'spr') return id + '.s'; } return id; }
const PLAN = {
  1: { sk: ['LE1', 'LE1', 'LE2', 'LF', 'LF', 'SYS', 'SYS', 'INQ', 'EQV', 'EQV', 'NLE', 'NLE', 'NLF', 'NLF', 'NLF', 'P1', 'P2', 'P3', 'P4', 'G1', 'G2', 'G3'], d: 'EEEEEEEEMMMMMMMMMHHHHH' },
  E: { sk: ['LE1', 'LE2', 'LE2', 'LF', 'SYS', 'INQ', 'LF', 'EQV', 'EQV', 'NLE', 'NLE', 'NLE', 'NLF', 'NLF', 'NLF', 'P5', 'P6', 'P7', 'G1', 'G2', 'G3', 'G4'], d: 'EEEEEEEEEEMMMMMMMMMMHH' },
  H: { sk: ['LE1', 'LE2', 'LE2', 'LF', 'SYS', 'INQ', 'LF', 'EQV', 'EQV', 'NLE', 'NLE', 'NLE', 'NLF', 'NLF', 'NLF', 'P5', 'P6', 'P7', 'G1', 'G2', 'G3', 'G4'], d: 'MMMMMMMHHHHHHHHHHHXXXX' }
};
/* harder than the real test, same skills and places: mock tests 9 to 12, then every even one from 14; the others stay at real-test level. app.js writes the label from hardMock */
const hardMock = k => (k >= 9 && k <= 12) || (k > 12 && k < 100 && k % 2 === 0);
const HARDER = { 1: 'EEEEMMMMMMMMHHHHHHHHXX', E: 'EEEEEEMMMMMMMMMMHHHHHH', H: 'MMHHHHHHHHHHXXXXXXXXXX' }, harder = seed => seed > 100 && seed < 200 && hardMock(seed - 100);
/* Math of mock tests from MOCK1 on: fixed lists of templates (two characters each: place in the template list, base 36), in the order Module 1, easier and harder Module 2.
   Written by scripts/andsat/mock-math.js, which only adds tests; a test that is in the list never changes. Older mock tests and the math tests draw from bank release 1. */
const MOCK1 = 25;
const MOCKM = {
  25: '5f693r716m060m0g82959r94018r9o9e291k8i8l9uaf 0b1y0q623y7j4v0a043h8q727b8p965na79p9s8s8y7x 9g839pa78p9q725p8g8w7y9x878vaeab8c8k6z2f4e67',
  26: '1i1p5f6s4c929q8o8s819f9g5pad9w9j8b9ya88j9786 4v1y7m0m1m061v299s848q3i9e743b8p917va5909k8n 84858d8e8h8n6w8x8z9v8m9z6l9t2k2n7r6pac687846',
  27: '064v0g7j26645e0k835n8r859o1l8o938q9x9n9va024 6g041y4s7m1x69713r0a3j29828s9f9r9p8p59968ua1 6d1v8s9694256i80898g8u889la9a1989iag3g2p6y8t',
  28: '0g626m5m8o488r9s2e9q8q018a8w6w997t1k8y7w7i3e 69066s710a0m298p848s953b2c81925h9m8va69d9k8k 5h8p7ua49m9z9da68v8c9k7z8f5d7g2s5c3g2fah4z70',
  29: '0q3r7j1x6g1y5f0g939p8s017d9g8q949r9u878h7y5y 060m4v0a1m711e3y6r7m832982969o9s8p3b8o92a38m 9665746b6t9o959a7x8m9l5pae8l8zaa8e8i8f4g3d3w',
  30: '5m3747647b9e72929q1l8r958n5i9i8d9w7v9c8j866z 066g6s7a7m1p0n9f3k859p938p1v388o769j9080918g 6u93809j919y88908g89aba12w776k9h2p352z6q8t2u',
  31: '040a690m710k1t6r598q3b8494639f9s81a98x5j8k9n 7j373r3h1y0q0g5v4h1e96938s1v29929r83258r8m8b 5w966t839r9o828b9b1g8c8i8ua08z9x8l6o787r2m5d',
  32: '1i5e6s4s8p9p9q858249a7749v989a9y1w8v8h8a345c 1e1p0647627m258102276u3i959o949g8g8j8w7u9m8n 9g818n8e8waa8g9zag8y7za22j2s4o8f2w3136509t6y',
  33: '7a1m3y045v6m5m0q3j92738o8s9e846t8r7t909l9u9k 5f6g691y0r3h0m2a37229f8385937d96593k958q8m9i 93961q5g6u6i9s9b8i9w897wa87xa1af8m912n8t773o',
  34: '1x6r0g7j1l01820o819r941h8z99889x9m8l758k5l5d 6g267m621p3r4c958p9o938o9p726u38878u8j7u8d9d 656iad8ha47z8u9j8x878d9d2w78ac3g2r3w338t4e2o',
  35: '6m041i5f0b1t0a2a9g92840n8s96259s9f9n05ab8i8n 690k3r6s0x7a7m641e7159839548940t9q393i8q8g8c 1f65296t830t6d8g8c8e7y8m8l9y9c9la0ae2k97792f',
  36: '6g7j5e069e6u3b4c8r5w851v8yaa918j9b9v809i4r2l 7m4h471m1e1p747b93818p959f8o3k3i8x9w7v4k8h6w 6b5n8x8h897v4k9k8vag8b9z2i702q30672p2s3e7h4z',
  37: '620m3h691y5m4v3y0282598q839g8p9r276o9jaf9u8w 0a135f2a226s1t5v0q0r8o849o9e3j558596387d8k90 6t381j5ha7847o8k8a88a9a1908m7w988z24355c9t50',
  38: '645v0g1e9p8s408185942172a59xa88i9ya08u8e4o2w 6r4s5e1x477184299s6a8r8o197l3k019m8x898v9a7x 7l5ga38l9a7x9z8x7z8y8n893d6y332n3n4p6p8t7i77',
  39: '1x221i7m371p0k0m92959q1z9o826i15397u8g8d8j9c 143y530x3q7j1y1m3r5f743b930t7b9r595o4996878c 831n2e5h6t0t5oab878c9d917t9w768h8k8z5d4q2f4g',
  40: '6s2a0b71385g0o6n1q3i1l55909l8w998m9b7y3c2i2o 266g4v06136r1h939s8p639p9f2c0n737w8l058b7z8i 1ha7ad8b9n8l6v759k05aa7w30688f86974e5c462k4z',
  41: '3r5e140q5v007a628q9q1s4y7o9o949e258a808n989v 4s1y5m0x0g6m7m69470a7d0284748r9r858o9p95888k 6u6d9r7d1v9g1f888v8k9i7v9wae7x248ua18t32502l',
  42: '1t3q1m4h9f5n5h8s297296487u9a8y8e9m9u9xag2w5d 3h7j6s53131p1v734c928183199s015w89919ca94k8h 5w81916w4kad899c9ja28z9z6q7g33313w3o5c308t78',
  43: '4v1i646r1x5f3y04820t59279p2e3j8p0h4b9y8x7t8g 1y47530x2a1e06376g0b0i3k7b938o4u6b748r9s7z9n 1f936i3k4u6b2ca06va8767z878v7w8j8i9w5b9h9t35',
  44: '69260m0r163940157la7845g8u9l7y5p8c9d058l2f79 6m620a5v3h6s49852583953b559g7d2c9k8z9i8m8w8h 7d5u8m7x9k8h8z1oae8d8b9b974f2s3g2i2p2k6z6p2n',
  45: '5e6g0q1y4s061p7m02818q5o199e733z0118907v9j9m 3r1m6m477j006r227a3q8r92439o075x108o9r4y888n 7k9o659q6n6t0n918y803cab8n1k7u888a752q2g2l5c',
  46: '5m140k6s1j946i381v3i9s7499afa19v8k7t9n7z518t 0b71136r2a646a969f0o4m8s085h3b29898v8j8i7w9i 1n7oa46w7w24aa5i8e8i9z8v3x30464r4z505d4p3n3f',
  47: '0x1i7j470g1e62538p214j93857b6d398398878g0v9w 4i4h5f1y7m1t0a4v3r1x9523594802553k0i92278h7x 231s2e5h594855a98d8x7x7y9u8w8b8h9c8u4o4q2r6q',
  48: '1m3y0m2a8r3j1z1h0s6na74t7v80a88z8m9a4k9x2w3e 4s373h695v3q1c2c4u9p728o4c826u298a8l8j919k9b 1l6u768l8a8cada31d8yab9b865b4g339t3w2i2k3d35',
  49: '1p0b5m140q64225v7l15166t0t01074y9g9y9d7u4w9l 065f6g136s0k710r3r6m107d19848q3i8s9q49963cag 6h495g7d841v7k8n99903c9i889m8v7t187570978f5c',
  50: '5e3q531t9r1q0n813b0h40256v9j898i8xaa051w2f2l 266r3r624v1e959o430o739s925w088oae9v7w8k8e8j 5n5w8k8e8j1o4a989n9ka97w2g31ah2p4z776y30503p',
  51: '1y1x4i0x1m0g1e7j3k4m388p4c595u94857c9w9c7z57 4s0b5f4h0a0r71136s7m6b7b55486i028r8q939e8d7x 7o9e6b93749p5h6w8waba0a67x8d9i8h8b7y2k8t3g5d',
  52: '22644h5f21392e9f194u5x0i9u8g6o7v9z8u87802n5b 7a693h040r6r493z728s9610831f1s2c8l8a0v918m7u 6a1fa98y8m9x4b8a2da5240j2i2o333x32866z4p975c',
  53: '1b2a0k4762064i5m9g6u27018o589q1j827t9y8z9018 0r4v6m6g001p7m1y0a3h234j16952915430n920d8n7y 6n236d0d43290o3c4k8va68w6w8c7y9m882b302w2x2l',
  54: '3q376s131v1c7k0h401l6a7b9l7w8b9v8ya15a8k8t4r 3r4s3h6r1m26483u8q0sa77o4t733b5n8e8j8i9k919b 63a7891g8i9k7e7620919n4a3f3w5d512g7p2p9h3o5c',
  55: '0x640m147a04691i024y9e3j2c6h0t8r849a8h9i7xcf 0b264v5e6m000q4s53717l9o109r558s075o0i838dcg 3i7d5g10969o55a07zchadbecn9jc97u8d9dalb5b6b3',
  56: '1p1x7j1e654c9f3z9s928138a88l128nch0v0380b7an 473y5v1t0a37858p959p5h2e4m948259aacg8c56cm4w 5h2eaacg994wbk8xc39z88cmapaqb6b5az2ib0b2aiao'
};
const MIX2 = { 1: 0, E: 1, H: 2 };
/* template list -> question ids; at most 6 of them with a typed answer */
const seal = (tpls, seed, which, r) => { const ids = tpls.map((t, i) => mathId(t, seed * 100 + i + (which === 1 ? 0 : 40), true)); const s = ids.map((id, i) => id.endsWith('.s') ? i : -1).filter(i => i >= 0); const keep = new Set(r.sh(s).slice(0, 6)); return ids.map((id, i) => id.endsWith('.s') && !keep.has(i) ? id.slice(0, -2) : id); };
function buildMath(seed, which, used = new Set()) {
  const fix = seed >= 100 + MOCK1 && seed < 200 && MOCKM[seed - 100];
  if (fix) return seal(fix.split(' ')[MIX2[which]].match(/../g).map(c => MG.templates[parseInt(c, 36)].id), seed, which, MG.kit(MG.rng(seed * 31 + MIX2[which])));
  const r = MG.kit(MG.rng(seed * 31 + ORDER.length + (which === 1 ? 1 : which === 'E' ? 2 : 3))), P = PLAN[which];
  const ps = MG.kit(MG.rng(seed * 77 + 5)).sh(['RAT', 'PCT', 'DAT1', 'DAT2', 'PRB', 'INFS', 'CLM']), gs = r.sh(['ARV', 'ANG', 'TRI', 'CIR']);
  const slots = r.sh(P.sk.map(s => s[0] === 'P' && s.length === 2 ? ps[+s[1] - 1] : s[0] === 'G' && s.length === 2 ? gs[+s[1] - 1] : s)), ds = (harder(seed) ? HARDER[which] : P.d).split('');
  /* the skills with the fewest free templates choose first */
  const out = [], easyX = which !== 'H' && !(which === 1 && harder(seed)); const want = r.sh(ds);
  slots.forEach((sk, i) => {
    const all = TB[sk].filter(t => TIX[t.id] < BANK[1]), free = all.filter(t => !used.has(t.id)); const pool = free.length ? free : all; const w = ORDER.indexOf(want[i]);
    const best = Math.min(...pool.map(t => Math.abs(ORDER.indexOf(t.d) - w) + (easyX && t.d === 'X' ? 3 : 0))); const t = r.p(pool.filter(t => Math.abs(ORDER.indexOf(t.d) - w) + (easyX && t.d === 'X' ? 3 : 0) === best)); used.add(t.id); out.push(t);
  });
  out.sort((a, b) => ORDER.indexOf(a.d) - ORDER.indexOf(b.d));
  return seal(out.map(t => t.id), seed, which, r);
}
const LIM = { R: 32 * 60, M: 35 * 60 };
const mod = (sec, title, qs, limit) => ({ sec, title, qs, limit, ans: {}, mark: {}, elim: {}, time: {}, left: limit });
/* College Board's order: the two Standard English Conventions skills are mixed, easiest first; every other skill keeps its own group. */
const isSEC = q => CT.SKILLS[q.skill][1] === 'Standard English Conventions';
const rwSet = s => { const L = RW.filter(q => setOf(q) === s), c = L.filter(isSEC).sort((a, b) => ORDER.indexOf(a.d) - ORDER.indexOf(b.d)); return L.map(q => (isSEC(q) ? c.shift() : q).id); };
let mockFor = null, mockList = [];
const mocks = () => { if (mockFor === RW) return mockList.slice(); const n = [...new Set(RW.filter(isMock).map(q => setOf(q).match(/^t\d+/)[0]))]; const sets = new Set(RW.map(setOf)); mockFor = RW; mockList = n.filter(s => ['a', 'e', 'h'].every(x => sets.has(s + x))).sort((a, b) => a.slice(1) - b.slice(1)); return mockList.slice(); };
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
/* As on the real test, two questions in every full module are tryouts and earn no points; which ones is only told after the test. */
const trial = m => (m.qs.length === 27 || m.qs.length === 22) ? m.qs.filter(id => { const q = get(id); return q && q.d !== 'E' && q.d !== 'X'; }).sort((a, b) => hash('tr' + a) - hash('tr' + b)).slice(0, 2) : [];
const real = m => { const t = trial(m); return m.qs.filter(id => !t.includes(id)); };
const count = m => m.qs.filter(id => right(get(id), m.ans[id])).length;
/* Our own rule: weighted share of module 1. College Board does not publish its threshold. */
const route = m => { let a = 0, b = 0; real(m).forEach(id => { const q = get(id), w = { E: 1, M: 1.15, H: 1.3, X: 1.4 }[q.d]; b += w; if (right(q, m.ans[id])) a += w; }); return a / b >= .6 ? 'H' : 'E'; };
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
  const it = mods.flatMap(m => real(m).map(id => { const q = get(id); return [B[q.d], q.type === 'spr' ? .02 : .2, right(q, m.ans[id])]; }));
  const all = n => Array.from({ length: n }, (_, i) => i); const N = real(mods[0]).length, lo = -4.3;
  const ref = all(N).map(i => [i < N * .32 ? -1.3 : i < N * .75 ? 0 : 1.2, .18, true]).concat(all(N).map(i => [i < N * .3 ? 0 : i < N * .82 ? 1.2 : 2, .18, true])); const hi = eap(ref);
  const th = eap(it), n = it.filter(x => x[2]).length; let s = 200 + 600 * (th - lo) / (hi - lo);
  if (n === it.length && hard) s = 800; else if (hard) s = Math.min(s, 790); else s = Math.min(s, 620); if (n === 0) s = 200;
  return Math.max(200, Math.min(800, Math.round(s / 10) * 10));
}
function result(S) {
  const R = { id: S.id, kind: S.kind, key: S.key, name: S.name, date: Date.now(), mods: S.mods.map(m => ({ sec: m.sec, title: m.title, qs: m.qs, ans: m.ans, time: m.time, n: count(m) })), rR: S.rR, rM: S.rM };
  const r = S.mods.filter(m => m.sec === 'R'), m = S.mods.filter(m => m.sec === 'M');
  if (['full', 'rw'].includes(S.kind)) R.rw = score(r, S.rR === 'H'); if (['full', 'math'].includes(S.kind)) R.math = score(m, S.rM === 'H'); if (R.rw && R.math) R.total = R.rw + R.math; 
  const sk = R.sk = {}; S.mods.forEach(m => m.qs.forEach(id => { const q = get(id); if (!q) return; const o = sk[q.skill] = sk[q.skill] || [0, 0]; o[1]++; if (right(q, m.ans[id])) o[0]++; })); if (S.was) R.free = 1; return R;
}
/* practice sets */
const poolRW = (sk, D, v) => RW.filter(q => !q.lock && !isMock(q) && (q.v || 1) <= v && sk.includes(q.skill) && D.includes(q.d));
function pick(o) { /* {skills, diff:'MIX'|'E'..|'X'|'HX', n, seed, v, avoid:Set} : stable for one seed and bank release v */
  const v = o.v || NOW, TV = s => TB[s].filter(t => TIX[t.id] < BANK[v] && !(v >= RET && MG.retired.has(t.id)));
  const D = o.diff === 'MIX' ? 'EMH' : o.diff === 'ALL' ? 'EMHX' : o.diff; const sk = o.skills, out = [], used = new Set(); const rs = sk.filter(s => CT.SKILLS[s][0] === 'R'), ms = sk.filter(s => CT.SKILLS[s][0] === 'M');
  const rp = {}; rs.forEach(s => { rp[s] = poolRW([s], D, v).map(q => q.id).sort((a, b) => { const x = o.avoid ? (o.avoid.has(a) ? 1 : 0) - (o.avoid.has(b) ? 1 : 0) : 0; return x || hash(o.seed + a) - hash(o.seed + b); }); });
  const mp = {}; ms.forEach(s => { let c = TV(s).filter(t => D.includes(t.d)); if (!c.length) c = TV(s).filter(t => t.d === 'H'); mp[s] = c.sort((a, b) => hash(o.seed + a.id) - hash(o.seed + b.id)); });
  let i = 0, miss = 0; const ord = sk.slice().sort((a, b) => hash(o.seed + a) - hash(o.seed + b));
  while (out.length < o.n && miss < ord.length * 2) { const s = ord[i % ord.length], round = Math.floor(i / ord.length); i++; if (rp[s]) { const id = rp[s][round]; if (id) { out.push(id); miss = 0; } else miss++; } else { const t = mp[s][round % mp[s].length]; const id = mathId(t.id, 1000 + (hash(o.seed + ':' + s + round) % 89999), hash('s' + o.seed + round) % 4 === 0); if (!used.has(id)) { used.add(id); out.push(id); } miss = 0; } }
  const rank = id => { const q = get(id); return (q.sec === 'R' ? 0 : 100) + ORDER.indexOf(q.d); }; return out.sort((a, b) => rank(a) - rank(b));
}
function practice(name, ids, o = {}) { return { kind: o.kind || 'practice', key: o.key || '', code: o.code || '', id: 'p-' + Date.now().toString(36), began: Date.now(), name, mi: 0, qi: 0, practice: !o.timed, phase: 'run', shown: {}, mods: [mod('P', name, ids, o.timed || 0)] }; }
const codeOf = o => [...o.skills, o.diff, o.n, o.seed, ...((o.v || NOW) > 1 ? ['V' + (o.v || NOW)] : [])].join('-');
function readCode(s) { const p = String(s).trim().toUpperCase().replace(/^#?(SET-)?/, '').split('-').filter(Boolean); const v = /^V\d+$/.test(p[p.length - 1]) ? +p.pop().slice(1) : 1; if (p.length < 4 || v < 1 || v > NOW) return null; const seed = +p.pop(), n = +p.pop(), diff = p.pop(); if (!Number.isInteger(seed) || seed < 0 || seed > 999999 || !(n > 0 && n <= 40) || !['MIX', 'ALL', 'E', 'M', 'H', 'X', 'HX', 'EM', 'MH'].includes(diff) || !p.length || p.some(x => !CT.SKILLS[x])) return null; return { skills: [...new Set(p)], diff, n, seed, v }; }

/* ---------- saved progress (this browser) ---------- */
let KEY = 'andsat.v1'; const blank = () => ({ v: 1, name: '', att: {}, log: {}, err: {}, tests: [], cur: null, voc: {}, days: {}, plan: null, off: {}, read: {}, wk: {}, qt: {}, vid: {}, sv: {}, myv: {}, ep: 0, ct: 0, ci: '' });
let D = blank(), okStore = true;
const load = () => { D = blank(); try { const s = root.localStorage.getItem(KEY); if (s) D = { ...blank(), ...JSON.parse(s) }; } catch (e) { okStore = false; } return D; };
const save = () => { const c = D.cur ? D.cur.id : ''; if (c || c !== D.ci) { D.ci = c; D.ct = Date.now(); } if (api.onsave) api.onsave(); return put(); };
const put = () => { try { root.localStorage.setItem(KEY, JSON.stringify(D)); okStore = true; } catch (e) { okStore = false; } };
const day = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const plus = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return day(d.getTime()); };
const STEP = [2, 7, 21];
/* ans = the answer given, src = where the question was met; a wrong answer keeps both in the error log */
function record(id, ok, secs, ans, src) {
  const q = get(id); if (!q) return; const a = D.att[id] || { n: 0, c: 0 }; a.n++; if (ok) a.c++; a.ok = ok; a.t = Date.now(); if (secs) a.s = Math.round(secs); D.att[id] = a;
  const L = D.log[q.skill] = D.log[q.skill] || []; L.push([ORDER.indexOf(q.d), ok ? 1 : 0, Math.round(secs || 0), Date.now()]); if (L.length > 40) L.shift();
  D.days[day()] = (D.days[day()] || 0) + 1; const e = D.err[id];
  if (!ok) D.err[id] = { cause: e ? e.cause : null, note: e ? e.note : '', box: 0, due: plus(STEP[0]), u: Date.now(), t: e ? e.t : Date.now(), back: e ? (e.back || 0) + 1 : 0, w: ans, src: src ? String(src).slice(0, 80) : e ? e.src : '', sec: Math.round(secs || 0) };
  else if (e && !e.done && e.due <= day()) { e.u = Date.now(); e.box++; if (e.box >= STEP.length) e.done = true; else e.due = plus(STEP[e.box]); }
}
/* right, but only by guessing: it goes into the error log like a wrong answer */
function guessed(id, src) { const q = get(id); if (!q) return; const e = D.err[id]; D.err[id] = { cause: 5, note: e ? e.note : '', box: 0, due: plus(STEP[0]), u: Date.now(), t: e ? e.t : Date.now(), back: e ? e.back || 0 : 0, src: src ? String(src).slice(0, 80) : '', sec: 0 }; save(); }
/* % right per week, oldest first, from the last 40 answers of each skill: [monday, answers, right] */
function weeks() { const o = {}; Object.values(D.log).flat().forEach(x => { if (!x[3]) return; const d = new Date(x[3]); d.setDate(d.getDate() - (d.getDay() + 6) % 7); const k = day(d.getTime()), r = o[k] = o[k] || [k, 0, 0]; r[1]++; r[2] += x[1]; }); return Object.values(o).sort((a, b) => a[0] < b[0] ? -1 : 1).slice(-8); }
const W = [.6, .85, 1.1, 1.25];
function mastery(s) { const L = (D.log[s] || []).slice(-20); if (L.length < 4) return { n: L.length, p: null, lv: 0 }; let a = 0, b = 0; L.forEach(([d, ok], i) => { const w = W[d] * (.5 + .5 * (i + 1) / L.length); a += ok ? w : 0; b += ok ? w : 1.7 - W[d] > .4 ? (1.7 - W[d]) * (.5 + .5 * (i + 1) / L.length) : .4; }); const p = a / b, hard = L.filter(x => x[0] >= 2 && x[1]).length; let lv = p < .5 ? 1 : p < .7 ? 2 : p < .87 ? 3 : 4; if (lv === 4 && hard < 3) lv = 3; return { n: L.length, p, lv }; }
const LV = ['Chưa đủ dữ liệu', 'Yếu', 'Đang lên', 'Khá', 'Vững'];
const due = () => Object.entries(D.err).filter(([id, e]) => !e.done && e.due <= day() && get(id)).map(([id]) => id);
const streak = () => { let n = 0; const d = new Date(); if (!D.days[day(d)]) d.setDate(d.getDate() - 1); while (D.days[day(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
/* A skill with one to three answers has no level yet, but those answers already count here (pulled towards .62, the value of a skill never tried),
   so the diagnostic, one question a skill, really decides what to study first. */
const early = s => { const L = D.log[s] || []; return (L.reduce((a, x) => a + x[1], 0) + .62 * 3) / (L.length + 3); };
const weakest = (sec, n = 3) => Object.keys(CT.SKILLS).filter(s => !sec || CT.SKILLS[s][0] === sec).map(s => ({ s, ...mastery(s) })).sort((a, b) => (a.p === null ? early(a.s) : a.p) - (b.p === null ? early(b.s) : b.p)).slice(0, n);
/* joins two copies of one person's progress (this device and the account), so studying on two devices loses nothing.
   A copy that was wiped on purpose has a higher ep and wins whole. */
function merge(a, b) {
  a = { ...blank(), ...a }; b = { ...blank(), ...b }; if ((a.ep || 0) !== (b.ep || 0)) return (a.ep || 0) > (b.ep || 0) ? a : b;
  const by = (x, y, f) => { const o = { ...x }; for (const k in y) o[k] = k in o ? f(o[k], y[k]) : y[k]; return o; }, last = (x, y) => ((y.u || y.t || 0) > (x.u || x.t || 0) ? y : x);
  const o = { ...a, ...b }; o.name = b.name || a.name;
  o.att = by(a.att, b.att, (x, y) => { const n = last(x, y); return { ...n, n: Math.max(x.n, y.n), c: Math.max(x.c, y.c) }; });
  o.log = by(a.log, b.log, (x, y) => { const s = new Set(), L = []; [...x, ...y].forEach((r, i) => { const k = r[3] ? r.join() : 'i' + i; if (!s.has(k)) { s.add(k); L.push(r); } }); const old = x.filter(r => !r[3]).length >= y.filter(r => !r[3]).length ? x : y; return [...old.filter(r => !r[3]), ...L.filter(r => r[3]).sort((p, q) => p[3] - q[3])].slice(-40); });
  o.vid = by(a.vid, b.vid, (x, y) => { const n = (y.at || 0) > (x.at || 0) ? y : x; return { ...n, done: x.done || y.done }; });
  o.sv = by(a.sv, b.sv, last); o.myv = by(a.myv, b.myv, last);
  o.err = by(a.err, b.err, (x, y) => { const n = last(x, y), m = n === x ? y : x; return { ...n, cause: n.cause ?? m.cause, note: n.note || m.note }; });
  const T = {}; [...a.tests, ...b.tests].forEach(t => { T[t.id] = { ...T[t.id], ...t }; }); o.tests = Object.values(T).sort((x, y) => x.date - y.date).slice(-60);
  o.voc = by(a.voc, b.voc, (x, y) => (y.due > x.due ? y : x)); o.days = by(a.days, b.days, Math.max); o.off = by(a.off, b.off, (x, y) => ((y.t || '') >= (x.t || '') ? y : x)); o.read = { ...b.read, ...a.read };
  o.wk = by(a.wk, b.wk, (x, y) => x || y); o.plan = !a.plan ? b.plan : !b.plan ? a.plan : (a.plan.u || 0) > (b.plan.u || 0) ? a.plan : b.plan;
  const c = (a.ct || 0) > (b.ct || 0) ? a : b; o.cur = c.cur; o.ct = c.ct; o.ci = c.ci; if (o.cur && T[o.cur.id]) o.cur = null; return o;
}
/* what the error log says, in plain sentences: used on the student's page and on the teacher's. [level, text, skill] */
const CAUSE_FIX = ['Mở bài học của kỹ năng đó, đọc lại "Cách làm từng bước", rồi mới làm thêm câu.', 'Trước khi chọn, nói lại bằng lời mình: đề hỏi gì, có mấy điều kiện. Gạch chân chữ quyết định.', 'Viết từng bước ra giấy, thử lại đáp số vào đề. Câu có máy tính đồ thị thì kiểm bằng đồ thị.', 'Với mỗi câu, nói được vì sao ba đáp án kia sai rồi mới chuyển câu.', 'Luyện bộ 10 câu có tính giờ. Quá 90 giây chưa có hướng thì đánh dấu và đi tiếp.', 'Câu đoán vẫn phải vào sổ lỗi, kể cả khi đoán đúng. Coi như chưa biết và học lại.'];
function insight(data) {
  const keep = D; D = { ...blank(), ...data }; try {
    const out = [], er = Object.entries(D.err).map(([id, e]) => ({ id, e, q: get(id) })).filter(x => x.q), open = er.filter(x => !x.e.done), by = (L, f) => { const o = {}; L.forEach(x => { const k = f(x); if (k !== null && k !== undefined) o[k] = (o[k] || 0) + 1; }); return Object.entries(o).sort((a, b) => b[1] - a[1]); };
    if (!er.length) return out;
    const cz = by(open, x => x.e.cause), nc = open.filter(x => x.e.cause === null || x.e.cause === undefined).length, tot = open.length - nc;
    if (tot >= 4 && cz[0][1] / tot >= .3) out.push(['cause', `Nguyên nhân hay gặp nhất là "${CT.CAUSES[cz[0][0]]}" (${cz[0][1]} trên ${tot} câu đã ghi). ${CAUSE_FIX[cz[0][0]]}`]);
    by(open, x => x.q.skill).slice(0, 2).filter(x => x[1] >= 3).forEach(([s, n]) => out.push(['skill', `${n} câu sai chưa sửa xong ở ${CT.SKILLS[s][2]}.`, s]));
    const back = open.filter(x => x.e.back >= 1).length; if (back >= 2) out.push(['back', `${back} câu làm lại vẫn sai. Đừng làm lại ngay lần nữa: đọc lời chữa, viết quy tắc "khi thấy… thì…", hôm sau mới thử.`]);
    const easy = open.filter(x => x.q.d === 'E').length; if (easy >= 3) out.push(['easy', `${easy} câu sai là câu mức Dễ. Đây là điểm lấy lại nhanh nhất: chậm lại ở Module 1 và soát trước khi nộp.`]);
    const slow = Object.entries(D.log).map(([s, L]) => [s, L.length >= 6 ? L.reduce((a, x) => a + x[2], 0) / L.length : 0]).filter(([s, t]) => t > (CT.SKILLS[s][0] === 'M' ? 130 : 100)).sort((a, b) => b[1] - a[1])[0]; if (slow) out.push(['slow', `Kỹ năng chậm nhất là ${CT.SKILLS[slow[0]][2]}, trung bình ${Math.round(slow[1])} giây một câu.`, slow[0]]);
    const late = open.filter(x => x.e.due < day()).length; if (late >= 5) out.push(['late', `${late} câu đã quá hẹn làm lại. Mỗi ngày làm 10 câu là hết sau ${Math.ceil(late / 10)} ngày.`]);
    if (nc >= 5) out.push(['nocause', `${nc} câu chưa ghi nguyên nhân. Ghi nguyên nhân thì sổ lỗi mới chỉ ra được thói quen sai.`]);
    const fixed = er.length - open.length; if (fixed) out.push(['good', `Đã sửa xong ${fixed} câu, tức là làm đúng ba lần cách ngày.`]); return out;
  } finally { D = keep; }
}
/* small summary for teachers' and parents' pages; uses a copy, never the open progress */
function summary(data) {
  const keep = D; D = { ...blank(), ...data }; try {
    const sk = {}; Object.keys(CT.SKILLS).forEach(s => { const m = mastery(s); if (m.n) { const L = D.log[s]; sk[s] = [m.lv, m.p === null ? null : Math.round(m.p * 100), m.n, Math.round(L.reduce((a, x) => a + x[2], 0) / L.length)]; } });
    const er = Object.values(D.err).filter(e => !e.done), cz = {}; er.forEach(e => { if (e.cause !== null && e.cause !== undefined) cz[e.cause] = (cz[e.cause] || 0) + 1; });
    const ds = Object.entries(D.days).sort((a, b) => (a[0] < b[0] ? -1 : 1)); const att = Object.values(D.att);
    return { sk, fixed: Object.values(D.err).length - er.length, err: er.length, due: er.filter(e => e.due <= day()).length, cz, days: Object.fromEntries(ds.slice(-60)), n: att.reduce((a, x) => a + x.n, 0), c: att.reduce((a, x) => a + x.c, 0), voc: Object.values(D.voc).filter(v => v.box >= 3).length, plan: D.plan, off: D.off, read: Object.keys(D.read).length };
  } finally { D = keep; }
}
const useKey = k => { KEY = k; return load(); }, drop = k => { try { root.localStorage.removeItem(k); } catch (e) { /* storage blocked */ } };
/* one number for each thing that must never change once it is live: every math module of each mock test, math tests 1 to 20, and sample practice codes of each bank release */
function fingerprints() {
  const o = {}, f = (k, a) => { o[k] = hash(a.join()); }, both = (k, s) => { const m = buildMath(s, 1), u = new Set(m.map(i => i.split('.')[1])); f(k + '-1', m); f(k + '-E', buildMath(s, 'E', u)); f(k + '-H', buildMath(s, 'H', u)); };
  mocks().forEach(t => both('full' + t.slice(1), 100 + +t.slice(1))); for (let k = 1; k <= 20; k++) both('math' + k, 200 + k);
  for (let v = 1; v <= NOW; v++) for (const c of ['LE1-LE2-LF-SYS-INQ-MIX-30-7', 'EQV-NLE-NLF-HX-30-8', 'ARV-ANG-TRI-CIR-PRB-ALL-30-9', 'WIC-CID-INF-BOU-TRA-SYN-ALL-30-10']) f('code-' + c + '-V' + v, pick(readCode(c + (v > 1 ? '-V' + v : ''))));
  return o;
}
const api = { partOf, split, fill, mockMath: { FIRST: MOCK1, PLAN, HARDER, table: MOCKM }, fingerprints, hardMock, trial, merge, insight, guessed, weeks, summary, useKey, drop, put, onsave: null, isDirty: false, setRW, get, buildMath, start, next, route, score, result, right, parseSpr, sprErr, pick, practice, codeOf, readCode, mocks, count, load, save, record, mastery, LV, due, streak, weakest, day, plus, blank, hash, TB, get D() { return D; }, set D(x) { D = { ...blank(), ...x }; save(); }, set raw(x) { D = { ...blank(), ...x }; put(); }, get ok() { return okStore; }, get RW() { return RW; }, isMock, setOf };
if (typeof module !== 'undefined') module.exports = api; else root.Eng = api;
})(typeof window !== 'undefined' ? window : globalThis);
