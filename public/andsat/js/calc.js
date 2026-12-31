/* AnDSAT graphing calculator: own code, no outside service. Handles y=..., equations in x and y,
   inequalities, plain arithmetic, sliders for letters, and finds intersections, zeros and vertices. */
(function (root) {
'use strict';
const FN = { sqrt: Math.sqrt, abs: Math.abs, ln: Math.log, log: Math.log10, exp: Math.exp, sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, round: Math.round, floor: Math.floor, ceil: Math.ceil };
const TRIG = { sin: 1, cos: 1, tan: 1 }, ARC = { asin: 1, acos: 1, atan: 1 };
const LIST = { mean: a => a.reduce((x, y) => x + y, 0) / a.length, median: a => { a = a.slice().sort((x, y) => x - y); const n = a.length; return n % 2 ? a[n >> 1] : (a[n / 2 - 1] + a[n / 2]) / 2; }, max: a => Math.max(...a), min: a => Math.min(...a), total: a => a.reduce((x, y) => x + y, 0) };
let deg = true;
function tokens(s) {
  s = s.replace(/−|–/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\s+/g, '').toLowerCase();
  const out = []; let i = 0;
  while (i < s.length) {
    let m;
    if ((m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i)))) { out.push({ n: parseFloat(m[0]) }); i += m[0].length; continue; }
    if ((m = /^(asin|acos|atan|sqrt|abs|round|floor|ceil|mean|median|total|max|min|exp|sin|cos|tan|log|ln|pi)/.exec(s.slice(i)))) { out.push(m[0] === 'pi' ? { n: Math.PI } : { f: m[0] }); i += m[0].length; continue; }
    if ((m = /^(<=|>=|[-+*\/^(),<>=|])/.exec(s.slice(i)))) { out.push({ o: m[0] }); i += m[0].length; continue; }
    if (/[a-z]/.test(s[i])) { out.push(s[i] === 'e' ? { n: Math.E } : { v: s[i] }); i++; continue; }
    throw new Error('Không hiểu ký tự "' + s[i] + '"');
  }
  return out;
}
function parse(tk) {
  let p = 0; const vars = new Set(); const is = o => tk[p] && tk[p].o === o; let bars = 0;
  const eat = o => { if (!is(o)) throw new Error('Thiếu ' + o); p++; };
  function expr() { let a = term(); while (is('+') || is('-')) { const o = tk[p++].o, l = a, r = term(); a = o === '+' ? e => l(e) + r(e) : e => l(e) - r(e); } return a; }
  const starts = () => { const t = tk[p]; return t && (t.n !== undefined || t.f || t.v || t.o === '(' || (t.o === '|' && !bars)); };
  function term() { let a = unary(); for (;;) { if (is('*') || is('/')) { const o = tk[p++].o, l = a, r = unary(); a = o === '*' ? e => l(e) * r(e) : e => l(e) / r(e); } else if (starts()) { const l = a, r = power(); a = e => l(e) * r(e); } else return a; } }
  function unary() { if (is('-')) { p++; const a = unary(); return e => -a(e); } if (is('+')) { p++; return unary(); } return power(); }
  function power() { const b = atom(); if (is('^')) { p++; const x = unary(); return e => { const B = b(e), X = x(e); if (B < 0 && !Number.isInteger(X)) { for (const d of [3, 5, 7, 9]) if (Math.abs(X * d - Math.round(X * d)) < 1e-9) { const r = Math.pow(-B, X); return Math.round(X * d) % 2 ? -r : r; } } return Math.pow(B, X); }; } return b; }
  function atom() {
    const t = tk[p]; if (!t) throw new Error('Biểu thức chưa xong'); p++;
    if (t.n !== undefined) return () => t.n;
    if (t.v) { vars.add(t.v); const v = t.v; return e => e[v]; }
    if (t.f) {
      if (LIST[t.f]) { eat('('); const a = [expr()]; while (is(',')) { p++; a.push(expr()); } eat(')'); return e => LIST[t.f](a.map(f => f(e))); }
      let pw = null; if (is('^')) { p++; pw = atom(); }
      let a; if (is('(')) { p++; a = expr(); eat(')'); } else a = power();
      const f = FN[t.f]; const g = TRIG[t.f] ? e => f(deg ? a(e) * Math.PI / 180 : a(e)) : ARC[t.f] ? e => deg ? f(a(e)) * 180 / Math.PI : f(a(e)) : e => f(a(e));
      return pw ? e => Math.pow(g(e), pw(e)) : g;
    }
    if (t.o === '(') { const b = bars; bars = 0; const a = expr(); eat(')'); bars = b; return a; }
    if (t.o === '|') { bars++; const a = expr(); eat('|'); bars--; return e => Math.abs(a(e)); }
    throw new Error('Không hiểu "' + t.o + '"');
  }
  const l = expr(); let op = null, r = null; if (tk[p] && ['=', '<', '>', '<=', '>='].includes(tk[p].o)) { op = tk[p++].o; r = expr(); }
  if (p < tk.length) throw new Error('Dư ký tự ở cuối');
  return { l, r, op, vars };
}
function compile(s) {
  const q = parse(tokens(s)), v = q.vars, sl = [...v].filter(c => c !== 'x' && c !== 'y');
  if (!q.op) {
    if (v.has('y')) throw new Error('Cần dấu = khi có y');
    if (v.has('x')) return { kind: 'fn', f: (x, e) => q.l({ ...e, x }), F: (x, y, e) => y - q.l({ ...e, x }), sl };
    return { kind: 'val', val: e => q.l(e), sl };
  }
  const F = (x, y, e) => { const E = { ...e, x, y }; return q.l(E) - q.r(E); };
  if (!v.has('x') && !v.has('y')) { if (sl.length) throw new Error('Hãy dùng x hoặc y'); return { kind: 'val', val: e => q.op === '=' ? (Math.abs(F(0, 0, e)) < 1e-9 ? 'đúng' : 'sai') : (({ '<': F(0, 0, e) < 0, '>': F(0, 0, e) > 0, '<=': F(0, 0, e) <= 0, '>=': F(0, 0, e) >= 0 })[q.op] ? 'đúng' : 'sai'), sl }; }
  const lone = /^y(<=|>=|=|<|>)/.test(s.replace(/\s+/g, '').toLowerCase().replace(/≤/g, '<=').replace(/≥/g, '>='));
  const ry = lone && !new Set(parse(tokens(s.replace(/^\s*y\s*(<=|>=|≤|≥|=|<|>)/i, ''))).vars).has('y');
  return { kind: q.op === '=' ? (ry ? 'fn' : 'rel') : 'ineq', op: q.op, f: ry ? (x, e) => q.r({ ...e, x }) : null, F, sl };
}
/* numeric helpers */
function solve2(F, G, x, y, env) {
  for (let n = 0; n < 30; n++) {
    const h = 1e-5, a = F(x, y, env), b = G(x, y, env); if (!isFinite(a) || !isFinite(b)) return null;
    const fx = (F(x + h, y, env) - F(x - h, y, env)) / (2 * h), fy = (F(x, y + h, env) - F(x, y - h, env)) / (2 * h), gx = (G(x + h, y, env) - G(x - h, y, env)) / (2 * h), gy = (G(x, y + h, env) - G(x, y - h, env)) / (2 * h);
    const D = fx * gy - fy * gx; if (Math.abs(D) < 1e-9) return null; const dx = (a * gy - b * fy) / D, dy = (b * fx - a * gx) / D; x -= dx; y -= dy;
    if (Math.abs(dx) + Math.abs(dy) < 1e-10) return Math.abs(F(x, y, env)) < 1e-6 && Math.abs(G(x, y, env)) < 1e-6 ? [x, y] : null;
  }
  return null;
}
function meet(F, G, v, env) {
  const N = 60, out = [], dx = (v.x1 - v.x0) / N, dy = (v.y1 - v.y0) / N; const A = [], B = [];
  for (let i = 0; i <= N; i++) { A.push([]); B.push([]); for (let j = 0; j <= N; j++) { const x = v.x0 + i * dx, y = v.y0 + j * dy; A[i].push(F(x, y, env)); B[i].push(G(x, y, env)); } }
  const mix = (M, i, j) => { const a = [M[i][j], M[i + 1][j], M[i][j + 1], M[i + 1][j + 1]]; if (a.some(z => !isFinite(z))) return false; return Math.min(...a) <= 0 && Math.max(...a) >= 0; };
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (mix(A, i, j) && mix(B, i, j)) { const s = solve2(F, G, v.x0 + (i + .47) * dx, v.y0 + (j + .53) * dy, env); if (s && s[0] >= v.x0 && s[0] <= v.x1 && s[1] >= v.y0 && s[1] <= v.y1 && !out.some(o => Math.abs(o[0] - s[0]) < dx * .2 && Math.abs(o[1] - s[1]) < dy * .2)) out.push(s); }
  return out;
}
const nice = x => { const r = Math.round(x * 1e6) / 1e6; return Object.is(r, -0) ? 0 : Math.abs(r) >= 1e6 ? r.toExponential(3) : Math.round(r * 1000) / 1000; };
const COL = ['#2643f5', '#e83d72', '#0f7446', '#b56a00', '#7a1fa2', '#075d93'];
function mount(el) {
  const st = { ex: ['', ''], v: { x0: -10, x1: 10, y0: -10, y1: 10 }, env: {}, pts: [], pick: null };
  try { const o = JSON.parse(sessionStorage.getItem('andsat.calc')); if (o) { st.ex = o.ex; st.env = o.env || {}; } } catch (e) {}
  el.innerHTML = `<div class="ce"></div><div class="cr"><button type="button" data-c="add">Thêm dòng</button><button type="button" data-c="deg" aria-pressed="true">Độ</button><button type="button" data-c="in" aria-label="Phóng to">+</button><button type="button" data-c="out" aria-label="Thu nhỏ">−</button><button type="button" data-c="home">Về giữa</button></div><canvas tabindex="0" aria-label="Đồ thị"></canvas><p class="cp" aria-live="polite">Chạm vào chấm xám để đọc tọa độ giao điểm, nghiệm, đỉnh.</p>`;
  const cv = el.querySelector('canvas'), cx = cv.getContext('2d'), list = el.querySelector('.ce'), info = el.querySelector('.cp'); let comp = [];
  const save = () => { try { sessionStorage.setItem('andsat.calc', JSON.stringify({ ex: st.ex, env: st.env })); } catch (e) {} };
  function rows() {
    list.innerHTML = st.ex.map((s, i) => `<div class="cl"><i style="background:${COL[i % 6]}"></i><input id="calc-${i}" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text" aria-label="Biểu thức ${i + 1}" placeholder="${['y = 2x + 3', 'x^2 + y^2 = 25', 'mean(3, 5, 9)', 'y > x - 1'][i % 4]}"><output></output></div><div class="cs" data-s="${i}"></div>`).join('');
    st.ex.forEach((s, i) => { list.querySelector('#calc-' + i).value = s; });
  }
  function build() {
    const seen = new Set(); comp = st.ex.map((s, i) => { const out = list.querySelectorAll('output')[i], sl = list.querySelector(`[data-s="${i}"]`); if (out) out.textContent = ''; if (!s.trim()) { if (sl) sl.innerHTML = ''; return null; } try { const c = compile(s); c.sl.forEach(k => { if (st.env[k] === undefined) st.env[k] = 1; }); const mine = c.sl.filter(k => !seen.has(k)); mine.forEach(k => seen.add(k)); if (sl && sl.dataset.k !== mine.join()) { sl.dataset.k = mine.join(); sl.innerHTML = mine.map(k => `<label>${k} = <b>${st.env[k]}</b><input type="range" min="-20" max="20" step="0.5" value="${st.env[k]}" data-k="${k}" aria-label="Thanh trượt ${k}"></label>`).join(''); } if (c.kind === 'val') { const v = c.val(st.env); out.textContent = '= ' + (typeof v === 'number' ? (isFinite(v) ? nice(v) : 'không xác định') : v); } return c; } catch (e) { if (out) out.textContent = e.message; if (sl) { sl.innerHTML = ''; sl.dataset.k = ''; } return null; } });
    save(); draw(); clearTimeout(st.tm); st.tm = setTimeout(points, 120);
  }
  function size() { const w = el.clientWidth || 320, h = Math.round(Math.min(320, Math.max(220, w * .78))), d = window.devicePixelRatio || 1; cv.style.height = h + 'px'; cv.width = w * d; cv.height = h * d; cx.setTransform(d, 0, 0, d, 0, 0); st.w = w; st.h = h; const cyc = (st.v.y0 + st.v.y1) / 2, hh = (st.v.x1 - st.v.x0) * h / w / 2; st.v.y0 = cyc - hh; st.v.y1 = cyc + hh; draw(); }
  const X = x => (x - st.v.x0) / (st.v.x1 - st.v.x0) * st.w, Y = y => st.h - (y - st.v.y0) / (st.v.y1 - st.v.y0) * st.h;
  function draw() {
    const { w, h, v } = st; if (!w) return; cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); const raw = (v.x1 - v.x0) / 9, p = 10 ** Math.floor(Math.log10(raw)), s = [1, 2, 5, 10].map(k => k * p).find(k => k >= raw);
    cx.lineWidth = 1; cx.font = '11px system-ui'; cx.fillStyle = '#646370';
    for (let x = Math.ceil(v.x0 / s) * s; x <= v.x1; x += s) { cx.strokeStyle = Math.abs(x) < s / 9 ? '#121117' : '#e4e4ea'; cx.beginPath(); cx.moveTo(X(x), 0); cx.lineTo(X(x), h); cx.stroke(); if (Math.abs(x) > s / 9) cx.fillText(nice(x), X(x) + 2, Math.min(h - 3, Math.max(11, Y(0) + 12))); }
    for (let y = Math.ceil(v.y0 / s) * s; y <= v.y1; y += s) { cx.strokeStyle = Math.abs(y) < s / 9 ? '#121117' : '#e4e4ea'; cx.beginPath(); cx.moveTo(0, Y(y)); cx.lineTo(w, Y(y)); cx.stroke(); if (Math.abs(y) > s / 9) cx.fillText(nice(y), Math.min(w - 26, Math.max(2, X(0) + 4)), Y(y) - 2); }
    comp.forEach((c, i) => {
      if (!c || c.kind === 'val') return; cx.strokeStyle = COL[i % 6]; cx.lineWidth = 2.4; cx.setLineDash(c.op === '<' || c.op === '>' ? [6, 5] : []);
      if (c.kind === 'ineq') { cx.fillStyle = COL[i % 6] + '26'; const q = 5; for (let a = 0; a < w; a += q) for (let b = 0; b < h; b += q) { const z = c.F(v.x0 + (a + q / 2) / w * (v.x1 - v.x0), v.y1 - (b + q / 2) / h * (v.y1 - v.y0), st.env); if (c.op[0] === '<' ? z < 0 : z > 0) cx.fillRect(a, b, q, q); } }
      cx.beginPath();
      if (c.f) { let pen = false, py = 0; for (let a = 0; a <= w; a += 1) { const y = c.f(v.x0 + a / w * (v.x1 - v.x0), st.env), Yy = Y(y); if (!isFinite(y) || Math.abs(Yy) > 1e5 || (pen && Math.abs(Yy - py) > h * 1.5)) { pen = false; continue; } pen ? cx.lineTo(a, Yy) : cx.moveTo(a, Yy); pen = true; py = Yy; } }
      else { const q = 4, g = []; for (let a = 0; a <= w + q; a += q) { const col = []; for (let b = 0; b <= h + q; b += q) col.push(c.F(v.x0 + a / w * (v.x1 - v.x0), v.y1 - b / h * (v.y1 - v.y0), st.env)); g.push(col); }
        for (let a = 0; a < g.length - 1; a++) for (let b = 0; b < g[0].length - 1; b++) { const z = [g[a][b], g[a + 1][b], g[a + 1][b + 1], g[a][b + 1]], pt = [[a, b], [a + 1, b], [a + 1, b + 1], [a, b + 1]], cr = []; for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; if ((z[k] < 0) !== (z[n] < 0) && isFinite(z[k]) && isFinite(z[n])) { const t = z[k] / (z[k] - z[n]); cr.push([(pt[k][0] + t * (pt[n][0] - pt[k][0])) * q, (pt[k][1] + t * (pt[n][1] - pt[k][1])) * q]); } } for (let k = 0; k + 1 < cr.length; k += 2) { cx.moveTo(...cr[k]); cx.lineTo(...cr[k + 1]); } } }
      cx.stroke(); cx.setLineDash([]);
    });
    st.pts.forEach(p => { cx.beginPath(); cx.arc(X(p[0]), Y(p[1]), st.pick === p ? 6 : 4.5, 0, 7); cx.fillStyle = st.pick === p ? '#ffc629' : '#8a8996'; cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 1.5; cx.stroke(); });
    if (st.pick) { const t = `(${nice(st.pick[0])}, ${nice(st.pick[1])})`; cx.font = '700 13px system-ui'; const tw = cx.measureText(t).width + 12; let a = X(st.pick[0]) + 8, b = Y(st.pick[1]) - 28; a = Math.min(a, w - tw - 2); b = Math.max(2, b); cx.fillStyle = '#121117'; cx.fillRect(a, b, tw, 21); cx.fillStyle = '#fff'; cx.fillText(t, a + 6, b + 15); }
  }
  function points() {
    const cs = comp.filter(c => c && c.kind !== 'val'), P = []; const add = (a, k) => a.forEach(s => { if (!P.some(o => Math.abs(X(o[0]) - X(s[0])) < 3 && Math.abs(Y(o[1]) - Y(s[1])) < 3)) P.push([s[0], s[1], k]); });
    cs.forEach((c, i) => { for (let j = i + 1; j < cs.length; j++) add(meet(c.F, cs[j].F, st.v, st.env), 'Giao điểm'); });
    cs.forEach(c => { add(meet(c.F, (x, y) => y, st.v, st.env), 'Cắt trục x'); add(meet(c.F, x => x, st.v, st.env), 'Cắt trục y');
      if (c.f) { const n = 240, dx = (st.v.x1 - st.v.x0) / n, d = x => (c.f(x + 1e-4, st.env) - c.f(x - 1e-4, st.env)) / 2e-4; for (let i = 0; i < n; i++) { let a = st.v.x0 + i * dx, b = a + dx, da = d(a), db = d(b); if (isFinite(da) && isFinite(db) && da * db < 0) { for (let k = 0; k < 50; k++) { const m = (a + b) / 2, dm = d(m); if (da * dm <= 0) b = m; else { a = m; da = dm; } } const x = (a + b) / 2, y = c.f(x, st.env); if (Math.abs(d(x)) < .01 || Math.abs(da - db) > .5) add([[x, y]], 'Đỉnh'); } else if (da === 0 && Math.abs(db) > 1e-9) add([[a, c.f(a, st.env)]], 'Đỉnh'); } } });
    st.pts = P.slice(0, 40); st.pick = null; draw();
  }
  list.addEventListener('input', e => { const i = e.target.dataset.i, k = e.target.dataset.k; if (i !== undefined) { st.ex[i] = e.target.value; build(); } else if (k) { st.env[k] = +e.target.value; e.target.parentNode.querySelector('b').textContent = e.target.value; build(); } });
  const zoom = (z, mx = .5, my = .5) => { const v = st.v, w = v.x1 - v.x0, h = v.y1 - v.y0, x = v.x0 + mx * w, y = v.y1 - my * h; if (w * z > 1e5 || w * z < 1e-3) return; st.v = { x0: x - mx * w * z, x1: x + (1 - mx) * w * z, y1: y + my * h * z, y0: y - (1 - my) * h * z }; draw(); clearTimeout(st.tm); st.tm = setTimeout(points, 150); };
  el.querySelector('.cr').addEventListener('click', e => { const c = e.target.dataset.c; if (c === 'add' && st.ex.length < 8) { st.ex.push(''); rows(); build(); list.querySelector('#calc-' + (st.ex.length - 1)).focus(); } if (c === 'deg') { deg = !deg; e.target.textContent = deg ? 'Độ' : 'Radian'; build(); } if (c === 'in') zoom(.6); if (c === 'out') zoom(1.7); if (c === 'home') { st.v = { x0: -10, x1: 10, y0: -10, y1: 10 }; size(); points(); } });
  let drag = null; cv.addEventListener('pointerdown', e => { drag = { x: e.offsetX, y: e.offsetY, v: { ...st.v }, moved: false }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag) return; const dx = e.offsetX - drag.x, dy = e.offsetY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; if (drag.moved) { const kx = (drag.v.x1 - drag.v.x0) / st.w; st.v = { x0: drag.v.x0 - dx * kx, x1: drag.v.x1 - dx * kx, y0: drag.v.y0 + dy * kx, y1: drag.v.y1 + dy * kx }; draw(); } });
  cv.addEventListener('pointerup', e => { if (!drag) return; const m = drag.moved; drag = null; if (m) return points(); let b = null, bd = 26; st.pts.forEach(p => { const d = Math.hypot(X(p[0]) - e.offsetX, Y(p[1]) - e.offsetY); if (d < bd) { bd = d; b = p; } }); st.pick = b; info.textContent = b ? `${b[2]}: (${nice(b[0])}, ${nice(b[1])})` : `(${nice(st.v.x0 + e.offsetX / st.w * (st.v.x1 - st.v.x0))}, ${nice(st.v.y1 - e.offsetY / st.h * (st.v.y1 - st.v.y0))})`; draw(); });
  cv.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.18 : .85, e.offsetX / st.w, e.offsetY / st.h); }, { passive: false });
  rows(); const ro = new ResizeObserver(size); ro.observe(el); size(); build();
}
const api = { mount, compile, meet, setDeg: d => { deg = d; } };
if (typeof module !== 'undefined') module.exports = api; else root.Calc = api;
})(typeof window !== 'undefined' ? window : globalThis);
