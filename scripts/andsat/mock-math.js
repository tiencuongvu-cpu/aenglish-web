/* Chooses the math templates of new mock tests (from test 25 on) and writes them into MOCKM in js/engine.js.
   A test that is already in MOCKM never changes: the script only adds tests that are missing, lowest number first.
   For each new test it looks at the lower-numbered tests only, and prefers the templates that they used least.
   Run after adding a new test's three files and running build-rw.js:  node scripts/andsat/mock-math.js
   It also adds the new test's fingerprint to mock-hash.json, which check-engine.js compares. */
const fs = require('fs'), path = require('path'), at = p => path.join(__dirname, '../../public/andsat', p), FILE = at('js/engine.js');
const E = require(FILE), MG = require(at('js/mathgen.js')); E.setRW(JSON.parse(fs.readFileSync(at('../../private/andsat/rw.json'))));
const { FIRST, PLAN, HARDER, table } = E.mockMath, ORDER = 'EMHX', T = MG.templates, IX = Object.fromEntries(T.map((t, i) => [t.id, i]));
const by = {}; T.filter(t => !MG.retired.has(t.id)).forEach(t => { ((by[t.skill] = by[t.skill] || {})[t.d] = by[t.skill][t.d] || []).push(t); });
const tpl = id => id.split('.')[1], uses = {}, last = {};
/* a student meets Module 1 and one of the two second modules, so those count half */
const count = (n, mods) => mods.forEach((m, i) => m.forEach(id => { uses[id] = (uses[id] || 0) + (i ? .5 : 1); last[id] = n; }));
const modules = n => { const m1 = E.buildMath(100 + n, 1).map(tpl), u = new Set(m1); return [m1, E.buildMath(100 + n, 'E', u).map(tpl), E.buildMath(100 + n, 'H', u).map(tpl)]; };

function choose(n, which, taken, ps, gs) {
  const r = MG.kit(MG.rng(n * 977 + (which === 1 ? 1 : which === 'E' ? 2 : 3))), P = PLAN[which];
  const slots = P.sk.map(s => /^P\d$/.test(s) ? ps[+s[1] - 1] : /^G\d$/.test(s) ? gs[+s[1] - 1] : s), ds = (E.hardMock(n) ? HARDER[which] : P.d).split('');
  let best = null;
  for (let go = 0; go < 400; go++) {
    const want = r.sh(ds), used = new Set(taken), out = []; let cost = 0;
    for (const i of r.sh(slots.map((_, i) => i))) {
      const pool = (by[slots[i]][want[i]] || []).filter(t => !used.has(t.id)); if (!pool.length) { cost = Infinity; break; }
      const low = Math.min(...pool.map(t => uses[t.id] || 0)), few = pool.filter(t => (uses[t.id] || 0) === low), old = Math.min(...few.map(t => last[t.id] || 0));
      const t = r.p(few.filter(t => (last[t.id] || 0) === old)); used.add(t.id); out.push(t.id); cost += (low + 1) ** 2 + (last[t.id] && n - last[t.id] < 4 ? 4 : 0);
    }
    if (cost < (best ? best.cost : Infinity)) best = { cost, out };
  }
  if (!best) throw new Error('test ' + n + ' module ' + which + ': no set of templates fits');
  return best.out.sort((a, b) => ORDER.indexOf(T[IX[a]].d) - ORDER.indexOf(T[IX[b]].d));
}
const add = {}, tests = E.mocks().map(s => +s.slice(1)).sort((a, b) => a - b);
for (const n of tests) {
  if (n < FIRST || table[n]) { count(n, modules(n)); continue; }
  if (Object.keys(table).some(k => +k > n)) throw new Error('test ' + n + ' is missing although a later test is fixed: add tests in order');
  const r = MG.kit(MG.rng(n * 77 + 5)), ps = r.sh(['RAT', 'PCT', 'DAT1', 'DAT2', 'PRB', 'INFS', 'CLM']), gs = w => MG.kit(MG.rng(n * 131 + w)).sh(['ARV', 'ANG', 'TRI', 'CIR']);
  const m1 = choose(n, 1, [], ps, gs(1)), e = choose(n, 'E', m1, ps, gs(2)), h = choose(n, 'H', m1, ps, gs(3)); count(n, [m1, e, h]);
  add[n] = [m1, e, h].map(m => m.map(id => IX[id].toString(36).padStart(2, '0')).join('')).join(' ');
}
const all = { ...table, ...add };
fs.writeFileSync(FILE, fs.readFileSync(FILE, 'utf8').replace(/const MOCKM = \{[^}]*\};/, `const MOCKM = {${Object.keys(all).map(k => `\n  ${k}: '${all[k]}'`).join(',')}\n};`));
delete require.cache[require.resolve(FILE)]; const N = require(FILE); N.setRW(JSON.parse(fs.readFileSync(at('../../private/andsat/rw.json'))));
const H = path.join(__dirname, 'mock-hash.json'), hash = fs.existsSync(H) ? JSON.parse(fs.readFileSync(H)) : {}; let fresh = 0;
for (const [k, v] of Object.entries(N.fingerprints())) if (!(k in hash)) { hash[k] = v; fresh++; }
fs.writeFileSync(H, JSON.stringify(hash, null, 1) + '\n'); console.log('tests added:', Object.keys(add).join(' ') || 'none', '| fingerprints added:', fresh);
