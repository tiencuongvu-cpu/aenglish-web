/* Chart kit for every dashboard (ADSAT pages, ADSAT's static site, Aenglish). Pure functions return HTML; mount() makes it live.
   Every mark is a real button with data-k (what it filters) and data-v (its value), so a tap, a click and the keyboard all work the same. */
(function (root) {
'use strict';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const at = (k, v, on, tip, dim) => `type="button" data-k="${esc(k)}" data-v="${esc(v)}" aria-pressed="${!!on}"${dim ? ' data-dim' : ''}${tip ? ` data-tip="${esc(tip)}"` : ''}`;
/* title and, on the right, a legend or buttons */
const panel = (title, body, o = {}) => `<section class="bdp ${o.cls || ''}"><header><h3>${esc(title)}</h3>${o.right || ''}</header>${o.note ? `<p class="cn">${o.note}</p>` : ''}<div class="cb">${body}</div></section>`;
const legend = L => `<ul class="clg">${L.map(([c, t]) => `<li><i style="background:${c}"></i>${esc(t)}</li>`).join('')}</ul>`;
const seg = (k, opts, sel, label) => `<div class="csg" role="group" aria-label="${esc(label || '')}">${opts.map(([v, t, n]) => `<button ${at(k, v, String(sel) === String(v))}>${esc(t)}${n === undefined ? '' : ` <span>${n}</span>`}</button>`).join('')}</div>`;
const pick = (k, opts, sel, label) => `<label class="cpk"><span>${esc(label)}</span><select data-k="${esc(k)}">${opts.map(([v, t]) => `<option value="${esc(v)}"${String(sel) === String(v) ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
const none = t => `<p class="bdn">${t}</p>`;
/* rows: [{v, name, n, tip, hue}] one bar each, number at the tip */
const bars = (k, rows, sel, o = {}) => { const top = o.max || Math.max(1, ...rows.map(r => r.n)); return rows.length ? `<ul class="cbr${o.wide ? ' w' : ''}">${rows.map(r => `<li><button ${at(k, r.v, sel !== undefined && sel !== '' && String(sel) === String(r.v), r.tip || `${r.show ?? r.n}|${r.name}`, sel !== undefined && sel !== '' && String(sel) !== String(r.v))}><span class="nm">${esc(r.name)}</span><span class="tr"><i style="width:${r.n ? Math.max(1.5, r.n / top * 100) : 0}%${r.hue ? `;background:${r.hue}` : ''}"></i></span><b>${esc(r.show ?? r.n)}</b></button></li>`).join('')}</ul>` : none(o.none || ''); };
/* rows: [{v, lab, n: [a, b]}] columns side by side, one colour for each series */
const cols = (k, rows, sel, hues, names) => { const top = Math.max(1, ...rows.flatMap(r => r.n)), some = sel !== undefined && sel !== ''; return `<div class="ccl">${rows.map(r => `<button ${at(k, r.v, some && String(sel) === String(r.v), r.tip || names.map((n, i) => `${r.n[i]} ${n}`).join(', ') + '|' + (r.long || r.lab), some && String(sel) !== String(r.v))}><span class="bst">${r.n.map((n, i) => `<i style="height:${n ? Math.max(3, n / top * 100) : 0}%;background:${hues[i]}">${n === top && n > 0 ? `<em>${n}</em>` : ''}</i>`).join('')}</span><small>${esc(r.lab)}</small></button>`).join('')}</div>`; };
/* one line; pts [{v, lab, y, tip}], a dashed goal line, every point a button */
function line(k, pts, sel, o) {
  const X = i => pts.length < 2 ? 50 : 3 + i / (pts.length - 1) * 91, Y = y => 100 - (Math.max(o.min, Math.min(o.max, y)) - o.min) / (o.max - o.min) * 100, ticks = o.ticks || [o.min, (o.min + o.max) / 2, o.max], ev = Math.ceil(pts.length / 7), P = pts.map((p, i) => `${X(i)},${Y(p.y)}`).join(' ');
  return `<div class="cln"><div class="bax">${ticks.map(t => `<span style="top:${Y(t)}%">${t}</span>`).join('')}</div><div class="bpl">${ticks.map(t => `<hr style="top:${Y(t)}%">`).join('')}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${pts.length > 1 ? `<polygon points="${X(0)},100 ${P} ${X(pts.length - 1)},100"/><polyline points="${P}"/>` : ''}</svg>${o.goal ? `<div class="bgl" style="top:${Y(o.goal)}%"><span>${esc(o.goalName)} ${o.goal}</span></div>` : ''}${pts.map((p, i) => `<button ${at(k, p.v, String(sel) === String(p.v), p.tip || `${p.y}|${p.lab}`)} aria-label="${esc(p.lab)}: ${esc(p.show ?? p.y)}" class="${i > pts.length - 2 ? 'e' : ''}" style="left:${X(i)}%;top:${Y(p.y)}%"><i></i>${i === pts.length - 1 ? `<b>${esc(p.show ?? p.y)}</b>` : ''}</button>`).join('')}</div><div class="xl">${pts.map((p, i) => i % ev === 0 || i === pts.length - 1 ? `<span style="left:${X(i)}%">${esc(p.lab)}</span>` : '').join('')}</div></div>`;
}
/* days as squares, one column a week. get(day) -> {n, tip}. monday = first day shown */
const D1 = 86400000, add = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * D1).toISOString().slice(0, 10), dow = d => (new Date(d + 'T00:00:00Z').getUTCDay() + 6) % 7, monday = d => add(d, -dow(d));
const heat = (k, weeks, today, sel, get, names, lab) => { const m = add(monday(today), -7 * (weeks - 1)), W = [...Array(weeks).keys()]; return `<div class="cht" style="--w:${weeks}"><div class="dn">${names.map(n => `<span>${esc(n)}</span>`).join('')}</div><div class="gr">${W.map(w => `<div class="wk"><small>${w % 2 === (weeks - 1) % 2 ? esc(lab(add(m, w * 7))) : ''}</small>${[0, 1, 2, 3, 4, 5, 6].map(i => { const d = add(m, w * 7 + i); if (d > today) return '<span></span>'; const g = get(d); return `<button ${at(k, d, sel === d, g.tip)} class="q${g.q}" aria-label="${esc(String(g.tip).split('|').join(', '))}"></button>`; }).join('')}</div>`).join('')}</div></div>`; };
/* a table of coloured cells: rows [{v, name}], cols [{v, name}], cell(r, c) -> {n, q, tip, on} */
const grid = (k, rows, cs, cell, head, rk) => `<div class="cgd" style="--c:${cs.length}"><div class="h"><span>${esc(head || '')}</span>${cs.map(c => `<small>${esc(c.name)}</small>`).join('')}</div>${rows.map(r => `<div><button ${at(rk || k, r.v, r.on)} class="rn">${esc(r.name)}</button>${cs.map(c => { const x = cell(r, c); return `<button ${at(k, r.v + ' ' + c.v, x.on, x.tip)} class="${x.q}" aria-label="${esc(String(x.tip).split('|').join(', '))}">${esc(x.n)}</button>`; }).join('')}</div>`).join('')}</div>`;
/* one whole in parts: [{v, name, n, hue, ink}] */
const split = (k, L, sel) => { const t = L.reduce((a, x) => a + x.n, 0), some = sel !== undefined && sel !== ''; return `<div class="cpt">${L.map(x => x.n ? `<button ${at(k, x.v, some && String(sel) === String(x.v), `${x.n}|${x.name}, ${Math.round(x.n / t * 100)}%`, some && String(sel) !== String(x.v))} style="flex:${x.n};--h:${x.hue};color:${x.ink || '#fff'}" aria-label="${esc(x.name)}: ${x.n}">${x.n / t > .09 ? x.n : ''}</button>` : '').join('')}</div><ul class="clg">${L.map(x => `<li><i style="background:${x.hue}"></i>${esc(x.name)}</li>`).join('')}</ul>`; };
const meter = (name, v, max, show, hue) => `<div class="cmt"><span>${esc(name)}</span><b>${esc(show ?? v)}</b><div><i style="width:${Math.max(0, Math.min(100, v / max * 100))}%${hue ? `;background:${hue}` : ''}"></i></div></div>`;

/* change what is on the page to match the new HTML, node by node: bars slide, focus and scroll stay */
function same(a, b) {
  if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
  if (a.nodeType !== 1) return;
  for (const x of [...a.attributes]) if (!b.hasAttribute(x.name) && x.name !== 'data-live') a.removeAttribute(x.name);
  for (const x of b.attributes) if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value);
  kids(a, b); if (a.tagName === 'SELECT') a.value = [...b.options].find(o => o.hasAttribute('selected'))?.value ?? a.options[0]?.value ?? '';
}
function kids(a, b) { const A = [...a.childNodes], B = [...b.childNodes]; B.forEach((y, i) => { const x = A[i]; if (!x) a.append(y); else if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName || x.nodeType === 1 && x.dataset.id !== y.dataset.id) x.replaceWith(y); else same(x, y); }); A.slice(B.length).forEach(x => x.remove()); }
const morph = (el, html) => { const t = el.cloneNode(false); t.innerHTML = html; kids(el, t); };

