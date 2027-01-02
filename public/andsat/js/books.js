/* ADSAT bookshelf: reads data/books/<book>/<NN-slug>.md and shows it on the page or as a printable book.
   Routes: #sach (shelf), #sach-<book> (contents), #sach-<book>-<NN> (chapter), #sach-<book>-<NN>-<k> (section k of a chapter), #sach-in-<book> (print view used by build-books-pdf.js).
   Chapter format: see scripts/andsat/README.md. */
(function (root) {
'use strict';
const E = root.Eng, C = root.Content, Q = root.Exam, { md, esc } = Q, L = 'ABCD';
let IX = null; const TXT = {};
const get = (u, k) => fetch(u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r[k](); });
const index = () => IX ? Promise.resolve(IX) : get(root.AdsatFile('books/index.json'), 'json').then(a => (IX = a));
const text = (b, c) => { const k = `${b}/${c.f}`; return TXT[k] ? Promise.resolve(TXT[k]) : get(root.AdsatFile('books/' + k), 'text').then(t => (TXT[k] = t)); };
const rkey = (b, c) => `sach-${b}-${c.n}`;
/* [S:..] subject, [V:..] verb, [X:..] removable part, [C:..] signal word */
const inl = s => md(String(s).replace(/`([^`]+)`/g, '\u0005$1\u0006').replace(/\*\*(.+?)\*\*/g, '\u0003$1\u0004')).replace(/\u0003/g, '<b>').replace(/\u0004/g, '</b>').replace(/\u0005([^\u0006]*)\u0006/g, (m, t) => `<code>${t.replace(/\*/g, '&#42;')}</code>`).replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, '$1<i lang="en">$2</i>').replace(/\[(S|V|X|C):([^\]]+)\]/g, (m, k, t) => `<span class="g${k}">${t}</span>`);
const words = u => C.VOCAB.filter(v => v.u === u);
const table = R => `<div class="scroll${R.length <= 10 ? ' keep' : ''}"><table class="tb bt"><tr>${R[0].map(c => `<th>${inl(c)}</th>`).join('')}</tr>${R.slice(1).map(r => `<tr>${r.map(c => `<td>${inl(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
const chs = q => q.type === 'spr' ? '<p class="mu">Câu tự điền. Đáp án: ____________</p>' : `<ul class="pch" lang="en">${q.choices.map((c, i) => `<li><b>${L[i]}.</b> <span>${md(c.t)}</span></li>`).join('')}</ul>`;
const body = q => `<div class="q" lang="en">${Q.passage(q)}</div>${Q.stem(q)}`;
const noId = h => h.replace(/ id="(ex|spr|sprp)"/g, '').replace(/ for="spr"/g, '');
const live = (id, n) => { const q = E.get(id); return q ? `<div class="card bq" data-bq="${id}"><p class="row"><b class="qn">${n}</b>${Q.tags(q)}</p>${body(q)}<div class="ba">${noId(Q.choices(q, {}))}${q.type === 'spr' ? '<p><button type="button" class="btn s" data-bk="spr">Kiểm tra</button></p>' : ''}</div></div>` : ''; };
/* coloured boxes: "> kind text" for one line, ":::kind Title" ... ":::" for several blocks */
const BOX = { vn: ['VN', 'Học sinh Việt Nam hay vấp'], tip: ['★', 'Mẹo'], warn: ['!', 'Cẩn thận'], en: ['EN', 'In English'], think: ['?', 'Cách nghĩ'], rule: ['§', 'Quy tắc'], sum: ['✓', 'Nhớ nhanh'], desmos: ['∿', 'Trên Desmos'], type: ['#', 'Dạng bài'], solve: ['▸', 'Giải mẫu'], key: ['✎', 'Đáp án'], cmp: ['⇄', 'So sánh'] };
const box = (k, t, h) => `<div class="co ${k}"><p class="bxh"><i aria-hidden="true">${BOX[k][0]}</i>${inl(t || BOX[k][1])}</p>${h}</div>`;
let DEEP = {}; const deep = () => Object.keys(DEEP).length ? Promise.resolve() : get(root.AdsatFile('books/words.json'), 'json').then(d => { DEEP = d; });
const wcard = v => { const d = DEEP[v.w] || {}, m = /^\((.*?)\) (.*)$/.exec(v.m) || [0, '', v.m], [sy, co] = (v.s || '').split('; '), row = (k, t) => t ? `<div><dt>${k}</dt><dd lang="en">${inl(t)}</dd></div>` : '';
  return `<div class="wd"><p class="wh"><b lang="en">${v.w}</b><i>${m[1]}</i>${d.i ? `<span class="ip" lang="en">/${d.i}/</span>` : ''}</p><p class="wm">${esc(m[2])}</p><p class="wx" lang="en">${esc(v.x)}</p>${d.x ? `<p class="wx" lang="en">${esc(d.x)}</p>` : ''}<dl>${row('Họ từ', d.f)}${row('Gần nghĩa', [sy, d.s].filter(Boolean).join(', '))}${row('Trái nghĩa', d.a)}${row('Đi với', [co, d.c].filter(Boolean).join(', '))}</dl>${d.n ? `<p class="wn">${inl(d.n)}</p>` : ''}</div>`; };
/* one chapter -> html. P = print state {key: [], n} or null on the web page */
function render(src, P) {
  const T = src.split('\n'), out = []; let i = 0, qn = 0, dn = 0; const key = [], fast = [];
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
    else if (l.startsWith('> en ')) { const [e, v] = l.slice(5).split(' || '); out.push(box('en', '', `<p lang="en">${inl(e)}</p>${v ? `<p class="mu">${inl(v)}</p>` : ''}`)); i++; }
    else if (/^> [a-z]+ /.test(l)) { const [, k, t] = /^> (\w+) (.*)$/.exec(l), h = /^\*\*([^*]+?)[.:]?\*\* (.+)$/.exec(t); out.push(box(k, h && h[1].length < 60 ? h[1] : '', `<p>${inl(h && h[1].length < 60 ? h[2] : t)}</p>`)); i++; }
    else if (l.startsWith(':::')) { const [, k, t] = /^:::(\w+) ?(.*)$/.exec(l); i++; const a = take(x => x.trim() !== ':::'); i++; const r = render(a.join('\n'), P && {}); out.push(box(k, t, r.html)); }
    else if (l.startsWith('@vs ')) { i++; out.push(`<h4>${inl(l.slice(4))}</h4><div class="vs">${take(x => x.startsWith('- ')).map(x => { const [a, r] = x.slice(2).split(' => '), [b, w] = r.split(' || '); return `<div><p class="no" lang="en"><i>✗</i><span>${inl(a)}</span></p><p class="ok" lang="en"><i>✓</i><span>${inl(b)}</span></p>${w ? `<p class="wy2">${inl(w)}</p>` : ''}</div>`; }).join('')}</div>`); }
    else if (/^<(svg|figure)/.test(l)) { out.push(l); i++; }
    else if (l.startsWith('@words ')) { out.push(`<div class="wds">${words(+l.slice(7)).map(wcard).join('')}</div>`); i++; }
    else if (l.startsWith('@recall2 ')) { const W = words(+l.slice(9)).filter(v => (DEEP[v.w] || {}).x); drill('Dùng từ trong câu học thuật', W.map(v => { const [g, f] = gap({ ...v, x: DEEP[v.w].x }); return [g, f, f === v.w ? '' : `Từ gốc: ${v.w}`]; })); i++; }
    else if (l.startsWith('@opp ')) { const W = words(+l.slice(5)).filter(v => (DEEP[v.w] || {}).a); drill('Tìm từ trái nghĩa trong bài', W.slice(0, 12).map(v => [`Từ nào trong bài trái nghĩa với *${DEEP[v.w].a.split(', ')[0]}*?`, v.w, v.m])); i++; }
    else if (l.startsWith('@recall ')) { const W = words(+l.slice(8)); drill('Nhớ lại không nhìn thẻ', W.map(v => { const [g, f] = gap(v); return [g, f, f === v.w ? v.m : `${v.w} ${v.m}`]; })); i++; }
    else if (l.startsWith('@drill ')) { i++; drill(l.slice(7), take(x => x.startsWith('- ')).map(x => { const [a, r] = x.slice(2).split(' => '), [b, w] = (r || '').split(' || '); return [a, b, w]; })); }
    else if (l.startsWith('@ex ')) { const q = E.get(l.slice(4).trim()); i++; if (q) out.push(`<div class="card wex"><p class="row"><b>Câu mẫu</b> ${Q.tags(q)}</p>${body(q)}${chs(q)}${P ? noId(Q.explain(q, undefined, { neutral: 1 })) : `<details><summary class="btn s">Xem lời giải</summary>${noId(Q.explain(q, undefined, { neutral: 1 }))}</details>`}</div>`); else out.push(`<p class="err">Thiếu câu ${esc(l)}</p>`); }
    else if (l.startsWith('@qs ')) { i++; const [t, r] = l.slice(4).split(/: (?=[rm]\.)/), ids = r.trim().split(/\s+/); if (P) { out.push(`<div class="qhd"><h3 class="qh2">${inl(t)}</h3><span>${ids.length} câu</span></div><div class="qcol">` + ids.map(id => { const q = E.get(id); if (!q) return ''; qn++; key.push(`<div class="kq"><p><b class="qn">${qn}</b> ${Q.tags(q)}</p>${noId(Q.explain(q, undefined, { neutral: 1 }))}</div>`); fast.push(`<span><b>${qn}</b> ${q.type === 'spr' ? md(String(Q.ansText(q))) : L[q.ans]}</span>`); return `<div class="pq"><p><b class="qn">${qn}</b></p>${body(q)}${chs(q)}</div>`; }).join('') + '</div>'); }
      else out.push(`<section class="qset"><div class="row sp"><h3>${inl(t)}</h3><span class="row"><button type="button" class="btn s y" data-bk="run" data-t="${esc(t)}" data-c="${ids.join(',')}">Làm trong phòng luyện</button><button type="button" class="btn s" data-do="p1" data-c="${ids.join(',')}" data-i="0">Trình chiếu</button></span></div>${ids.map(id => live(id, ++qn)).join('')}</section>`); }
    else { out.push(`<p>${inl(l)}</p>`); i++; }
  }
  function drill(t, R) { dn++; const n = dn; if (P) { key.unshift(''); out.push(`<h3 class="qh2">${inl(t)}</h3><ol class="dr${R.length > 11 ? ' dr2' : ''}">${R.map(r => `<li lang="en">${inl(r[0])}</li>`).join('')}</ol>`); (key.d = key.d || []).push(`<h4>${inl(t)}</h4><ol class="dk">${R.map(r => `<li><b lang="en">${inl(r[1])}</b>${r[2] ? `. ${inl(r[2])}` : ''}</li>`).join('')}</ol>`); }
    else out.push(`<section class="card"><div class="row sp"><h3>${inl(t)}</h3><button type="button" class="link" data-bk="all">Hiện hết đáp án</button></div><ol class="dr">${R.map(r => `<li><span lang="en">${inl(r[0])}</span><details><summary>Đáp án</summary><b lang="en">${inl(r[1])}</b>${r[2] ? `. ${inl(r[2])}` : ''}</details></li>`).join('')}</ol></section>`); }
  const K = (key.d || []).join('') + (key.join('') ? `<div class="fast"><b>Đáp án nhanh</b>${fast.join('')}</div><div class="kcol">${key.join('')}</div>` : ''); return { html: out.join('\n'), key: K };
}
/* example sentence with the word blanked: first letter and length stay as the cue */
const IRR = { overcome: 'overcame', arise: 'arose', forgo: 'forgoes', undergo: 'underwent', undertake: 'undertook', withdraw: 'withdrew', withhold: 'withheld', overthrow: 'overthrew', foresee: 'foresaw', mislead: 'misled', bind: 'bound', seek: 'sought', bear: 'bore', uphold: 'upheld' };
const gap = v => { const w = v.w.split(' ')[0], st = w.replace(/(e|y)$/, ''), re = new RegExp(`\\b(${IRR[w] ? IRR[w] + '|' : ''}${st}[a-z-]*)`, 'i'), m = re.exec(v.x); return m ? [v.x.replace(m[0], m[0][0] + '_____'), m[0]] : [v.m, v.w]; };

const cover = (b, big) => `<div class="bcv c-${b.id}${big ? ' big' : ''}"><span class="bg1" aria-hidden="true">${b.g}</span><span class="bt1">${b.t}</span><span class="bs1">${b.s}</span><span class="bl1"><img src="icon.svg" alt="" width="40" height="40">DSAT</span></div>`;
const wrap = '<div class="wrap boot wsk" id="bkp" role="status" aria-label="Đang mở"><i></i><i></i><i></i></div>';
const put = (h, t) => { const o = document.getElementById('bkp'); if (!o) return; o.outerHTML = h; if (t) document.title = t + ' · ADSAT'; };
const fail = () => put('<div class="wrap boot"><h2>Chưa mở được sách</h2><p>Kiểm tra mạng rồi tải lại trang.</p></div>');
const done = b => b.ch.filter(c => E.D.read[rkey(b.id, c)]).length;
function shelf(B) {
  return `<div class="wrap pgh"><h1>Tủ sách DSAT</h1><p class="lead">${B.length} cuốn, ${B.reduce((a, b) => a + b.ch.length, 0)} chương, viết riêng cho người Việt học Digital SAT. Đọc ngay trên trang, làm bài ngay trong sách, hoặc tải PDF để in.</p></div><div class="wrap" style="padding-bottom:60px"><div class="shelf">${B.map(b => `<article><a href="#sach-${b.id}" class="bcl" aria-label="Mở sách ${esc(b.t)}">${cover(b)}</a><div><h2>${b.t}</h2><p>${b.d}</p><p class="mu sm">${b.ch.length} chương${b.q ? `, ${b.q} câu hỏi có lời chữa` : ''}. ${b.who}</p>${done(b) ? `<div class="bar" role="img" aria-label="Đã đọc ${done(b)} trên ${b.ch.length} chương"><i style="width:${done(b) / b.ch.length * 100}%"></i></div>` : ''}<p class="row"><a class="btn s y" href="#sach-${b.id}">Đọc online</a>${b.pdf ? `<a class="btn s" href="${root.AdsatFile('pdf/' + b.pdf)}" download>Tải PDF${b.mb ? ` (${b.mb} MB)` : ''}</a>` : ''}</p></div></article>`).join('')}</div>
  <h2 style="margin-top:56px">Đọc theo khóa học</h2><div class="grid" style="--m:320px"><div class="card"><h3>Khóa Basic 1450</h3><p>Ngữ pháp và Từ vựng song song từ tuần đầu, sau đó Reading & Writing cùng Math. Bài tập về nhà lấy từ sách Bài tập.</p></div><div class="card"><h3>Khóa Intensive 1600</h3><p>Sách Intensive 1600 là sách chính. Ngữ pháp, Reading & Writing và Math dùng để tra lại đúng chỗ còn hổng.</p></div></div></div>`;
}
const toc = b => { let part = ''; const nx = b.ch.find(c => !E.D.read[rkey(b.id, c)]) || b.ch[0]; return `<div class="wrap pgh"><p><a href="#sach">Tủ sách</a></p><div class="bhd">${cover(b)}<div><h1>${b.t}</h1><p class="lead">${b.d}</p><p class="mu">${b.who} Đã đọc ${done(b)} trên ${b.ch.length} chương.</p><p class="row"><a class="btn y" href="#sach-${b.id}-${nx.n}">${done(b) ? 'Đọc tiếp' : 'Bắt đầu đọc'}</a>${b.pdf ? `<a class="btn" href="${root.AdsatFile('pdf/' + b.pdf)}" download>Tải PDF</a>` : ''}</p></div></div></div><div class="wrap nar" style="padding-bottom:60px">${b.ch.map(c => { const h = c.p !== part ? `<h2 class="pt">${esc(c.p)}</h2>` : ''; part = c.p; return `${h}<a class="chr" href="#sach-${b.id}-${c.n}"><b>${+c.n}</b><span><b>${esc(c.t)}</b>${c.d ? `<span class="mu">${esc(c.d)}</span>` : ''}</span>${E.D.read[rkey(b.id, c)] ? '<span class="lvt lv4">Đã đọc</span>' : ''}</a>${c.h.length ? `<details class="chm"><summary>${c.h.length} mục trong chương</summary>${secs(b, c)}</details>` : ''}`; }).join('')}</div>`; };
/* contents while reading: a side column on a wide screen, a bar with a button and a sheet on a smaller one */
const secs = (b, c) => `<ol class="tsc">${c.h.map((x, i) => `<li><a href="#sach-${b.id}-${c.n}-${i + 1}" data-sec="${b.id}-${c.n}-${i + 1}">${inl(x)}</a></li>`).join('')}</ol>`;
const tree = (b, cur) => { let part = ''; return `<div class="tre">${b.ch.map(c => { const on = c === cur, h = c.p !== part ? `<p class="tpt">${esc(c.p)}</p>` : ''; part = c.p; return `${h}<div class="tch${on ? ' on' : ''}"><div class="tcr"><a href="#sach-${b.id}-${c.n}"${on ? ' aria-current="page"' : ''}><b>${+c.n}</b><span>${esc(c.t)}</span>${E.D.read[rkey(b.id, c)] ? '<i role="img" aria-label="Đã đọc">✓</i>' : ''}</a>${c.h.length ? `<button type="button" data-bk="fold" aria-expanded="${on}" aria-label="Các mục của chương ${+c.n}"></button>` : ''}</div>${c.h.length ? `<div class="tsb"${on ? '' : ' hidden'}>${secs(b, c)}</div>` : ''}</div>`; }).join('')}</div>`; };
let spy = null;
const LIST = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 5h1M7 5h10M3 10h1M7 10h10M3 15h1M7 15h10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
/* numbers the sections on the page and keeps the contents on the one being read */
function follow(b, c, s) {
  const H = [...document.querySelectorAll('.bk h2, .bk .qset h3')].filter(x => !x.closest('.co') && !x.matches('h2 + .qset h3')).filter((x, i, A) => !i || !x.closest('.qset') || x.textContent !== A[i - 1].textContent), bar = document.querySelector('.rbar'), wide = document.querySelector('.rtoc'); let at = -2;
  H.forEach((x, i) => { x.id = `m-${i + 1}`; x.tabIndex = -1; });
  const off = () => (document.getElementById('top').offsetHeight || 0) + (bar.offsetHeight || 0), mark = () => {
    const y = off() + 40; let i = -1; while (i + 1 < H.length && H[i + 1].getBoundingClientRect().top <= y) i++; if (scrollY > 200 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = H.length - 1;
    if (i === at) return; at = i; bar.querySelector('.rnow').innerHTML = i < 0 ? `<b>Chương ${+c.n}</b> ${esc(c.t)}` : `<b>${i + 1}/${H.length}</b> ${inl(c.h[i] || '')}`;
    document.querySelectorAll('.rtoc [data-sec], .rsh [data-sec]').forEach(a => a.dataset.sec === `${b.id}-${c.n}-${i + 1}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); show(wide);
  };
  const show = w => { const a = w.querySelector('[data-sec][aria-current]') || w.querySelector('.tch.on'); if (!a || !w.offsetHeight) return; const r = a.getBoundingClientRect(), q = w.getBoundingClientRect(); if (r.top < q.top + 40 || r.bottom > q.bottom - 40) w.scrollTop += r.top - q.top - q.height / 3; };
  spy = { key: `${b.id}-${c.n}`, mark, show, go: k => { const x = H[k - 1]; if (!x) return; scrollTo({ top: x.getBoundingClientRect().top + scrollY - off() - 14, behavior: 'instant' }); x.focus({ preventScroll: true }); mark(); } };
  bar.style.top = wide.style.top = document.getElementById('top').offsetHeight + 'px'; mark(); show(wide); if (s) spy.go(s);
}
addEventListener('scroll', () => { if (spy && document.querySelector('.rbar')) spy.mark(); }, { passive: true });
const cov = src => src.split('\n').filter(l => l.startsWith('## ')).map(l => l.slice(3));
const head = (b, c, src, web) => { const h = web ? c.h : cov(src); return `<div class="chd k-${b.id}"><b class="cno">${+c.n}</b><div><p class="kick">${esc(c.p)}</p><h1>${esc(c.t)}</h1></div></div>${c.d ? `<p class="lead">${esc(c.d)}</p>` : ''}${h.length > 2 ? `<div class="cov k-${b.id}"><p>Trong chương này</p><ul>${h.map((x, i) => `<li>${web ? `<a href="#sach-${b.id}-${c.n}-${i + 1}" data-sec="${b.id}-${c.n}-${i + 1}">${inl(x)}</a>` : `<a href="#h-${c.n}-${i + 1}">${inl(x)}</a>`}</li>`).join('')}</ul></div>` : ''}`; };
function chapter(b, c, src) {
  const i = b.ch.indexOf(c), nx = b.ch[i + 1], pv = b.ch[i - 1], r = render(src, null);
  return `<div class="rd k-${b.id}"><nav class="rtoc" aria-label="Mục lục sách"><a class="rtb" href="#sach-${b.id}">${esc(b.t)}</a>${tree(b, c)}</nav><div class="rmn"><div class="rbar"><button type="button" class="btn s y" data-bk="toc" aria-haspopup="dialog">${LIST} Mục lục</button><p class="rnow"></p></div><dialog class="rsh" aria-label="Mục lục sách"><div class="rst"><h2>Mục lục</h2><button type="button" class="btn s" data-bk="shut">Đóng</button></div><div class="rsb"><a class="rtb" href="#sach-${b.id}">${esc(b.t)}</a>${tree(b, c)}</div></dialog><div class="wrap nar pgh"><p><a href="#sach">Tủ sách</a> / <a href="#sach-${b.id}">${b.t}</a></p>${head(b, c, src, 1)}</div><div class="wrap nar bk k-${b.id}">${r.html}<div class="row sp bnv">${pv ? `<a class="btn s" href="#sach-${b.id}-${pv.n}">Chương trước</a>` : '<span></span>'}<button type="button" class="btn ${nx ? 'y' : 'b'}" data-bk="read" data-k="${rkey(b.id, c)}" data-h="sach-${b.id}${nx ? '-' + nx.n : ''}">${nx ? `Xong, sang chương ${+nx.n}` : 'Xong cuốn sách'}</button></div></div></div></div>`;
}
const LOGO = '<span class="lg"><img src="icon.svg" alt="" width="40" height="40">DSAT</span>';
const cq = t => String(t).replace(/["\\]/g, '').replace(/\*\*/g, '');
async function printBook(b) {
  const T = await Promise.all(b.ch.map(c => text(b.id, c))); await root.Bank.need(T.join('\n').match(/\br\.\w+\.\d+/g) || []); let part = '', pi = 0; const parts = [...new Set(b.ch.map(c => c.p))];
  /* running heads: every chapter is its own named page */
  const css = b.ch.map(c => `@page p${b.id}${c.n}{@top-left{content:"Chương ${+c.n} · ${cq(c.t)}"}@top-right{content:"${cq(c.p)}"}}#c-${c.n}{page:p${b.id}${c.n}}`).join('') + `@page{@bottom-left{content:"ADSAT · ${cq(b.t)}"}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const line = c => `<a href="#c-${c.n}" data-n="${c.n}"><span>${+c.n}</span><span>${esc(c.t)}</span><i></i><b></b></a>`;
  const R = b.ch.map((c, i) => { const r = render(T[i], {}); let h = ''; if (c.p !== part) { pi++; h = `<section class="ppt" id="p-${c.n}"><p class="pl">Phần ${pi}</p><h1>${esc(c.p.replace(/^(Phần|Part) \d+: /, ''))}</h1><div class="pls">${b.ch.filter(x => x.p === c.p).map(line).join('')}</div></section>`; } part = c.p;
    return `${h}<section class="pch1" id="c-${c.n}">${head(b, c, T[i])}<div class="bk">${(k => r.html.replace(/^<h2>/gm, () => `<h2 id="h-${c.n}-${++k}">`))(0)}</div>${r.key ? `<div class="keys${r.key.includes('kcol') ? '' : ' sm'}"><h2>Lời giải chương ${+c.n}</h2>${r.key}</div>` : ''}</section>`; });
  part = '';
  return `<div class="bkpr k-${b.id}"><section class="cv"><div class="cvt">${LOGO}<span>Digital SAT</span></div><span class="cvg" aria-hidden="true">${b.g}</span><div class="cvm"><p class="cvk">${esc(b.who.replace(/\.$/, ''))}</p><h1>${b.t}</h1><p class="cvs">${b.s}</p><ul><li><b>${b.ch.length}</b>chương</li>${b.q ? `<li><b>${b.q}</b>câu hỏi có lời chữa từng đáp án</li>` : ''}<li><b>2</b>thứ tiếng: giảng tiếng Việt, đề tiếng Anh</li></ul></div><p class="cvf"><span>aenglish.online/andsat</span><span>Ấn bản 2, 2027</span></p></section>
  <section class="ttl"><div><p class="kick">${LOGO}</p><h1>${b.t}</h1><p class="lead">${b.d}</p></div><div><h2>Cách dùng sách</h2><p>Mỗi hộp màu có một việc riêng. Nhìn màu là biết nên đọc kỹ hay chỉ tra lại.</p><div class="ckey">${[['rule', 'Quy tắc phải thuộc'], ['think', 'Người giỏi nghĩ gì khi làm câu này'], ['solve', 'Bài giải mẫu từng bước'], ['tip', 'Cách làm nhanh hơn'], ['warn', 'Bẫy thật sự gặp trong đề'], ['vn', 'Lỗi do thói quen tiếng Việt'], ['en', 'Ý chính bằng tiếng Anh'], ['sum', 'Phần đọc lại trước ngày thi']].map(([k, t]) => `<div class="co ${k}"><p class="bxh"><i>${BOX[k][0]}</i>${BOX[k][1]}</p><p>${t}</p></div>`).join('')}</div><p>Làm bài luyện ở cuối chương trước khi xem lời giải. Trên trang web, câu sai trong sách tự vào sổ lỗi để ôn lại đúng ngày.</p></div><p class="cpr">ADSAT, aenglish.online/andsat. Mọi câu hỏi trong sách do ADSAT tự viết với sự hỗ trợ của AI. Phần lớn nhân vật, nghiên cứu và tác phẩm trong bài đọc là hư cấu để luyện kỹ năng. SAT® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, this product.</p></section>
  <section class="ptoc"><h1>Mục lục</h1>${b.ch.map(c => { const h = c.p !== part ? `<h3>${esc(c.p)}</h3>` : ''; part = c.p; return h + line(c); }).join('')}</section>${R.join('')}</div>`;
}
const page = a => {
  const at = location.hash; const ok = f => x => { if (location.hash === at) f(x); };
  index().then(I => { const B = root.Access.staff() ? I : I.filter(x => x.id !== 'gv'); if (!a) return ok(() => put(shelf(B)))(); const pr = a.startsWith('in-'), [bid, n, s] = (pr ? a.slice(3) : a).split('-'), b = B.find(x => x.id === bid); if (!b) return ok(() => put(shelf(B)))();
    if (pr) return deep().then(() => printBook(b)).then(ok(h => { document.body.classList.add('printing'); put(h, b.t); document.body.dataset.ready = '1'; }));
    const c = n && b.ch.find(x => x.n === n); if (!c) return ok(() => put(toc(b), b.t))();
    return deep().then(() => text(bid, c)).then(t => Promise.resolve(root.Bank.need(t.match(/\br\.\w+\.\d+/g) || [])).then(() => t)).then(ok(t => { put(chapter(b, c, t), c.t); root.App.top(0); follow(b, c, +s); }));
  }).catch(ok(fail)); return wrap;
};
document.addEventListener('click', e => {
  const a = e.target.closest('.bq [data-a]'), b = e.target.closest('[data-bk]');
  const mark = (box, ans) => { const id = box.dataset.bq, q = E.get(id); if (box.dataset.done) return; box.dataset.done = 1; E.record(id, E.right(q, ans), 0, ans, (document.title.split(' · ')[0] || 'Sách')); E.save(); box.querySelector('.ba').innerHTML = noId(Q.choices(q, { ans, shown: 1 }) + Q.explain(q, ans)); };
  if (a) return mark(a.closest('.bq'), a.dataset.a);
  const t = e.target.closest('[data-sec]'); if (t && spy && document.querySelector('.rbar') && !e.ctrlKey && !e.metaKey) { const i = t.dataset.sec.lastIndexOf('-'), d = t.closest('dialog'); if (t.dataset.sec.slice(0, i) === spy.key) { e.preventDefault(); if (d) d.close(); spy.go(+t.dataset.sec.slice(i + 1)); } return; }
  const d = e.target.closest('.rsh'); if (d && (e.target === d || e.target.closest('a[aria-current=page]'))) { e.preventDefault(); d.close(); if (e.target !== d) root.App.top(0); return; }
  if (!b) return; const k = b.dataset.bk;
  if (k === 'toc') { const x = document.querySelector('.rsh'); x.showModal(); spy.show(x.querySelector('.rsb')); }
  if (k === 'shut') b.closest('dialog').close();
  if (k === 'fold') { const o = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', o); b.parentNode.nextElementSibling.hidden = !o; }
  if (k === 'spr') { const x = b.closest('.bq'), v = x.querySelector('input').value; if (!v.trim() || E.sprErr(v)) return root.App.toast(E.sprErr(v) || 'Hãy nhập đáp án'); mark(x, v); }
  if (k === 'all') b.closest('section').querySelectorAll('details').forEach(d => { d.open = true; });
  if (k === 'read') { E.D.read[b.dataset.k] = E.day(); E.save(); root.App.go(b.dataset.h); }
  if (k === 'run') { const go = () => Q.open(E.practice(b.dataset.t, b.dataset.c.split(',').filter(id => E.get(id)))), c = E.D.cur; if (c && !c.practice && c.mods && Object.keys(c.mods[c.mi].ans).length) root.App.ask('Bạn đang có bài thi dở', `${c.name} chưa làm xong. Mở bài mới sẽ xóa bài dở đó.`, 'Bỏ bài dở, mở bài mới', go); else go(); }
});
root.Books = { pages: { sach: page }, render, index };
})(window);
