/* Writes the teacher's book data/books/gv: lesson plans for Basic 1400 (12 weeks) and Intensive 1600 (8 weeks), two 90-minute lessons a week.
   Weeks follow the two courses of the site; the lesson texts are in teacher-lessons.js; class questions are ones that no other book uses. */
/* Book chapters are live and class tasks use them (js/long.js), so their math stays on bank release 3. */
const BOOK = new Set(require('./bank.json')[2].math);
const fs = require('fs'), path = require('path'), P = path.join(__dirname, '../../public/andsat'), D = P + '/../../private/andsat/books';
const C = require(P + '/js/content.js'), G = require(P + '/js/mathgen.js'), bank = JSON.parse(fs.readFileSync(P + '/../../private/andsat/rw.json')), L = require('./teacher-lessons.js');
const used = new Set(); for (const b of fs.readdirSync(D)) if (b !== 'gv' && !b.endsWith('.json')) for (const f of fs.readdirSync(`${D}/${b}`)) for (const m of fs.readFileSync(`${D}/${b}/${f}`, 'utf8').matchAll(/\b[rm]\.[\w.]+/g)) used.add(m[0]);
const num = id => id.match(/\d+/g).map(Number), R = Object.keys(C.SKILLS).filter(k => C.SKILLS[k][0] === 'R'), M = Object.keys(C.SKILLS).filter(k => C.SKILLS[k][0] === 'M'), n2 = n => String(n).padStart(2, '0');
const old = id => /^r\.(p[1-4]|v\d|b\d|x[12])\./.test(id);
const free = bank.filter(q => q.sec === 'R' && !used.has(q.id) && (/^r\.(c1|p[5-9]|p1[0-6])\./.test(q.id) || /^r\.x([3-9]|1[0-3])\./.test(q.id) || old(q.id))).sort((a, b) => old(a.id) - old(b.id) || num(a.id)[0] - num(b.id)[0] || num(a.id)[1] - num(b.id)[1]);
const near = { E: 'EMHX', M: 'MHEX', H: 'HXME', X: 'XHME' }, seen = new Set(); let c = 0;
const pick = s => { const d = s.slice(-1), k = s.slice(0, -1); if (C.SKILLS[k][0] === 'R') { for (const e of near[d]) { const i = free.findIndex(q => q.skill === k && q.d === e); if (i >= 0) return free.splice(i, 1)[0].id; } throw Error('no question ' + s); }
  const T = G.templates.filter(t => BOOK.has(t.id) && t.skill === k && t.d === d); for (let z = 900 + ++c * 3; ; z++) { const id = T[c % T.length].id, q = G.make(id, z, 0); if (!seen.has(q.q + q.fig)) { seen.add(q.q + q.fig); return `m.${id}.${z}`; } } };
