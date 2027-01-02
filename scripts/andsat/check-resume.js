/* Proves that changing the question lists of the mock tests (mock-math.js --renew) breaks nothing a student already has.
   Each mock test is begun with the OLD engine and stopped at every point (each module half done, and between modules); it is then saved as JSON, opened and
   finished with the NEW one. Finished results are marked again by the new engine, as the server does, and must give the same score and the same questions.
   Use:  git worktree add /tmp/old <commit before the change>  then  node scripts/andsat/check-resume.js /tmp/old  */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '../..'), old = process.argv[2];
if (!old) { console.log('give the folder of the old version'); process.exit(1); }
const load = r => { const E = require(path.resolve(r, 'public/andsat/js/engine.js')); E.setRW(JSON.parse(fs.readFileSync(path.join(r, 'private/andsat/rw.json')))); return E; };
const O = load(old), N = load(root), copy = x => JSON.parse(JSON.stringify(x)), bad = []; let states = 0, asked = 0;
const plain = q => JSON.stringify(q && { ...q, explain: undefined });
const fill = (E, m, p, half) => m.qs.forEach((id, i) => { if (half && i >= m.qs.length / 2) return; const q = E.get(id), ok = (E.hash(id + p) % 100) / 100 < p; m.ans[id] = q.type === 'spr' ? (ok ? String(q.ans) : '-99') : ok ? q.ans : (q.ans + 1) % 4; });
const same = (S, where) => S.mods.forEach(m => m.qs.forEach(id => { asked++; const q = N.get(id); if (!q || (m.sec === 'M' && plain(q) !== plain(O.get(id)))) bad.push(where + ' ' + id); }));
const finish = (E, S, p) => { for (;;) { fill(E, S.mods[S.mi], p); if (E.next(S) === 'end') return S; S.mi++; } };
for (const k of O.mocks().map(s => s.slice(1))) for (const p of [.3, .95]) {
  const S = O.start('full', k);
  for (;;) {
    for (const half of [true, false]) { fill(O, S.mods[S.mi], p, half); const R = copy(S), w = `full ${k} module ${S.mi + 1} ${half ? 'half done' : 'answered'}`; same(R, w); states++;
      finish(N, R, p); const shape = R.mods.map(m => m.sec + m.qs.length).join(), r = N.result(R); if (shape !== 'R27,R27,M22,M22' || !(r.rw >= 200 && r.math >= 200) || R.mods.some(m => new Set(m.qs).size !== m.qs.length) || !R.mods.every(m => m.qs.every(id => N.get(id)))) bad.push(w + ' ' + shape); }
    if (O.next(S) === 'end') break; S.mi++;
  }
  const a = O.result(S), b = N.result(copy(S)); same(S, `result ${k}`); if (a.rw !== b.rw || a.math !== b.math) bad.push(`score ${k}: ${a.rw}+${a.math} became ${b.rw}+${b.math}`);
}
console.log('unfinished states', states, 'questions opened', asked, 'bad', bad.length, bad.slice(0, 8)); if (bad.length) process.exitCode = 1;
