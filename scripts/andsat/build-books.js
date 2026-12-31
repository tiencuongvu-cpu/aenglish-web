/* data/books/<book>/<NN-slug>.md -> data/books/index.json. First lines of a chapter: "# Title", "% part: Name", "% desc: one line". Also checks every question id and directive. */
const fs = require('fs'), path = require('path'); const P = path.join(__dirname, '../../public/andsat'), D = path.join(P, 'data/books');
const E = require(P + '/js/engine.js'), C = require(P + '/js/content.js'), katex = require(P + '/vendor/katex.min.js'); E.setRW(JSON.parse(fs.readFileSync(P + '/data/rw.json')));
const META = [
  { id: 'np', t: 'Ngữ pháp cho DSAT', s: 'Từ câu đơn tới câu khó nhất của đề', g: ';', who: 'Cho cả hai khóa, đọc trước tiên.', d: 'Mọi quy tắc mà Digital SAT kiểm tra, và chỉ những quy tắc đó, giảng từ gốc cho người nói tiếng Việt.' },
  { id: 'tv', t: 'Từ vựng 1.000 từ', s: '40 bài theo chủ đề', g: 'Aa', who: 'Cho cả hai khóa, mỗi ngày một bài.', d: 'Một nghìn từ học thuật chia theo chủ đề, có ví dụ, từ gần nghĩa, bài nhớ lại và câu hỏi kiểu đề thi.' },
  { id: 'rw', t: 'Reading & Writing', s: '11 dạng câu hỏi, cách nghĩ và bài luyện', g: '¶', who: 'Sách chính của khóa 1500.', d: 'Mỗi dạng câu một chương: dấu hiệu nhận ra, cách nghĩ từng bước, câu mẫu mổ xẻ kỹ, rồi bài luyện từ dễ tới khó.' },
  { id: 'math', t: 'Math', s: '19 kỹ năng, từ công thức tới bài khó', g: 'x²', who: 'Sách chính của khóa 1500.', d: 'Đủ 19 kỹ năng Toán của đề, kèm từ vựng Toán tiếng Anh và cách dùng máy tính đồ thị.' },
  { id: 'x', t: 'Intensive 1600', s: 'Câu cực khó và cách nghĩ', g: '1600', who: 'Sách chính của khóa 1600.', d: 'Những câu phân loại 1500 và 1600: mỗi câu có phần cách nghĩ, lời giải và lý do đáp án á quân vẫn thua.' },
  { id: 'bt', t: 'Bài tập Reading & Writing', s: '11 dạng, bốn mức khó, có lời giải', g: '✓', who: 'Bài về nhà cho cả hai khóa.', d: 'Hơn 390 câu khác với sách chính, xếp theo dạng và mức khó, cộng bốn module trộn tính giờ. Câu nào cũng giải thích từng đáp án sai.' },
  { id: 'bm', t: 'Bài tập Math', s: '19 kỹ năng, bốn mức khó, có lời giải', g: '±', who: 'Bài về nhà cho cả hai khóa.', d: 'Hơn 370 câu theo từng kỹ năng và bốn module trộn tính giờ, lời giải từng bước và cách bấm máy khi nhanh hơn.' },
  { id: 'gv', t: 'Sách giáo viên', s: 'Giáo án khóa 1500 và khóa 1600', g: 'GV', who: 'Cho thầy cô dạy trực tuyến hoặc tại lớp.', d: 'Giáo án từng buổi: mục tiêu, thời lượng, câu hỏi gợi mở, lỗi học sinh sẽ mắc và bài về nhà.' }];
const err = [], old = fs.existsSync(D + '/index.json') ? JSON.parse(fs.readFileSync(D + '/index.json')) : []; const seen = {}; let W = 0;
const out = META.filter(m => fs.existsSync(path.join(D, m.id)) && fs.readdirSync(path.join(D, m.id)).some(f => f.endsWith('.md'))).map(m => {
  const ids = new Set(); const ch = fs.readdirSync(path.join(D, m.id)).filter(f => f.endsWith('.md')).sort().map(f => { const s = fs.readFileSync(path.join(D, m.id, f), 'utf8'), at = `${m.id}/${f}`, L = s.split('\n'); const g = k => (L.find(l => l.startsWith(`% ${k}: `)) || '').slice(k.length + 4);
    if (!L[0].startsWith('# ')) err.push(at + ' no title'); W += s.split(/\s+/).length;
    L.forEach((l, n) => { const w = `${at}:${n + 1}`; if (/^@(ex|qs) /.test(l)) { const a = l.match(/\b[rm]\.[\w.]+/g) || []; if (!a.length) err.push(w + ' no ids'); a.forEach(id => { const q = E.get(id); if (!q) err.push(`${w} missing ${id}`); ids.add(id); if (m.id !== 'gv') { if (seen[id]) err.push(`${w} ${id} already in ${seen[id]}`); seen[id] = w; } if (/^r\.t\d/.test(id)) err.push(`${w} ${id} is a mock test question`); }); }
      else if (/^@/.test(l) && !/^@(words|recall) \d+$|^@drill /.test(l)) err.push(w + ' directive? ' + l); else if (/^>/.test(l) && !/^> (vn|tip|warn|think|en) /.test(l)) err.push(w + ' callout? ' + l.slice(0, 40)); else if (/^@words (\d+)/.test(l) && !C.VOCAB.some(v => v.u === +RegExp.$1)) err.push(w + ' no words');
      if (/^\|/.test(l) && !/\|\s*$/.test(l)) err.push(w + ' table row'); if ((l.match(/\$/g) || []).length % 2) err.push(w + ' odd $'); for (const x of l.matchAll(/\$([^$]+)\$/g)) try { katex.renderToString(x[1], { throwOnError: true, strict: false }); } catch (e) { err.push(w + ' katex ' + x[1]); }
      if ((l.match(/\*\*/g) || []).length % 2) err.push(w + ' odd **'); });
    return { n: f.slice(0, 2), f, t: L[0].slice(2), p: g('part'), d: g('desc') }; });
  const pdf = `adsat-${m.id}.pdf`, has = fs.existsSync(path.join(P, 'books', pdf)); return { ...m, q: ids.size, pdf: has ? pdf : '', mb: has ? Math.max(.1, Math.round(fs.statSync(path.join(P, 'books', pdf)).size / 1e5) / 10) : 0, ch };
});
fs.writeFileSync(D + '/index.json', JSON.stringify(out, null, 1)); console.log(out.map(b => `${b.id}: ${b.ch.length} chapters, ${b.q} questions, pdf ${b.mb} MB`).join('\n')); console.log('words', W); if (err.length) { console.log(err); process.exitCode = 1; }
