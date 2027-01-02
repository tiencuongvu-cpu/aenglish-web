/* Checks the weeks of both courses and of the free foundation stage: every chapter exists, every set can be filled at its level, and how much of Math each area gets.
   Run: node scripts/andsat/check-program.js */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '../..');
global.MathGen = require(R + '/public/andsat/js/mathgen.js');
const C = require(R + '/public/andsat/js/content.js'), E = require(R + '/public/andsat/js/engine.js');
E.setRW(JSON.parse(fs.readFileSync(R + '/private/andsat/rw.json')));
const B = Object.fromEntries(JSON.parse(fs.readFileSync(R + '/private/andsat/books/index.json')).map(b => [b.id, new Set(b.ch.map(c => +c.n))]));
let bad = 0; const no = (...a) => { bad++; console.log('PROBLEM', ...a); };
for (const [name, K, h, N = h ? 10 : 15] of [['Foundation', C.COURSE10, 0, 10], ['Basic', C.COURSE15, 0], ['Intensive', C.COURSE, 1]]) {
  const area = {}, seen = new Set();
  K.weeks.forEach((w, i) => {
    for (const x of `${w.rd} ${w.md}`.split(' ')) { const [b, n] = x.split(':'); n.split(',').forEach(c => { if (!B[b] || !B[b].has(+c)) no(name, i + 1, x); }); }
    [...w.rw, ...w.m, ...(w.rev || [])].forEach(s => { if (!C.SKILLS[s]) no(name, i + 1, 'skill', s); }); [...w.rw, ...w.m].forEach(s => seen.add(s));
    [...w.m, ...(w.rev || [])].forEach(s => { area[C.SKILLS[s][1]] = (area[C.SKILLS[s][1]] || 0) + 1; });
    for (const [s, n, d] of [[w.rw, N, w.lv], [w.m, N, h ? 'X' : w.lm || w.lv], [w.rev, 10, w.lm || w.lv], [w.rw, 6, w.lv], [[...w.m, ...(w.rev || [])], 6, w.lm || w.lv]]) if (s) for (let seed = 1; seed < 30; seed++) {
      const ids = E.pick({ skills: s, diff: d, n, seed }); if (ids.length !== n || new Set(ids).size !== n) no(name, i + 1, s.join(), d, ids.length);
      ids.forEach(id => { const L = E.get(id).d; if (!(d === 'MIX' ? 'EMH' : d).includes(L)) area['off:' + s.join() + d + L] = 1; });
      if (d !== 'X' && !E.readCode(E.codeOf({ skills: s, diff: d, n, seed }))) no(name, i + 1, 'code', d);
    }
    if (w.mock) { const [k, v] = w.mock.split(':'); try { E.start(k, v); } catch (e) { no(name, i + 1, w.mock); } }
  });
  console.log(name, area, 'not taught:', Object.keys(C.SKILLS).filter(s => !seen.has(s)).join() || 'none');
}
console.log('problems', bad); process.exit(bad ? 1 : 0);
