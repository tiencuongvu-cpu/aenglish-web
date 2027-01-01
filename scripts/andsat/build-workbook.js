/* Writes the two workbooks from the question bank: data/books/bt (Reading & Writing) and data/books/bm (Math).
   Chapter openings come from LESSONS in js/content.js; questions are picked in a fixed order, so running it again gives the same books. */
/* Book chapters are live and class tasks use them (js/long.js), so their math stays on bank release 3. */
const BOOK = new Set(require('./bank.json')[2].math);
const fs = require('fs'), path = require('path'), P = path.join(__dirname, '../../public/andsat');
const C = require(P + '/js/content.js'), G = require(P + '/js/mathgen.js'), bank = JSON.parse(fs.readFileSync(P + '/../../private/andsat/rw.json'));
const D = P + '/../../private/andsat/books', w = (b, n, s) => { fs.mkdirSync(`${D}/${b}`, { recursive: true }); fs.writeFileSync(`${D}/${b}/${n}.md`, s.trim() + '\n'); }, n2 = n => String(n).padStart(2, '0');
const LV = { E: 'Khởi động', M: 'Vừa sức', H: 'Khó', X: 'Cực khó' };
const dash = s => s.replace(/\n/g, ' ');
/* where each skill is taught: [book chapter in rw or math, chapter in Intensive 1600, minutes for the chapter] */
const REF = { WIC: ['4', '3', 20], TSP: ['5', '4', 32], CTC: ['6', '5', 40], CID: ['7', '6', 32], COT: ['8', '7', 38], COQ: ['9', '8', 38], INF: ['10', '9', 38], BOU: ['11', '10', 18], FSS: ['11', '10', 18], TRA: ['12', '11', 20], SYN: ['13', '11', 28], LE1: ['4', '13', 22], LE2: ['5', '13', 22], LF: ['6', '13', 22], SYS: ['7', '13', 24], INQ: ['8', '13', 24], EQV: ['9', '14', 24], NLE: ['10', '14', 26], NLF: ['11', '14', 26], RAT: ['12', '15', 22], PCT: ['13', '15', 22], DAT1: ['14', '15', 22], DAT2: ['15', '15', 20], PRB: ['16', '15', 20], INFS: ['17', '15', 16], CLM: ['18', '15', 16], ARV: ['19', '15', 24], ANG: ['20', '15', 24], TRI: ['21', '15', 24], CIR: ['22', '15', 26] };
const open = (k, part, book) => { const s = C.SKILLS[k], l = C.LESSONS[k], r = REF[k]; return `# ${s[2]}
% part: ${part}
% desc: ${s[3]}
## Nhắc nhanh
${dash(l.what)}
${l.steps.map((x, i) => `${i + 1}. ${dash(x)}`).join('\n')}
> warn ${l.traps.map(dash).join(' ')}
> tip Học lại lý thuyết: chương ${r[0]} sách ${book}${k === 'BOU' || k === 'FSS' ? ' và sách Ngữ pháp cho DSAT' : ''}. Câu cực khó: chương ${r[1]} sách Intensive 1600. Thời gian gợi ý cho cả chương: ${Math.round(r[2] * (book === 'Math' ? 1.6 : 1) / 5) * 5} phút, chưa kể chữa bài.
`; };
const how = (book, n) => `## Cách dùng
1. Làm xong **một nhóm** (ví dụ Khởi động) rồi mới xem lời giải của nhóm đó.
2. Câu sai, và câu đúng nhưng còn phân vân: che lời giải, tự nói lý do từng đáp án bị loại, rồi mới đọc.
3. Nhóm nào sai quá một phần ba số câu thì dừng, học lại chương lý thuyết trước khi sang nhóm khó hơn.
4. Trên web, câu sai tự vào sổ lỗi và được hẹn ngày làm lại.
| Khóa | Làm nhóm nào |
| Khóa Basic 1400 | Khởi động, Vừa sức, Khó. Nhóm Cực khó để dành cho tháng cuối |
| Khóa 1600 | Làm thẳng nhóm Khó và Cực khó, cuối khóa làm hai **module vượt sức**. Sai câu Khó nào thì quay lại nhóm Vừa sức của dạng đó |
> think Làm ít câu mà nói được lý do của từng câu thì tiến nhanh hơn làm nhiều câu rồi chỉ đếm điểm. Đặt mục tiêu theo **số câu đã chữa kỹ**, không theo số câu đã làm.
> en Do one group, check it, and explain every mistake before you go on.
## Bảng theo dõi
Ghi số câu đúng vào ô, làm lại sau hai tuần và ghi cạnh số cũ.
| Chương | Khởi động | Vừa sức | Khó | Cực khó |
${n}`;
// ---------- Reading & Writing
const R = Object.keys(C.SKILLS).filter(k => C.SKILLS[k][0] === 'R'), M = Object.keys(C.SKILLS).filter(k => C.SKILLS[k][0] === 'M'), num = id => id.match(/\d+/g).map(Number);
const taken = new Set(['rw', 'np', 'x', 'tv'].flatMap(b => fs.readdirSync(`${D}/${b}`).flatMap(f => fs.readFileSync(`${D}/${b}/${f}`, 'utf8').match(/\br\.[a-z]+\d*\.\d+/g) || [])));
const old = id => /^r\.(p[1-4]|b\d|x[12])\./.test(id);
const pool = {}; for (const k of R) { pool[k] = {}; for (const d of 'EMHX') pool[k][d] = bank.filter(q => q.skill === k && q.d === d && !taken.has(q.id) && (/^r\.p([5-9]|1[0-6])\./.test(q.id) || /^r\.x([3-9]|1[0-3])\./.test(q.id) || old(q.id))).sort((a, b) => old(a.id) - old(b.id) || num(a.id)[0] - num(b.id)[0] || num(a.id)[1] - num(b.id)[1]).map(q => q.id); }
for (const k of R) pool[k].Y = bank.filter(q => q.skill === k && /^r\.y2\./.test(q.id) && !taken.has(q.id)).map(q => q.id);
const take = (k, d, n) => { const p = pool[k][d]; if (p.length < n) throw Error(`${k} ${d}: only ${p.length}`); return p.splice(0, n); };
const cnt = { E: 6, M: 9, H: 7, X: 4 }, part = k => ({ 'Craft and Structure': 1, 'Information and Ideas': 2, 'Standard English Conventions': 3, 'Expression of Ideas': 4 })[C.SKILLS[k][1]];
w('bt', '01-cach-dung', `# Cách dùng tập bài tập này
% part: Mở đầu
% desc: 11 dạng, bốn mức khó, bốn module trộn tính giờ, rồi hai module vượt sức dài và khó hơn đề thật
Tập này đi kèm sách Reading & Writing. Mỗi chương là một dạng câu, chia bốn nhóm từ dễ tới cực khó. Câu nào cũng có lời giải và lý do từng đáp án sai.
${how('Reading & Writing', R.map((k, i) => `| ${i + 2}. ${C.SKILLS[k][2]} | __/6 | __/9 | __/7 | __/4 |`).join('\n'))}`);
R.forEach((k, i) => w('bt', `${n2(i + 2)}-${k.toLowerCase()}`, open(k, `Phần ${part(k)}: ${C.SKILLS[k][1]}`, 'Reading & Writing') + Object.keys(cnt).map(d => `@qs ${LV[d]}: ${take(k, d, cnt[d]).join(' ')}`).join('\n')));
const MOD = { WIC: 'EMMHX', TSP: 'MHX', CTC: 'H', CID: 'MH', COT: 'MH', COQ: 'MX', INF: 'HX', BOU: 'EMH', FSS: 'EMH', TRA: 'MH', SYN: 'MH' }, SOFT = { WIC: 'EMMMH', TSP: 'EMM', CTC: 'M', CID: 'EM', COT: 'EM', COQ: 'EM', INF: 'EM', BOU: 'EMM', FSS: 'EMM', TRA: 'EM', SYN: 'EM' };
const G4 = [['Craft and Structure', 'câu 1 đến 9'], ['Information and Ideas', 'câu 10 đến 17'], ['Standard English Conventions', 'câu 18 đến 23'], ['Expression of Ideas', 'câu 24 đến 27']];
[[SOFT, 'vừa sức'], [SOFT, 'vừa sức'], [MOD, 'khó'], [MOD, 'khó']].forEach(([m, name], i) => w('bt', `${13 + i}-module-${i + 1}`, `# Module trộn ${i + 1}: mức ${name}
% part: Phần 5: Module trộn tính giờ
% desc: 27 câu, 32 phút, đúng thứ tự dạng câu của đề thật
> en Twenty-seven questions, thirty-two minutes. Do not stop to check answers.
Đặt đồng hồ 32 phút. Mốc kiểm tra: xong câu 9 khi còn 21 phút, xong câu 17 khi còn 10 phút.
${G4.map(([dom, t]) => `@qs ${dom}, ${t}: ${R.filter(k => C.SKILLS[k][1] === dom).flatMap(k => [...m[k]].map(d => take(k, d, 1)[0])).join(' ')}`).join('\n')}
## Chữa bài
1. Đếm số câu sai theo **dạng**, không theo tổng.
2. Dạng nào sai từ hai câu trở lên: làm lại nhóm ${name === 'khó' ? 'Khó' : 'Vừa sức'} của dạng đó ở phần trên.
3. Viết một dòng "lần sau khi thấy ... mình sẽ ..." cho mỗi câu sai.`));
/* longer and harder than the real module: 33 questions, 40 minutes */
const overload = (n, qs, min, real, body) => `# Module vượt sức ${n}: ${qs} câu, ${min} phút
% part: Phần 6: Vượt đề thật
% desc: Dài hơn và khó hơn module thật (${real}), để ngày thi thấy đề thật nhẹ hơn
> en Longer and harder than the real thing, on purpose. Train heavy, race light.
Module thật có ${real}. Module này có **${qs} câu trong ${min} phút**, chỉ gồm câu Khó và Cực khó. Làm khi bạn đã đúng từ hai phần ba nhóm Khó trở lên.
> warn Đừng lấy số câu đúng ở đây để đoán điểm thi. Đúng ${Math.round(qs * .6)} câu đã là tốt; mục tiêu là giữ được sự tỉnh táo tới câu cuối.
${body}
## Chữa bài
1. Chia bài làm ba đoạn: đầu, giữa, cuối. Sai dồn vào đoạn cuối là do **sức bền**: tuần sau lại làm một module vượt sức. Sai rải đều là do **kiến thức**: quay về chương của dạng đó.
2. Mỗi câu Cực khó sai: viết ra dấu hiệu mà đáng lẽ bạn phải thấy.
3. Hai tuần sau làm lại đúng module này, đặt mục tiêu hơn 5 câu.`;
[1, 2].forEach(i => w('bt', `${16 + i}-vuot-suc-${i}`, overload(i, 33, 40, '27 câu, 32 phút', G4.map(([dom]) => `@qs ${dom}: ${R.filter(k => C.SKILLS[k][1] === dom).flatMap(k => [...take(k, 'H', { CTC: 1, CID: 1, COT: 1, INF: 1, BOU: 4, FSS: 3, TRA: 3 }[k] ?? 2), ...take(k, 'Y', 1)]).join(' ')}`).join('\n'))));
// ---------- Math
const T = {}; for (const k of M) { T[k] = { E: [], M: [], H: [], X: [] }; G.templates.filter(t => BOOK.has(t.id) && t.skill === k).forEach(t => T[k][t.d].push(t.id)); }
const use = {}, mk = (k, d) => { const L = T[k][d], c = use[k + d] = (use[k + d] || 0) + 1, id = L[(c - 1) % L.length], base = 200 + c * 7; for (let s = base; ; s++) { const spr = c % 3 === 0; const q = G.make(id, s, spr ? 1 : 0); const got = `m.${id}.${s}${spr && q.type === 'spr' ? '.s' : ''}`; const key = q.q + q.fig; if (!mk.seen.has(key)) { mk.seen.add(key); return got; } } }; mk.seen = new Set();
const PATH = require(P + '/js/mathpath.js').SK, hand = (k, d) => PATH[k].sets.find(s => s.d === d).ids.filter(id => /^r\./.test(id)), mc = { E: 3, M: 5, H: 4, X: 3 }, mpart = { Algebra: 1, 'Advanced Math': 2, 'Problem-Solving and Data Analysis': 3, 'Geometry and Trigonometry': 4 };
w('bm', '01-cach-dung', `# Cách dùng tập bài tập này
% part: Mở đầu
% desc: 19 kỹ năng, bốn mức khó, bốn module trộn tính giờ, rồi hai module vượt sức dài và khó hơn đề thật
Tập này đi kèm sách Math. Mỗi chương là một kỹ năng. Câu nào cũng có lời giải từng bước, lỗi dẫn tới từng đáp án sai, và cách làm trên máy tính đồ thị khi nó nhanh hơn.
${how('Math', M.map((k, i) => `| ${i + 2}. ${C.SKILLS[k][2]} | __/3 | __/5 | __/8 | __/7 |`).join('\n'))}`);
M.forEach((k, i) => w('bm', `${n2(i + 2)}-${k.toLowerCase()}`, open(k, `Phần ${mpart[C.SKILLS[k][1]]}: ${C.SKILLS[k][1]}`, 'Math') + Object.keys(mc).map(d => `@qs ${LV[d]}: ${[...Array.from({ length: mc[d] }, () => mk(k, d)), ...(d === 'H' || d === 'X' ? hand(k, d) : [])].join(' ')}`).join('\n')));
const soft = ['LE1E LFE PCTE SYSE ARVE EQVE NLFE', 'LE2M INQM NLEM NLFM PCTM DAT1M CIRM TRIM', 'SYSH NLEH NLFH ANGH EQVH LFH PRBM'], hard = ['LE2M EQVM RATM DAT2M TRIM INQM NLEM', 'LE1H LFH EQVH NLFH PCTH ARVH CIRH INFSH', 'SYSX NLEX NLFX EQVX DAT1X CIRX TRIX'];
[[soft, 'vừa sức'], [soft, 'vừa sức'], [hard, 'khó'], [hard, 'khó']].forEach(([m, name], i) => w('bm', `${21 + i}-module-${i + 1}`, `# Module trộn ${i + 1}: mức ${name}
% part: Phần 5: Module trộn tính giờ
% desc: 22 câu, 35 phút, từ dễ tới khó như đề thật
> en Twenty-two questions, thirty-five minutes. Mark anything that takes more than ninety seconds and move on.
Đặt đồng hồ 35 phút. Mốc kiểm tra: xong câu 7 khi còn 28 phút, xong câu 15 khi còn 15 phút.
${m.map((s, j) => `@qs ${['Câu 1 đến 7', 'Câu 8 đến 15', 'Câu 16 đến 22'][j]}: ${s.split(' ').map(x => mk(x.slice(0, -1), x.slice(-1))).join(' ')}`).join('\n')}
## Chữa bài
1. Với mỗi câu sai, ghi loại lỗi: đọc đề, kiến thức, hay tính toán.
2. Lỗi đọc đề từ hai câu trở lên: ôn chương 2 sách Math trước khi làm module tiếp theo.
3. Câu đúng mà quá hai phút: đọc phần Mẹo và Trên máy tính đồ thị để tìm đường ngắn hơn.`));
const over = [['Câu 1 đến 10', 'H'], ['Câu 11 đến 20', 'H'], ['Câu 21 đến 30', 'X']], heavy = ['LE1 LF SYS EQV NLE NLF PCT DAT1 TRI CIR', 'LE2 INQ EQV NLF RAT INFS ARV ANG NLE CIR', 'SYS LE1 EQV NLE NLF PCT ARV TRI CIR LF'];
[1, 2].forEach(i => w('bm', `${24 + i}-vuot-suc-${i}`, overload(i, 30, 50, '22 câu, 35 phút', over.map(([t, d], j) => `@qs ${t}: ${heavy[j].split(' ').map(k => mk(k, d)).join(' ')}`).join('\n'))));
console.log('bt', fs.readdirSync(D + '/bt').length, 'bm', fs.readdirSync(D + '/bm').length);
