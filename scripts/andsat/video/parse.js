/* Lesson script (src/*.txt) -> events. Format: see README.md in this folder. */
'use strict';
const fs = require('fs'), path = require('path');
const LET = 'ABCD', VIET = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const fail = (f, n, m) => { throw new Error(`${path.basename(f)}:${n + 1} ${m}`); };
/* [[shown|spoken]] */
const shown = s => s.replace(/\[\[(.+?)\|(.+?)\]\]/g, '$1').replace(/`/g, '');
const spoken = s => s.replace(/\[\[(.+?)\|(.+?)\]\]/g, '$2').replace(/\*\*/g, '').replace(/[“”"]/g, '').replace(/_{4,}/g, 'blank').replace(/\s+/g, ' ').trim();
/* an explanation is written "Vietnamese || English" and shown on two lines */
const two = (s, err, need) => { const a = s.split('||').map(x => x.trim()); if (need && a.length !== 2 || a.length > 2 || a.some(x => !x)) err('explanation needs Vietnamese || English: ' + s); return a.join('\n'); };
const plain = s => s.replace(/\{[a-z]\d?:([^{}]*)\}/g, '$1');
const COL = { b: '#2643f5', r: '#c4244f', g: '#0f7446', k: '#121117', y: '#a86f00', v: '#5b3bd6', m: '#5d5c69' };
const escx = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function figure(head, items, err) {
  const o = Object.fromEntries(head.split(/\s+/).filter(x => x.includes('=')).map(x => x.split('='))), axes = !/\bplain\b/.test(head);
  const [x0, x1] = o.x.split('..').map(Number), [y0, y1] = o.y.split('..').map(Number), W = 400, k = +o.k || W / (x1 - x0), ky = +o.ky || (o.h ? +o.h / (y1 - y0) : k), H = Math.round((y1 - y0) * ky);
  const X = x => +((x - x0) * k).toFixed(1), Y = y => +((y1 - y) * ky).toFixed(1), xy = s => { const a = s.trim().split(',').map(Number); if (a.length !== 2 || a.some(isNaN)) err('bad point ' + s); return a; };
  let h = '';
  if (axes) {
    const sx = +o.sx || 1, sy = +o.sy || 1, lx = +o.lx || sx, ly = +o.ly || sy;
    for (let x = Math.ceil(x0 / sx) * sx; x <= x1; x += sx) h += `<path class="g" d="M${X(x)} 0V${H}"/>`;
    for (let y = Math.ceil(y0 / sy) * sy; y <= y1; y += sy) h += `<path class="g" d="M0 ${Y(y)}H${W}"/>`;
    h += `<path class="ax" d="M0 ${Y(0)}H${W}M${X(0)} 0V${H}"/>`;
    for (let x = Math.ceil(x0 / lx) * lx; x <= x1; x += lx) if (x && X(x) > 8 && X(x) < W - 8) h += `<text class="nt" x="${X(x)}" y="${Math.min(H - 3, Y(0) + 14)}" text-anchor="middle">${+x.toFixed(4)}</text>`;
    for (let y = Math.ceil(y0 / ly) * ly; y <= y1; y += ly) if (y && Y(y) > 8 && Y(y) < H - 8) h += `<text class="nt" x="${Math.max(12, X(0) - 5)}" y="${Y(y) + 4}" text-anchor="end">${+y.toFixed(4)}</text>`;
  }
  for (const it of items) {
    const p = it.split('|').map(s => s.trim()); let [kind, id, col = 'k', ...fl] = p[0].split(/\s+/); const vis = id[0] === '!'; if (vis) id = id.slice(1);
    const c = COL[col]; if (!c) err('colour ' + col + ' in ' + it); let s = ''; const dash = fl.includes('dash') ? ' stroke-dasharray="6 5"' : '', w = fl.includes('bold') ? 4 : 2.4, fill = fl.includes('fill') ? `${c}22` : 'none';
    if (kind === 'fn') { const f = new Function('x', 'return ' + p[1].replace(/\^/g, '**').replace(/\b(sqrt|abs|sin|cos|PI|log|exp)\b/g, 'Math.$1')); const [a, b] = (p[2] || `${x0}..${x1}`).split('..').map(Number); let d = '', on = false; for (let i = 0; i <= 240; i++) { const x = a + (b - a) * i / 240, y = f(x); if (!isFinite(y) || y > y1 + 2 * (y1 - y0) || y < y0 - 2 * (y1 - y0)) { on = false; continue; } d += (on ? 'L' : 'M') + X(x) + ' ' + Y(y); on = true; } s = `<path class="dr" pathLength="1" d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`; if (dash) s = s.replace(' class="dr" pathLength="1"', dash); }
    else if (kind === 'ln' || kind === 'poly') { const a = p[1].trim().split(/\s+/).map(xy); const d = 'M' + a.map(q => X(q[0]) + ' ' + Y(q[1])).join('L') + (kind === 'poly' ? 'Z' : ''); s = `<path ${dash || 'class="dr" pathLength="1"'} d="${d}" stroke="${c}" stroke-width="${w}" fill="${kind === 'poly' ? fill : 'none'}" stroke-linejoin="round"/>`; }
    else if (kind === 'circ') { const [ct, r] = p[1].trim().split(/\s+/), [cx, cy] = xy(ct); s = `<ellipse class="${dash ? '' : 'dr'}" pathLength="1" cx="${X(cx)}" cy="${Y(cy)}" rx="${+(r * k).toFixed(1)}" ry="${+(r * ky).toFixed(1)}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`; if (dash) s = s.replace('pathLength="1"', dash); }
    else if (kind === 'arc') { const [ct, r, a, b] = p[1].trim().split(/\s+/), [cx, cy] = xy(ct); let d = ''; for (let i = 0; i <= 60; i++) { const t = (+a + (b - a) * i / 60) * Math.PI / 180; d += (i ? 'L' : 'M') + X(cx + r * Math.cos(t)) + ' ' + Y(cy + r * Math.sin(t)); } if (fl.includes('fill')) d += `L${X(cx)} ${Y(cy)}Z`; s = `<path class="dr" pathLength="1" d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`; }
    else if (kind === 'pt' || kind === 'tx') { const [x, y] = xy(p[1]), [dx, dy] = (p[3] || (kind === 'pt' ? '8,-8' : '0,0')).split(',').map(Number); if (kind === 'pt') s = `<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="${c}"/>`; if (p[2]) s += `<text class="lb" x="${X(x) + dx}" y="${Y(y) + dy}" fill="${c}"${fl.includes('mid') ? ' text-anchor="middle"' : fl.includes('end') ? ' text-anchor="end"' : ''}>${escx(p[2])}</text>`; }
    else err('figure item ' + kind);
    h += `<g data-h="${id}"${vis ? '' : ' class="off"'}>${s}</g>`;
  }
  return `<svg class="vfig" viewBox="-6 -6 ${W + 12} ${H + 12}" role="img" aria-label="${escx(o.alt || 'Hình minh họa').replace(/[~_]/g, ' ')}">${h}</svg>`;
}
function parse(file) {
  const L = fs.readFileSync(file, 'utf8').split(/\r?\n/), M = {}, ev = [], qs = []; let i = 0, lastSat = null;
  const err = m => fail(file, i, m);
  const block = () => { const o = []; while (i + 1 < L.length && L[i + 1].trim()) o.push(L[++i].trim()); return o; };
  const rows = () => { const o = []; while (i + 1 < L.length && L[i + 1].includes('|') && !/^\s*([VE>?]|[PMNRCHLQGT](\[\w+\])?)\s/.test(L[i + 1])) o.push(L[++i].trim()); if (o.length < 2) err('table needs rows'); return o; };
  for (; i < L.length; i++) {
    const s = L[i].trim(); if (!s || s.startsWith('//')) continue;
    let m;
    if ((m = /^@(\w+)\s+(.*)$/.exec(s))) { M[m[1]] = m[2]; continue; }
    if ((m = /^##(\+?)\s+(.*)$/.exec(s))) { ev.push({ k: 'scene', h: m[2], keep: m[1] ? 1 : undefined }); continue; }
    if ((m = /^V\s+(.*)$/.exec(s))) { if (/[$\\<>=²³√π−]/.test(spoken(m[1]))) err('write how to say it: [[shown|spoken]]'); ev.push({ k: 'v', t: shown(m[1]), s: spoken(m[1]) }); continue; }
    if ((m = /^E\s+(.*)$/.exec(s))) { const [a, g] = m[1].split('||').map(x => x.trim()); ev.push({ k: 'e', t: shown(a), s: spoken(a), g: g || '' }); continue; }
    if ((m = /^>\s*(\w+)\s+(.*)$/.exec(s))) { const a = m[2].split(/\s+/); if (m[1] === 'show' || m[1] === 'hide') ev.push({ k: m[1], id: a }); else if (m[1] === 'hl') { if (!/^(y|g|r|b|x|u|off)$/.test(a[a.length - 1])) err('hl colour'); ev.push({ k: 'hl', c: a.pop(), id: a }); } else if (m[1] === 'ch') ev.push({ k: 'ch', c: a.pop(), id: a }); else err('action ' + m[1]); continue; }
    if ((m = /^\?sat\s+(\d+)\s+([EMHX])$/.exec(s))) {
      const q = { id: `v.${M.id}.${m[1]}`, sec: M.sec, skill: M.sk, d: m[2], q: '', choices: [], ans: -1 }, st = {}; let pv = null;
      for (const l of block()) { let r;
        if ((r = /^P([12]?)\s+(.*)$/.exec(l))) { const t = r[2].replace(/ ?\\n(?![a-z]) ?/g, '\n'); q['p' + r[1]] = plain(t); if (plain(t) !== t) st['p' + r[1]] = t; }
        else if ((r = /^Q\s+(.*)$/.exec(l))) q.q = r[1].replace(/ ?\\n(?![a-z]) ?/g, '\n');
        else if ((r = /^T\s+(.*)$/.exec(l))) q.tt = r[1];
        else if ((r = /^R\s+(.*)$/.exec(l))) (q.rows = q.rows || []).push(r[1].split('|').map(x => x.trim()));
        else if ((r = /^N\s+(.*)$/.exec(l))) (q.notes = q.notes || []).push(r[1]);
        else if ((r = /^\+\s+(.*)$/.exec(l))) { q.ans = q.choices.length; q.choices.push({ t: r[1], why: '' }); }
        else if ((r = /^-\s+(.*?)\s*\|\|\s*(.*)$/.exec(l))) q.choices.push({ t: r[1], why: two(r[2], err, true) });
        else if ((r = /^X\s+(.*)$/.exec(l))) { if (M.sec === 'M') (q.steps = q.steps || []).push(two(r[1], err)); else q.e = two(r[1], err, true); }
        else if ((r = /^K\s+(.*)$/.exec(l))) q.think = r[1];
        else if ((r = /^D\s+(.*)$/.exec(l))) q.desmos = r[1];
        else err('question line: ' + l); }
      if (M.sec === 'R' && !q.q) q.q = 'Which choice completes the text with the most logical and precise word or phrase?';
      if (M.sec === 'M') Object.assign(q, { fig: '', tip: '', type: 'mc', ok: true });
      if (q.choices.length !== 4 || q.ans < 0) err('needs 4 choices and one +'); if (M.sec === 'R' ? !q.e : !q.steps || q.steps.some(x => VIET.test(x) && !x.includes('\n'))) err('needs X with Vietnamese || English'); if (qs.some(x => x.id === q.id)) err('duplicate id');
      qs.push(q); ev.push({ k: 'sat', id: q.id, st: Object.keys(st).length ? st : undefined }); lastSat = q; continue; }
    if ((m = /^\?\s+(.*)$/.exec(s))) { if (VIET.test(m[1])) err('questions are in English: ' + m[1]); const a = { k: 'ask', q: m[1], c: [] }; for (const l of block()) { const r = /^([+-])\s+(.*?)\s*\|\|\s*(.*)$/.exec(l); if (!r) err('ask line: ' + l); if (VIET.test(r[2])) err('answers are in English: ' + r[2]); a.c.push([r[2], two(r[3], err, true), r[1] === '+' ? 1 : 0]); } if (a.c.filter(x => x[2]).length !== 1) err('ask needs one +'); ev.push(a); continue; }
    if ((m = /^G(?:\[(\w+)\])?\s+(.*)$/.exec(s))) { ev.push({ k: 'fig', id: m[1], h: figure(m[2], block(), err) }); continue; }
    if ((m = /^T(?:\[(\w+)\])?\s*(.*)$/.exec(s))) { ev.push({ k: 'tab', id: m[1], cap: m[2], r: rows().map(x => x.split('|').map(y => y.trim())) }); continue; }
    if ((m = /^([PMNRCHLQ])(?:\[(\w+)\])?\s+(.*)$/.exec(s))) { const o = { k: { P: 'pas', M: 'mat', N: 'note', R: 'rule', C: 'card', H: 'head', L: 'li', Q: 'stem' }[m[1]], id: m[2], t: m[3].replace(/ ?\\n(?![a-z]) ?/g, '\n') }; if (o.k === 'rule') { const [a, b] = m[3].split('||').map(x => x.trim()); if (!b) err('rule needs EN || VI'); o.t = a; o.g = b; ev.push(o, { k: 'e', t: shown(a), s: spoken(a), g: b }); continue; } if (o.k === 'card') { o.t = shown(o.t); ev.push(o, { k: 'v', t: o.t, s: spoken(m[3]) }); if (/[$\\<>=]/.test(spoken(m[3]))) err('write how to say it: [[shown|spoken]]'); continue; }
      ev.push(o); continue; } /* every rule is also said in English, every card in Vietnamese */
    err('cannot read: ' + s);
  }
  for (const k of ['id', 'sk', 'sec', 'lv', 't', 'd']) if (!M[k]) { i = 0; err('missing @' + k); }
  /* every highlighted, shown or hidden id must exist */
  const ids = new Set(); JSON.stringify(ev).replace(/\{([a-z]\d?):/g, (_, a) => ids.add(a)).replace(/data-h=\\"(\w+)/g, (_, a) => ids.add(a)); ev.forEach(e => typeof e.id === 'string' && ids.add(e.id));
  ev.forEach(e => { if (['hl', 'show', 'hide'].includes(e.k)) e.id.forEach(x => { if (!ids.has(x)) throw new Error(`${path.basename(file)} unknown id ${x}`); }); if (e.k === 'ch') e.id.forEach(x => { if (!LET.includes(x)) throw new Error(`${path.basename(file)} unknown choice ${x}`); }); });
  /* one id means one thing on a board */
  let on = new Set(); ev.forEach(e => { if ((e.k === 'scene' && !e.keep) || e.k === 'sat') on = new Set(); const a = []; JSON.stringify(e).replace(/\{([a-z]\d?):/g, (_, x) => a.push(x)).replace(/data-h=\\"(\w+)/g, (_, x) => a.push(x)); if (typeof e.id === 'string' && e.k !== 'sat') a.push(e.id); if (['hl', 'show', 'hide', 'ch'].includes(e.k)) { if (e.k !== 'ch') e.id.forEach(x => { if (!on.has(x)) throw new Error(`${path.basename(file)} ${x} is not on this board`); }); return; } a.forEach(x => { if (on.has(x)) throw new Error(`${path.basename(file)} id ${x} used twice on one board`); on.add(x); }); });
  return { M, ev, qs };
}
module.exports = { parse };
