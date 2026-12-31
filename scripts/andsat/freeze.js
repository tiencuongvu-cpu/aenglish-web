/* Opens a new bank release for questions added since the last one, so codes and tests given out before keep theirs.
   New Reading & Writing questions go at the end of a file or in a new file; new math templates at the end of the list.
   Run after adding: node scripts/andsat/freeze.js && node scripts/andsat/build-rw.js */
const fs = require('fs'), path = require('path'), B = path.join(__dirname, 'bank.json'), E = path.join(__dirname, '../../public/andsat/js/engine.js');
const rel = fs.existsSync(B) ? JSON.parse(fs.readFileSync(B)) : [], last = rel[rel.length - 1];
const rw = {}; for (const f of fs.readdirSync(path.join(__dirname, 'rw')).filter(f => f.endsWith('.txt') && !/^t\d/.test(f)).sort()) rw[f.slice(0, -4)] = fs.readFileSync(path.join(__dirname, 'rw', f), 'utf8').split(/^#/m).length - 1;
const math = require('../../public/andsat/js/mathgen.js').templates.map(t => t.id);
if (last) {
  const lost = Object.keys(last.rw).filter(s => !(rw[s] >= last.rw[s])); if (lost.length || last.math.some((id, i) => math[i] !== id)) { console.error('Older questions were removed or reordered:', lost.join(' ') || 'math templates'); process.exit(1); }
  if (JSON.stringify(last.rw) === JSON.stringify(rw) && last.math.length === math.length) { console.log('Nothing new; release', rel.length); process.exit(0); }
}
rel.push({ rw, math }); fs.writeFileSync(B, '[\n' + rel.map(r => JSON.stringify(r)).join(',\n') + '\n]\n');
fs.writeFileSync(E, fs.readFileSync(E, 'utf8').replace(/const BANK = \[[^\]]*\]/, 'const BANK = [' + [0, ...rel.map(r => r.math.length)].join(', ') + ']')); console.log('release', rel.length, 'math', math.length, 'R&W', Object.values(rw).reduce((a, b) => a + b));
