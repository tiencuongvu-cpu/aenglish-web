/* ADSAT question view and test room */
(function (root) {
'use strict';
const E = root.Eng, C = root.Content, L = 'ABCD';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TX = new Map(), tex = s => { let h = TX.get(s); if (h === undefined) { try { h = root.katex.renderToString(s, { throwOnError: false, strict: false }); } catch (e) { h = esc(s); } if (TX.size > 3000) TX.clear(); TX.set(s, h); } return h; };
/* text -> html: $TeX$, **bold**, ______ , ¤ */
/* a formula alone on its line is drawn in display style, so fractions stay readable on a phone */
const md = s => String(s).replace(/(^|\n)\$([^$\n]+)\$(?=[.,]?(\n|$))/g, '$1$\\displaystyle $2$').replace(/(\$[^$]+\$)([?.,;:!)%]+)/g, '\u0001$1$2\u0002').split(/(\$[^$]+\$)/).map(p => p.length > 2 && p[0] === '$' && p.endsWith('$') ? tex(p.slice(1, -1)) : esc(p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/_{4,}/g, '<span class="blank" role="img" aria-label="chỗ trống"></span>').replace(/\n/g, '<br>')).join('').replace(/\u0001/g, '<span class="nw">').replace(/\u0002/g, '</span>').replace(/¤/g, '$');
const figHtml = f => !f ? '' : f.startsWith('<svg') ? f : f.replace(/\$([^$<]+)\$/g, (m, t) => tex(t));
const DN = { E: 'Dễ', M: 'Vừa', H: 'Khó', X: 'Cực khó' };
const tags = q => `<span class="tag ${q.d}">${DN[q.d]}</span> <span class="tag">${C.SKILLS[q.skill][2]}</span>`;
/* bar or line graph drawn from q.rows: first row = names, first column = categories.
   "bar read" / "line read": no numbers on the marks, the student reads them off the axis; more gridlines help */
function chart(q) {
  const [kind, read] = q.g.split(' '), [hd, ...R] = q.rows, S = hd.slice(1), V = R.map(r => r.slice(1).map(x => +String(x).replace(/[^\d.-]/g, ''))), mx = Math.max(...V.flat()), n = R.length, k = S.length;
  const st = (() => { const p = 10 ** Math.floor(Math.log10(mx / 4)); return [1, 2, 2.5, 5, 10].map(m => m * p).find(s => mx / s <= 5); })(), top = Math.ceil(mx * 1.04 / st) * st;
  const W = 440, x0 = 44, x1 = 432, y0 = 14, y1 = 214, y = v => y1 - (y1 - y0) * v / top, bw = (x1 - x0) / n, F = ['var(--b9)', 'var(--y)', '#8ea0fb'], num = v => +v.toFixed(6) + '';
  let g = ''; if (read) for (let v = st / 2; v < top; v += st) g += `<path d="M${x0} ${y(v)}H${x1}" class="g" stroke-dasharray="2 4"/>`;
  for (let v = 0; v <= top + st / 9; v += st) g += `<path d="M${x0} ${y(v)}H${x1}" class="g"/><text x="${x0 - 7}" y="${y(v) + 4}" text-anchor="end">${(+num(v)).toLocaleString('en-US')}</text>`;
  R.forEach((r, i) => { const L = [''], cx = x0 + bw * (i + .5); r[0].split(' ').forEach(w => { const t = L[L.length - 1]; if (t && (t + ' ' + w).length * 6.6 > bw - 4) L.push(w); else L[L.length - 1] = (t + ' ' + w).trim(); }); g += L.map((t, j) => `<text x="${cx}" y="${y1 + 18 + j * 15}" text-anchor="middle">${esc(t)}</text>`).join(''); });
  if (kind === 'bar') { const w = Math.min(34, bw * .76 / k); V.forEach((r, i) => r.forEach((v, j) => { const x = x0 + bw * (i + .5) + (j - k / 2) * w; g += `<rect x="${x}" y="${y(v)}" width="${w - 2}" height="${y1 - y(v)}" fill="${F[j]}" stroke="var(--ink)"/><text x="${x + w / 2 - 1}" y="${y(v) - 4}" text-anchor="middle">${read ? '' : esc(R[i][j + 1])}</text>`; })); }
  else S.forEach((_, j) => { const P = V.map((r, i) => [x0 + bw * (i + .5), y(r[j])]); g += `<polyline points="${P.map(p => p.join()).join(' ')}" class="ln" ${j ? 'stroke-dasharray="' + (j > 1 ? '2 4' : '8 5') + '"' : ''}/>` + P.map((p, i) => { const up = !V[i].some((v, z) => z !== j && (v > V[i][j] || v === V[i][j] && z < j)); return (j ? `<rect x="${p[0] - 4}" y="${p[1] - 4}" width="8" height="8" fill="${F[j]}" stroke="var(--ink)"/>` : `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" class="pt"/>`) + `<text x="${p[0]}" y="${p[1] + (up ? -9 : 19)}" text-anchor="middle">${read ? '' : esc(R[i][j + 1])}</text>`; }).join(''); });
  const rows = Math.max(...R.map(r => { let n = 1, t = ''; r[0].split(' ').forEach(w => { if (t && (t + ' ' + w).length * 6.6 > bw - 4) { n++; t = w; } else t = (t + ' ' + w).trim(); }); return n; })), yx = y1 + 23 + 15 * rows, H = yx + 8;
  g += `<text x="${(x0 + x1) / 2}" y="${yx}" text-anchor="middle" font-weight="700">${esc(hd[0])}</text>`; /* name of the horizontal axis */
  const key = k > 1 ? `<div class="lgd">${S.map((s, j) => `<span><svg width="30" height="14" aria-hidden="true">${kind === 'bar' ? `<rect x="8" y="1" width="13" height="12" fill="${F[j]}" stroke="var(--ink)"/>` : `<path d="M0 7H30" stroke="var(--ink)" stroke-width="1.8" ${j ? 'stroke-dasharray="' + (j > 1 ? '2 4' : '8 5') + '"' : ''}/>${j ? `<rect x="11" y="3" width="8" height="8" fill="${F[j]}" stroke="var(--ink)"/>` : '<circle cx="15" cy="7" r="4.5"/>'}`}</svg>${esc(s)}</span>`).join('')}</div>` : `<p class="lgd">${esc(S[0])}</p>`;
  const alt = `${q.tt}. ` + R.map(r => `${r[0]}: ` + S.map((s, j) => `${s} ${r[j + 1]}`).join(', ')).join('; ');
  return `<p class="dcap">${esc(q.tt || '')}</p><svg viewBox="0 0 ${W} ${H}" class="fig wide" role="img" aria-label="${esc(alt)}">${g}</svg>${key}`;
}
function passage(q) {
  if (q.sec === 'M') return '';
  let h = ''; if (q.p1) h += `<p class="txl">Text 1</p><p>${md(q.p1)}</p><p class="txl">Text 2</p><p>${md(q.p2)}</p>`;
  if (q.rows && q.g) h += chart(q); else if (q.rows) h += `<p class="dcap">${esc(q.tt || '')}</p><div class="scroll"><table class="dt"><tr>${q.rows[0].map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr>${q.rows.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  if (q.notes) h += `<p>While researching a topic, a student has taken the following notes:</p><ul>${q.notes.map(n => `<li>${md(n)}</li>`).join('')}</ul>`;
  if (q.p) h += `<p>${md(q.p)}</p>`; return h;
}
const stem = q => q.sec === 'M' ? `<div class="q" lang="en">${q.fig ? figHtml(q.fig) : ''}<p>${md(q.q)}</p></div>` : `<div class="q" lang="en"><p class="st">${md(q.q)}</p></div>`;
/* o: {ans, elim, shown, cut, name} */
function choices(q, o) {
  if (q.type === 'spr') { const v = o.ans || '', er = E.sprErr(v), p = !er && v ? v : ''; const f = /^(-?)([\d.]+)\/([\d.]+)$/.exec(p.replace(',', '.'));
    return `<div class="sprb"><label class="f" for="spr">Nhập đáp án<input id="spr" type="text" inputmode="text" autocomplete="off" maxlength="7" value="${esc(v)}" ${o.shown ? 'disabled' : ''}></label><div class="prev" id="sprp" aria-live="polite">${er ? `<span class="err">${er}</span>` : p ? 'Xem trước: ' + (f ? tex(`${f[1]}\\frac{${f[2]}}{${f[3]}}`) : esc(p)) : ''}</div></div>`; }
  return `<ul class="chs" role="radiogroup" aria-label="Lựa chọn">${q.choices.map((c, i) => { const cut = (o.elim || []).includes(i), sel = +o.ans === i && o.ans !== undefined && o.ans !== ''; const cl = o.shown ? (i === q.ans ? ' ok' : sel ? ' no' : '') : cut ? ' cut' : '';
    return `<li><button type="button" class="ch${cl}" role="radio" aria-checked="${sel}" data-a="${i}" ${o.shown ? 'disabled' : ''} lang="en"><i>${L[i]}</i><span>${md(c.t)}</span></button>${o.cut && !o.shown ? `<button type="button" class="cutb" data-x="${i}" aria-label="${cut ? 'Bỏ gạch' : 'Gạch bỏ'} đáp án ${L[i]}" aria-pressed="${cut}">${L[i]}</button>` : ''}</li>`; }).join('')}</ul>`;
}
const ansText = q => q.type === 'spr' ? q.ansTxt : L[q.ans];
/* Full explanations of Reading & Writing (q.x) live in one file per set and are fetched when needed; the short one shows until then, and without internet */
const FULL = {}, setOf = id => id.split('.')[1], full = id => { const f = FULL[setOf(id)]; return f && !f.then ? f[id.split('.')[2]] : null; };
const loadFull = id => { const s = setOf(id); if (!FULL[s]) FULL[s] = fetch(root.AdsatFile(`ex/${s}.json`), { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => { FULL[s] = j; }).catch(() => { delete FULL[s]; }); return Promise.resolve(FULL[s]); };
const explain = (q, a, o = {}) => explainOnly(q, a, o) + (root.Kho ? root.Kho.acts(q.id) : '');
function explainOnly(q, a, o) {
  if (!q.x || full(q.id)) return exHtml(q, a, o);
  loadFull(q.id).then(() => { if (full(q.id)) document.querySelectorAll(`[data-full="${q.id}"]`).forEach(d => { const t = document.createElement('div'); t.innerHTML = exHtml(q, a, o); const n = t.firstChild; if (!d.firstChild.id) n.removeAttribute('id'); d.replaceWith(n); }); });
  return `<div data-full="${q.id}">${exHtml(q, a, o)}</div>`;
}
function exHtml(q, a, o) {
  const f = q.x && full(q.id);
  const ok = E.right(q, a), un = a === undefined || a === ''; let h = `<div class="ex" id="ex"><p class="res ${ok ? 'lv4' : 'lv1'}">${o.neutral ? '' : ok ? 'Đúng rồi. ' : un ? 'Chưa trả lời. ' : 'Chưa đúng. '}<span style="color:var(--ink)">Đáp án: ${md(ansText(q))}</span></p>`;
  if (q.think && !f) h += `<div class="think"><b>Cách nghĩ.</b> ${md(q.think)}</div>`;
  if (f) h += `<h4>Từng bước ra đáp án</h4><ol class="stp">${f.s.map(s => `<li>${md(s)}</li>`).join('')}</ol>`;
  else if (q.sec === 'R') h += `<h4>Vì sao đúng</h4><p>${md(q.e)}</p>`; else h += `<h4>Lời giải từng bước</h4><ol>${q.steps.map(s => `<li>${md(s)}</li>`).join('')}</ol>`;
  const w = q.type === 'spr' ? (q.traps || []).map(t => [t.t, t.why, a !== undefined && Math.abs((E.parseSpr(a) ?? NaN) - t.v) < 1e-6]) : q.choices.map((c, i) => [L[i] + '. ' + c.t, f ? f.w[i] : c.why, +a === i && a !== undefined && a !== '']).filter((x, i) => i !== q.ans);
  if (w.length) h += `<h4>${q.type === 'spr' ? 'Các đáp án sai hay gặp' : 'Vì sao ba đáp án kia sai'}</h4><ul>${w.map(x => `<li class="wy"${x[2] ? ' style="background:var(--r1);padding-inline:8px;border-radius:8px"' : ''}><span lang="en">${md(x[0])}</span><span>${x[2] ? '<b>Bạn chọn đáp án này. </b>' : ''}${md(x[1])}</span></li>`).join('')}</ul>`;
  if (f) h += `<div class="think"><b>Nhớ cho lần sau.</b> ${md(f.m)}</div>`;
  if (q.tip) h += `<h4>Mẹo</h4><p>${md(q.tip)}</p>`; if (q.desmos) h += `<h4>Trên máy tính đồ thị</h4><p>${md(q.desmos)}</p>`;
  h += `<p class="row" style="margin-top:14px">${tags(q)} <a href="#bai-${q.skill.toLowerCase()}" data-leave>Xem lại bài học</a></p></div>`; return h;
}
/* the error-log entry of one question: why it went wrong, and the student's own rule */
const causeBox = id => { const e = E.D.err[id]; if (!e) return ''; return `<div class="card" style="margin-top:12px" data-cause="${id}"><b>Ghi vào sổ lỗi: vì sao sai?</b><div class="caus">${C.CAUSES.map((c, i) => `<button type="button" class="chip" data-cz="${i}" aria-pressed="${e.cause === i}">${c}</button>`).join('')}</div><label class="f" style="margin-top:14px">Quy tắc cho lần sau<textarea data-note="${id}" style="min-height:64px" placeholder="Khi thấy … thì …">${esc(e.note || '')}</textarea></label></div>`; };

/* ---------- room ---------- */
const X = document.getElementById('exam'); let S = null, tick = null, last = 0, hide = false, panel = null, cut = false, hl = false, hist = {};
const mod = () => S.mods[S.mi], cur = () => mod().qs[S.qi];
const keep = () => { if (S && !S.practice) { E.D.cur = S; } else if (S) E.D.cur = S; E.save(); };
const mmss = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
/* The clock can be switched off in every timed set. S.free: off now. S.was: was off at some point, so the result says so. The choice is remembered on this device. */
const FK = 'andsat.free', wish = () => { try { return localStorage.getItem(FK) === '1'; } catch (e) { return false; } };
function setFree(on) { S.free = on ? 1 : 0; if (on && S.phase !== 'intro' && S.phase !== 'break') S.was = 1; try { on ? localStorage.setItem(FK, '1') : localStorage.removeItem(FK); } catch (e) { /* storage blocked */ } keep(); draw(); }
function open(s) { const w = root.Bank.need(s.mods.flatMap(m => m.qs), s.kind === 'full' || s.kind === 'rw' ? ['t' + s.key] : []); if (w) return root.App.wait(w, () => open(s)); S = s; if (S.free === undefined && s.mods.some(m => m.limit)) { S.free = wish() ? 1 : 0; if (S.free && S.phase === 'run') { S.was = 1; root.App.toast('Đồng hồ đang tắt. Bấm Bật đồng hồ nếu muốn tính giờ.'); } } hist = {}; panel = null; cut = false; hl = false; E.D.cur = S; E.save(); X.hidden = false; document.body.style.overflow = 'hidden'; document.getElementById('main').inert = true; document.getElementById('top').inert = true; last = performance.now(); clearInterval(tick); tick = setInterval(beat, 500); draw(); }
function close(go) { clearInterval(tick); X.hidden = true; X.innerHTML = ''; document.body.style.overflow = ''; document.getElementById('main').inert = false; document.getElementById('top').inert = false; S = null; if (go) root.App.go(go); }
let saved = 0;
function beat() {
  const n = performance.now(), dt = Math.min(5, (n - last) / 1000); last = n; if (!S) return;
  if (S.phase === 'break') { if (S.free) return; S.brk -= dt; const c = X.querySelector('#brk'); if (c) c.textContent = mmss(S.brk); if (S.brk <= 0) { S.phase = 'intro'; draw(); } return; }
  if (S.phase !== 'run' && S.phase !== 'check') return; const m = mod(); if (document.hidden && S.practice) return;
  if (S.phase === 'run' && !(S.shown && S.shown[cur()])) m.time[cur()] = (m.time[cur()] || 0) + dt;
  if (m.limit && !S.free) { m.left -= dt; const c = X.querySelector('#clk'); if (c && !hide) c.textContent = mmss(m.left); if (c) c.parentNode.classList.toggle('low', m.left < 300); if (m.left <= 0) { m.left = 0; root.App.toast('Hết giờ. Bài đã được nộp.'); finish(); return; } }
  if (n - saved > 5000) { saved = n; E.save(); }
}
function finish() {
  panel = null;
  if (S.practice || S.kind === 'practice' || S.kind === 'code' || S.kind === 'diag') return end();
  const r = E.next(S); if (r === 'end') return end(); S.mi++; S.qi = 0; S.phase = r === 'break' ? 'break' : 'intro'; if (r === 'break') S.brk = 600; keep(); draw();
}
function end() {
  const R = E.result(S); if (S.code) R.code = S.code; if (S.task) R.task = S.task;
  if (!S.practice) S.mods.forEach(m => m.qs.forEach(id => E.record(id, E.right(E.get(id), m.ans[id]), m.time[id], m.ans[id], S.name)));
  if (root.Sync) root.Sync.result(R); E.D.tests.push(R); if (E.D.tests.length > 60) E.D.tests.shift(); E.D.cur = null; E.save(); close('ket-qua-' + (E.D.tests.length - 1));
}
/* how the test room looks: text size and a line reader, as in Bluebook; kept on this device */
const VK = 'andsat.view'; let view = { z: 1, lr: 0 }; try { view = { ...view, ...JSON.parse(localStorage.getItem(VK) || '{}') }; } catch (e) { /* storage blocked */ }
const setView = o => { Object.assign(view, o); try { localStorage.setItem(VK, JSON.stringify(view)); } catch (e) { /* storage blocked */ } look(); };
let lrY = null;
function look() {
  X.dataset.z = view.z; const old = X.querySelector('.lr'); if (old) old.remove(); if (!view.lr || !S || S.phase !== 'run') return;
  const d = document.createElement('div'), H = 96 + view.z * 14; d.className = 'lr'; d.innerHTML = '<i class="lt"></i><button type="button" role="slider" aria-orientation="vertical" aria-label="Thước đọc, kéo hoặc dùng phím mũi tên" aria-valuemin="0" aria-valuemax="100"></button><i class="lb"></i>'; X.append(d);
  const top = X.querySelector('.eb').offsetTop, max = () => X.querySelector('.ef').offsetTop - top - H, h = d.querySelector('button'), put = y => { const m = Math.max(1, max()); lrY = Math.max(0, Math.min(m, y)); d.style.setProperty('--t', top + 'px'); d.style.setProperty('--y', lrY + 'px'); d.style.setProperty('--h', H + 'px'); d.style.setProperty('--b', innerHeight - X.querySelector('.ef').offsetTop + 'px'); h.setAttribute('aria-valuenow', Math.round(lrY / m * 100)); };
  put(lrY === null ? 20 : lrY); let g = null;
  h.onpointerdown = e => { g = e.clientY - lrY; h.setPointerCapture(e.pointerId); e.preventDefault(); h.focus(); }; h.onpointermove = e => { if (g !== null) put(e.clientY - g); }; h.onpointerup = h.onpointercancel = () => { g = null; };
  h.onkeydown = e => { const k = { ArrowDown: 28, ArrowUp: -28, PageDown: H, PageUp: -H }[e.key]; if (k) { e.preventDefault(); e.stopPropagation(); put(lrY + k); } };
}
const viewHtml = () => `<div style="padding:6px 4px"><b>Cỡ chữ</b><br><div class="seg" role="group" aria-label="Cỡ chữ" style="margin:6px 0 16px">${['Nhỏ', 'Vừa', 'Lớn', 'Rất lớn'].map((t, i) => `<button type="button" data-vz="${i}" aria-pressed="${view.z === i}">${t}</button>`).join('')}</div><br><b>Thước đọc</b><p class="mu sm" style="margin:4px 0 8px">Che phần trên và dưới, chỉ để hở vài dòng đang đọc.</p><div class="seg" role="group" aria-label="Thước đọc"><button type="button" data-vl="0" aria-pressed="${!view.lr}">Tắt</button><button type="button" data-vl="1" aria-pressed="${!!view.lr}">Bật</button></div></div>`;
/* notes written on highlighted words of this question */
const notes = () => { const o = X.querySelector('#nts'), p = X.querySelector('#psg'); if (!o || !p) return; const L = [...p.querySelectorAll('mark[data-n]')]; o.innerHTML = L.length ? `<b>Ghi chú của bạn</b><ol>${L.map(m => `<li><span lang="en">${esc(m.textContent.length > 60 ? m.textContent.slice(0, 60) + '…' : m.textContent)}</span><br>${esc(m.dataset.n)}</li>`).join('')}</ol>` : ''; };
function markMenu(m, p) {
  const d = document.getElementById('dlg'), save = () => { hist[cur()] = p.innerHTML; notes(); }; d.innerHTML = `<h3>Chỗ đã tô</h3><label class="f" style="margin-top:10px">Ghi chú<textarea id="mkn" maxlength="300" style="min-height:70px">${esc(m.dataset.n || '')}</textarea></label><p class="row" style="margin-top:14px"><button class="btn y" data-y>Lưu ghi chú</button><button class="btn" data-del>Xóa chỗ tô</button><button class="link" data-n>Đóng</button></p>`;
  d.onclick = e => { if (e.target.closest('[data-n]')) d.close(); else if (e.target.closest('[data-del]')) { m.replaceWith(...m.childNodes); p.normalize(); save(); d.close(); } else if (e.target.closest('[data-y]')) { const t = d.querySelector('#mkn').value.trim(); if (t) m.dataset.n = t; else delete m.dataset.n; save(); d.close(); } }; d.showModal();
}
function head(m) {
  const math = E.get(cur()).sec === 'M';
  return `<div class="eh"><div class="tt">${esc(m.sec === 'P' ? S.name : m.title)}</div><div class="clock">${m.limit ? S.free ? '<span class="off">Không tính giờ</span><button type="button" data-e="free">Bật đồng hồ</button>' : `<span id="clk" ${hide ? 'hidden' : ''}>${mmss(m.left)}</span><span class="cb2"><button type="button" data-e="hide">${hide ? 'Hiện giờ' : 'Ẩn giờ'}</button><button type="button" data-e="free">Tắt đồng hồ</button></span>` : ''}</div><div class="et">${math ? `<button type="button" data-e="calc" aria-pressed="${panel === 'calc'}">Máy tính</button><button type="button" data-e="ref" aria-pressed="${panel === 'ref'}">Công thức</button>` : `<button type="button" data-e="hl" aria-pressed="${hl}">Tô màu</button>`}<button type="button" data-e="view" aria-pressed="${panel === 'view'}" aria-label="Cỡ chữ và thước đọc">Aa</button><button type="button" data-e="more">Thoát</button></div></div>`;
}
const REF = `<div class="q" lang="en" style="font-size:16px">${[['Circle', 'A = \\pi r^2', 'C = 2\\pi r'], ['Rectangle', 'A = \\ell w'], ['Triangle', 'A = \\tfrac{1}{2}bh'], ['Right triangle', 'c^2 = a^2 + b^2'], ['30°-60°-90°', 'x,\\ x\\sqrt{3},\\ 2x'], ['45°-45°-90°', 's,\\ s,\\ s\\sqrt{2}'], ['Rectangular prism', 'V = \\ell w h'], ['Cylinder', 'V = \\pi r^2 h'], ['Sphere', 'V = \\tfrac{4}{3}\\pi r^3'], ['Cone', 'V = \\tfrac{1}{3}\\pi r^2 h'], ['Pyramid', 'V = \\tfrac{1}{3}\\ell w h']].map(r => `<p class="row sp" style="border-bottom:1px solid var(--line);padding:5px 4px;margin:0"><span>${r[0]}</span><span>${r.slice(1).map(tex).join(' &nbsp; ')}</span></p>`).join('')}<p class="sm" style="padding:8px 4px">The number of degrees of arc in a circle is 360. The number of radians of arc in a circle is 2π. The sum of the measures in degrees of the angles of a triangle is 180.</p></div>`;
function draw() {
  if (S.phase === 'intro') { const m = mod(); X.innerHTML = `<div></div><div class="eb"><div class="mid"><span class="tag">${esc(S.name)}</span><h2 style="margin:14px 0">${esc(m.title)}</h2><div class="seg" role="group" aria-label="Đồng hồ" style="margin-bottom:14px"><button type="button" data-fr="0" aria-pressed="${!S.free}">Tính giờ như thi thật</button><button type="button" data-fr="1" aria-pressed="${!!S.free}">Không tính giờ</button></div><p class="lead">${S.free ? `${m.qs.length} câu, làm bao lâu cũng được. Bài chỉ nộp khi bạn bấm nộp. Khi thi thật phần này có ${m.limit / 60} phút.` : `${m.qs.length} câu, ${m.limit / 60} phút. Hết giờ, module tự nộp.`} Đã sang module sau thì không quay lại được.</p><ul><li>${m.sec === 'R' ? 'Mỗi đoạn văn ngắn đi với một câu hỏi. Câu hỏi được xếp theo nhóm kỹ năng.' : 'Có máy tính đồ thị và bảng công thức. Câu xếp từ dễ tới khó, khoảng một phần tư là câu tự điền.'}</li><li>Bài được lưu tự động. Đóng trang rồi mở lại, bạn làm tiếp được${S.free ? '' : ', đồng hồ dừng trong lúc trang đóng'}.</li><li>Câu sai không bị trừ điểm. Đừng bỏ trống câu nào.</li></ul><p class="row"><button class="btn y" data-e="go">Bắt đầu ${esc(m.title.split(', ')[1] || '')}</button><button class="link" data-e="more">Thoát</button></p></div></div><div></div>`; focus1(); return; }
  if (S.phase === 'break') { X.innerHTML = `<div></div><div class="eb"><div class="mid"><h2>Nghỉ giữa giờ</h2><p class="tot" id="brk" style="font-size:76px;font-weight:800;letter-spacing:-.04em;line-height:1.2">${S.free ? 'Tùy bạn' : mmss(S.brk)}</p><p class="lead">Đứng dậy, uống nước, ăn nhẹ. Đừng nghĩ lại phần vừa làm.</p><button class="btn y" data-e="resume">Vào phần Math ngay</button></div></div><div></div>`; focus1(); return; }
  const m = mod(); if (S.phase === 'check') { X.innerHTML = head(m) + `<div class="eb"><div class="mid"><h2>Kiểm tra lại</h2><p class="lead">Đã trả lời ${m.qs.filter(i => has(m, i)).length} trên ${m.qs.length} câu. Bấm vào số câu để quay lại.</p>${grid(m)}<p class="row"><button class="btn y" data-e="submit">Nộp ${m.sec === 'P' ? 'bài' : 'module này'}</button></p></div></div><div class="ef"><span></span><span></span><button class="btn s" data-e="back">Quay lại</button></div>`; return; }
  const id = cur(), q = E.get(id), shown = S.practice && S.shown[id], p = passage(q), n = m.qs.length;
  const right = `<div class="qh"><span class="qn">${S.qi + 1}</span>${S.practice ? `<span class="tag ${q.d}">${DN[q.d]}</span>${shown || !root.Access.member() || id[0] === 'v' ? '' : root.Kho.svBtn(id)}` : `<button type="button" class="mk" data-e="mark" aria-pressed="${!!m.mark[id]}">${m.mark[id] ? 'Đã đánh dấu' : 'Đánh dấu xem lại'}</button>`}${q.type !== 'spr' && !shown ? `<button type="button" class="mk r" data-e="cut" aria-pressed="${cut}">Gạch đáp án</button>` : ''}</div>${stem(q)}${choices(q, { ans: m.ans[id], elim: m.elim[id], shown, cut })}${S.practice && !shown && q.think ? `<details class="think"><summary style="min-height:36px;cursor:pointer"><b>Gợi ý cách nghĩ</b></summary>${md(q.think)}</details>` : ''}${shown ? explain(q, m.ans[id]) + (E.right(q, m.ans[id]) && !(S.gs && S.gs[id]) ? `<p style="margin-top:12px"><button type="button" class="btn s" data-e="guess">Đúng nhưng tôi đoán</button></p>` : causeBox(id)) : ''}`;
  if (S.practice && q.x) loadFull(id);
  X.innerHTML = head(m) + `<div class="eb">${p ? `<div class="ep"><div class="q" id="psg" lang="en">${hist[id] || p}</div><div><div id="nts" class="nts"></div>${right}</div></div>` : `<div class="ep one"><div>${right}</div></div>`}</div><div class="ef"><button class="btn s" data-e="prev" ${S.qi ? '' : 'disabled'}>Trước</button><button class="gb" data-e="nav">Câu ${S.qi + 1} / ${n}</button>${S.practice && !shown ? `<button class="btn y s" data-e="chk" ${has(m, id) ? '' : 'disabled'}>Kiểm tra</button>` : `<button class="btn ${S.practice ? 'y' : 'b'} s" data-e="next">${S.qi === n - 1 ? (S.practice ? 'Xem kết quả' : 'Xem lại') : 'Tiếp'}</button>`}</div><div id="pnl"></div>`;
  if (panel) showPanel(panel); notes(); look();
}
const has = (m, id) => m.ans[id] !== undefined && m.ans[id] !== '';
const grid = m => `<div class="gridq">${m.qs.map((id, i) => `<button type="button" data-q="${i}" class="${S.practice && S.shown[id] ? (E.right(E.get(id), m.ans[id]) ? 'g' : 'w') : has(m, id) ? 'a' : ''} ${m.mark[id] ? 'm' : ''} ${i === S.qi ? 'c' : ''}" aria-label="Câu ${i + 1}${has(m, id) ? ', đã trả lời' : ', chưa trả lời'}${m.mark[id] ? ', đã đánh dấu' : ''}">${i + 1}</button>`).join('')}</div>`;
const focus1 = () => { const b = X.querySelector('.btn'); if (b) b.focus({ preventScroll: true }); };
function showPanel(k) { panel = k; const P = X.querySelector('#pnl'), names = { calc: 'Máy tính đồ thị', ref: 'Bảng công thức', nav: 'Các câu trong phần này', view: 'Cách hiển thị' }; P.innerHTML = `<div class="panel" role="dialog" aria-label="${names[k]}" style="${innerWidth > 820 ? 'top:70px;max-height:calc(100% - 150px)' : ''}"><div class="ph"><span>${names[k]}</span><button type="button" data-e="xp">Đóng</button></div><div class="pb"></div></div>`; const b = P.querySelector('.pb'); if (k === 'calc') root.Calc.mount(b); else if (k === 'ref') b.innerHTML = REF; else if (k === 'view') b.innerHTML = viewHtml(); else b.innerHTML = grid(mod()) + (S.practice ? '' : '<button class="btn s" data-e="check">Tới trang kiểm tra</button>'); X.querySelectorAll('.et [data-e]').forEach(x => { if (['calc', 'ref', 'view'].includes(x.dataset.e)) x.setAttribute('aria-pressed', x.dataset.e === k); }); }
function goQ(i) { S.qi = i; S.phase = 'run'; if (panel === 'nav') panel = null; const math = E.get(cur()).sec === 'M'; if (!math) panel = null; keep(); draw(); X.querySelector('.eb').scrollTop = 0; }
function setAns(v) { const m = mod(), id = cur(); if (S.practice && S.shown[id]) return; m.ans[id] = v; keep(); }
function check() { const id = cur(), m = mod(); if (!has(m, id) || S.shown[id]) return; if (E.get(id).type === 'spr' && E.sprErr(m.ans[id])) return root.App.toast(E.sprErr(m.ans[id])); S.shown[id] = 1; const ok = E.right(E.get(id), m.ans[id]); E.record(id, ok, m.time[id], m.ans[id], S.name); keep(); draw(); const x = X.querySelector('#ex'); if (x) x.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
X.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b || !S) return; const m = mod();
  if (b.dataset.leave !== undefined) { e.preventDefault(); keep(); const h = b.getAttribute('href').slice(1); close(h); return; }
  if (b.dataset.a !== undefined) { const i = +b.dataset.a, id = cur(); m.elim[id] = (m.elim[id] || []).filter(z => z !== i); setAns(i); const y = X.querySelector('.eb').scrollTop; draw(); X.querySelector('.eb').scrollTop = y; const n = X.querySelector(`[data-a="${i}"]`); if (n) n.focus({ preventScroll: true }); return; }
  if (b.dataset.x !== undefined) { const i = +b.dataset.x, id = cur(), z = m.elim[id] || []; m.elim[id] = z.includes(i) ? z.filter(k => k !== i) : [...z, i]; if (m.ans[id] === i) delete m.ans[id]; keep(); draw(); return; }
  if (b.dataset.fr !== undefined) return setFree(b.dataset.fr === '1');
  if (b.dataset.vz !== undefined) { setView({ z: +b.dataset.vz }); return showPanel('view'); } if (b.dataset.vl !== undefined) { setView({ lr: +b.dataset.vl }); return showPanel('view'); }
  if (b.dataset.q !== undefined) return goQ(+b.dataset.q);
  if (b.dataset.cz !== undefined) { const id = b.closest('[data-cause]').dataset.cause; E.D.err[id].cause = +b.dataset.cz; E.save(); b.parentNode.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === b)); return; }
  switch (b.dataset.e) {
    case 'guess': (S.gs = S.gs || {})[cur()] = 1; E.guessed(cur(), S.name); draw(); root.App.toast('Đã thêm vào sổ lỗi'); break;
    case 'free': setFree(!S.free); root.App.toast(S.free ? 'Đã tắt đồng hồ. Bài sẽ không tự nộp.' : 'Đồng hồ chạy tiếp từ chỗ đã dừng.'); break;
    case 'go': S.phase = 'run'; if (S.free) S.was = 1; last = performance.now(); keep(); draw(); break;
    case 'resume': S.phase = 'intro'; keep(); draw(); break;
    case 'hide': hide = !hide; draw(); break;
    case 'calc': case 'ref': case 'nav': case 'view': if (panel === b.dataset.e) { panel = null; X.querySelector('#pnl').innerHTML = ''; b.setAttribute('aria-pressed', false); } else showPanel(b.dataset.e); break;
    case 'xp': panel = null; X.querySelector('#pnl').innerHTML = ''; X.querySelectorAll('.et [aria-pressed]').forEach(z => { if (z.dataset.e !== 'hl') z.setAttribute('aria-pressed', false); }); break;
    case 'mark': m.mark[cur()] = !m.mark[cur()]; keep(); draw(); break;
    case 'cut': cut = !cut; draw(); break;
    case 'hl': hl = !hl; b.setAttribute('aria-pressed', hl); root.App.toast(hl ? 'Bôi đen chữ trong đoạn văn để tô màu. Bấm vào chỗ đã tô để ghi chú hoặc xóa.' : 'Đã tắt tô màu'); break;
    case 'prev': if (S.qi) goQ(S.qi - 1); break;
    case 'next': if (S.qi < m.qs.length - 1) goQ(S.qi + 1); else if (S.practice) { if (m.qs.every(i => S.shown[i])) finish(); else { const i = m.qs.findIndex(z => !S.shown[z]); root.App.ask('Còn câu chưa làm', `Bạn chưa kiểm tra câu ${i + 1}. Muốn kết thúc luôn không?`, 'Xem kết quả', () => { m.qs.filter(z => !S.shown[z]).forEach(z => { delete m.ans[z]; }); m.qs = m.qs.filter(z => S.shown[z]); if (m.qs.length) finish(); else { E.D.cur = null; E.save(); close('luyen'); } }); } } else { S.phase = 'check'; keep(); draw(); } break;
    case 'chk': check(); break;
    case 'check': panel = null; S.phase = 'check'; draw(); break;
    case 'back': S.phase = 'run'; draw(); break;
    case 'submit': { const u = m.qs.filter(i => !has(m, i)).length; if (u) root.App.ask('Còn câu bỏ trống', `Còn ${u} câu chưa trả lời. Câu sai không bị trừ điểm, nên hãy đoán thay vì bỏ trống.`, 'Vẫn nộp', finish); else finish(); break; }
    case 'more': root.App.ask('Thoát khỏi bài?', 'Bài đang làm được lưu trên máy này. Mở lại từ trang chủ để làm tiếp.', 'Lưu và thoát', () => { keep(); close(S.practice ? 'luyen' : 'thi-thu'); }); break;
  }
});
X.addEventListener('input', e => { if (e.target.id !== 'spr') return; setAns(e.target.value.trim()); const q = E.get(cur()), t = document.createElement('div'); t.innerHTML = choices(q, { ans: e.target.value.trim() }); X.querySelector('#sprp').innerHTML = t.querySelector('#sprp').innerHTML; const k = X.querySelector('[data-e=chk]'); if (k) k.disabled = !e.target.value.trim(); });
X.addEventListener('click', e => { const m = e.target.closest('#psg mark'); if (m && getSelection().isCollapsed) markMenu(m, X.querySelector('#psg')); });
X.addEventListener('pointerup', e => { if (!hl) return; const p = X.querySelector('#psg'); if (!p) return; setTimeout(() => { const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return; const r = s.getRangeAt(0); if (!p.contains(r.commonAncestorContainer)) return; try { const k = document.createElement('mark'); r.surroundContents(k); hist[cur()] = p.innerHTML; s.removeAllRanges(); } catch (x) { root.App.toast('Hãy tô trong cùng một đoạn'); } }, 10); });
document.addEventListener('keydown', e => { if (!S || X.hidden || document.getElementById('dlg').open) return; if (e.target.matches('input,textarea') || e.ctrlKey || e.metaKey || e.altKey) { if (e.key === 'Enter' && e.target.id === 'spr' && S.practice) check(); return; } if (S.phase !== 'run') return; const k = e.key.toUpperCase(), i = 'ABCD'.indexOf(k); if (i >= 0) { const b = X.querySelector(`[data-a="${i}"]`); if (b && !b.disabled) b.click(); } else if (e.key === 'ArrowRight' || (e.key === 'Enter' && e.target === document.body)) { const b = X.querySelector('[data-e=next]') || X.querySelector('[data-e=chk]'); if (b && !b.disabled) b.click(); } else if (e.key === 'ArrowLeft') { const b = X.querySelector('[data-e=prev]'); if (b && !b.disabled) b.click(); } else if (e.key === 'Escape' && panel) X.querySelector('[data-e=xp]').click(); });
addEventListener('pagehide', () => { if (S) keep(); });
root.Exam = { now: () => S && S.practice ? cur() : '', wordsOk: () => !S || (S.practice && !hl), open, hold: () => { if (S) keep(); }, md, esc, tex, passage, stem, choices, explain, causeBox, tags, DN, L, mmss, ansText };
})(window);
