/* solved.txt + the h*.txt hard questions -> public/andsat/js/mathpath.js: worked solutions and four fixed question sets for each math skill, three for each Reading and Writing skill.
   solved.txt block: "@question id = correct answer", R how to read it, W name of a method, s its steps, X a typical wrong attempt, T what to remember.
   A set never changes once live: add a new set after the others instead. Run after build-rw.js. */
const fs = require('fs'), path = require('path'), at = p => path.join(__dirname, p);
const MG = require('../../public/andsat/js/mathgen.js'), CT = require('../../public/andsat/js/content.js'), RW = JSON.parse(fs.readFileSync(at('../../private/andsat/rw.json')));
const RI = Object.fromEntries(RW.map(q => [q.id, q])), err = [], get = id => { if (id[0] === 'r') return RI[id]; const [, t, s, spr] = id.split('.'); return MG.make(t, +s, !!spr); };
const SK = {}; Object.keys(CT.SKILLS).filter(s => CT.SKILLS[s][0] === 'M').forEach(s => { SK[s] = { solved: [], sets: [] }; });
const used = new Set();
for (const b of fs.readFileSync(at('solved.txt'), 'utf8').split(/^@/m).slice(1)) {
  const L = b.trim().split('\n'), m = /^(\S+) = (.*)$/.exec(L[0]), o = { id: m[1], read: '', ways: [], slip: '', take: '' }, q = get(o.id);
  if (!q) { err.push(o.id + ' unknown'); continue; }
  const key = q.type === 'spr' ? q.ansTxt : q.choices[q.ans].t; if (key !== m[2]) err.push(`${o.id} answer is ${key}, not ${m[2]}`);
  for (const l of L.slice(1)) { const t = l[0], v = l.slice(2); if (l[1] !== ' ') err.push(o.id + ' line? ' + l); else if (t === 'R') o.read = v; else if (t === 'W') o.ways.push({ n: v, s: [] }); else if (t === 's') o.ways[o.ways.length - 1].s.push(v); else if (t === 'X') o.slip = v; else if (t === 'T') o.take = v; else err.push(o.id + ' line? ' + l); }
  if (!o.read || !o.slip || !o.take || o.ways.length < 2 || o.ways.some(w => !w.s.length)) err.push(o.id + ' incomplete');
  for (const s of [o.read, o.slip, o.take, ...o.ways.flatMap(w => w.s)]) if (s.split('$').length % 2 === 0) err.push(o.id + ' odd $: ' + s);
  used.add(o.id.split('.')[1]); SK[q.skill].solved.push(o);
}
/* a set = the four hand-written questions of that level and up to four templates that are not in the worked solutions, easy to hard as written */
const hand = RW.filter(q => /^r\.h[1-4]\./.test(q.id));
for (const s of Object.keys(SK)) for (const [d, t] of [['H', 'Bộ câu khó'], ['X', 'Bộ câu cực khó']]) {
  const T = MG.templates.slice(0, 281).filter(x => x.skill === s && x.d === d && !used.has(x.id)).slice(-4).map((x, i) => `m.${x.id}.${61 + i}`), H = hand.filter(q => q.skill === s && q.d === d).map(q => q.id);
  const ids = []; for (let i = 0; i < 4; i++) { if (H[i]) ids.push(H[i]); if (T[i]) ids.push(T[i]); }
  if (H.length !== 4) err.push(s + d + ' hand ' + H.length); if (ids.some(id => !get(id) || !get(id).ok)) err.push(s + d + ' bad id'); if (new Set(ids).size !== ids.length) err.push(s + d + ' twice'); SK[s].sets.push({ t, d, ids });
}
/* u1-u3: harder than the real test, one more set for each skill */
const over = RW.filter(q => /^r\.u[1-3]\./.test(q.id)), of = (L, s) => L.filter(q => q.skill === s).map(q => q.id);
for (const s of Object.keys(SK)) { const ids = of(over, s); if (ids.length !== 4) err.push(s + ' over ' + ids.length); SK[s].sets.push({ t: 'Bộ vượt đề thật', d: 'X', ids }); }
/* second set harder than the real test: one question from each of four extreme templates */
/* picks a seed whose correct answer falls on the letter used least so far, so that the letters stay even */
const even = (t, seed, c) => { let best = null; for (let s = seed; s < seed + 1200; s += 30) { const a = MG.make(t, s).ans, n = c[a] || 0; if (!best || n < best.n) best = { s, a, n }; } c[best.a] = best.n + 1; return `m.${t}.${best.s}`; }, LT = {};
const TOP2 = { LE1: 'le1r1 le1r2 le1r3 le1r4', LE2: 'le2r2 le2r3 le2r1 le2qx1', LF: 'lfr2 lfr3 lfr1 lfqx1', SYS: 'syr2 syr3 syr1 syqx1', INQ: 'inr4 inr3 inr1 inr2', EQV: 'eqr3 eqr2 eqr1 eqqx1', NLE: 'ner2 ner1 ner3 neqx1', NLF: 'nfr3 nfr2 nfr1 nfqx1', RAT: 'rar4 rar3 rar6 rar5', PCT: 'pcr4 pcr6 pcr5 pcr3', DAT1: 'dar5 dar6 dar4 dar7', DAT2: 'd2r7 d2r6 d2r4 d2r5', PRB: 'prr1 prr4 prr3 prr2', INFS: 'isr5 isr4 isr3 isr6', CLM: 'clr5 clr4 clr6 clr7', ARV: 'avr4 avr7 avr6 avr5', ANG: 'anr5 anr4 anr6 anr7', TRI: 'trr1 trr3 trr2 trqx1', CIR: 'cirr1 cirr2 cirr3 ciqx1' };
for (const s of Object.keys(SK)) { const ids = TOP2[s].split(' ').map((t, i) => { const id = `m.${t}.${71 + i}`, q = i % 2 ? MG.make(t, 71 + i, true) : null; return q && q.type === 'spr' ? id + '.s' : even(t, 71 + i, LT); }); if (ids.some(id => { const q = get(id); return !q.ok || q.skill !== s || q.d !== 'X'; })) err.push(s + ' top2'); SK[s].sets.push({ t: 'Bộ vượt đề thật 2', d: 'X', ids }); }
/* long modules: 30 questions in 50 minutes instead of 22 in 35, with the real test's share of each domain, all harder than the real test */
const LONG = [0, 1].map(m => {
  const spr = q => q.type === 'spr' ? 1 : 0, X = s => { const by = (a, b) => spr(a) - spr(b), L = of([...over].sort(by), s), H = of([...hand].filter(q => q.d === 'X').sort(by), s); return { L, H }; }, side = s => (Object.keys(SK).indexOf(s) + m) % 2, two = s => [X(s).L[side(s)], X(s).L[side(s) + 2]], one = s => X(s).L[side(s) + 2];
  const A = ['LE1', 'LE2', 'LF', 'SYS', 'INQ'].flatMap(two), B = ['EQV', 'NLE', 'NLF'].flatMap((s, i) => [...two(s), ...(i ? [X(s).H[side(s)], X(s).H[side(s) + 2]] : [X(s).H[side(s)]])]), C = ['RAT', 'PCT', 'DAT1', 'DAT2', ['PRB', 'INFS'][m]].map(one), D = ['ARV', 'ANG', 'TRI', 'CIR'].map(one);
  const all = [A, B, C, D].flatMap(g => g.map((id, i) => [(i * 7 % g.length + .5) / g.length, id])).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)).map(x => x[1]);
  if (all.length !== 30 || new Set(all).size !== 30) err.push('long ' + all.length);
  return { t: 'Module Toán dài ' + (m + 1), min: 50, ids: all };
});
/* long modules 3 and 4: 60 different extreme templates, the same share of each domain, 8 student-produced responses in each */
const LONG2 = [['le1r1 le1r4 le2r1 le2r2 lfr1 lfqx1 syr1 syr2 inr1 inr3', 'eqr1 eqr2 eqx3 ner1 neqx1 nex1 xa nfr1 nfr2 nfx1 nfx3', 'rar5 pcr3 dar4 d2r5 prr2', 'avr5 anr4 trr1 cirr1'],
  ['le1r2 le1r3 le2r3 le2qx1 lfr2 lfr3 syr3 syqx1 inr2 inr4', 'eqr3 eqqx1 eqx1 ner2 ner3 nex2 nex3 nfr3 nfqx1 nfx2 xv', 'rar6 pcr5 dar7 isr6 clr7', 'avr6 anr7 trr3 cirr3']].map((G, m) => {
  const all = G.flatMap(g => { const L = g.split(' '); return L.map((t, i) => [(i * 7 % L.length + .5) / L.length, t]); }).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)).map(x => x[1]);
  let n = 0; const c = {}; const ids = all.map((t, i) => { const seed = 81 + i, can = n < 8 && i % 7 > 2 && MG.make(t, seed, true).type === 'spr'; if (can) n++; return can ? `m.${t}.${seed}.s` : even(t, seed, c); });
  if (ids.length !== 30 || new Set(all).size !== 30 || n !== 8 || ids.some(id => { const q = get(id); return !q.ok || q.d !== 'X'; })) err.push('long2 ' + ids.length + ' spr ' + n);
  return { t: 'Module Toán dài ' + (m + 3), min: 50, ids };
});
/* Reading & Writing: three fixed sets a skill. p17-p27 hold 8 Hard, x14-x24 and x3-x13 hold 12 Extreme each, one file a skill in this order */
const RS = ['WIC', 'TSP', 'CTC', 'CID', 'COT', 'COQ', 'INF', 'BOU', 'FSS', 'TRA', 'SYN'], RSK = {};
RS.forEach((s, i) => { const file = (f, n) => Array.from({ length: n }, (_, j) => `r.${f}.${j + 1}`), set = (t, d, ids) => { for (const id of ids) if (!RI[id] || RI[id].skill !== s || RI[id].d !== d) err.push(s + ' set: ' + id); return { t, d, ids }; };
  RSK[s] = { solved: [], sets: [set('Bộ câu khó', 'H', file('p' + (17 + i), 8)), set('Bộ câu cực khó', 'X', file('x' + (3 + i), 12)), set('Bộ vượt đề thật', 'X', file('x' + (14 + i), 12))] }; });
for (const s in SK) if (SK[s].solved.length !== 2) err.push(s + ' solved ' + SK[s].solved.length);
fs.writeFileSync(at('../../public/andsat/js/mathpath.js'), `/* Written by scripts/andsat/build-mathpath.js: do not edit by hand. */\n(function (root) {\nconst api = { SK: {\n${Object.entries({ ...SK, ...RSK }).map(([k, v]) => k + ': ' + JSON.stringify(v)).join(',\n')}\n}, LONG: ${JSON.stringify([...LONG, ...LONG2])} };\nif (typeof module !== 'undefined') module.exports = api; else root.MathPath = api;\n})(typeof window !== 'undefined' ? window : globalThis);\n`);
console.log('worked solutions', Object.values(SK).reduce((a, x) => a + x.solved.length, 0), 'set sizes', Object.values(SK).map(x => x.sets.map(y => y.ids.length).join('+')).join(' ')); console.log(err); if (err.length) process.exitCode = 1;
