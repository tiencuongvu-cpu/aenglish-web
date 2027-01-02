/* ADSAT interactive video lessons: a board that follows the recorded voice and stops to ask.
   Data: js/videos-data.js (list + SAT questions), data/video/<id>.json (board + line times), audio/video/<id>.mp3.
   Everything is made by scripts/andsat/video/build.js. */
(function (root) {
'use strict';
const E = root.Eng, C = root.Content, Q = root.Exam, VD = root.VideoData || { list: {}, qs: {} }, { md, esc } = Q, L = 'ABCD';
const ORDER = Object.keys(C.SKILLS).filter(s => VD.list[s]), ALL = ORDER.flatMap(s => VD.list[s].map(v => ({ ...v, s }))), by = id => ALL.find(v => v.id === id);
/* three steps for every skill: name, what it is for, level of the practice after the video */
const LV = { 1000: ['Nền', 'bắt đầu từ đầu', 'EM'], 1400: ['Khó', 'Basic 1450', 'MH'], 1600: ['Cực khó', 'Intensive 1600', 'HX'] }, STEPS = Object.keys(LV), PR = { EM: 'Luyện 10 câu dễ và vừa', MH: 'Luyện 10 câu vừa và khó', HX: 'Luyện 10 câu khó và cực khó' };
const stepOf = v => STEPS.indexOf(String(v.lv)) + 1;
/* an explanation in two languages: Vietnamese, then English on its own line */
const duo = s => String(s).split('\n').map((x, i) => i ? `<span class="ven" lang="en">${md(x)}</span>` : md(x)).join('');
const mine = () => (E.D.vid = E.D.vid || {}), clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const PREF = 'andsat.video', pref = (() => { try { return { sp: 1, cc: 1, gl: 1, ...JSON.parse(localStorage.getItem(PREF) || '{}') }; } catch (e) { return { sp: 1, cc: 1, gl: 1 }; } })();
const keepPref = () => { try { localStorage.setItem(PREF, JSON.stringify(pref)); } catch (e) {} };
const I = { play: '<path d="M8 5v14l11-7z"/>', pause: '<path d="M7 5h4v14H7zM14 5h4v14h-4z"/>', back: '<path d="M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/>', x: '<path d="M6.400 5 5 6.400 10.600 12 5 17.600 6.400 19 12 13.400 17.600 19 19 17.600 13.400 12 19 6.400 17.600 5 12 10.600z"/>', next: '<path d="M6 5v14l9-7zM16 5h3v14h-3z"/>', prev: '<path d="M18 5v14l-9-7zM5 5h3v14H5z"/>' };
const ico = n => `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">${I[n]}</svg>`;

/* ---------- cards and list page ---------- */
const card = v => { const m = mine()[v.id] || {}; return `<button type="button" class="vcard" data-video="${v.id}"><span class="vth l${v.lv}" aria-hidden="true"><b lang="en">${esc(C.SKILLS[v.s][2])}</b><i>${ico('play')}</i><em>Bước ${stepOf(v)} · ${LV[v.lv][0]}</em>${m.t && !m.done ? `<u style="width:${Math.min(100, m.t / (v.min * 60) * 100)}%"></u>` : ''}</span><span class="vtx"><b>${esc(v.t)}</b><span class="mu">${esc(v.d)}</span><span class="sm mu">${LV[v.lv][1][0].toUpperCase() + LV[v.lv][1].slice(1)} · ${v.min} phút · ${v.q} câu SAT${m.done ? ' · <b class="lv4">Đã học</b>' : m.t ? ' · <b class="lv3">Đang học dở</b>' : ''}</span></span></button>`; };
const cards = s => { const a = ALL.filter(v => v.s === s); return a.length ? `<div class="vgrid">${a.map(card).join('')}</div>` : ''; };
function page() {
  const sec = k => { const o = {}; ORDER.filter(s => C.SKILLS[s][0] === k).forEach(s => (o[C.SKILLS[s][1]] = o[C.SKILLS[s][1]] || []).push(s)); return Object.entries(o).map(([d, ss]) => `<h3 class="vdom" lang="en">${d}</h3><div class="vgrid">${ss.map(s => ALL.filter(v => v.s === s && (!pref.step || +v.lv === pref.step)).map(card).join('')).join('')}</div>`).join(''); };
  const last = Object.entries(mine()).filter(([id, m]) => by(id) && m.t && !m.done).sort((a, b) => b[1].at - a[1].at)[0];
  return `<div class="wrap pgh"><h1>Video bài giảng</h1><p class="lead">${ALL.length} bài giảng, mỗi kỹ năng ba bước. Câu hỏi và đáp án bằng tiếng Anh như trong phòng thi, lời giảng có cả tiếng Việt và tiếng Anh. Video tự dừng để bạn trả lời; câu SAT làm sai sẽ vào sổ lỗi.</p><p class="mu"><b>Nền</b>: mới bắt đầu, hoặc đang dưới 1200. <b>Khó</b>: đã nắm quy tắc, đang nhắm 1450. <b>Cực khó</b>: đang nhắm 1500 tới 1600.</p><div class="caus vstep" role="group" aria-label="Chọn bước">${[0, ...STEPS.map(Number)].map(n => `<button type="button" class="chip" data-vstep="${n}" aria-pressed="${(pref.step || 0) === n}">${n ? LV[n][0] : 'Tất cả'}</button>`).join('')}</div></div><div class="wrap" style="padding-bottom:60px">${last ? `<h2 class="vh">Học tiếp</h2><div class="vgrid">${card(by(last[0]))}</div>` : ''}${[['R', 'Reading and Writing'], ['M', 'Math']].map(([k, t]) => { const h = sec(k); return h ? `<h2 class="vh" lang="en">${t}</h2>${h}` : ''; }).join('')}</div>`;
}

/* ---------- player ---------- */
let P = null; /* {v, d, au, i (next event), ans, first, panel} */
/* {a:text} -> a span that can be highlighted */
const rich = t => md(t.replace(/\{([a-z]\d?):([^{}]*)\}/g, '\uE000$1\uE001$2\uE002')).replace(/\uE000([a-z]\d?)\uE001/g, '<span class="hl" data-h="$1">').replace(/\uE002/g, '</span>');
const $ = s => P.o.querySelector(s);
const setCC = e => { const b = $('.vcc'); if (!e) { b.innerHTML = ''; return; } b.innerHTML = e.k === 'e' ? `<p lang="en" class="en">${md(e.t)}</p>${e.g && pref.gl ? `<p class="gl">${md(e.g)}</p>` : ''}` : `<p>${md(e.t)}</p>`; };
function add(html, side, live, id) { const d = document.createElement('div'); d.className = 'vb' + (live ? ' in' : ''); if (id) d.dataset.h = id; d.innerHTML = html; const box = $(side === 'l' ? '.vl' : '.vr'); if (side === 'l') $('.vbd').classList.add('two2'); box.appendChild(d); if (live) reveal(d, box); return d; }
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function reveal(d, box) { const r = d.getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.bottom > b.bottom - 12 || r.top < b.top) box.scrollTo({ top: box.scrollTop + (r.height > b.height - 24 ? r.top - b.top - 12 : r.bottom - b.bottom + 24), behavior: calm ? 'auto' : 'smooth' }); }
const table = e => `${e.cap ? `<p class="dcap">${md(e.cap)}</p>` : ''}<div class="scroll"><table class="dt"><tr>${e.r[0].map(c => `<th>${rich(c)}</th>`).join('')}</tr>${e.r.slice(1).map(r => `<tr>${r.map(c => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
const swatch = q => { const s = P.d.ev.find(x => x.k === 'sat' && x.id === q.id).st; return s ? { ...q, ...s } : q; };
function satLeft(q) { const s = swatch(q); let h = Q.passage({ ...q, p: '', p1: '', p2: '' }); if (q.p1) h += `<p class="txl">Text 1</p><p>${rich(s.p1)}</p><p class="txl">Text 2</p><p>${rich(s.p2)}</p>`; if (q.p) h += `<p>${rich(s.p)}</p>`; return `<div class="q" lang="en">${h}</div>`; }
function drawSat(e, d) {
  const q = VD.qs[e.id], a = P.ans[e.id], shown = a !== undefined;
  d.innerHTML = `<p class="vlab"><b>Câu SAT</b> ${Q.tags(q)}</p>${Q.stem(q)}${Q.choices(q, { ans: a, shown })}${shown ? `<div class="vfb ${a === q.ans ? 'ok' : a === -1 ? 'na' : 'no'}"><b>${a === q.ans ? 'Đúng.' : a === -1 ? `Đáp án ${L[q.ans]}.` : `Chưa đúng, đáp án là ${L[q.ans]}.`}</b> ${a === q.ans || a === -1 ? '' : duo(q.choices[a].why)}${a !== q.ans && a !== -1 ? ' <span class="sm">Câu này đã vào sổ lỗi.</span>' : ''}</div><details class="think vex"><summary><b>Lời giải viết sẵn</b> <span class="sm" lang="en">Explanation</span></summary>${q.steps ? `<ol>${q.steps.map(x => `<li>${duo(x)}</li>`).join('')}</ol>` : `<p>${duo(q.e)}</p>`}</details>` : `${q.think ? `<details class="think"><summary><b>Gợi ý cách nghĩ</b></summary>${md(q.think)}</details>` : ''}<p class="row"><button type="button" class="link" data-v="skip">Chưa biết làm, nghe giảng luôn</button></p>`}`;
  d.querySelectorAll('.chs li').forEach((li, i) => { li.dataset.h = L[i]; });
}
function drawAsk(e, d) {
  const a = P.ans[e.key], shown = a !== undefined;
  d.innerHTML = `<p class="vlab"><b>Dừng lại nghĩ</b></p><p class="aq">${md(e.q)}</p><div class="vop">${e.c.map((c, i) => `<button type="button" data-o="${i}" ${shown ? 'disabled' : ''} class="${shown ? (c[2] ? 'ok' : a === i ? 'no' : '') : ''}">${md(c[0])}</button>`).join('')}</div>${shown ? `<div class="vfb ${a < 0 ? 'na' : e.c[a][2] ? 'ok' : 'no'}">${a >= 0 && e.c[a][2] ? '<b>Đúng.</b> ' : a >= 0 ? '<b>Chưa đúng.</b> ' : ''}${duo((a >= 0 ? e.c[a] : e.c.find(c => c[2]))[1])}</div>` : ''}`;
}
const each = (ids, fn) => ids.forEach(id => P.o.querySelectorAll(`.vbd [data-h="${id}"]`).forEach(fn));
/* returns true when the video must stop */
function apply(e, live) {
  switch (e.k) {
    case 'scene': $('.vr').innerHTML = ''; $('.vr').scrollTop = 0; if (!e.keep) { $('.vl').innerHTML = ''; $('.vbd').classList.remove('two2'); $('.vl').scrollTop = 0; } add(`<h2>${md(e.h)}</h2>`, 'r', live); chap(); break;
    case 'v': case 'e': setCC(e); break;
    case 'pas': add(`<div class="q" lang="en"><p>${rich(e.t)}</p></div>`, 'l', live, e.id); break;
    case 'stem': add(`<div class="q" lang="en"><p class="st">${rich(e.t)}</p></div>`, 'r', live, e.id); break;
    case 'fig': add(e.h, 'l', live, e.id); break;
    case 'tab': add(table(e), 'l', live, e.id); break;
    case 'mat': add(`<div class="vm">${rich(e.t)}</div>`, 'r', live, e.id); break;
    case 'note': add(`<p>${rich(e.t)}</p>`, 'r', live, e.id); break;
    case 'head': add(`<h3>${rich(e.t)}</h3>`, 'r', live, e.id); break;
    case 'li': add(`<p class="vli">${rich(e.t)}</p>`, 'r', live, e.id); break;
    case 'card': add(`<div class="vk">${rich(e.t)}</div>`, 'r', live, e.id); break;
    case 'rule': add(`<div class="vrule"><p lang="en">${rich(e.t)}</p><p class="mu">${rich(e.g)}</p></div>`, 'r', live, e.id); break;
    case 'hl': each(e.id, x => { x.classList.remove('y', 'g', 'r', 'b', 'x', 'u'); if (e.c !== 'off') { x.classList.add(e.c); if (live) { const box = x.closest('.vl,.vr'); if (box) reveal(x, box); } } }); break;
    case 'show': each(e.id, x => { x.classList.remove('off'); if (live) { x.classList.add('go'); const f = x.closest('.vb'); if (f) reveal(f, f.parentNode); } }); break;
    case 'hide': each(e.id, x => x.classList.add('off')); break;
    case 'ch': each(e.id, x => { const box = x.closest('.vr'); if (!box) return; /* a point A in a figure is not choice A */ x.classList.remove('cx', 'cg', 'cy'); if (e.c !== 'off') x.classList.add('c' + e.c); if (live) reveal(x, box); }); break;
    case 'sat': { const q = VD.qs[e.id]; $('.vl').innerHTML = ''; $('.vr').innerHTML = ''; $('.vbd').classList.remove('two2'); $('.vr').scrollTop = $('.vl').scrollTop = 0; if (q.sec === 'R') add(satLeft(q), 'l', live); if (!live && P.ans[e.id] === undefined) P.ans[e.id] = -1; drawSat(e, add('', 'r', live)); chap(); P.from = P.au.currentTime; if (P.ans[e.id] === undefined) { P.wait = e; P.t0 = Date.now(); return true; } break; }
    case 'ask': { if (!live && P.ans[e.key] === undefined) P.ans[e.key] = -1; const d = add('', 'r', live); drawAsk(e, d); if (live) reveal(d, $('.vr')); if (P.ans[e.key] === undefined) { P.wait = e; return true; } break; }
  }
}
function seek(t, stay) {
  const d = P.d; t = Math.max(0, Math.min(d.dur - .05, t)); P.wait = null; setCC(null); let s = 0; d.ev.forEach((e, i) => { if (((e.k === 'scene' && !e.keep) || e.k === 'sat') && e.a <= t + .02) s = i; });
  P.i = s; P.end = false; $('.vend').hidden = true;
  while (P.i < d.ev.length && d.ev[P.i].a <= t + .02) { apply(d.ev[P.i], false); P.i++; }
  P.au.currentTime = t; ui(); if (!stay) save();
}
function frame() {
  if (!P) return; const t = P.au.currentTime;
  if (!P.wait && !P.au.paused) while (P.i < P.d.ev.length && P.d.ev[P.i].a <= t) { const e = P.d.ev[P.i++]; if (apply(e, true)) { P.au.pause(); ui(); break; } }
  bar(); P.raf = requestAnimationFrame(frame);
}
const bar = () => { const t = P.au.currentTime; $('.vpr i').style.width = t / P.d.dur * 100 + '%'; $('.vtm').textContent = `${clock(t)} / ${clock(P.d.dur)}`; const r = $('.vpr input'); if (document.activeElement !== r || !P.au.paused) r.value = Math.round(t); r.setAttribute('aria-valuetext', clock(t)); };
const chap = () => { const t = P.d.ev[P.i] ? P.d.ev[P.i].a : 0, s = P.ch.filter(c => c.a <= t + .02).pop() || P.ch[0]; $('.vct').textContent = s ? s.h : ''; };
function ui() { const w = !!P.wait, on = !P.au.paused; const b = $('footer [data-v=play]'); b.innerHTML = ico(on ? 'pause' : 'play'); b.setAttribute('aria-label', on ? 'Dừng' : 'Phát'); b.disabled = w; P.o.classList.toggle('wait', w); $('.vbig').hidden = on || w || P.end || !!P.started; $('.vcc').hidden = !pref.cc || w; $('[data-v=cc]').setAttribute('aria-pressed', !!pref.cc); $('[data-v=sp]').textContent = pref.sp + '×'; }
function save(done) { const m = mine(), o = m[P.v.id] = m[P.v.id] || {}; o.t = Math.floor(P.au.currentTime); o.at = Date.now(); if (done) { o.done = E.day(); o.t = 0; } E.save(); }
const play = () => { if (P.wait) return; if (P.end) { seek(0); } P.started = true; const me = P; P.au.playbackRate = pref.sp; P.au.play().then(() => me === P && ui()).catch(e => { if (me !== P) return; if (e.name !== 'AbortError') P.started = false; ui(); }); };
function answer(i) {
  const e = P.wait; if (!e) return; const d = $('.vr').lastElementChild;
  if (e.k === 'sat') { P.ans[e.id] = i; const q = VD.qs[e.id]; if (i >= 0) E.record(e.id, i === q.ans, (Date.now() - P.t0) / 1000, i, 'Video: ' + P.v.t); else E.record(e.id, false, (Date.now() - P.t0) / 1000, undefined, 'Video: ' + P.v.t); if (i >= 0) E.save(); P.first[e.id] = i === q.ans; E.save(); drawSat(e, d); }
  else { P.ans[e.key] = i; P.first[e.key] = !!(e.c[i] && e.c[i][2]); drawAsk(e, d); }
  P.wait = null; const go = document.createElement('p'); go.className = 'row vgo'; go.innerHTML = `<button type="button" class="btn y" data-v="go">${e.k === 'sat' ? 'Nghe chữa câu này' : 'Nghe tiếp'}</button>`; d.appendChild(go); reveal(go, $('.vr')); ui(); $('footer [data-v=play]').disabled = false; go.firstChild.focus({ preventScroll: true });
}
function finish() {
  P.end = true; save(true); setCC(null); const sat = P.d.ev.filter(e => e.k === 'sat'), ok = sat.filter(e => P.first[e.id]).length, tried = sat.filter(e => P.first[e.id] !== undefined).length, i = ALL.findIndex(v => v.id === P.v.id), nx = ALL[i + 1];
  $('.vend').innerHTML = `<div><h2>Xong bài này</h2><p>${tried ? `Bạn đúng <b>${ok}/${tried}</b> câu SAT trong video.${ok < tried ? ' Câu sai đã vào sổ lỗi, hai ngày nữa trang sẽ hẹn bạn làm lại.' : ''}` : 'Lần sau hãy thử tự trả lời các câu trong video trước khi nghe chữa.'}</p><p class="vk">Muốn nhớ lâu, hãy làm ngay vài câu cùng dạng khi còn mới.</p><div class="row"><button type="button" class="btn y" data-v="prac">${PR[LV[P.v.lv][2]]}</button><button type="button" class="btn" data-v="notes">Xem phần ghi nhớ</button></div><div class="row"><button type="button" class="link" data-v="again">Xem lại từ đầu</button>${nx ? `<button type="button" class="link" data-video="${nx.id}">Bài tiếp: ${esc(nx.t)}</button>` : ''}</div></div>`; $('.vend').hidden = false; ui(); $('.vend .btn').focus();
}
function notes() {
  const x = $('.vpn'); if (!x.hidden) { x.hidden = true; $('[data-v=notes]').setAttribute('aria-pressed', false); return; } P.au.pause(); ui();
  const key = P.d.ev.filter(e => e.k === 'rule' || e.k === 'card');
  x.innerHTML = `<div class="row sp"><h2>Ghi nhớ và lời giảng</h2><button type="button" class="vib" data-v="notes" aria-label="Đóng ghi nhớ">${ico('x')}</button></div><h3>Chép vào vở</h3>${key.map(e => e.k === 'rule' ? `<div class="vrule"><p lang="en">${rich(e.t)}</p><p class="mu">${rich(e.g)}</p></div>` : `<div class="vk">${rich(e.t)}</div>`).join('')}<h3>Toàn bộ lời giảng</h3><p class="mu sm">Bấm vào một câu để nghe lại từ đó.</p>${P.ch.map((c, i) => { const z = P.ch[i + 1] ? P.ch[i + 1].a : 1e9; return `<h4>${esc(c.h)}</h4>${P.d.ev.filter(e => (e.k === 'v' || e.k === 'e') && e.a >= c.a && e.a < z).map(e => `<button type="button" class="vtl" data-t="${e.a}"${e.k === 'e' ? ' lang="en"' : ''}>${md(e.t)}${e.g ? `<span lang="vi">${md(e.g)}</span>` : ''}</button>`).join('')}`; }).join('')}`;
  x.hidden = false; x.scrollTop = 0; $('[data-v=notes]').setAttribute('aria-pressed', true); x.querySelector('button').focus();
}
function close(quiet) { if (!P) return; if (!P.end && P.d) save(); cancelAnimationFrame(P.raf); P.au.pause(); P.au.removeAttribute('src'); P.o.remove(); document.body.style.overflow = P.bo; ['main', 'top', 'foot'].forEach(i => { const e = document.getElementById(i); if (e) e.inert = false; }); const f = P.back; P = null; if (!quiet) { if (/^#video-./.test(location.hash) && root.App) root.App.go('video'); else { document.querySelectorAll('[data-video]').forEach(b => { const v = by(b.dataset.video); if (v && b.classList.contains('vcard')) b.outerHTML = card(v); }); const n = f && f.dataset && f.dataset.video && document.querySelector(`[data-video="${f.dataset.video}"]`); (n || f || document.body).focus && (n || f).focus(); } } }
async function open(id, at) {
  if (root.App.locked()) return;
  if (!by(id) && by(id + '-' + at)) { id += '-' + at; at = undefined; } /* #video-nle-1 */
  const v = by(id); if (!v) return; const back = document.activeElement; close(true);
  const o = document.createElement('div'); o.id = 'vplay'; o.tabIndex = -1; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Video: ' + v.t);
  o.innerHTML = `<header><button type="button" class="vib" data-v="close" aria-label="Đóng video">${ico('x')}</button><div><b>${esc(v.t)}</b><span class="vct"></span></div><button type="button" class="btn s" data-v="notes" aria-pressed="false">Ghi nhớ</button></header><div class="vbd"><div class="vl"></div><div class="vr"></div><button type="button" class="vbig" data-v="play" aria-label="Phát video">${ico('play')}</button><div class="vend" hidden></div><aside class="vpn" hidden></aside></div><div class="vcc" aria-live="off"></div><footer><div class="vpr"><i></i><span class="vmk"></span><input type="range" min="0" max="${v.min * 60}" value="0" step="1" aria-label="Tua video"></div><div class="vct2"><button type="button" class="vib" data-v="play" aria-label="Phát">${ico('play')}</button><button type="button" class="vib" data-v="back" aria-label="Lùi 10 giây">${ico('back')}</button><button type="button" class="vib" data-v="prev" aria-label="Phần trước">${ico('prev')}</button><button type="button" class="vib" data-v="next" aria-label="Phần sau">${ico('next')}</button><span class="vtm">0:00</span><span class="vsp"></span><button type="button" class="vtg" data-v="sp" aria-label="Tốc độ">1×</button><button type="button" class="vtg" data-v="cc" aria-pressed="true">Phụ đề</button><button type="button" class="vtg" data-v="gl" aria-pressed="${!!pref.gl}">Nghĩa Việt</button></div></footer>`;
  const au = new Audio(); au.preload = 'auto'; au.src = `audio/video/${id}.mp3?v=${v.v}`; P = { v, o, au, i: 0, ans: {}, first: {}, back: back, bo: document.body.style.overflow, ch: [] }; const me = P;
  document.body.appendChild(o); document.body.style.overflow = 'hidden'; ['main', 'top', 'foot'].forEach(i => { const e = document.getElementById(i); if (e) e.inert = true; }); o.focus();
  /* play inside the tap so that phones allow the sound, then wait for the board */
  au.muted = true; const ok = au.play().then(() => { au.pause(); au.muted = false; return true; }).catch(() => { au.muted = false; return false; });
  let d; try { const r = await fetch(`data/video/${id}.json?v=${v.v}`); if (!r.ok) throw 0; d = await r.json(); } catch (e) { if (me === P) { $('.vr').innerHTML = '<p class="vk">Không tải được video. Hãy kiểm tra mạng rồi mở lại.</p>'; $('.vct').textContent = ''; $('.vbig').hidden = true; } return; }
  const can = await ok; if (me !== P) return;
  d.ev.forEach((e, i) => { if (e.k === 'ask') e.key = 'a' + i; }); d.ev[0].a = 0; let n = 0; P.ch = d.ev.filter(e => e.k === 'scene' || e.k === 'sat').map(e => ({ a: e.a, h: e.k === 'sat' ? `Câu SAT ${++n}` : e.h })); P.d = d; $('.vpr input').max = Math.floor(d.dur);
  $('.vmk').innerHTML = P.ch.slice(1).map(c => `<b class="${c.h.startsWith('Câu SAT') ? 'q' : ''}" style="left:${c.a / d.dur * 100}%"></b>`).join('');
  au.addEventListener('ended', () => me === P && finish()); ['pause', 'play'].forEach(k => au.addEventListener(k, () => { if (me !== P) return; ui(); if (k === 'pause' && !P.end) save(); })); au.addEventListener('error', () => { if (me === P && au.getAttribute('src')) root.App && root.App.toast('Không tải được tiếng. Hãy kiểm tra mạng.'); });
  const m = mine()[id]; seek(at !== undefined && at !== null && !isNaN(at) ? +at : m && m.t > 5 ? m.t : 0, true); P.raf = requestAnimationFrame(frame);
  if ('mediaSession' in navigator) try { navigator.mediaSession.metadata = new MediaMetadata({ title: v.t, artist: 'ADSAT' }); } catch (e) {}
  if (can) play(); else ui();
}
const jump = k => { const t = P.au.currentTime; if (k > 0) { const c = P.ch.find(c => c.a > t + .5); if (c) go(c.a); else go(P.d.dur - .1); } else { const c = P.ch.filter(c => c.a < t - 2.5).pop(); go(c ? c.a : 0); } };
/* landing exactly on a question asks it instead of showing the answer */
const go = t => { const on = !P.au.paused || P.wait; const e = P.d.ev.find(e => e.k === 'sat' && Math.abs(e.a - t) < .06 && (P.ans[e.id] === undefined || P.ans[e.id] === -1)); if (e) { delete P.ans[e.id]; seek(e.a - .05, true); P.au.currentTime = e.a; P.i = P.d.ev.indexOf(e); apply(P.d.ev[P.i++], true); P.au.pause(); ui(); return; } seek(t); if (on || P.started) play(); };
const ACT = {
  close: () => close(), play: () => P.d && (P.au.paused ? play() : P.au.pause()), back: () => go(P.au.currentTime - 10), prev: () => jump(-1), next: () => jump(1), skip: () => answer(-1), go: b => { b.parentNode.remove(); play(); }, notes: () => { if (P.end) { P.end = false; $('.vend').hidden = true; } notes(); }, again: () => { P.ans = {}; P.first = {}; seek(0); play(); },
  sp: () => { const S = [.75, 1, 1.25, 1.5, 1.75, 2]; pref.sp = S[(S.indexOf(pref.sp) + 1) % S.length]; P.au.playbackRate = pref.sp; keepPref(); ui(); }, cc: () => { pref.cc = pref.cc ? 0 : 1; keepPref(); ui(); }, gl: () => { pref.gl = pref.gl ? 0 : 1; keepPref(); $('[data-v=gl]').setAttribute('aria-pressed', !!pref.gl); const e = P.d.ev.slice(0, P.i).filter(e => e.k === 'v' || e.k === 'e').pop(); setCC(e); },
  prac: () => { if (root.App.locked()) return; const v = P.v, run = () => { const ids = E.pick({ skills: [v.s], diff: LV[v.lv][2], n: 10, seed: 1 + Math.floor(Math.random() * 99999), avoid: new Set(Object.keys(E.D.att)) }); if (!ids.length) return root.App.toast('Kỹ năng này chưa có câu ở mức đó'); close(true); Q.open(E.practice(C.SKILLS[v.s][2], ids)); }; const c = E.D.cur; if (c && !c.practice && c.mods && Object.keys(c.mods[c.mi].ans).length) { close(true); root.App.ask('Bạn đang có bài thi dở', `${c.name} chưa làm xong. Mở bài mới sẽ xóa bài dở đó.`, 'Bỏ bài dở, mở bài mới', () => { const ids = E.pick({ skills: [v.s], diff: LV[v.lv][2], n: 10, seed: 7 }); Q.open(E.practice(C.SKILLS[v.s][2], ids)); }); } else run(); }
};
document.addEventListener('click', e => {
  const st = e.target.closest('[data-vstep]'); if (st) { pref.step = +st.dataset.vstep; keepPref(); const y = scrollY, box = st.closest('.pgh').parentNode, t = document.createElement('div'); t.innerHTML = page(); box.replaceChildren(...t.childNodes); scrollTo(0, y); const b = box.querySelector(`[data-vstep="${pref.step}"]`); if (b) b.focus(); return; }
  const o = e.target.closest('[data-video]'); if (o) { e.preventDefault(); e.stopPropagation(); open(o.dataset.video, o.dataset.at); return; }
  if (!P || !P.o.contains(e.target)) return; e.stopPropagation(); const b = e.target.closest('button'); if (!b) return;
  if (!P.d && b.dataset.v !== 'close') return;
  if (b.dataset.v) return ACT[b.dataset.v](b); if (b.dataset.t) { const t = +b.dataset.t; $('.vpn').hidden = true; $('header [data-v=notes]').setAttribute('aria-pressed', false); go(t + .01); play(); return; }
  if (P.wait && b.dataset.a !== undefined) answer(+b.dataset.a); else if (P.wait && b.dataset.o !== undefined) answer(+b.dataset.o);
}, true);
document.addEventListener('input', e => { if (P && P.d && e.target.closest('.vpr')) { const t = +e.target.value, on = !P.au.paused; seek(t); if (on) play(); } });
document.addEventListener('keydown', e => {
  if (!P || !P.d) { if (P && e.key === 'Escape') close(); return; } const f = e.target; if (f.matches('input[type=range]') && e.key.startsWith('Arrow')) return;
  if (e.key === 'Escape') { if (!$('.vpn').hidden) notes(); else close(); } else if (e.key === ' ' && !f.closest('button')) { e.preventDefault(); ACT.play(); } else if (e.key === 'ArrowLeft') go(P.au.currentTime - 10); else if (e.key === 'ArrowRight') { if (!P.wait) go(P.au.currentTime + 10); }
  else if (P.wait && /^[a-d1-4]$/i.test(e.key) && !e.metaKey && !e.ctrlKey) { const i = /\d/.test(e.key) ? +e.key - 1 : L.indexOf(e.key.toUpperCase()); if (P.wait.k === 'sat' || P.wait.c[i]) answer(i); }
  else if (e.key === 'Tab') { const F = [...P.o.querySelectorAll('button,input,a[href]')].filter(x => !x.disabled && x.offsetParent); const i = F.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); F[F.length - 1].focus(); } else if (!e.shiftKey && i === F.length - 1) { e.preventDefault(); F[0].focus(); } }
});
document.addEventListener('visibilitychange', () => { if (document.hidden && P && P.d && !P.end) save(); });
root.Videos = { list: VD.list, all: ALL, cards, page, open, close, q: id => VD.qs[id] || null, get state() { return P; } };
})(window);
