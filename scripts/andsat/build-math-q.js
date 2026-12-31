/* Hand-written math questions for the books: scripts/andsat/mq/*.txt -> question objects appended to data/rw.json by build-rw.js.
   Block: "#NLE X" skill and level, Q question (\n = new line), A answer (typed-in answer) or + correct choice, - wrong || why,
   S one solution step, K how to think, D on the graphing calculator, I tip, G figure (svg, or =call of a MathGen.figs helper), V JavaScript test that must be true. */
const fs = require('fs'), path = require('path'), MG = require('../../public/andsat/js/mathgen.js');
module.exports = err => {
  const dir = path.join(__dirname, 'mq'), out = []; if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.txt')).sort()) fs.readFileSync(path.join(dir, f), 'utf8').split(/^#/m).slice(1).forEach((b, i) => {
    const Ls = b.trim().split('\n'), [skill, d] = Ls[0].trim().split(' '), id = `r.${f.slice(0, -4)}.${i + 1}`, q = { id, sec: 'M', skill, d, q: '', fig: '', steps: [], tip: '', desmos: '', think: '', ok: true }; let ans = null; const wr = []; let tests = 0;
    for (const l of Ls.slice(1)) { if (!l.trim()) continue; const m = /^(Q|A|\+|-|S|K|D|I|G|V) (.*)$/.exec(l); if (!m) { err.push(id + ' line? ' + l); continue; } const [, t, v] = m;
      if (t === 'Q') q.q = v.replace(/\\n(?![a-z])/g, '\n'); else if (t === 'A') ans = v.trim(); else if (t === '+') q.key = v.trim(); else if (t === '-') { const [a, w] = v.split(' || '); if (!w) err.push(id + ' no why'); wr.push([a.trim(), w]); }
      else if (t === 'S') q.steps.push(v); else if (t === 'K') q.think = v; else if (t === 'D') q.desmos = v; else if (t === 'I') q.tip = v; else if (t === 'G') { try { q.fig = v[0] === '=' ? Function('F', 'with(F){return (' + v.slice(1) + ')}')(MG.figs) : v; } catch (e) { err.push(id + ' figure ' + e.message); } }
      else { tests++; let r; try { r = Function('A', 'with(Math){return (' + v + ')}')(ans ? eval(ans) : null); } catch (e) { r = e.message; } if (r !== true) err.push(`${id} test ${v} -> ${r}`); } }
    if (!tests) err.push(id + ' no V test'); if (!q.steps.length || !q.q) err.push(id + ' incomplete');
    if (ans) { const v = eval(ans); q.type = 'spr'; q.ans = v; const fr = /^(-?)(\d+)\/(\d+)$/.exec(ans); q.ansTxt = fr ? `$${fr[1]}\\frac{${fr[2]}}{${fr[3]}}$` : `$${ans}$`; if (ans.replace('-', '').length > 5) err.push(id + ' answer too long'); q.traps = wr.map(([a, why]) => ({ v: +eval(a), t: `$${a.replace(/^(-?)(\d+)\/(\d+)$/, '$1\\frac{$2}{$3}')}$`, why })); if (q.traps.some(t => Math.abs(t.v - v) < 1e-9)) err.push(id + ' trap equals answer'); }
    else { if (wr.length !== 3) err.push(id + ' choices ' + wr.length); let ch = [{ t: q.key, why: '', ok: 1 }, ...wr.map(([t, why]) => ({ t, why }))]; const num = t => { const s = t.replace(/[$¤]|\\?%|\{,\}/g, '').replace(/\\frac\{(\d+)\}\{(\d+)\}/, '($1/$2)').replace(/\\pi/g, '*3.14159').replace(/^\*/, ''); return /^[-\d.()/* ]+$/.test(s) ? eval(s) : NaN; };
      if (ch.every(c => !isNaN(num(c.t)))) ch.sort((a, b) => num(a.t) - num(b.t)); else { let h = 7; for (const c of id + q.key) h = h * 31 + c.charCodeAt(0) >>> 0; const k = ch.shift(); ch.splice(h % 4, 0, k); }
      if (new Set(ch.map(c => c.t)).size !== 4) err.push(id + ' dup choice'); q.type = 'mc'; q.ans = ch.findIndex(c => c.ok); q.choices = ch.map(({ t, why }) => ({ t, why })); }
    delete q.key; out.push(q); });
  return out;
};
