/* One-time merge of scripts/andsat/deep/<book>-*.txt into the chapters: types and worked examples go before the first
   drill, the summary before the practice set. Safe to rerun: earlier merged text is replaced (it sits between %deep marks). */
const fs = require('fs'), path = require('path'), B = path.join(__dirname, '../../public/andsat/data/books'), D = path.join(__dirname, 'deep');
let n = 0; fs.readdirSync(D).filter(f => /\.txt$/.test(f)).sort().forEach(f => { const book = f.replace(/-.*/, ''); fs.readFileSync(path.join(D, f), 'utf8').split(/^=== /m).slice(1).forEach(s => {
  const [name, ...r] = s.split('\n'), p = path.join(B, book, name.trim() + '.md'); let body = r.join('\n').trim(), t = fs.readFileSync(p, 'utf8').replace(/^%deep\n[\s\S]*?^%end\n/gm, '');
  const k = body.lastIndexOf('\n:::sum'); const sum = k < 0 ? '' : body.slice(k + 1).trim(); if (k >= 0) body = body.slice(0, k);
  const mark = x => `%deep\n${x.trim()}\n%end\n`, at = re => { const m = re.exec(t); return m ? m.index : -1; };
  let i = at(/^@(drill|ex|qs) /m); if (i < 0) i = t.length; t = t.slice(0, i) + mark(body) + t.slice(i);
  if (sum) { let j = at(/^@qs /m); if (j < 0) { t = t.replace(/\n*$/, '\n'); j = t.length; } t = t.slice(0, j) + mark(sum) + t.slice(j); }
  fs.writeFileSync(p, t); n++; }); }); console.log(n, 'chapters deepened');
