/* Full explanations of the Reading & Writing questions: explain/*.txt -> private/andsat/ex/<set>.json, which the page loads
   only when a question is corrected, so the question bank itself stays small. Format and rules: README, "Full explanations".
     node scripts/andsat/explain.js show t3a     the questions of one set as the site shows them (letters A-D)
     node scripts/andsat/explain.js stamp t3     after writing or rereading explain/t3.txt: ties each one to its question's present text
     node scripts/andsat/explain.js check        quotes really in the question, nothing thin, nothing copied; also lists what is missing
   build-rw.js calls build() and stops when a question was edited after its explanation was written. */
const fs = require('fs'), path = require('path'), D = path.join(__dirname, 'explain'), OUT = path.join(__dirname, '../../private/andsat/ex'), BANK = path.join(__dirname, '../../private/andsat/rw.json');
const L = 'ABCD', un$ = s => String(s).replace(/\u00a4/g, '$');
const text = q => un$([q.p, q.p1, q.p2, q.tt, ...(q.notes || []), ...(q.rows || []).map(r => r.join('|')), q.q, ...q.choices.map(c => c.t), L[q.ans]].filter(Boolean).join('\n'));
const mark = q => require('crypto').createHash('sha1').update(text(q)).digest('hex').slice(0, 6);
const files = () => fs.existsSync(D) ? fs.readdirSync(D).filter(f => f.endsWith('.txt')).sort() : [];
function read(err = []) {
  const out = new Map();
  for (const f of files()) for (const b of fs.readFileSync(path.join(D, f), 'utf8').split(/^@/m).slice(1)) {
    const [h, ...ls] = b.trim().split('\n'), [key, stamp] = h.trim().split(/\s+/), id = 'r.' + key, x = { s: [], w: {}, m: '', stamp, f };
    for (const l of ls) { const m = /^([SMABCD]) (.+)$/.exec(l); if (!m) err.push(`${f} ${key} line? ${l}`); else if (m[1] === 'S') x.s.push(m[2]); else if (m[1] === 'M') x.m = m[2]; else x.w[L.indexOf(m[1])] = m[2]; }
    if (out.has(id)) err.push(`${f} ${key} twice`); out.set(id, x);
  }
  return out;
}
/* marks the questions that have a full explanation (x:1) and writes one file per set */
function build(all, err) {
  const X = read(err), by = new Map(all.map(q => [q.id, q])), sets = {};
  for (const [id, x] of X) {
    const q = by.get(id); if (!q) { err.push(`${x.f} ${id} is not in the bank`); continue; }
    if (x.stamp !== mark(q)) err.push(`${x.f} ${id}: ${x.stamp ? 'the question changed after this was written: reread it, then' : 'not stamped yet:'} node scripts/andsat/explain.js stamp ${x.f.slice(0, -4)}`);
    if (x.s.length < 2 || !x.m || [0, 1, 2, 3].some(i => (i === q.ans) === !!x.w[i])) err.push(`${x.f} ${id} needs 2 or more S, one M and a reason for exactly the three wrong choices (key is ${L[q.ans]})`);
    q.x = 1; const [, set, n] = id.split('.'); (sets[set] = sets[set] || {})[n] = { s: x.s, w: x.w, m: x.m };
  }
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  for (const [s, v] of Object.entries(sets)) fs.writeFileSync(path.join(OUT, s + '.json'), JSON.stringify(v).replace(/\$/g, '\u00a4'));
  return X.size;
}
module.exports = { build };
if (require.main === module) {
  const [cmd, arg] = process.argv.slice(2), bank = JSON.parse(fs.readFileSync(BANK, 'utf8')).filter(q => q.sec === 'R'), by = new Map(bank.map(q => [q.id, q]));
  if (cmd === 'show') for (const q of bank.filter(q => q.id.startsWith(`r.${arg}.`))) console.log(`@${q.id.slice(2)} ${q.skill} ${q.d}\n${text(q).split('\n').slice(0, -1 - q.choices.length).join('\n')}\n${q.choices.map((c, i) => `${i === q.ans ? '+' : ' '}${L[i]} ${un$(c.t)}${c.why ? '  || ' + un$(c.why) : ''}`).join('\n')}\nE ${un$(q.e)}\n`);
  else if (cmd === 'stamp') { const f = path.join(D, arg + '.txt'); let n = 0; fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/^@(\S+).*$/gm, (l, k) => { const q = by.get('r.' + k); if (!q) throw Error('no question ' + k); n++; return `@${k} ${mark(q)}`; })); console.log(n, 'stamped'); }
  else if (cmd === 'check') {
    const bad = [], X = read(bad), seen = new Map(), flat = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”"]/g, '').replace(/\s+/g, ' '), wc = s => s.split(/\s+/).length;
    for (const [id, x] of X) {
      const q = by.get(id); if (!q) continue; const src = flat(text(q).replace(/_{4,}/g, un$(q.choices[q.ans].t))) + ' ' + flat(text(q));
      for (const [k, v] of [...x.s.map((s, i) => ['S' + (i + 1), s]), ...Object.entries(x.w).map(([i, w]) => [L[i], w]), ['M', x.m]]) {
        if (wc(v) < (k === 'M' ? 10 : k[0] === 'S' ? 4 : 8)) bad.push(`${id} ${k} thin: ${v}`);
        if (k !== 'M') { if (seen.has(v)) bad.push(`${id} ${k} copied from ${seen.get(v)}`); seen.set(v, id); }
        if (/[—–]/.test(v) && !/[—–]/.test(text(q))) bad.push(`${id} ${k} dash`);
        if (k !== 'M') for (const m of v.matchAll(/"([^"]+)"/g)) for (const part of m[1].split(/\s*(?:\.\.\.|______)\s*/)) { const p = flat(part).replace(/^[ ,.;:?!]+|[ ,.;:?!]+$/g, ''); if (/^[\x00-\x7f]+$/.test(p) && p.split(' ').length > 1 && !src.includes(p)) bad.push(`${id} ${k} quote not in the question: ${p}`); }
      }
    }
    bad.forEach(b => console.log(b)); const sets = {}; bank.forEach(q => { const s = q.id.split('.')[1]; (sets[s] = sets[s] || [0, 0])[X.has(q.id) ? 0 : 1]++; });
    console.log(`${X.size} of ${bank.length} questions have a full explanation; ${bad.length} things to look at. Sets left: ${Object.entries(sets).filter(([, v]) => v[1]).length}`);
  }
}
