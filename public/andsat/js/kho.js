/* ADSAT question bank page (#kho), saved questions, questions to the teacher, and vocabulary (#tu-vung) with the student's own words.
   app.js calls root.Kho(ctx) once and adds the pages and actions it returns. */
(function (root) {
'use strict';
const E = root.Eng, C = root.Content, Q = root.Exam, { esc, DN } = Q, SK = Object.keys(C.SKILLS), D4 = [...'EMHX'];
const $ = s => document.querySelector(s), member = () => root.Access.member();

/* ---------- saved questions: D.sv[id] = {on, t} ---------- */
const isSaved = id => !!(E.D.sv[id] && E.D.sv[id].on);
const saveQ = (id, on) => { E.D.sv[id] = { on: on ? 1 : 0, t: Date.now() }; E.save(); document.querySelectorAll(`[data-sv="${id}"]`).forEach(b => { b.setAttribute('aria-pressed', !!on); b.textContent = on ? 'Đã lưu' : 'Lưu câu'; }); };
const svBtn = id => `<button type="button" class="mk" data-sv="${id}" aria-pressed="${isSaved(id)}">${isSaved(id) ? 'Đã lưu' : 'Lưu câu'}</button>`;

/* ---------- questions to the teacher ---------- */
const says = id => root.Sync.comments.filter(c => c.qid === id).sort((a, b) => a.created_at < b.created_at ? -1 : 1);
const talk = id => { const L = says(id); return L.length ? `<div class="talk">${L.map(c => `<div class="${c.mine ? 'me' : ''}"><b>${c.mine ? 'Bạn hỏi' : esc(c.author_name)}</b><p>${esc(c.body)}</p></div>`).join('')}${L.at(-1).mine ? '<p class="mu sm">Đang chờ thầy cô trả lời. Câu trả lời hiện ngay ở đây.</p>' : ''}</div>` : ''; };
/* the row under every explanation */
const canAsk = id => member() && id[0] !== 'v' && root.Sync.on && root.Sync.user.role === 'student';
const acts = id => !member() || id[0] === 'v' ? '' : `<div class="noprint" data-acts="${id}"><p class="row" style="margin-top:10px">${svBtn(id)}${canAsk(id) ? `<button type="button" class="mk" data-ask="${id}">Hỏi thầy cô câu này</button>` : ''}</p>${talk(id)}</div>`;
function ask(id) {
  const d = $('#dlg'); d.innerHTML = `<h3>Hỏi thầy cô</h3><p class="mu sm" style="margin:6px 0 12px">Câu hỏi đi kèm đúng câu này, thầy cô không cần bạn chụp màn hình.</p><label class="f">Chỗ bạn chưa hiểu<textarea id="askt" maxlength="1000" placeholder="Ví dụ: em hiểu vì sao C đúng, nhưng chưa hiểu vì sao B sai."></textarea></label><p class="err sm" id="aske" role="alert"></p><p class="row" style="margin-top:14px"><button class="btn y" data-y>Gửi</button><button class="btn" data-n>Để sau</button></p>`;
  d.onclick = async e => {
    if (e.target.closest('[data-n]')) return d.close(); const b = e.target.closest('[data-y]'); if (!b) return;
    const body = $('#askt').value.trim(); if (body.length < 5) { $('#aske').textContent = 'Hãy viết rõ chỗ bạn chưa hiểu.'; return; }
    b.disabled = true; b.textContent = 'Đang gửi…';
    try { const r = await fetch('/api/andsat/ask', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ qid: id, body }) }), v = await r.json().catch(() => ({})); if (!r.ok) throw new Error(v.error || ''); root.Sync.comments.unshift(v.comment); d.close(); document.querySelectorAll(`[data-acts="${id}"]`).forEach(x => { x.outerHTML = acts(id); }); root.App.toast('Đã gửi cho thầy cô'); }
    catch (x) { b.disabled = false; b.textContent = 'Gửi'; $('#aske').textContent = x.message && /\s/.test(x.message) && !/fetch/i.test(x.message) ? x.message : 'Chưa gửi được. Kiểm tra mạng rồi thử lại.'; }
  };
  d.showModal(); $('#askt').focus();
}

