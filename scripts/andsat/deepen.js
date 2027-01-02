/* One-time merge of scripts/andsat/deep/<book>-*.txt into the chapters: types and worked examples go before the first
   drill, the summary before the practice set. Safe to rerun: earlier merged text is replaced (it sits between %deep marks). */
const fs = require('fs'), path = require('path'), B = path.join(__dirname, '../../private/andsat/books'), D = path.join(__dirname, 'deep');
let n = 0; fs.readdirSync(D).filter(f => /\.txt$/.test(f)).sort().forEach(f => { const book = f.replace(/-.*/, ''); fs.readFileSync(path.join(D, f), 'utf8').split(/^=== /m).slice(1).forEach(s => {
  const [name, ...r] = s.split('\n'), p = path.join(B, book, name.trim() + '.md'); let body = r.join('\n').trim(), t = fs.readFileSync(p, 'utf8').replace(/^%deep\n[\s\S]*?^%end\n/gm, '');
  const k = body.lastIndexOf('\n:::sum'); const sum = k < 0 ? '' : body.slice(k + 1).trim(); if (k >= 0) body = body.slice(0, k);
  const mark = x => `%deep\n${x.trim()}\n%end\n`, at = re => { const m = re.exec(t); return m ? m.index : -1; };
  let i = at(/^@(drill|ex|qs) /m); if (i < 0) i = t.length; t = t.slice(0, i) + mark(body) + t.slice(i);
  if (sum) { let j = at(/^@qs /m); if (j < 0) { t = t.replace(/\n*$/, '\n'); j = t.length; } t = t.slice(0, j) + mark(sum) + t.slice(j); }
  fs.writeFileSync(p, t); n++; }); }); /* "Vượt đề thật": a closing set harder than the real test. Math uses the set of the skill in mq/u*.txt, reading and
   writing the first two questions of each skill in rw/y2.txt; the other two go into the long workbook modules. */
const P = path.join(__dirname, '../../public/andsat'), bank = JSON.parse(fs.readFileSync(P + '/../../private/andsat/rw.json')), PATH = require(P + '/js/mathpath.js').SK, num = id => id.match(/\d+/g).map(Number);
const tail = (k, n) => bank.filter(q => q.skill === k && /^r\.y2\./.test(q.id)).map(q => q.id).slice(0, n);
const box = (t, ids) => `%deep
## Vượt đề thật
Nhóm này **cố ý khó hơn** câu khó của đề thật, theo đúng dạng câu của đề. Quen với mức này thì vào phòng thi bạn còn dư sức. ${t}
@qs Vượt đề thật: ${ids.join(' ')}
%end
`;
const add = (book, re, t, ids) => { const f = fs.readdirSync(path.join(B, book)).find(f => re.test(f)), p = path.join(B, book, f); let s = fs.readFileSync(p, 'utf8').replace(/^%deep\n## Vượt đề thật\n[\s\S]*?^%end\n/gm, ''); fs.writeFileSync(p, s.replace(/\n*$/, '\n') + box(t, ids)); };
for (const k of 'WIC TSP CTC CID COT COQ INF TRA SYN'.split(' ')) add('rw', new RegExp(`^\\d+-${k.toLowerCase()}`), 'Không bấm giờ ở lần đầu: làm chậm, và nói được vì sao **từng** đáp án sai.', tail(k, 2));
const SK = require(P + '/js/content.js').SKILLS; for (const k in PATH) if (SK[k][0] === 'M') add('math', new RegExp(`^\\d+-${k.toLowerCase()}\\.md`), 'Mỗi câu cho mình tối đa 4 phút. Hết giờ thì đọc **dòng đầu** của lời giải rồi tự làm tiếp.', PATH[k].sets.find(s => /vượt/i.test(s.t)).ids);
add('np', /^16-/, 'Bốn câu ngữ pháp khó nhất kho đề. Bóc lõi câu ra giấy trước khi chọn.', [...tail('BOU', 2), ...tail('FSS', 2)]);
console.log(n, 'chapters deepened');
