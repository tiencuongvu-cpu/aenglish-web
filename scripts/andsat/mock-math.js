/* Chooses the math templates of the mock tests and writes them into MOCKM in js/engine.js.
   A test that is already in MOCKM never changes: the script only adds tests that are missing, lowest number first.
   A template should not come back within eight tests on the harder route (Module 1 and the harder Module 2); after that the least used one goes first.
   Run after adding a new test's three files and running build-rw.js:  node scripts/andsat/mock-math.js
   It also adds the new test's fingerprint to mock-hash.json, which check-engine.js compares.
   --renew 1-56 chooses those tests again from the whole bank. Results keep their own question ids, so finished and unfinished tests still open
   (check-resume.js proves it), but two students who sit the same test before and after get different questions: only with the owner's approval. */
const fs = require('fs'), path = require('path'), at = p => path.join(__dirname, '../../public/andsat', p), FILE = at('js/engine.js');
const E = require(FILE), MG = require(at('js/mathgen.js')); E.setRW(JSON.parse(fs.readFileSync(at('../../private/andsat/rw.json'))));
const { FIRST, PLAN, HARDER, table } = E.mockMath, ORDER = 'EMHX', T = MG.templates, IX = Object.fromEntries(T.map((t, i) => [t.id, i]));
const by = {}; T.filter(t => !MG.retired.has(t.id)).forEach(t => { ((by[t.skill] = by[t.skill] || {})[t.d] = by[t.skill][t.d] || []).push(t); });
const tpl = id => id.split('.')[1], uses = {}, seen = {}, seenE = {}, arg = process.argv.indexOf('--renew'), [from, to] = arg > 0 ? process.argv[arg + 1].split('-').map(Number) : [0, 0], renew = n => n >= from && n <= to;
/* a student meets Module 1 and one of the two second modules, so those count half */
const count = (n, mods) => mods.forEach((m, i) => m.forEach(id => { uses[id] = (uses[id] || 0) + (i ? .5 : 1); const o = i === 1 ? seenE : seen; (o[id] = o[id] || []).push(n); }));
const GAP = 8, near = (L, n) => (L || []).reduce((c, k) => { const g = Math.abs(k - n); return g && g < GAP ? c + 12 + GAP - g : c; }, 0);
/* how much a template costs in test n: seen in a test close by, then how often it is used at all */
const price = (id, n, which) => near(seen[id], n) + near(seenE[id], n) * (which === 'E' ? .5 : which === 1 ? .3 : 0) + (uses[id] || 0);
const modules = n => { const m1 = E.buildMath(100 + n, 1).map(tpl), u = new Set(m1); return [m1, E.buildMath(100 + n, 'E', u).map(tpl), E.buildMath(100 + n, 'H', u).map(tpl)]; };

function choose(n, which, taken, ps, gs) {
  const r = MG.kit(MG.rng(n * 977 + (which === 1 ? 1 : which === 'E' ? 2 : 3))), P = PLAN[which];
  const slots = P.sk.map(s => /^P\d$/.test(s) ? ps[+s[1] - 1] : /^G\d$/.test(s) ? gs[+s[1] - 1] : s), ds = (E.hardMock(n) ? HARDER[which] : P.d).split('');
  let best = null;
  for (let go = 0; go < 1500; go++) {
    const want = r.sh(ds), used = new Set(taken), out = []; let cost = 0;
    for (const i of r.sh(slots.map((_, i) => i))) {
      const pool = (by[slots[i]][want[i]] || []).filter(t => !used.has(t.id)); if (!pool.length) { cost = Infinity; break; }
      const ps = pool.map(t => price(t.id, n, which)), low = Math.min(...ps), t = r.p(pool.filter((_, k) => ps[k] === low)); used.add(t.id); out.push(t.id); cost += low;
    }
    if (cost < (best ? best.cost : Infinity)) best = { cost, out };
  }
  if (!best) throw new Error('test ' + n + ' module ' + which + ': no set of templates fits');
  return best.out.sort((a, b) => ORDER.indexOf(T[IX[a]].d) - ORDER.indexOf(T[IX[b]].d));
}
const add = {}, fixed = Object.fromEntries(Object.entries(table).filter(([k]) => !renew(+k))), tests = E.mocks().map(s => +s.slice(1)).sort((a, b) => a - b);
for (const n of tests) if (!renew(n) && (n < FIRST || fixed[n])) count(n, modules(n));
for (const n of tests) {
  if (n < FIRST || fixed[n]) continue;
  if (!renew(n) && Object.keys(fixed).some(k => +k > n)) throw new Error('test ' + n + ' is missing although a later test is fixed: add tests in order');
  const r = MG.kit(MG.rng(n * 77 + 5)), ps = r.sh(['RAT', 'PCT', 'DAT1', 'DAT2', 'PRB', 'INFS', 'CLM']), gs = w => MG.kit(MG.rng(n * 131 + w)).sh(['ARV', 'ANG', 'TRI', 'CIR']);
  const m1 = choose(n, 1, [], ps, gs(1)), e = choose(n, 'E', m1, ps, gs(2)), h = choose(n, 'H', m1, ps, gs(3)); count(n, [m1, e, h]);
  add[n] = [m1, e, h].map(m => m.map(id => IX[id].toString(36).padStart(2, '0')).join('')).join(' ');
}
const all = { ...fixed, ...add };
fs.writeFileSync(FILE, fs.readFileSync(FILE, 'utf8').replace(/const MOCKM = \{[^}]*\};/, `const MOCKM = {${Object.keys(all).map(k => `\n  ${k}: '${all[k]}'`).join(',')}\n};`));
delete require.cache[require.resolve(FILE)]; const N = require(FILE); N.setRW(JSON.parse(fs.readFileSync(at('../../private/andsat/rw.json'))));
const H = path.join(__dirname, 'mock-hash.json'), hash = fs.existsSync(H) ? JSON.parse(fs.readFileSync(H)) : {}; let fresh = 0;
for (const [k, v] of Object.entries(N.fingerprints())) if (!(k in hash) || renew(+(k.match(/^full(\d+)-/) || [])[1])) { hash[k] = v; fresh++; }
fs.writeFileSync(H, JSON.stringify(hash, null, 1) + '\n'); console.log('tests added:', Object.keys(add).join(' ') || 'none', '| fingerprints added:', fresh);