/* ---------- vocabulary: 1,000 words in units, and words the student saves while reading ---------- */
const own = () => Object.entries(E.D.myv).filter(([, v]) => !v.del).sort((a, b) => b[1].t - a[1].t).map(([w, v]) => { const b = C.VOCAB.find(x => x.w === w); return { w, m: v.m, x: v.x, id: v.id, s: b ? b.s : '', own: 1 }; });
const words = () => { const o = own(), n = new Set(o.map(v => v.w)); return o.concat(C.VOCAB.filter(v => !n.has(v.w))); };
const known = w => E.D.voc[w] && E.D.voc[w].box >= 3;
const vocDue = () => words().filter(v => E.D.voc[v.w] && E.D.voc[v.w].due <= E.day());
let vu = '', vq = [], vi = 0, vf = false, vs = '', vmax = 60, vfor = null;
const unitWords = () => vu === 'me' ? own() : vu ? C.VOCAB.filter(v => v.u === +vu) : words();
const fresh = n => { const L = unitWords().filter(v => !E.D.voc[v.w]); return (vu ? L : L.sort((a, b) => (b.own || 0) - (a.own || 0) || E.hash(E.day() + a.w) - E.hash(E.day() + b.w))).slice(0, n); };
const deal = () => { const u = new Set(unitWords().map(v => v.w)); vq = [...vocDue().filter(v => !vu || u.has(v.w)), ...fresh(vu ? 30 : 10)]; vi = 0; vf = false; vfor = vu; };
const vcard = () => { const v = vq[vi]; if (!v) return `<p class="note">${vu === 'me' && !own().length ? 'Bạn chưa lưu từ nào. Khi đọc đoạn văn, bôi đen một từ rồi bấm "Lưu từ".' : 'Hôm nay không còn từ nào phải học ở đây. Từ đã nhớ sẽ tự quay lại đúng ngày.'}</p>`; return `<button type="button" class="fc" data-do="flip" aria-label="Lật thẻ"><span class="w" lang="en">${esc(v.w)}</span>${vf ? `<span style="font-size:20px;font-weight:600">${esc(v.m || '')}</span><span class="x" lang="en">${esc(v.x)}</span>${v.s ? `<span class="sm" lang="en">${esc(v.s)}</span>` : ''}` : `<span class="mu">Tự nhớ nghĩa rồi bấm để lật</span>`}</button><div class="row" style="justify-content:center;margin-top:20px;min-height:48px">${vf ? `<button class="btn" data-do="vno">Chưa nhớ</button><button class="btn y" data-do="vok">Nhớ rồi</button>` : `<span class="mu">Thẻ ${vi + 1} / ${vq.length}</span>`}</div>`; };
const vlist = () => { const s = vs.trim().toLowerCase(), L = (s ? words() : unitWords()).filter(v => !s || v.w.includes(s) || (v.m || '').toLowerCase().includes(s)); return `<div class="grid" style="--m:300px;gap:0 28px;margin-top:0">${L.slice(0, vmax).map(v => `<div style="border-top:1px solid var(--line);padding:10px 0"><b lang="en">${esc(v.w)}</b>${v.m ? ' · ' + esc(v.m) : ''}${known(v.w) ? ' <span class="tag E">Thuộc</span>' : ''}<br><span class="mu sm" lang="en">${esc(v.x)}</span>${v.own ? `<br><button type="button" class="link sm" data-vdel="${esc(v.w)}">Bỏ từ này</button>${v.id ? ` <a class="sm" href="#cau-${v.id}">Mở câu chứa từ</a>` : ''}` : ''}</div>`).join('')}</div>${L.length > vmax ? `<p style="margin-top:14px"><button class="btn s" data-do="vall">Xem thêm (còn ${L.length - vmax} từ)</button></p>` : ''}${L.length ? '' : '<p>Không có từ nào ở đây.</p>'}`; };
function vocPage(u) {
  if (u !== undefined) vu = u === 'cua-toi' ? 'me' : C.UNITS[+u - 1] ? String(+u) : ''; else if (location.hash === '#tu-vung') vu = '';
  if (vfor !== vu || vi >= vq.length) deal();
  const U = vu && vu !== 'me' ? C.UNITS[+vu - 1] : null, L = unitWords(), kn = L.filter(v => known(v.w)).length, me = own().length;
  return `<div class="wrap pgh"><h1>${U ? `Bài ${U.n}: ${esc(U.t)}` : vu ? 'Từ của tôi' : 'Từ vựng học thuật'}</h1><p class="lead">${U ? `${L.length} từ cùng chủ đề, học lần lượt.` : vu ? 'Những từ bạn lưu trong lúc đọc, kèm đúng câu văn chứa từ đó.' : `${C.VOCAB.length} từ hay dùng trong văn bản học thuật, chia ${C.UNITS.length} bài.`} Thẻ quay lại sau 1, 3, 7, 21 ngày nếu bạn nhớ.</p>
  <label class="f" style="max-width:420px;margin-top:18px">Học theo<select id="vun"><option value="">Trộn mỗi ngày 10 từ mới</option><option value="cua-toi" ${vu === 'me' ? 'selected' : ''}>Từ của tôi (${me})</option>${C.UNITS.map(x => { const w = C.VOCAB.filter(v => v.u === x.n), k = w.filter(v => known(v.w)).length; return `<option value="${x.n}" ${vu === String(x.n) ? 'selected' : ''}>Bài ${x.n}: ${esc(x.t)}${k ? ` (thuộc ${k}/${w.length})` : ''}</option>`; }).join('')}</select></label></div>
  <div class="wrap nar" style="padding-bottom:30px"><div id="vc">${vcard()}</div><p class="mu" style="margin-top:16px">Đã thuộc ${kn} trên ${L.length} từ${U && U.n < C.UNITS.length ? `. <a href="#tu-vung-${U.n + 1}">Sang bài ${U.n + 1}</a>` : ''}</p></div><div class="wrap" style="padding-bottom:60px"><h2>${vu ? 'Các từ trong bài' : 'Tra danh sách'}</h2><input type="text" id="vs" placeholder="Tìm từ hoặc nghĩa" value="${esc(vs)}" style="max-width:360px;margin:14px 0" aria-label="Tìm từ"><div id="vl">${vlist()}</div></div>`;
}
function vans(ok) { const v = vq[vi], o = E.D.voc[v.w] || { box: 0 }, S = [1, 3, 7, 21, 60]; o.box = ok ? Math.min(4, o.box + 1) : 0; o.due = E.plus(ok ? S[o.box - 1] : 1); E.D.voc[v.w] = o; E.D.days[E.day()] = E.D.days[E.day()] || 0; E.save(); if (!ok) vq.push(v); vi++; vf = false; $('#vc').innerHTML = vi >= vq.length ? `<p class="note">Xong lượt này.</p><p style="margin-top:12px"><button class="btn y" data-do="vmore">${vu ? 'Xem lại bài' : 'Học tiếp 10 từ'}</button></p>` : vcard(); }
/* a word picked out of a passage */
const base = w => { const t = w.toLowerCase(), has = x => C.VOCAB.some(v => v.w === x); return [t, t.replace(/ies$/, 'y'), t.replace(/es$/, ''), t.replace(/s$/, ''), t.replace(/ed$/, ''), t.replace(/d$/, ''), t.replace(/ing$/, ''), t.replace(/ing$/, 'e'), t.replace(/ly$/, '')].find(has) || t; };
function saveWord(w, x, id) {
  const k = base(w), b = C.VOCAB.find(v => v.w === k), old = E.D.myv[k] && !E.D.myv[k].del ? E.D.myv[k] : null, d = $('#dlg');
  d.innerHTML = `<h3>Lưu từ vào thẻ học</h3><label class="f" style="margin-top:12px">Từ<input type="text" id="wdw" maxlength="60" lang="en" value="${esc(k)}"></label><label class="f" style="margin-top:12px">Nghĩa trong câu này<input type="text" id="wdm" maxlength="200" value="${esc(old ? old.m : b ? b.m : '')}" placeholder="Tự ghi nghĩa, nhớ lâu hơn"></label><p class="q" lang="en" style="font-size:16px;margin-top:12px">${esc(x)}</p><p class="row" style="margin-top:14px"><button class="btn y" data-y>Lưu từ</button><button class="btn" data-n>Quay lại</button></p>`;
  d.onclick = e => { if (e.target.closest('[data-n]')) return d.close(); if (!e.target.closest('[data-y]')) return; const n = $('#wdw').value.trim().toLowerCase(); if (!n) return; E.D.myv[n] = { m: $('#wdm').value.trim(), x, id, t: Date.now() }; if (!E.D.voc[n]) E.D.voc[n] = { box: 0, due: E.plus(1) }; E.save(); vfor = null; d.close(); root.App.toast('Đã lưu. Thẻ này quay lại vào ngày mai.'); };
  d.showModal();
}
let pop = null; const unpop = () => { if (pop) { pop.remove(); pop = null; } };
function picked() {
  const s = getSelection(), t = String(s).trim(); const go = s.rangeCount && !s.isCollapsed && /^[A-Za-z][A-Za-z' -]{1,40}$/.test(t) && t.split(/\s+/).length <= 3; if (!go || !member()) return unpop();
  const n = s.anchorNode, el = n && (n.nodeType === 1 ? n : n.parentElement), box = el && el.closest('.q[lang=en],.cql,.wy [lang=en]'); if (!box || $('#dlg').open || !Q.wordsOk()) return unpop();
  const p = el.closest('p,li,td') || box, all = p.textContent.replace(/\s+/g, ' ').trim(), x = (all.match(/[^.!?]+[.!?]*["”’)]*\s*/g) || [all]).find(y => y.includes(t)) || all, r = s.getRangeAt(0).getBoundingClientRect();
  const h = el.closest('[data-rq],[data-er],[data-kq]'), id = Q.now() || (h && (h.dataset.rq || h.dataset.er || h.dataset.kq)) || (/^#cau-/.test(location.hash) ? location.hash.slice(5) : '');
  unpop(); pop = document.createElement('button'); pop.type = 'button'; pop.className = 'wpop'; pop.textContent = 'Lưu từ'; pop.style.left = Math.max(8, Math.min(innerWidth - 110, r.left + r.width / 2 - 50)) + 'px'; pop.style.top = (r.bottom + 54 > innerHeight ? r.top - 54 : r.bottom + 8) + 'px';
  pop.onpointerdown = e => e.preventDefault(); pop.onclick = () => { unpop(); saveWord(t, x.trim().slice(0, 400), id); }; document.body.append(pop);
}
let selT = 0; document.addEventListener('selectionchange', () => { clearTimeout(selT); selT = setTimeout(picked, 350); }); addEventListener('scroll', unpop, true);

/* ---------- the question bank page ---------- */
const F = { sec: '', sk: '', d: '', st: 'all', w: '', n: 20, go: 10 };
const ST = [['all', 'Tất cả'], ['new', 'Chưa làm'], ['wrong', 'Đang sai'], ['guess', 'Đoán đúng'], ['slow', 'Làm chậm'], ['sv', 'Đã lưu'], ['ask', 'Đã hỏi']];
const SLOW = { R: 90, M: 120 };
const mock = id => /^r\.t\d/.test(id), tplOf = id => id[0] === 'm' ? id.split('.')[1] : '';
let P = null, pFor = null;
/* every practice question (mock test questions stay out, so a test is never spoiled); a Math type with changing numbers counts once */
const pool = () => { if (pFor !== E.RW) { pFor = E.RW; const R = root.MathGen.retired; P = E.RW.filter(q => !q.lock && !mock(q.id)).map(q => ({ id: q.id, s: q.skill, d: q.d })).concat(root.MathGen.templates.filter(t => !R.has(t.id)).map(t => ({ id: `m.${t.id}.1`, t: t.id, s: t.skill, d: t.d }))); } return P; };
const seen = () => { const s = new Set(); Object.keys(E.D.att).forEach(id => s.add(tplOf(id) || id)); return s; };
const one = id => { const q = E.get(id); return q && q.skill ? { id, s: q.skill, d: q.d } : null; };
/* questions this student has met, from practice, mock tests, books: these lists hold the very question, numbers included */
const met = { wrong: () => Object.entries(E.D.err).filter(([, e]) => !e.done && e.cause !== 5), guess: () => Object.entries(E.D.err).filter(([, e]) => !e.done && e.cause === 5), slow: () => Object.entries(E.D.att).filter(([id, a]) => a.s > SLOW[(E.get(id) || {}).sec]), sv: () => Object.entries(E.D.sv).filter(([, v]) => v.on), ask: () => [...new Set(root.Sync.comments.filter(c => c.mine).map(c => c.qid))].map(x => [x, {}]) };
const stList = st => { if (met[st]) return met[st]().map(x => one(x[0])).filter(x => x && x.id[0] !== 'v'); if (st === 'new') { const s = seen(); return pool().filter(x => !s.has(x.t || x.id)); } return pool(); };
const inF = x => (!F.sec || C.SKILLS[x.s][0] === F.sec) && (!F.sk || x.s === F.sk) && (!F.d || x.d === F.d);
const TXT = new Map(), strip = s => String(s).replace(/\$([^$]*)\$/g, '$1').replace(/\\(?:t|d)?frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2').replace(/\\[a-z]+|\\(?=[^a-z])|[{}]|\*\*/g, '').replace(/_{4,}/g, '…').replace(/\s+/g, ' ').trim();
const text = id => { let t = TXT.get(id); if (t === undefined) { const q = E.get(id); if (!q || !q.q) return ''; t = { a: strip(q.sec === 'M' ? q.q : q.p || q.p1 || (q.notes || []).join(' ')) }; t.b = (t.a + ' ' + [q.p2, q.q, ...(q.choices || []).map(c => c.t)].filter(Boolean).map(strip).join(' ')).toLowerCase(); TXT.set(id, t); } return t; };
let LST = [], tok = 0;
const matched = () => { const w = F.w.trim().toLowerCase().split(/\s+/).filter(Boolean); const L = stList(F.st).filter(inF); return w.length ? L.filter(x => { const t = text(x.id); return t && w.every(k => t.b.includes(k)); }) : L; };
const state = x => { const e = E.D.err[x.id]; if (e && !e.done) return e.cause === 5 ? 'Đoán đúng' : 'Đang sai'; if (x.t) { const a = Object.entries(E.D.att).filter(([k]) => tplOf(k) === x.t); return a.length ? `Đã luyện ${a.length} lần` : 'Chưa làm'; } const a = E.D.att[x.id]; return !a ? 'Chưa làm' : a.ok ? 'Đã đúng' : 'Từng sai'; };
const row = x => { const t = text(x.id), done = E.D.att[x.id] || (E.D.err[x.id]); return `<li data-kq="${x.id}"><div><p class="row" style="gap:6px"><span class="tag ${x.d}">${DN[x.d]}</span><span class="tag">${C.SKILLS[x.s][2]}</span><span class="mu sm">${state(x)}${x.t ? ', số đổi mỗi lần' : ''}</span></p><p class="kt" lang="en">${t ? esc(t.a) : '…'}</p></div><div class="ka">${svBtn(x.id)}${done ? `<a class="mk" href="#cau-${x.id}">Lời chữa</a>` : ''}<button type="button" class="btn s" data-do="kone" data-id="${x.id}">Làm câu này</button></div></li>`; };
const grid = () => {
  const s = seen(), m = {}; pool().forEach(x => { const o = m[x.s + x.d] = m[x.s + x.d] || [0, 0]; o[1]++; if (!s.has(x.t || x.id)) o[0]++; }); const secs = F.sec ? [F.sec] : ['R', 'M'];
  return `<table class="kg"><caption class="mu sm">Số câu chưa làm trên tổng số. Bấm một ô để xem đúng nhóm đó.</caption><thead><tr><th scope="col">Kỹ năng</th>${D4.map(d => `<th scope="col">${DN[d]}</th>`).join('')}</tr></thead>${secs.map(c => `<tbody><tr><th colspan="5" scope="rowgroup" class="kh">${c === 'R' ? 'Reading and Writing' : 'Math'}</th></tr>${SK.filter(k => C.SKILLS[k][0] === c).map(k => `<tr><th scope="row"><button type="button" data-do="kcell" data-s="${k}" aria-pressed="${F.sk === k && !F.d}">${C.SKILLS[k][2]}</button></th>${D4.map(d => { const o = m[k + d]; return `<td>${o ? `<button type="button" data-do="kcell" data-s="${k}" data-d="${d}" aria-pressed="${F.sk === k && F.d === d}" aria-label="${C.SKILLS[k][2]}, ${DN[d]}: còn ${o[0]} trên ${o[1]}" style="--p:${Math.round(100 - o[0] / o[1] * 100)}%"><b>${o[0]}</b>/${o[1]}</button>` : ''}</td>`; }).join('')}</tr>`).join('')}</tbody>`).join('')}</table>`;
};
const seg = (k, opts) => `<div class="seg" role="group">${opts.map(([v, t]) => `<button type="button" data-do="kf" data-k="${k}" data-v="${v}" aria-pressed="${F[k] === v}">${t}</button>`).join('')}</div>`;
const list = () => { LST = matched(); const n = Math.min(F.go, LST.length); return `<div class="row sp"><h2 style="font-size:22px" aria-live="polite">${LST.length.toLocaleString('vi-VN')} câu</h2>${n ? `<span class="row"><label class="sm">Mỗi lượt <select id="kgo" style="width:auto;min-height:44px">${[5, 10, 20, 30].map(x => `<option ${x === F.go ? 'selected' : ''}>${x}</option>`).join('')}</select></label><button class="btn y s" data-do="kgo">Luyện ${n} câu</button></span>` : ''}</div><ul class="kl">${LST.slice(0, F.n).map(row).join('')}</ul>${LST.length ? '' : `<p class="note">${{ sv: 'Bạn chưa lưu câu nào. Bấm "Lưu câu" dưới lời chữa hoặc trong lúc luyện.', ask: 'Bạn chưa hỏi câu nào. Nút "Hỏi thầy cô" nằm dưới mỗi lời chữa.', wrong: 'Không có câu sai nào đang chờ sửa trong nhóm này.', slow: 'Chưa có câu nào vượt 90 giây (Math: 120 giây).' }[F.st] || 'Không có câu nào khớp bộ lọc.'}</p>`}${LST.length > F.n ? '<p style="margin-top:14px"><button class="btn s" data-do="kmore">Xem thêm</button></p>' : ''}`; };
const bar = () => `<div class="kf">${seg('sec', [['', 'Cả hai phần'], ['R', 'Reading and Writing'], ['M', 'Math']])}${seg('d', [['', 'Mọi mức'], ...D4.map(d => [d, DN[d]])])}<div class="seg" role="group">${ST.map(([v, t]) => `<button type="button" data-do="kf" data-k="st" data-v="${v}" aria-pressed="${F.st === v}">${t} <span class="mu">${stList(v).filter(inF).length.toLocaleString('vi-VN')}</span></button>`).join('')}</div><div class="kr"><label class="f">Kỹ năng<select id="ksk"><option value="">Mọi kỹ năng</option>${SK.filter(s => !F.sec || C.SKILLS[s][0] === F.sec).map(s => `<option value="${s}" ${F.sk === s ? 'selected' : ''}>${C.SKILLS[s][2]}</option>`).join('')}</select></label><label class="f">Tìm theo chữ trong câu hỏi<input type="text" id="kw" value="${esc(F.w)}" placeholder="Ví dụ: coral, parabola" autocomplete="off"></label></div></div>`;
/* the list shows at once; the words of the questions on it follow when they have arrived */
function fill() {
  const n = ++tok, need = F.w.trim() ? stList(F.st).filter(inF) : LST.slice(0, F.n), w = root.Bank.need(need.map(x => x.id)), put = () => { if (n === tok && $('#kl')) $('#kl').innerHTML = list(); };
  if (!w) { if (F.w.trim() || [...document.querySelectorAll('#kl .kt')].some(x => x.textContent === '…')) put(); return; } if (F.w.trim()) $('#kl').innerHTML = '<div class="boot wsk" role="status" aria-label="Đang tìm"><i></i><i></i><i></i></div>'; w.then(put, () => { if (n === tok && $('#kl')) $('#kl').innerHTML = '<p class="note warn">Chưa tải được câu hỏi. Kiểm tra mạng rồi thử lại.</p>'; });
}
const paint = (all = true) => { F.n = 20; if (all) { $('#kb').innerHTML = bar(); $('#kg').innerHTML = grid(); } $('#kl').innerHTML = list(); fill(); };
function bankPage(a) {
  if (a) { const s = a.toUpperCase(); if (C.SKILLS[s]) Object.assign(F, { sec: C.SKILLS[s][0], sk: s, d: '', st: 'all', w: '' }); else if (ST.some(x => x[0] === a)) Object.assign(F, { sec: '', sk: '', d: '', st: a, w: '' }); } F.n = 20; setTimeout(() => { if ($('#kl')) fill(); }, 0);
  return `<div class="wrap pgh"><h1>Kho câu hỏi</h1><p class="lead">Xem mọi câu luyện, biết mình còn bao nhiêu câu chưa làm, rồi luyện đúng nhóm mình chọn. Câu của đề thi thử không nằm ở đây, để đề còn nguyên khi bạn thi.</p></div><div class="wrap kho"><div><div id="kb">${bar()}</div><div id="kl" style="margin-top:22px">${list()}</div></div><details class="kd" ${innerWidth >= 1100 ? 'open' : ''}><summary>Còn bao nhiêu câu chưa làm</summary><div id="kg">${grid()}</div></details></div>`;
}
const play = L => { const r = 1 + Math.floor(Math.random() * 99999), ids = L.map((x, i) => x.t && !met[F.st] ? (q => q && q.type === 'spr' ? `m.${x.t}.${r + i}.s` : `m.${x.t}.${r + i}`)(i % 4 ? null : E.get(`m.${x.t}.${r + i}.s`)) : x.id); return E.practice(L.length === 1 ? 'Kho câu hỏi: ' + C.SKILLS[L[0].s][2] : F.sk ? 'Kho câu hỏi: ' + C.SKILLS[F.sk][2] : 'Kho câu hỏi', ids); };

root.Kho = ({ begin, draw }) => ({
  V: { kho: bankPage, 'tu-vung': vocPage },
  DO: {
    flip: () => { vf = true; $('#vc').innerHTML = vcard(); $('[data-do=vok]').focus(); }, vok: () => vans(true), vno: () => vans(false), vmore: () => { vfor = null; draw(); }, vall: () => { vmax += 200; $('#vl').innerHTML = vlist(); },
    kf: b => { F[b.dataset.k] = b.dataset.v; if (b.dataset.k === 'sec' && F.sk && F.sec && C.SKILLS[F.sk][0] !== F.sec) F.sk = ''; const k = b.dataset.k, v = b.dataset.v; paint(); const n = document.querySelector(`#kb [data-k="${k}"][data-v="${v}"]`); if (n) n.focus({ preventScroll: true }); },
    kcell: b => { const s = b.dataset.s, d = b.dataset.d || '', same = F.sk === s && F.d === d; Object.assign(F, same ? { sk: '', d: '' } : { sk: s, d, st: F.st === 'all' ? 'new' : F.st }); paint(); if (innerWidth < 1100) $('#kl').scrollIntoView({ block: 'start' }); },
    kmore: () => { F.n += 30; $('#kl').innerHTML = list(); fill(); },
    kone: b => { const x = LST.find(y => y.id === b.dataset.id); if (x) begin(() => Q.open(play([x]))); },
    kgo: () => { const s = seen(), r = new Map(LST.map(x => [x, Math.random() + (s.has(x.t || x.id) ? 1 : 0)])); const L = [...LST].sort((a, b) => r.get(a) - r.get(b)).slice(0, F.go); if (L.length) begin(() => Q.open(play(L))); }
  },
  due: vocDue
});
Object.assign(root.Kho, { acts, svBtn });
document.addEventListener('change', e => { const t = e.target; if (t.id === 'ksk') { F.sk = t.value; paint(); $('#ksk').focus(); } if (t.id === 'kgo') { F.go = +t.value; $('#kl').innerHTML = list(); } if (t.id === 'vun') root.App.go(t.value ? 'tu-vung-' + t.value : 'tu-vung'); });
let kwT = 0; document.addEventListener('input', e => { const t = e.target; if (t.id === 'kw') { F.w = t.value; clearTimeout(kwT); kwT = setTimeout(() => paint(false), 300); } if (t.id === 'vs') { vs = t.value; vmax = 60; $('#vl').innerHTML = vlist(); } });
document.addEventListener('click', e => { const b = e.target.closest('[data-sv],[data-ask],[data-vdel]'); if (!b) return; if (root.App.locked()) return; if (b.dataset.sv) saveQ(b.dataset.sv, !isSaved(b.dataset.sv)); else if (b.dataset.ask) ask(b.dataset.ask); else { const w = b.dataset.vdel; E.D.myv[w] = { ...E.D.myv[w], del: 1, t: Date.now() }; E.save(); vfor = null; $('#vl').innerHTML = vlist(); } });
})(window);