const practice = sk => [['Reading & Writing', R], ['Math', M]].map(([b, l]) => { const n = [...new Set(sk)].filter(k => l.includes(k)).map(k => l.indexOf(k) + 2).sort((a, z) => a - z); return n.length ? `sách Bài tập ${b} chương ${n.join(', ')}` : ''; }).filter(Boolean).join('; ');
const TIME = [['10', 'Ôn sổ lỗi', 'Mỗi bạn chọn một câu sai trong tuần, nói **killer word** (từ làm đáp án sai) trong 30 giây'], ['10', 'Mở bài', 'Câu hỏi mở đầu bên dưới. Cho cả lớp gõ câu trả lời vào chat **cùng lúc**, rồi mới bàn'], ['20', 'Giảng', 'Theo mục Giảng. Dừng sau mỗi ý để một bạn nói lại bằng lời của mình'], ['25', 'Làm chung', 'Câu trên lớp, bấm **Trình chiếu**. Mỗi câu: làm một mình, giơ đáp án cùng lúc, hai bạn khác đáp án tranh luận'], ['15', 'Luyện tính giờ', 'Mở phần luyện của kỹ năng này trên trang, 10 câu, đồng hồ 12 phút, không ai được hỏi'], ['10', 'Chốt bài', 'Câu hỏi cuối giờ. Mỗi bạn viết một dòng "lần sau khi thấy ... mình sẽ ..."']];
/* the Intensive course chooses first, so that it gets the hardest questions */
for (const wk of [...L.c1600, ...L.c1400]) for (const x of [wk.a, wk.b]) x.ids = x.q.split(' ').map(pick);
/* answers to the opening and closing questions, words to say, and how to stretch or help: teacher-key.txt */
const KEY = {}; fs.readFileSync(path.join(__dirname, 'teacher-key.txt'), 'utf8').split(/^# /m).slice(1).forEach(b => { const [h, ...r] = b.trim().split('\n'); KEY[h.trim()] = Object.fromEntries(r.map(l => { const i = l.indexOf(': '); return [l.slice(0, i), l.slice(i + 2)]; })); });
const lesson = (x, label, kid) => { const K = KEY[kid]; if (!K || !['hook', 'say', 'exit', 'up', 'down'].every(k => K[k])) throw Error('teacher-key.txt: ' + kid); return `## ${label}: ${x.t}
> rule **Mục tiêu.** ${x.goal}
:::think Câu hỏi mở đầu
${x.hook}
:::
> key **Đáp án câu mở đầu.** ${K.hook}
> rule **Nói với lớp.** ${K.say}
### Giảng
${x.teach.map((t, i) => `${i + 1}. ${t}`).join('\n')}
### Học sinh hay mắc
| Học sinh nói hoặc làm | Thầy cô hỏi lại |
${x.slips.map(s => `| ${s[0]} | ${s[1]} |`).join('\n')}
@qs Câu trên lớp, ${label.toLowerCase()}: ${x.ids.join(' ')}
:::tip Câu hỏi cuối giờ
${x.exit}
:::
> key **Gợi ý trả lời câu cuối giờ.** ${K.exit}
### Lớp có nhiều trình độ
| Bạn đi nhanh | Bạn cần thêm trợ giúp |
| ${K.up} | ${K.down} |
`; };
fs.mkdirSync(D + '/gv', { recursive: true }); let n = 0; const w = (slug, s) => fs.writeFileSync(`${D}/gv/${n2(++n)}-${slug}.md`, s.trim() + '\n');
L.front.forEach(([slug, s]) => w(slug, s.replace('@TIME', '| Phút | Phần | Làm gì |\n' + TIME.map(r => `| ${r.join(' | ')} |`).join('\n'))));
/* five-minute vocabulary warm-up: ten words of the week's units, blanked in their second example sentence */
const DEEP = JSON.parse(fs.readFileSync(D + '/words.json')), CV = require('../../public/andsat/js/content.js').VOCAB;
const warm = (wk, i, key) => { const m = /Từ vựng bài (\d+) đến (\d+)/.exec(wk.hw.join(' ')), a = m ? +m[1] : 1 + (i * 5) % 36, b = m ? +m[2] : a + 4, per = CV.filter(v => v.u >= a && v.u <= b), out = [];
  for (let k = 0; out.length < 10 && k < per.length; k++) { const v = per[(k * 17 + i * 3) % per.length], x = (DEEP[v.w] || {}).x || '', re = new RegExp('\\b' + v.w + '\\b', 'i'); if (re.test(x) && !/ /.test(v.w) && !out.some(o => o.w === v.w)) out.push({ w: v.w, t: `- ${x.replace(re, v.w[0] + '_____')} => ${v.w} || ${v.m.replace(/^\(.*?\) /, '')}` }); }
  return `## Khởi động từ vựng, 5 phút\nDùng ở đầu buổi 1 tuần sau, để kiểm tra từ của tuần này. Đọc to câu, cả lớp gõ từ cùng lúc, rồi hỏi thêm **trái nghĩa** và một từ **cùng họ**.\n@drill Mười từ từ bài ${a} đến ${b}\n${out.map(o => o.t).join('\n')}\n`; };
for (const [key, name, part, arr] of [['k1400', 'Basic 1400', 'Phần 2: Khóa Basic 1400, 12 tuần', L.c1400], ['k1600', 'Intensive 1600', 'Phần 3: Khóa Intensive 1600, 8 tuần', L.c1600]]) arr.forEach((wk, i) => w(`${key}-tuan-${i + 1}`, `# ${name}, tuần ${i + 1}: ${wk.t}
% part: ${part}
% desc: ${wk.d}
> en ${wk.en}
${lesson(wk.a, 'Buổi 1', `${key.slice(1)}-${i + 1}a`)}
${lesson(wk.b, 'Buổi 2', `${key.slice(1)}-${i + 1}b`)}
${warm(wk, i, key)}## Bài về nhà
${wk.hw.map(h => `- ${h}`).join('\n')}
- Luyện: ${practice(wk.sk)}. ${key === 'k1400' ? 'Làm nhóm Khởi động và Vừa sức; bạn nào đúng trên hai phần ba thì làm thêm nhóm Khó.' : 'Làm thẳng nhóm Khó và Cực khó.'}
- Sổ lỗi: 10 phút mỗi ngày, làm lại các câu tới hạn.${wk.mock ? `\n- **Thi thử:** ${wk.mock}` : ''}`));
L.back.forEach(([slug, s]) => w(slug, s)); console.log('gv', n, 'chapters');
