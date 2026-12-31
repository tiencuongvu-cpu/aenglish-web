/* solved.txt + the h*.txt hard questions -> public/andsat/js/mathpath.js: worked solutions and two fixed question sets for each math skill.
   solved.txt block: "@question id = correct answer", R how to read it, W name of a method, s its steps, X a typical wrong attempt, T what to remember.
   A set never changes once live: add a new set after the others instead. Run after build-rw.js. */
const fs = require('fs'), path = require('path'), at = p => path.join(__dirname, p);
const MG = require('../../public/andsat/js/mathgen.js'), CT = require('../../public/andsat/js/content.js'), RW = JSON.parse(fs.readFileSync(at('../../public/andsat/data/rw.json')));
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
for (const s in SK) if (SK[s].solved.length !== 2) err.push(s + ' solved ' + SK[s].solved.length);
fs.writeFileSync(at('../../public/andsat/js/mathpath.js'), `/* Written by scripts/andsat/build-mathpath.js: do not edit by hand. */\n(function (root) {\nconst api = { SK: {\n${Object.entries(SK).map(([k, v]) => k + ': ' + JSON.stringify(v)).join(',\n')}\n} };\nif (typeof module !== 'undefined') module.exports = api; else root.MathPath = api;\n})(typeof window !== 'undefined' ? window : globalThis);\n`);
console.log('worked solutions', Object.values(SK).reduce((a, x) => a + x.solved.length, 0), 'set sizes', Object.values(SK).map(x => x.sets.map(y => y.ids.length).join('+')).join(' ')); console.log(err); if (err.length) process.exitCode = 1;