let box = null;
function tip(b) {
  const t = b && b.dataset.tip; if (!t) { if (box) box.hidden = true; return; }
  if (!box || !box.isConnected) { box = document.createElement('div'); box.className = 'ctp'; box.setAttribute('role', 'presentation'); box.append(document.createElement('b'), document.createElement('span')); document.body.append(box); }
  const [v, n] = t.split('|'); box.firstChild.textContent = v; box.lastChild.textContent = n || ''; box.hidden = false;
  const r = b.getBoundingClientRect(), w = box.offsetWidth, h = box.offsetHeight; box.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; box.style.top = (r.top - h - 8 > 4 ? r.top - h - 8 : r.bottom + 8) + 'px';
}
/* html(state) draws; act(state, k, v) changes the state (false = nothing to draw). Returns {set, state, off} */
function mount(el, state, html, act, after) {
  const draw = () => { morph(el, html(state)); tip(null); if (after) after(state); };
  const go = (k, v) => { if (act(state, k, v) !== false) draw(); };
  const on = [['click', e => { const b = e.target.closest('button[data-k],.cbk'); if (b && el.contains(b)) go(b.dataset.k, b.dataset.v); }], ['change', e => { if (e.target.matches('select[data-k]')) go(e.target.dataset.k, e.target.value); }], ['pointerover', e => { if (e.pointerType !== 'touch') tip(e.target.closest('[data-tip]')); }], ['keydown', e => { if (e.key === 'Escape' && state.up) go('up', ''); }], ['pointerleave', () => tip(null)], ['focusin', e => { const b = e.target.closest('[data-tip]'); tip(b && b.matches(':focus-visible') ? b : null); }], ['focusout', () => tip(null)]];
  on.forEach(([t, f]) => el.addEventListener(t, f));
  return { state, set: s => { Object.assign(state, s); draw(); }, off: () => { on.forEach(([t, f]) => el.removeEventListener(t, f)); tip(null); } };
}
const api = { esc, panel, legend, seg, pick, none, bars, cols, line, heat, grid, split, meter, mount, morph, add, dow, monday };
if (typeof module !== 'undefined') module.exports = api; else root.Charts = api;
})(typeof window !== 'undefined' ? window : globalThis);
