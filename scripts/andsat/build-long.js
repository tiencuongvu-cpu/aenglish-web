/* Timed modules that are longer and harder than the real test -> public/andsat/js/long.js, used by the site, the class
   assign form and the server. The questions come from the books' "vượt sức" chapters (@qs lines) and from mathpath.js.
   A module never changes once live (class tasks store its key): to add one, put it at the end of LIST and run this file. */
const fs = require('fs'), path = require('path'), at = p => path.join(__dirname, '../../public/andsat', p);
const MP = require(at('js/mathpath.js')), E = require(at('js/engine.js')); E.setRW(JSON.parse(fs.readFileSync(at('../../private/andsat/rw.json'))));
const book = f => [...fs.readFileSync(at('../../private/andsat/books/' + f + '.md'), 'utf8').matchAll(/^@qs [^:]*: (.*)$/gm)].flatMap(m => m[1].trim().split(/\s+/));
/* 33 questions, three a skill in the order of the real test: one Hard (p17-p27), then two Extreme (x14-x24) */
const fresh = m => Array.from({ length: 11 }, (_, i) => [`r.p${17 + i}.${7 + m}`, `r.x${14 + i}.${9 + 2 * m}`, `r.x${14 + i}.${10 + 2 * m}`]).flat();
const LIST = [
  { k: 'R1', sec: 'R', t: 'Reading and Writing dài 1', min: 40, ids: book('bt/17-vuot-suc-1') },
  { k: 'R2', sec: 'R', t: 'Reading and Writing dài 2', min: 40, ids: book('bt/18-vuot-suc-2') },
  { k: 'R3', sec: 'R', t: '16 đoạn dài hơn đề thật', min: 26, ids: book('x/18-doan-dai') },
  { k: 'M1', sec: 'M', t: 'Math dài 1', min: 50, ids: MP.LONG[0].ids },
  { k: 'M2', sec: 'M', t: 'Math dài 2', min: 50, ids: MP.LONG[1].ids },
  { k: 'M3', sec: 'M', t: 'Math dài 3', min: 50, ids: book('bm/25-vuot-suc-1') },
  { k: 'M4', sec: 'M', t: 'Math dài 4', min: 50, ids: book('bm/26-vuot-suc-2') },
  { k: 'M5', sec: 'M', t: 'Math dài 5, toàn câu cực khó', min: 50, ids: book('x/19-toan-vuot-suc') },
  { k: 'R4', sec: 'R', t: 'Reading and Writing dài 3, khó hơn đề thật', min: 42, ids: fresh(0) },
  { k: 'R5', sec: 'R', t: 'Reading and Writing dài 4, khó hơn đề thật', min: 42, ids: fresh(1) },
  { k: 'M6', sec: 'M', t: 'Math dài 6, toàn câu cực khó', min: 50, ids: MP.LONG[2].ids },
  { k: 'M7', sec: 'M', t: 'Math dài 7, toàn câu cực khó', min: 50, ids: MP.LONG[3].ids },
];
const out = at('js/long.js'), old = fs.existsSync(out) ? require(out) : [], err = [];
for (const x of LIST) {
  const bad = x.ids.filter(id => { const q = E.get(id); return !q || (q.sec !== x.sec); });
  if (bad.length) err.push(x.k + ' unknown or wrong section: ' + bad); if (new Set(x.ids).size !== x.ids.length) err.push(x.k + ' has a question twice');
  if (x.ids.length < 15 || x.ids.length > 40) err.push(x.k + ' has ' + x.ids.length);
  const o = old.find(y => y.k === x.k); if (o && o.ids.join() !== x.ids.join()) err.push(x.k + ' is live and must not change');
}
if (err.length) { console.log(err.join('\n')); process.exit(1); }
fs.writeFileSync(out, `/* built by scripts/andsat/build-long.js, do not edit */\n(function (root) {\nconst api = ${JSON.stringify(LIST)};\nif (typeof module !== 'undefined') module.exports = api; else root.LongMods = api;\n})(typeof window !== 'undefined' ? window : globalThis);\n`);
console.log(LIST.map(x => `${x.k} ${x.ids.length}q ${x.min}m hard:${x.ids.filter(id => 'HX'.includes(E.get(id).d)).length}`).join(' | '));
