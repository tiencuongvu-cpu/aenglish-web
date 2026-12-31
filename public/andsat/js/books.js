/* ADSAT bookshelf: reads data/books/<book>/<NN-slug>.md and shows it on the page or as a printable book.
   Routes: #sach (shelf), #sach-<book> (contents), #sach-<book>-<NN> (chapter), #sach-in-<book> (print view used by build-books-pdf.js).
   Chapter format: see scripts/andsat/README.md. */
(function (root) {
'use strict';
const E = root.Eng, C = root.Content, Q = root.Exam, { md, esc } = Q, L = 'ABCD';
let IX = null; const TXT = {};
const get = (u, k) => fetch(u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r[k](); });
const index = () => IX ? Promise.resolve(IX) : get('data/books/index.json', 'json').then(a => (IX = a));
const text = (b, c) => { const k = `${b}/${c.f}`; return TXT[k] ? Promise.resolve(TXT[k]) : get(`data/books/${k}`, 'text').then(t => (TXT[k] = t)); };
const rkey = (b, c) => `sach-${b}-${c.n}`;
/* [S:..] subject, [V:..] verb, [X:..] removable part, [C:..] signal word */
const inl = s => md(s).replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, '$1<i lang="en">$2</i>').replace(/\[(S|V|X|C):([^\]]+)\]/g, (m, k, t) => `<span class="g${k}">${t}</span>`);
const words = u => C.VOCAB.filter(v => v.u === u);
const table = R => `<div class="scroll"><table class="tb bt"><tr>${R[0].map(c => `<th>${inl(c)}</th>`).join('')}</tr>${R.slice(1).map(r => `<tr>${r.map(c => `<td>${inl(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
const chs = q => q.type === 'spr' ? '<p class="mu">Câu tự điền. Đáp án: ____________</p>' : `<ul class="pch" lang="en">${q.choices.map((c, i) => `<li><b>${L[i]}.</b> <span>${md(c.t)}</span></li>`).join('')}</ul>`;
const body = q => `<div class="q" lang="en">${Q.passage(q)}</div>${Q.stem(q)}`;
const noId = h => h.replace(/ id="(ex|spr|sprp)"/g, '').replace(/ for="spr"/g, '');
const live = (id, n) => { const q = E.get(id); return q ? `<div class="card bq" data-bq="${id}"><p class="row"><b class="qn">${n}</b>${Q.tags(q)}</p>${body(q)}<div class="ba">${noId(Q.choices(q, {}))}${q.type === 'spr' ? '<p><button type="button" class="btn s" data-bk="spr">Kiểm tra</button></p>' : ''}</div></div>` : ''; };
/* one chapter -> html. P = print state {key: [], n} or null on the web page */
function render(src, P) {
  const T = src.split('\n'), out = []; let i = 0, qn = 0, dn = 0; const key = [];
  const take = f => { const a = []; while (i < T.length && f(T[i])) a.push(T[i++]); return a; };
  while (i < T.length) {
    const l = T[i];
    if (!l.trim() || l.startsWith('# ') || l.startsWith('%')) { i++; continue; }
    if (l.startsWith('### ')) { out.push(`<h4>${inl(l.slice(4))}</h4>`); i++; }
    else if (l.startsWith('## ')) { out.push(`<h2>${inl(l.slice(3))}</h2>`); i++; }
    else if (l.startsWith('- ')) out.push(`<ul>${take(x => x.startsWith('- ')).map(x => `<li>${inl(x.slice(2))}</li>`).join('')}</ul>`);
    else if (/^\d+\. /.test(l)) out.push(`<ol class="st">${take(x => /^\d+\. /.test(x)).map(x => `<li><span>${inl(x.replace(/^\d+\. /, ''))}</span></li>`).join('')}</ol>`);
    else if (l.startsWith('|')) out.push(table(take(x => x.startsWith('|')).map(x => x.replace(/^\|\s*|\s*\|$/g, '').split(/\s*\|\s*/))));
    else if (l.startsWith('" ')) out.push(`<blockquote class="q" lang="en">${take(x => x.startsWith('" ')).map(x => `<p>${inl(x.slice(2))}</p>`).join('')}</blockquote>`);
    else if (/^> (vn|tip|warn|think|en) /.test(l)) { const [, k, t] = /^> (\w+) (.*)$/.exec(l), H = { vn: 'Học sinh Việt Nam hay vấp', tip: 'Mẹo', warn: 'Cẩn thận', en: 'In English', think: 'Cách nghĩ' }; out.push(`<div class="co ${k}"><b>${H[k]}.</b> ${inl(t)}</div>`); i++; }
    else if (l.startsWith('<svg')) { out.push(l); i++; }
    else if (l.startsWith('@words ')) { const W = words(+l.slice(7)); out.push(`<div class="scroll"><table class="tb bt wt"><tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th><th>Gần nghĩa, đi kèm</th></tr>${W.map(v => `<tr><td lang="en"><b>${v.w}</b></td><td>${esc(v.m)}</td><td lang="en">${esc(v.x)}</td><td lang="en">${esc(v.s || '')}</td></tr>`).join('')}</table></div>`); i++; }
    else if (l.startsWith('@recall ')) { const W = words(+l.slice(8)); drill('Nhớ lại không nhìn bảng', W.map(v => { const [g, f] = gap(v); return [g, f, f === v.w ? v.m : `${v.w} ${v.m}`]; })); i++; }
    else if (l.startsWith('@drill ')) { i++; drill(l.slice(7), take(x => x.startsWith('- ')).map(x => { const [a, r] = x.slice(2).split(' => '), [b, w] = (r || '').split(' || '); return [a, b, w]; })); }
    else if (l.startsWith('@ex ')) { const q = E.get(l.slice(4).trim()); i++; if (q) out.push(`<div class="card wex"><p class="row"><b>Câu mẫu</b> ${Q.tags(q)}</p>${body(q)}${chs(q)}${P ? noId(Q.explain(q, undefined, { neutral: 1 })) : `<details><summary class="btn s">Xem lời giải</summary>${noId(Q.explain(q, undefined, { neutral: 1 }))}</details>`}</div>`); else out.push(`<p class="err">Thiếu câu ${esc(l)}</p>`); }
    else if (l.startsWith('@qs ')) { i++; const [t, r] = l.slice(4).split(/: (?=[rm]\.)/), ids = r.trim().split(/\s+/); if (P) { out.push(`<h3 class="qh2">${inl(t)}</h3>` + ids.map(id => { const q = E.get(id); if (!q) return ''; qn++; key.push(`<div class="kq"><p><b class="qn">${qn}</b> ${Q.tags(q)}</p>${noId(Q.explain(q, undefined, { neutral: 1 }))}</div>`); return `<div class="pq"><p><b class="qn">${qn}</b></p>${body(q)}${chs(q)}</div>`; }).join('')); }
      else out.push(`<section class="qset"><div class="row sp"><h3>${inl(t)}</h3><span class="row"><button type="button" class="btn s y" data-bk="run" data-t="${esc(t)}" data-c="${ids.join(',')}">Làm trong phòng luyện</button><button type="button" class="btn s" data-do="p1" data-c="${ids.join(',')}" data-i="0">Trình chiếu</button></span></div>${ids.map(id => live(id, ++qn)).join('')}</section>`); }
    else { out.push(`<p>${inl(l)}</p>`); i++; }
  }
  function drill(t, R) { dn++; const n = dn; if (P) { key.unshift(''); out.push(`<h3 class="qh2">${inl(t)}</h3><ol class="dr">${R.map(r => `<li lang="en">${inl(r[0])}</li>`).join('')}</ol>`); (key.d = key.d || []).push(`<h4>${inl(t)}</h4><ol class="dk">${R.map(r => `<li><b lang="en">${inl(r[1])}</b>${r[2] ? `. ${inl(r[2])}` : ''}</li>`).join('')}</ol>`); }
    else out.push(`<section class="card"><div class="row sp"><h3>${inl(t)}</h3><button type="button" class="link" data-bk="all">Hiện hết đáp án</button></div><ol class="dr">${R.map(r => `<li><span lang="en">${inl(r[0])}</span><details><summary>Đáp án</summary><b lang="en">${inl(r[1])}</b>${r[2] ? `. ${inl(r[2])}` : ''}</details></li>`).join('')}</ol></section>`); }
  const K = (key.d || []).join('') + key.join(''); return { html: out.join('\n'), key: K };
}
/* example sentence with the word blanked: first letter and length stay as the cue */
const IRR = { overcome: 'overcame', arise: 'arose', forgo: 'forgoes', undergo: 'underwent', undertake: 'undertook', withdraw: 'withdrew', withhold: 'withheld', overthrow: 'overthrew', foresee: 'foresaw', mislead: 'misled', bind: 'bound', seek: 'sought' };
const gap = v => { const w = v.w.split(' ')[0], st = w.replace(/(e|y)$/, ''), re = new RegExp(`\\b(${IRR[w] ? IRR[w] + '|' : ''}${st}[a-z-]*)`, 'i'), m = re.exec(v.x); return m ? [v.x.replace(m[0], m[0][0] + '_____'), m[0]] : [v.m, v.w]; };

const cover = (b, big) => `<div class="bcv c-${b.id}${big ? ' big' : ''}"><span class="bg1" aria-hidden="true">${b.g}</span><span class="bt1">${b.t}</span><span class="bs1">${b.s}</span><span class="bl1">ADSAT</span></div>`;
const wrap = '<div class="wrap boot" id="bkp"><p>Đang mở sách…</p></div>';
const put = (h, t) => { const o = document.getElementById('bkp'); if (!o) return; o.outerHTML = h; if (t) document.title = t + ' · ADSAT'; };
const fail = () => put('<div class="wrap boot"><h2>Chưa mở được sách</h2><p>Kiểm tra mạng rồi tải lại trang.</p></div>');
const done = b => b.ch.filter(c => E.D.read[rkey(b.id, c)]).length;
function shelf(B) {
  return `<div class="wrap pgh"><h1>Tủ sách DSAT</h1><p class="lead">${B.length} cuốn, ${B.reduce((a, b) => a + b.ch.length, 0)} chương, viết riêng cho người Việt học Digital SAT. Đọc ngay trên trang, làm bài ngay trong sách, hoặc tải PDF để in.</p></div><div class="wrap" style="padding-bottom:60px"><div class="shelf">${B.map(b => `<article><a href="#sach-${b.id}" class="bcl" aria-label="Mở sách ${esc(b.t)}">${cover(b)}</a><div><h2>${b.t}</h2><p>${b.d}</p><p class="mu sm">${b.ch.length} chương${b.q ? `, ${b.q} câu hỏi có lời chữa` : ''}. ${b.who}</p>${done(b) ? `<div class="bar" role="img" aria-label="Đã đọc ${done(b)} trên ${b.ch.length} chương"><i style="width:${done(b) / b.ch.length * 100}%"></i></div>` : ''}<p class="row"><a class="btn s y" href="#sach-${b.id}">Đọc online</a>${b.pdf ? `<a class="btn s" href="books/${b.pdf}" download>Tải PDF${b.mb ? ` (${b.mb} MB)` : ''}</a>` : ''}</p></div></article>`).join('')}</div>
  <h2 style="margin-top:56px">Đọc theo khóa học</h2><div class="grid" style="--m:320px"><div class="card"><h3>Khóa 1500</h3><p>Ngữ pháp và Từ vựng song song từ tuần đầu, sau đó Reading & Writing cùng Math. Bài tập về nhà lấy từ sách Bài tập.</p></div><div class="card"><h3>Khóa Intensive 1600</h3><p>Sách Intensive 1600 là sách chính. Ngữ pháp, Reading & Writing và Math dùng để tra lại đúng chỗ còn hổng.</p></div></div></div>`;
}
const toc = b => { let part = ''; const nx = b.ch.find(c => !E.D.read[rkey(b.id, c)]) || b.ch[0]; return `<div class="wrap pgh"><p><a href="#sach">Tủ sách</a></p><div class="bhd">${cover(b)}<div><h1>${b.t}</h1><p class="lead">${b.d}</p><p class="mu">${b.who} Đã đọc ${done(b)} trên ${b.ch.length} chương.</p><p class="row"><a class="btn y" href="#sach-${b.id}-${nx.n}">${done(b) ? 'Đọc tiếp' : 'Bắt đầu đọc'}</a>${b.pdf ? `<a class="btn" href="books/${b.pdf}" download>Tải PDF</a>` : ''}</p></div></div></div><div class="wrap nar" style="padding-bottom:60px">${b.ch.map(c => { const h = c.p !== part ? `<h2 class="pt">${esc(c.p)}</h2>` : ''; part = c.p; return `${h}<a class="chr" href="#sach-${b.id}-${c.n}"><b>${+c.n}</b><span><b>${esc(c.t)}</b>${c.d ? `<span class="mu">${esc(c.d)}</span>` : ''}</span>${E.D.read[rkey(b.id, c)] ? '<span class="lvt lv4">Đã đọc</span>' : ''}</a>`; }).join('')}</div>`; };
function chapter(b, c, src) {
  const i = b.ch.indexOf(c), nx = b.ch[i + 1], pv = b.ch[i - 1], r = render(src, null);
  return `<div class="wrap nar pgh"><p><a href="#sach">Tủ sách</a> / <a href="#sach-${b.id}">${b.t}</a></p><h1>${esc(c.t)}</h1>${c.d ? `<p class="lead">${esc(c.d)}</p>` : ''}</div><div class="wrap nar bk">${r.html}<div class="row sp bnv">${pv ? `<a class="btn s" href="#sach-${b.id}-${pv.n}">Chương trước</a>` : '<span></span>'}<button type="button" class="btn ${nx ? 'y' : 'b'}" data-bk="read" data-k="${rkey(b.id, c)}" data-h="sach-${b.id}${nx ? '-' + nx.n : ''}">${nx ? `Xong, sang chương ${+nx.n}` : 'Xong cuốn sách'}</button></div></div>`;
}
async function printBook(b) {
  const T = await Promise.all(b.ch.map(c => text(b.id, c))); let part = '';
  const R = b.ch.map((c, i) => { const r = render(T[i], {}); const h = c.p !== part ? `<section class="ppt" id="p-${c.n}"><p>${esc(c.p)}</p></section>` : ''; part = c.p; return `${h}<section class="pch1" id="c-${c.n}"><h1><small>Chương ${+c.n}</small>${esc(c.t)}</h1>${c.d ? `<p class="lead">${esc(c.d)}</p>` : ''}<div class="bk">${r.html}</div>${r.key ? `<div class="keys"><h2>Lời giải chương ${+c.n}</h2>${r.key}</div>` : ''}</section>`; });
  part = '';
  return `<div class="bkpr">${cover(b, 1)}<section class="ptoc"><h1>Mục lục</h1>${b.ch.map(c => { const h = c.p !== part ? `<h3>${esc(c.p)}</h3>` : ''; part = c.p; return `${h}<a href="#c-${c.n}" data-n="${c.n}"><span>${+c.n}. ${esc(c.t)}</span><i></i><b></b></a>`; }).join('')}<p class="cpr">ADSAT, aenglish.online/andsat. Mọi câu hỏi trong sách do ADSAT tự viết với sự hỗ trợ của AI. Phần lớn nhân vật, nghiên cứu và tác phẩm trong bài đọc là hư cấu để luyện kỹ năng. SAT® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, this product.</p></section>${R.join('')}</div>`;
}
const page = a => {
  const at = location.hash; const ok = f => x => { if (location.hash === at) f(x); };
  index().then(B => { if (!a) return ok(() => put(shelf(B)))(); const pr = a.startsWith('in-'), [bid, n] = (pr ? a.slice(3) : a).split('-'), b = B.find(x => x.id === bid); if (!b) return ok(() => put(shelf(B)))();
    if (pr) return printBook(b).then(ok(h => { document.body.classList.add('printing'); put(h, b.t); document.body.dataset.ready = '1'; }));
    const c = n && b.ch.find(x => x.n === n); if (!c) return ok(() => put(toc(b), b.t))();
    return text(bid, c).then(ok(t => { put(chapter(b, c, t), c.t); scrollTo(0, 0); }));
  }).catch(ok(fail)); return wrap;
};
document.addEventListener('click', e => {
  const a = e.target.closest('.bq [data-a]'), b = e.target.closest('[data-bk]');
  const mark = (box, ans) => { const id = box.dataset.bq, q = E.get(id); if (box.dataset.done) return; box.dataset.done = 1; E.record(id, E.right(q, ans), 0); E.save(); box.querySelector('.ba').innerHTML = noId(Q.choices(q, { ans, shown: 1 }) + Q.explain(q, ans)); };
  if (a) return mark(a.closest('.bq'), a.dataset.a);
  if (!b) return; const k = b.dataset.bk;
  if (k === 'spr') { const x = b.closest('.bq'), v = x.querySelector('input').value; if (!v.trim() || E.sprErr(v)) return root.App.toast(E.sprErr(v) || 'Hãy nhập đáp án'); mark(x, v); }
  if (k === 'all') b.closest('section').querySelectorAll('details').forEach(d => { d.open = true; });
  if (k === 'read') { E.D.read[b.dataset.k] = E.day(); E.save(); root.App.go(b.dataset.h); }
  if (k === 'run') { const go = () => Q.open(E.practice(b.dataset.t, b.dataset.c.split(',').filter(id => E.get(id)))), c = E.D.cur; if (c && !c.practice && c.mods && Object.keys(c.mods[c.mi].ans).length) root.App.ask('Bạn đang có bài thi dở', `${c.name} chưa làm xong. Mở bài mới sẽ xóa bài dở đó.`, 'Bỏ bài dở, mở bài mới', go); else go(); }
});
root.Books = { pages: { sach: page }, render, index };
})(window);
