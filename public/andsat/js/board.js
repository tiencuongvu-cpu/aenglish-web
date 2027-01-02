/* ADSAT's interactive reports: scores, study days, 30 skills, mistakes. Tap a mark and the report on the right answers at once.
   The same file draws on the static site and, through src/components/andsat/Board.tsx, on every dashboard.
   data: { me, today, base, names: {SK: [sec, domain, name, vi]}, causes, goal, assign, lines: {id: text}, classes: [{id, n}],
     people: [{id, n, href, cls: [i], days: {day: n}, sk: {SK: [level, %, answers, seconds]}, res: [{d, name, t, r, m, ok, n, sk, href}], err: [{i, s, d, c, t, u, st, b, src}]}] }
   err.st: 0 waiting for its day, 1 due, 2 mended.
   Homework and lessons (signed-in dashboards only, src/lib/andsat/work.ts): tasks [{id, n, c, d, href}], ses [{c, d, n}], items {id: name};
   in a person: hw [[task, state, %, mark, day, href]] with state 0 to come, 1 on time, 2 late, 3 missing; att [[lesson, status]]; learn {n: [videos, lessons, chapters, words], l: [[day, item]]}. */
(function (root) {
'use strict';
const K = typeof module !== 'undefined' && typeof require !== 'undefined' ? require('./charts.js') : root.Charts;
const { esc, panel, legend, seg, pick, none, bars, cols, line, heat, grid, split, meter, add, monday } = K;
const BLUE = '#2643f5', BAD = '#c93a66', GOOD = '#0f7446', DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], DIFF = { E: 'Dễ', M: 'Vừa', H: 'Khó', X: 'Cực khó' }, LV = ['Mới', 'Yếu', 'Đang lên', 'Khá', 'Vững'];
const dm = d => `${+d.slice(8)}/${+d.slice(5, 7)}`, avg = L => L.length ? Math.round(L.reduce((a, b) => a + b, 0) / L.length) : null, short = n => String(n).trim().split(/\s+/).slice(-2).join(' ');
const tone = p => p === null || p === undefined ? 'z' : p < 50 ? 'a' : p < 70 ? 'b' : p < 85 ? 'c' : 'd';
const TONES = '<ul class="clg"><li><i class="to-a"></i>Dưới 50%</li><li><i class="to-b"></i>50 tới 69%</li><li><i class="to-c"></i>70 tới 84%</li><li><i class="to-d"></i>Từ 85%</li><li><i class="to-z"></i>Mới</li></ul>';
const SRC = [['Bài luyện', null], ['Thi thử', /^(Mock test|Reading and Writing \d|Math test|Bài chẩn đoán|Đề )/], ['Video', /^Video/], ['Sách', /^(Ngữ pháp cho DSAT|Từ vựng 1\.000|Reading & Writing|Math$|Intensive 1600|Bài tập|Chương|\d+\.|Sách)/]];
const srcOf = s => { const i = SRC.findIndex(x => x[1] && x[1].test(s || '')); return i < 0 ? 0 : i; };
const count = (L, f) => { const o = {}; L.forEach(x => { const k = f(x); o[k] = (o[k] || 0) + 1; }); return o; };
const ranked = o => Object.entries(o).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
const act = (href, t, main) => `<a class="cbt${main ? ' y' : ''}" href="${esc(href)}">${esc(t)}</a>`;
/* who the report is about: everyone, one class or one student */
const scope = (D, S) => D.people.map((p, i) => [p, i]).filter(([p, i]) => (S.who === '' || +S.who === i) && (S.cls === '' || p.cls.includes(+S.cls)));
const bar0 = (D, S, extra) => { const many = D.people.length > 1; const L = D.people.map((p, i) => [i, p.n, p]).filter(x => S.cls === '' || x[2].cls.includes(+S.cls)); return `<div class="cfl">${many && D.classes.length > 1 ? pick('cls', [['', 'Tất cả lớp'], ...D.classes.map((c, i) => [i, c.n])], S.cls, 'Lớp') : ''}${many ? pick('who', [['', `Tất cả ${L.length} em`], ...L], S.who, 'Học sinh') : ''}${extra || ''}</div>`; };
const frame = (D, S, top, main, side) => `${D.people.length > 1 || top ? bar0(D, S, top) : ''}<div class="cmain">${main}</div><div class="cbk" data-k="up"></div><aside class="cside" aria-live="polite"><button type="button" class="cup" data-k="up" data-v="">Đóng</button>${side}</aside>`;
const who = (D, S) => S.who !== '' ? D.people[+S.who].n : S.cls !== '' ? D.classes[+S.cls].n : D.people.length > 1 ? 'tất cả học sinh' : '';
/* where a teacher sets work from: the chosen class, or the only one */
const assign = (D, S, sk) => { if (D.me || !D.classes.length) return ''; const c = S.cls !== '' ? D.classes[+S.cls] : S.who !== '' ? D.classes[D.people[+S.who].cls[0]] : D.classes.length === 1 ? D.classes[0] : null; return c && c.id ? act(`/andsat/teacher/classes/${c.id}?kn=${sk}#giao-bai`, 'Giao bài kỹ năng này', 1) : ''; };
const nm = (D, s) => D.names[s] ? D.names[s][2] : s;

/* ---------- mistakes ---------- */
const DIM = { st: (x, v) => v === 'open' ? x.st < 2 : v === 'due' ? x.st === 1 : v === 'done' ? x.st === 2 : true, s: (x, v) => x.s === v, c: (x, v) => String(x.c) === v, d: (x, v) => x.d === v, src: (x, v) => String(srcOf(x.src)) === v, wk: (x, v) => monday(x.t) === v || x.st === 2 && monday(x.u) === v, p: (x, v) => String(x.p) === v };
const DIMS = Object.keys(DIM);
function mistakesIn(D, S) { return scope(D, S).flatMap(([p, i]) => p.err.map(x => ({ ...x, p: i }))); }
const hit = (L, S, but) => L.filter(x => DIMS.every(k => k === but || S[k] === '' || DIM[k](x, String(S[k]))));
function err(D, S) {
  const all = mistakesIn(D, S), many = D.people.length > 1 && S.who === '', L = hit(all, S), by = (k, f) => count(hit(all, S, k), f), name = (k, v) => ({ s: () => nm(D, v), c: () => +v < 0 ? 'Khác' : D.causes[v], d: () => DIFF[v], src: () => SRC[v][0], wk: () => 'Tuần từ ' + dm(v), p: () => D.people[v].n })[k]();
  if (!all.length) return frame(D, S, '', panel('Sổ lỗi còn trống', none(`${D.me ? 'Câu nào bạn làm sai' : 'Câu nào học sinh làm sai'} sẽ tự vào đây: bài luyện, thi thử, bài tập trong sách và câu hỏi trong video.`), { cls: 'full' }), `<h3>${D.me ? 'Bắt đầu từ bài chẩn đoán' : 'Không có câu sai nào'}</h3>${D.me ? '<p>22 câu, xong là có biểu đồ đầu tiên.</p>' : ''}${D.me ? act(D.base + '#chan-doan', 'Làm bài chẩn đoán', 1) : ''}`);
  const n = k => hit(all, { ...S, st: k }).length, W = [...Array(8).keys()].map(i => add(monday(D.today), -7 * (7 - i))), wkL = hit(all, { ...S, st: '' }, 'wk');
  const sk = ranked(by('s', x => x.s)), cz = by('c', x => x.c), dd = by('d', x => x.d), sr = by('src', x => srcOf(x.src)), pp = many ? ranked(by('p', x => x.p)) : [];
  const main = panel('Mỗi tuần sai thêm và sửa xong', cols('wk', W.map(w => ({ v: w, lab: dm(w), long: 'Tuần từ ' + dm(w), n: [wkL.filter(x => monday(x.t) === w).length, wkL.filter(x => x.st === 2 && monday(x.u) === w).length] })), S.wk, [BAD, GOOD], ['câu mới sai', 'câu sửa xong']), { right: legend([[BAD, 'Mới sai'], [GOOD, 'Sửa xong']]) })
    + panel('Vì sao sai', bars('c', [...D.causes.map((c, i) => ({ v: i, name: c, n: cz[i] || 0 })), { v: -1, name: 'Khác', n: cz[-1] || 0, hue: '#8b8a97' }], S.c))
    + panel(many ? 'Em nào sai nhiều' : 'Mức câu và nguồn', many ? bars('p', pp.map(([i, k]) => ({ v: i, name: D.people[i].n, n: k })), S.p) : `<h4>Mức khó</h4>${split('d', ['E', 'M', 'H', 'X'].map((d, i) => ({ v: d, name: DIFF[d], n: dd[d] || 0, hue: ['#a9b8ff', '#6d82ff', BLUE, '#0f1c6e'][i], ink: i ? '#fff' : '#121117' })), S.d)}<h4>Sai ở đâu</h4>${bars('src', SRC.map((s, i) => ({ v: i, name: s[0], n: sr[i] || 0 })), S.src)}`)
    + panel('Kỹ năng sai nhiều', bars('s', sk.map(([s, k]) => ({ v: s, name: nm(D, s), n: k, tip: `${k} câu|${D.names[s] ? D.names[s][3] : ''}` })), S.s, { wide: 1 }));
  const on = DIMS.filter(k => k !== 'st' && S[k] !== ''), c1 = ranked(count(L.filter(x => x.c >= 0), x => x.c))[0], s1 = ranked(count(L, x => x.s))[0], back = L.filter(x => x.b > 0).length, nc = L.filter(x => x.c < 0).length;
  const say = [s1 && S.s === '' && s1[1] > 1 ? `Nhiều nhất ở <b>${esc(nm(D, s1[0]))}</b> (${s1[1]} câu).` : '', c1 && S.c === '' && c1[1] > 1 ? `Nguyên nhân hay gặp: <b>${esc(D.causes[c1[0]].toLowerCase())}</b> (${c1[1]} câu).` : '', back ? `${back} câu làm lại vẫn sai.` : ''].filter(Boolean).slice(0, 3).join(' ');
  const rep = many ? ranked(count(L, x => x.i)).slice(0, 30).map(([i, k]) => ({ ...L.find(x => x.i === i), k })) : L.slice().sort((a, b) => b.u < a.u ? -1 : 1).slice(0, 30), open = L.filter(x => x.st < 2).length;
  const side = `<h3>${L.length} câu${who(D, S) ? ` của ${esc(who(D, S))}` : ''}</h3>${on.length ? `<div class="cch">${on.map(k => `<button type="button" data-k="${k}" data-v="${esc(S[k])}" aria-label="Bỏ lọc ${esc(name(k, S[k]))}">${esc(name(k, S[k]))} ×</button>`).join('')}<button type="button" class="l" data-k="all" data-v="">Bỏ hết</button></div>` : '<p class="mu">Bấm vào cột hoặc thanh bất kỳ để xem riêng nhóm đó.</p>'}${say ? `<p>${say}</p>` : ''}<div class="cac">${D.me && open ? `<button type="button" class="cbt y" data-k="redo" data-v="">Làm lại ${Math.min(20, open)} câu này</button>` : ''}${S.s !== '' ? assign(D, S, S.s) + act(`${D.base}#bai-${S.s.toLowerCase()}`, 'Mở bài học') : ''}${!D.me && rep.length && !S.nolist ? act(`${D.base}#chieu-${rep.slice(0, 8).map(x => x.i).join(',')}`, `Chiếu ${Math.min(8, rep.length)} câu để chữa`) : ''}${S.who !== '' && !D.me && D.people[+S.who].href ? act(D.people[+S.who].href, 'Trang của em') : ''}</div>${S.nolist ? '' : `<ul class="cql">${rep.map(x => `<li><a href="${D.base}#cau-${esc(x.i)}"><b>${esc(nm(D, x.s))}</b><small>${[DIFF[x.d], x.k > 1 ? `${x.k} em sai` : many ? D.people[x.p].n : x.st === 2 ? 'Đã sửa xong' : x.st === 1 ? 'Tới hạn làm lại' : 'Đang chờ ngày làm lại', x.c >= 0 && !(x.k > 1) ? D.causes[x.c] : ''].filter(Boolean).map(esc).join(' · ')}</small>${D.lines && D.lines[x.i] ? `<span lang="en">${esc(D.lines[x.i])}</span>` : ''}</a></li>`).join('')}</ul>`}`;
  return frame(D, S, seg('st', [['open', 'Đang sửa', n('open')], ['due', 'Tới hạn', n('due')], ['done', 'Đã xong', n('done')], ['', 'Tất cả', n('')]], S.st, 'Trạng thái'), main, side);
}

/* ---------- skills ---------- */
function skillStat(D, S, s) { const v = scope(D, S).map(([p, i]) => [i, p.sk[s]]).filter(x => x[1]), p = v.map(x => x[1][1]).filter(x => x !== null); return { p: avg(p), n: v.reduce((a, x) => a + x[1][2], 0), t: avg(v.map(x => x[1][3])), lv: v.length === 1 ? v[0][1][0] : null, each: v }; }
const weakest = (D, S) => Object.keys(D.names).map(s => [s, skillStat(D, S, s).p]).filter(x => x[1] !== null).sort((a, b) => a[1] - b[1])[0];
function skill(D, S) {
  const many = D.people.length > 1 && S.who === '', doms = []; Object.entries(D.names).forEach(([s, v]) => { const d = doms.find(x => x.n === v[1]); if (d) d.L.push(s); else doms.push({ n: v[1], sec: v[0], L: [s] }); });
  const cur = S.sk || (weakest(D, S) || [Object.keys(D.names)[0]])[0], dp = (p, d) => avg(d.L.map(s => p.sk[s] && p.sk[s][1]).filter(x => typeof x === 'number'));
  /* two domains side by side; each pair gets height by its longer list, so all skills fit one screen */
  const rows = sec => { const L = doms.filter(d => d.sec === sec).map(d => d.L.length), o = []; for (let i = 0; i < L.length; i += 2) o.push(`minmax(0,${Math.max(L[i], L[i + 1] || 0) + .8}fr)`); return o.join(' '); };
  const map = sec => `<div class="csk" style="--r:${rows(sec)}">${doms.filter(d => d.sec === sec).map(d => `<div><h4>${esc(d.n)}</h4><div>${d.L.map(s => { const x = skillStat(D, S, s); return `<button type="button" data-k="sk" data-v="${s}" aria-pressed="${s === cur}" class="to-${tone(x.p)}" data-tip="${esc(`${x.p === null ? 'Mới' : x.p + '%'}|${D.names[s][3]}, ${x.n} câu gần đây`)}"><span>${esc(D.names[s][2])}</span><b>${x.p === null ? '' : x.p + '%'}</b></button>`; }).join('')}</div></div>`).join('')}</div>`;
  const main = many && S.by === 'p' ? panel('Mỗi em mạnh yếu ở đâu', grid('pd', scope(D, S).map(([p, i]) => ({ v: i, name: p.n, p })), doms.map((d, i) => ({ v: i, name: d.n, d })), (r, c) => { const p = dp(r.p, c.d); return { n: p === null ? '' : p + '%', q: 'to-' + tone(p), tip: `${p === null ? 'Mới' : p + '%'}|${r.name}, ${c.name}` }; }, 'Học sinh', 'who'), { cls: 'full' })
    : panel('Reading and Writing', map('R'), { right: TONES, cls: 'lgp' }) + panel('Math', map('M'), { right: TONES });
  const x = skillStat(D, S, cur), N = D.names[cur], slow = N[0] === 'M' ? 95 : 71, E = hit(mistakesIn(D, S), { ...blank(), s: cur, st: 'open' }), cz = ranked(count(E.filter(e => e.c >= 0), e => e.c)), low = many ? x.each.filter(e => e[1][1] !== null).sort((a, b) => a[1][1] - b[1][1]).slice(0, 6) : [];
  const side = `<p class="mu">${N[0] === 'M' ? 'Math' : 'Reading and Writing'}, ${esc(N[1])}</p><h3>${esc(N[2])}</h3><p class="mu">${esc(N[3])}</p><p class="cbig">${x.p === null ? '–' : x.p + '%'}<span>${x.p === null ? 'Làm từ 4 câu là có phần trăm' : x.lv ? LV[x.lv] : 'trung bình có tính độ khó'}</span></p>${x.n ? meter('Thời gian một câu', x.t, slow * 2, `${x.t} giây`, x.t > slow * 1.25 ? BAD : BLUE) + `<p class="mu">Nhịp thi thật khoảng ${slow} giây. Tính từ ${x.n} câu gần nhất.</p>` : ''}${E.length ? `<h4>${E.length} câu đang phải sửa</h4>${cz.length ? bars('lc', cz.map(([c, n]) => ({ v: c, name: D.causes[c], n })), '') : ''}` : ''}${low.length > 1 ? `<h4>Cần kèm trước</h4>${bars('who', low.map(([i, v]) => ({ v: i, name: D.people[i].n, n: v[1], show: v[1] + '%' })), S.who, { max: 100 })}` : ''}<div class="cac">${D.me ? act(`${D.base}#de-${cur.toLowerCase()}-mix-10-${+D.today.replace(/-/g, '') % 9973 + x.n}`, 'Luyện 10 câu', 1) : assign(D, S, cur)}${act(`${D.base}#bai-${cur.toLowerCase()}`, 'Mở bài học')}${E.length ? `<button type="button" class="cbt" data-k="go" data-v="err s ${cur}">Xem câu sai</button>` : ''}</div>`;
  return frame(D, S, many ? seg('by', [['', 'Trung bình'], ['p', 'Từng em']], S.by, 'Cách xem') + (S.by === 'p' ? TONES : '') : '', main, side);
}

/* ---------- scores ---------- */
const PART = { t: ['Tổng điểm', 1600, 400], r: ['Reading and Writing', 800, 200], m: ['Math', 800, 200] };
function score(D, S) {
  const many = D.people.length > 1 && S.who === '', [lab, hi, lo] = PART[S.part], of = p => p.res.filter(r => r[S.part]).slice().sort((a, b) => a.at - b.at), goal = S.part === 't' && !many ? scope(D, S)[0]?.[0].goal : 0;
  const top = seg('part', Object.entries(PART).map(([k, v]) => [k, v[0]]), S.part, 'Phần thi');
  if (many) {
    const L = scope(D, S).map(([p, i]) => ({ i, p, r: of(p) })), yes = L.filter(x => x.r.length).map(x => ({ ...x, v: x.r.at(-1)[S.part], f: x.r.length > 1 ? x.r.at(-1)[S.part] - x.r[0][S.part] : null })).sort((a, b) => b.v - a.v);
    const bands = S.part === 't' ? [[400, 1000], [1000, 1200], [1200, 1300], [1300, 1400], [1400, 1500], [1500, 1601]] : [[200, 500], [500, 600], [600, 650], [650, 700], [700, 750], [750, 801]], m = avg(yes.map(x => x.v)), up = yes.filter(x => x.f !== null).sort((a, b) => b.f - a.f);
    const main = yes.length ? panel(`${lab} gần nhất của từng em`, bars('who', yes.map(x => ({ v: x.i, name: x.p.n, n: x.v - lo, show: x.v, tip: `${x.v}|${x.p.n}${x.f === null ? '' : `, ${x.f >= 0 ? 'tăng' : 'giảm'} ${Math.abs(x.f)} từ bài đầu`}` })), '', { max: hi - lo }), { cls: 'tall' }) + panel('Lớp đang ở khoảng nào', cols('bd', bands.map(([a, b]) => ({ v: a, lab: b > hi ? `${a}+` : `${a}`, long: `Từ ${a} tới ${b > hi ? hi : b - 10}`, n: [yes.filter(x => x.v >= a && x.v < b).length] })), S.bd, [BLUE], ['em']), { note: 'Mỗi cột bắt đầu từ số ghi bên dưới.' }) : panel('Chưa có điểm', none('Điểm hiện ở đây khi có em làm xong một đề thi thử.'), { cls: 'full' });
    const inb = S.bd === '' ? null : bands.find(b => b[0] === +S.bd), pick1 = inb ? yes.filter(x => x.v >= inb[0] && x.v < inb[1]) : null;
    return frame(D, S, top, main, `<h3>${m === null ? 'Chưa em nào thi thử' : inb ? `${pick1.length} em từ ${inb[0]} tới ${Math.min(hi, inb[1] - 10)}` : 'Trung bình'}</h3>${inb ? `<ul class="cql">${pick1.map(x => `<li><button type="button" data-k="who" data-v="${x.i}"><b>${esc(x.p.n)}</b><small>${x.v}</small></button></li>`).join('')}</ul>` : m === null ? '<p>Giao một mock test ở trang lớp để có mốc đầu tiên.</p>' : `<p class="cbig">${Math.round(m / 10) * 10}<span>${yes.length}/${L.length} em đã thi</span></p>${up.length ? `<h4>Thay đổi từ bài đầu</h4><ul class="cql">${up.slice(0, 8).map(x => `<li><button type="button" data-k="who" data-v="${x.i}"><b>${esc(x.p.n)}</b><small>${x.f >= 0 ? '+' : '−'}${Math.abs(x.f)} điểm sau ${x.r.length} bài</small></button></li>`).join('')}</ul>` : '<p class="mu">Khi một em thi từ hai bài, mức tăng hiện ở đây.</p>'}<p class="mu">Bấm tên một em để xem đường điểm.</p>`}`);
  }
  const p = scope(D, S)[0]?.[0], R = p ? of(p).slice(-14) : []; if (!R.length) return frame(D, S, top, panel('Điểm thi thử', none(D.me ? 'Làm một đề thi thử là có điểm đầu tiên và đường tiến bộ ở đây.' : 'Em này chưa làm đề thi thử nào có phần này.'), { cls: 'full' }), `<h3>${D.me ? 'Bắt đầu từ một mốc' : 'Chưa thi thử lần nào'}</h3><p>${D.me ? 'Mock test đầy đủ mất 2 giờ 14 phút. Có thể làm riêng từng phần.' : 'Giao một mock test ở trang lớp.'}</p>${D.me ? act(D.base + '#thi-thu', 'Mở phòng thi thử', 1) : ''}`);
  const c = R.find(r => r.id === S.test) || R.at(-1), i = R.indexOf(c), lowY = Math.max(lo, Math.floor((Math.min(...R.map(r => r[S.part]), goal || hi) - 60) / 100) * 100), sk = Object.entries(c.sk || {}).map(([s, [k, n]]) => ({ s, k, n })).filter(x => x.n > x.k).sort((a, b) => b.n - b.k - a.n + a.k);
  const main = panel(`${lab} qua từng bài`, line('test', R.map(r => ({ v: r.id, lab: dm(r.d), y: r[S.part], tip: `${r[S.part]}|${r.name}, ${dm(r.d)}` })), c.id, { min: lowY, max: hi, goal, goalName: 'Mục tiêu', ticks: [lowY, Math.round((lowY + hi) / 20) * 10, hi] }), { cls: 'tall' }) + panel(`Câu sai theo kỹ năng ở ${c.name}`, bars('go', sk.slice(0, 12).map(x => ({ v: 'skill sk ' + x.s, name: nm(D, x.s), n: x.n - x.k, tip: `sai ${x.n - x.k} trên ${x.n} câu|${D.names[x.s] ? D.names[x.s][3] : ''}` })), '', { none: c.sk ? 'Không sai câu nào.' : 'Bấm “Xem bài chữa” để xem từng câu.', wide: 1 }), { cls: 'tall' });
  const prev = R[i - 1], df = prev ? c[S.part] - prev[S.part] : null;
  return frame(D, S, top, main, `<p class="mu">${dm(c.d)}</p><h3>${esc(c.name)}</h3><p class="cbig">${c[S.part]}<span>${df === null ? 'bài đầu tiên' : df === 0 ? 'bằng bài trước' : `${df > 0 ? 'tăng' : 'giảm'} ${Math.abs(df)} so với bài trước`}</span></p>${c.t ? meter('Reading and Writing', c.r - 200, 600, c.r) + meter('Math', c.m - 200, 600, c.m) : ''}${c.n ? `<p>Đúng ${c.ok}/${c.n} câu${c.min ? `, làm trong ${c.min} phút` : ''}.${c.free ? ' Bài này làm không tính giờ.' : ''}</p>` : ''}${goal ? `<p>${c.t >= goal ? 'Đã đạt mục tiêu.' : `Còn ${goal - c.t} điểm tới mục tiêu ${goal}.`}</p>` : ''}<div class="cac">${c.href ? act(c.href, 'Xem bài chữa', 1) : ''}</div><p class="mu">Điểm là ước lượng. Bấm một điểm trên đường để xem bài đó.</p>`);
}

/* ---------- study days ---------- */
function study(D, S) {
  const many = D.people.length > 1 && S.who === '', T = scope(D, S), q = n => !n ? 0 : n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4, tot = d => T.reduce((a, [p]) => a + (p.days[d] || 0), 0), learnt = d => T.flatMap(([p]) => p.learn.l.filter(x => x[0] === d).map(x => [p, x[1]])), day = S.day && S.day <= D.today ? S.day : [...Array(60).keys()].map(i => add(D.today, -i)).find(d => tot(d) || learnt(d).length) || D.today;
  const LEG = `<ul class="clg">${[[1, 'Dưới 10'], [2, '10 tới 24'], [3, '25 tới 49'], [4, 'Từ 50 câu']].map(([i, t]) => `<li><i class="q${i}"></i>${t}</li>`).join('')}</ul>`;
  const days14 = [...Array(14).keys()].map(i => add(D.today, i - 13)), W = [...Array(9).keys()].map(i => add(monday(D.today), -7 * (8 - i))), wk = w => [...Array(7).keys()].reduce((a, i) => a + tot(add(w, i)), 0);
  const main = many ? panel('Số câu mỗi em làm trong 14 ngày', grid('pday', T.map(([p, i]) => ({ v: i, name: p.n, p })), days14.map(d => ({ v: d, name: dm(d) })), (r, c) => { const n = r.p.days[c.v] || 0; return { n: n || '', q: 'q' + q(n), tip: `${n} câu|${r.name}, ${dm(c.v)}`, on: c.v === day }; }, 'Học sinh', 'who'), { cls: 'full', right: LEG })
    : panel('Ngày nào cũng học một ít', heat('day', 9, D.today, day, d => { const n = tot(d); const l = learnt(d).length; return { q: n || !l ? q(n) : 1, tip: `${n} câu${l ? `, ${l} bài học và video` : ''}|${DAYS[K.dow(d)]} ${dm(d)}` }; }, DAYS, dm), { cls: 'tall', right: LEG }) + panel('Số câu mỗi tuần', cols('wk1', W.map(w => ({ v: w, lab: dm(w), long: 'Tuần từ ' + dm(w), n: [wk(w)] })), '', [BLUE], ['câu']), { cls: 'tall' });
  const res = T.flatMap(([p, i]) => p.res.filter(r => r.d === day).map(r => ({ ...r, w: many ? p.n : '', i }))), ne = T.reduce((a, [p]) => a + p.err.filter(x => x.t === day).length, 0), P = T[0]?.[0]; let st = 0; if (!many && P) { let d = P.days[D.today] ? D.today : add(D.today, -1); while (P.days[d]) { st++; d = add(d, -1); } }
  const on = many ? T.map(([p, i]) => [i, p.n, p.days[day] || 0]).sort((a, b) => b[2] - a[2]) : [], idle = on.filter(x => !x[2] && !learnt(day).some(l => l[0] === D.people[x[0]]));
  return frame(D, S, '', main, `<p class="mu">${DAYS[K.dow(day)] === 'CN' ? 'Chủ nhật' : 'Thứ ' + DAYS[K.dow(day)].slice(1)}, ${dm(day)}</p><p class="cbig">${tot(day)}<span>câu đã làm${many ? `, ${on.length - idle.length}/${on.length} em có học` : ''}</span></p>${!many && st > 1 ? `<p>Chuỗi học hiện tại: <b>${st} ngày liền</b>.</p>` : ''}${ne ? `<p>${ne} câu mới vào sổ lỗi hôm đó.</p>` : ''}${res.length ? `<h4>Bài đã xong</h4><ul class="cql">${res.slice(0, 12).map(r => `<li><a href="${esc(r.href || '#')}"><b>${esc(r.name)}</b><small>${[r.w, r.t ? r.t + '/1600' : r.r || r.m ? (r.r || r.m) + '/800' : `${r.ok}/${r.n} câu`].filter(Boolean).map(esc).join(' · ')}</small></a></li>`).join('')}</ul>` : ''}${learnt(day).length ? `<h4>Video, bài học, sách</h4><ul class="cql">${learnt(day).slice(0, 12).map(([p, k]) => `<li><a href="${esc(openItem(D, k))}"><b>${esc((D.items || {})[k] || k)}</b><small>${KIND[kindOf(k)][1]}${many ? ` · ${esc(p.n)}` : ''}</small></a></li>`).join('')}</ul>` : ''}${idle.length ? `<h4>Không học hôm đó</h4><p>${idle.slice(0, 12).map(x => esc(short(x[1]))).join(', ')}${idle.length > 12 ? ` và ${idle.length - 12} em nữa` : ''}</p>` : ''}${D.me && !P?.days[D.today] ? `<div class="cac">${act(D.base + '#luyen', 'Luyện hôm nay', 1)}</div>` : ''}`);
}

/* ---------- homework, lessons attended, self-study ---------- */
const KIND = [['Video đã xem hết', 'Video'], ['Bài học đã mở', 'Bài học'], ['Chương sách đã đọc', 'Sách'], ['Từ vựng đã thuộc', 'Từ vựng']], kindOf = k => /^sach-/.test(k) ? 2 : /^[A-Z]/.test(k) ? 1 : 0;
const openItem = (D, k) => `${D.base}#${kindOf(k) === 2 ? k : kindOf(k) ? 'bai-' + k.toLowerCase() : 'video-' + k}`;
const LATE = '#e39a00', HW = ['Chưa tới hạn', 'Đúng hạn', 'Nộp muộn', 'Còn thiếu'], HUE = ['#8b8a97', GOOD, LATE, BAD], ATT = { present: ['Có mặt', GOOD], late: ['Đến muộn', LATE], excused: ['Nghỉ có phép', '#8c9eff'], absent: ['Vắng', BAD] };
function workNum(P) { const h = P.flatMap(p => p.hw.filter(x => x[1])), a = P.flatMap(p => p.att.filter(x => x[1] !== 'excused')), m = h.map(x => x[2]).filter(x => x !== null), n = s => h.filter(x => x[1] === s).length; return { want: h.length, ok: n(1), late: n(2), miss: n(3), pct: h.length ? Math.round((n(1) + n(2)) / h.length * 100) : null, avg: avg(m), came: a.filter(x => x[1] !== 'absent').length, held: a.length, self: P.reduce((t, p) => t + p.learn.n[0] + p.learn.n[1] + p.learn.n[2], 0) }; }
function work(D, S) {
  const many = D.people.length !== 1 && S.who === '', sel = k => S.f && S.f[0] === k ? S.f : '', T = scope(D, S), P = T.map(x => x[0]), N = workNum(P), [fk, fv] = S.f ? [S.f[0], S.f.slice(2)] : ['', ''];
  const wkOf = t => monday(t.d || D.today), all = T.flatMap(([p, i]) => p.hw.map(h => ({ h, p, i, t: D.tasks[h[0]] }))), W = [...Array(8).keys()].map(i => add(monday(D.today), 7 * (i - 6)));
  const top = many ? seg('by', [['', 'Cả nhóm'], ['p', 'Từng em']], S.by, 'Cách xem') : '', has = all.length || P.some(p => p.att.length);
  const weekly = panel('Bài về nhà theo tuần hạn nộp', all.length ? cols('f', W.map(w => { const L = all.filter(x => wkOf(x.t) === w); return { v: 'w:' + w, lab: dm(w), long: 'Tuần từ ' + dm(w), n: [1, 2, 3].map(s => L.filter(x => x.h[1] === s).length) }; }), sel('w'), [GOOD, LATE, BAD], ['đúng hạn', 'nộp muộn', 'còn thiếu']) : none(D.me ? 'Bài thầy cô giao hiện ở đây, kèm điểm và hạn nộp.' : 'Giao bài ở trang lớp, kết quả từng em hiện ở đây.'), { right: all.length ? legend([[GOOD, 'Đúng hạn'], [LATE, 'Muộn'], [BAD, 'Thiếu']]) : '' });
  const row = (x, name) => `<li><button type="button" data-k="f" data-v="t:${x.h[0]}"><b>${esc(name || x.t.n)}</b><small>${HW[x.h[1]]}${x.h[3] ? ` · ${esc(x.h[3])}` : x.t.d ? ` · hạn ${dm(x.t.d)}` : ''}</small></button></li>`;
  let main;
  if (many && S.by === 'p') {
    const used = [...new Set(all.map(x => x.h[0]))].sort((a, b) => a - b).slice(-12);
    main = panel('Từng em, từng bài', used.length ? grid('hwp', T.map(([p, i]) => ({ v: i, name: p.n, p })), used.map(i => ({ v: i, name: D.tasks[i].d ? dm(D.tasks[i].d) : 'Mở' })), (r, c) => { const h = r.p.hw.find(x => x[0] === c.v); return h ? { n: h[1] === 3 ? 'Thiếu' : h[1] === 0 ? '' : h[2] === null ? 'Nộp' : h[2] + '%', q: h[1] === 3 ? 'to-a' : h[1] === 0 ? 'to-z' : h[2] === null ? 'to-c' : 'to-' + tone(h[2]), tip: `${h[3] || HW[h[1]]}|${r.name}, ${D.tasks[c.v].n}`, on: S.f === 't:' + c.v } : { n: '', q: 'to-n', tip: `Không giao|${r.name}, ${D.tasks[c.v].n}` }; }, 'Hạn nộp', 'who') : none('Giao bài ở trang lớp, kết quả từng em hiện ở đây.'), { cls: 'full', right: used.length ? TONES.replace('Mới', 'Chưa tới hạn') : '' });
  } else if (many) {
    const per = T.map(([p, i]) => ({ i, p, n: workNum([p]) }));
    main = weekly + panel('Tỉ lệ nộp bài của từng em', bars('who', per.filter(x => x.n.want).sort((a, b) => a.n.pct - b.n.pct).map(x => ({ v: x.i, name: x.p.n, n: x.n.pct, show: x.n.pct + '%', hue: x.n.miss ? BAD : GOOD, tip: `${x.n.ok + x.n.late}/${x.n.want} bài|${x.p.n}${x.n.miss ? `, thiếu ${x.n.miss}` : ''}` })), '', { max: 100, none: 'Hiện khi có bài tới hạn.' }))
      + panel('Đi học của từng em', bars('who', per.filter(x => x.n.held).sort((a, b) => a.n.came / a.n.held - b.n.came / b.n.held).map(x => ({ v: x.i, name: x.p.n, n: x.n.came / x.n.held * 100, show: `${x.n.came}/${x.n.held}`, hue: x.n.came < x.n.held * .8 ? BAD : BLUE, tip: `${x.n.came} trên ${x.n.held} buổi|${x.p.n}` })), '', { max: 100, none: 'Điểm danh một buổi học là có số ở đây.' }))
      + panel('Tự học: video, bài học, chương sách', bars('who', per.slice().sort((a, b) => b.n.self - a.n.self).filter(x => x.n.self).map(x => ({ v: x.i, name: x.p.n, n: x.n.self, tip: `${x.p.learn.n[0]} video, ${x.p.learn.n[1]} bài học, ${x.p.learn.n[2]} chương sách|${x.p.n}` })), '', { none: 'Học sinh xem video hay đọc bài học là hiện ở đây.' }));
  } else {
    const p = P[0], L = all.filter(x => x.h[1]).sort((a, b) => (b.t.d || b.h[4] || '') < (a.t.d || a.h[4] || '') ? -1 : 1).slice(0, 14), at = count(p.att, x => x[1]);
    main = weekly + panel('Điểm từng bài về nhà', bars('f', L.map(x => ({ v: 't:' + x.h[0], name: x.t.n, n: x.h[2] || 0, show: x.h[1] === 3 ? 'Thiếu' : x.h[3] || 'Đã nộp', hue: x.h[1] === 2 ? LATE : BLUE, tip: `${x.h[3] || HW[x.h[1]]}|${x.t.n}` })), sel('t'), { max: 100, wide: 1, none: 'Điểm hiện khi có bài tới hạn hoặc đã nộp.' }))
      + panel('Đi học', p.att.length ? split('f', Object.entries(ATT).map(([k, [n, h]]) => ({ v: 'a:' + k, name: n, n: at[k] || 0, hue: h, ink: k === 'late' || k === 'excused' ? '#121117' : '#fff' })), sel('a')) + `<ul class="cql">${p.att.slice(-5).reverse().map(([i, s]) => `<li><button type="button" data-k="f" data-v="a:${s}"><b>${esc(D.ses[i].n)}</b><small>${dm(D.ses[i].d)} · ${ATT[s] ? ATT[s][0] : ''}</small></button></li>`).join('')}</ul>` : none(D.me ? 'Buổi học thầy cô đã điểm danh hiện ở đây.' : 'Điểm danh một buổi học là có số ở đây.'))
      + panel('Tự học', bars('f', KIND.map((k, i) => ({ v: 'l:' + i, name: k[0], n: p.learn.n[i] })), sel('l'), { wide: 1 }));
  }
  /* the report on the right */
  let side;
  const back = S.f ? '<div class="cch"><button type="button" class="l" data-k="f" data-v="">Về tổng quan</button></div>' : '', goTask = t => D.me ? '' : act(t.href, 'Mở ở trang lớp', 1);
  if (fk === 't' && D.tasks[+fv]) {
    const t = D.tasks[+fv], L = all.filter(x => x.h[0] === +fv).sort((a, b) => b.h[1] - a.h[1] || (a.h[2] ?? 0) - (b.h[2] ?? 0)), n = workNum(L.map(x => ({ hw: [x.h], att: [], learn: { n: [0, 0, 0, 0] } }))), x = L[0];
    side = `${back}<h3>${esc(t.n)}</h3><p class="mu">${t.d ? `Hạn ${dm(t.d)}` : 'Không có hạn'}</p>` + (many ? `<p class="cbig">${n.ok + n.late}/${L.length}<span>em đã nộp${n.avg === null ? '' : `, trung bình ${n.avg}%`}</span></p><ul class="cql">${L.map(y => `<li><button type="button" data-k="who" data-v="${y.i}"><b>${esc(y.p.n)}</b><small>${HW[y.h[1]]}${y.h[3] ? ` · ${esc(y.h[3])}` : ''}</small></button></li>`).join('')}</ul><div class="cac">${goTask(t)}</div>`
      : x ? `<p class="cbig">${x.h[1] === 3 ? 'Thiếu' : esc(x.h[3] || (x.h[1] ? 'Đã nộp' : 'Chưa nộp'))}<span>${HW[x.h[1]]}${x.h[4] ? `, nộp ngày ${dm(x.h[4])}` : ''}</span></p>${x.h[2] !== null ? meter('Đúng', x.h[2], 100, x.h[2] + '%') : ''}<div class="cac">${x.h[5] ? act(x.h[5], x.h[1] === 1 || x.h[1] === 2 ? 'Xem bài làm' : 'Làm bài này', 1) : ''}${goTask(t)}</div>` : '<p>Bài này không giao cho em.</p>');
  } else if (fk === 'w') {
    const L = all.filter(x => wkOf(x.t) === fv), ts = [...new Set(L.map(x => x.h[0]))], n = workNum(L.map(x => ({ hw: [x.h], att: [], learn: { n: [0, 0, 0, 0] } })));
    side = `${back}<h3>Tuần từ ${dm(fv)}</h3>${n.want ? `<p class="cbig">${n.pct}%<span>đã nộp, ${n.ok} đúng hạn${n.late ? `, ${n.late} muộn` : ''}${n.miss ? `, thiếu ${n.miss}` : ''}</span></p>` : ''}${ts.length ? `<ul class="cql">${many ? ts.map(i => { const M = L.filter(x => x.h[0] === i), d = M.filter(x => x.h[1] === 1 || x.h[1] === 2).length; return `<li><button type="button" data-k="f" data-v="t:${i}"><b>${esc(D.tasks[i].n)}</b><small>${d}/${M.length} em đã nộp</small></button></li>`; }).join('') : L.map(x => row(x)).join('')}</ul>` : '<p>Tuần này không có bài tới hạn.</p>'}`;
  } else if (fk === 'a' && !many) {
    const L = P[0].att.filter(x => x[1] === fv).reverse(); side = `${back}<h3>${ATT[fv][0]}: ${L.length} buổi</h3><ul class="cql">${L.map(([i]) => `<li><a href="/andsat/buoi-hoc/${esc(D.ses[i].id)}"><b>${esc(D.ses[i].n)}</b><small>${dm(D.ses[i].d)}</small></a></li>`).join('')}</ul>`;
  } else if (fk === 'l' && !many) {
    const k = +fv, L = P[0].learn.l.filter(x => kindOf(x[1]) === k); side = `${back}<h3>${KIND[k][0]}: ${P[0].learn.n[k]}</h3>${L.length ? `<ul class="cql">${L.slice(0, 40).map(([d, i]) => `<li><a href="${esc(openItem(D, i))}"><b>${esc((D.items || {})[i] || i)}</b><small>${dm(d)}</small></a></li>`).join('')}</ul>` : ''}<div class="cac">${act(`${D.base}#${['video', 'hoc', 'sach', 'tu-vung'][k]}`, ['Mở kho video', 'Mở các bài học', 'Mở tủ sách', 'Mở từ vựng'][k], D.me)}</div>`;
  } else {
    const miss = all.filter(x => x.h[1] === 3).sort((a, b) => (a.t.d || '') < (b.t.d || '') ? 1 : -1), todo = all.filter(x => x.h[1] === 0), owe = ranked(count(miss, x => x.i));
    side = `<h3>${many ? 'Bài về nhà đã nộp' : D.me ? 'Bài về nhà của bạn' : esc(P[0].n)}</h3><p class="cbig">${N.pct === null ? '–' : N.pct + '%'}<span>${N.want ? `${N.ok + N.late}/${N.want} ${many ? 'lượt' : 'bài'} đã nộp, ${N.ok} đúng hạn` : has ? 'có số khi bài đầu tiên tới hạn' : D.me ? 'Vào lớp là có bài thầy cô giao' : 'giao bài ở trang lớp để bắt đầu'}</span></p>${N.avg !== null ? meter('Điểm trung bình', N.avg, 100, N.avg + '%', N.avg < 60 ? BAD : BLUE) : ''}${N.held ? meter('Đi học', N.came, N.held, `${N.came}/${N.held} ${many ? 'lượt' : 'buổi'}`, N.came < N.held * .8 ? BAD : BLUE) : ''}`
      + (many ? owe.length ? `<h4>Cần nhắc</h4><ul class="cql">${owe.slice(0, 8).map(([i, n]) => `<li><button type="button" data-k="who" data-v="${i}"><b>${esc(D.people[i].n)}</b><small>thiếu ${n} bài</small></button></li>`).join('')}</ul>` : N.want ? '<p>Không em nào thiếu bài.</p>' : '' : `${miss.length ? `<h4>Còn thiếu</h4><ul class="cql">${miss.slice(0, 8).map(x => row(x)).join('')}</ul>` : ''}${todo.length ? `<h4>Sắp tới hạn</h4><ul class="cql">${todo.slice(0, 6).map(x => row(x)).join('')}</ul>` : ''}${!D.me && P[0].href ? `<div class="cac">${D.people.length > 1 ? act(P[0].href, 'Trang của em') : ''}</div>` : ''}`);
  }
  return frame(D, S, top, main, side);
}

/* ---------- money (admin) ---------- */
function money(D, S) {
  const M = D.money, vnd = n => n.toLocaleString('vi-VN') + 'đ', cur = M.months.find(x => x.m === S.mon) || M.months.at(-1), lab = m => `${+m.slice(5)}/${m.slice(2, 4)}`, sum = M.owes.reduce((a, x) => a + x.n, 0);
  return frame({ ...D, people: [] }, S, '', panel('Tiền học đã thu mỗi tháng', cols('mon', M.months.map(x => ({ v: x.m, lab: lab(x.m), long: 'Tháng ' + lab(x.m), n: [x.n], tip: `${vnd(x.n)}|Tháng ${lab(x.m)}` })), cur.m, [BLUE], ['đồng']).replace(/<em>\d+<\/em>/g, t => `<em>${(+t.replace(/\D/g, '') / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} triệu</em>`), { cls: 'tall' })
    + panel('Lớp còn phải thu', M.owes.length ? bars('lc', M.owes.map(x => ({ v: x.id, name: x.name, n: x.n, show: vnd(x.n) })), '') : none('Không lớp nào còn nợ học phí.'), { cls: 'tall' }), `<p class="mu">Tháng ${lab(cur.m)}</p><p class="cbig" style="font-size:34px">${vnd(cur.n)}<span>đã thu</span></p>${cur.by.length ? `<h4>Theo lớp</h4>${bars('lc', cur.by.map(x => ({ v: '', name: x.name, n: x.n, show: vnd(x.n) })), '')}` : '<p>Tháng này chưa thu khoản nào.</p>'}<p>Còn phải thu tất cả ${vnd(sum)}${M.late ? `, trong đó ${M.late} khoản quá hạn` : ''}.</p><div class="cac">${act('/andsat/admin/fees', 'Mở Thu, chi', 1)}${act('/andsat/admin/uu-dai', 'Học phí và ưu đãi')}</div>`);
}

const VIEW = { err, skill, score, study, work, money };
const blank = () => ({ who: '', cls: '', st: 'open', s: '', c: '', d: '', src: '', wk: '', p: '', sk: '', by: '', part: 't', test: '', bd: '', day: '', mon: '', f: '' });
const html = (v, D, S) => `<div class="bdv${S && S.up ? ' up' : ''}" data-view="${v}">${VIEW[v](D, { ...blank(), ...S })}</div>`;
/* what a tap does. fx: {redo(ids), go(view, key, value)} */
const SHEET = [...DIMS.filter(k => k !== 'st'), 'sk', 'test', 'bd', 'day', 'pday', 'mon', 'f', 'hwp'], narrow = () => root.innerWidth < 1024;
function act1(D, S, k, v, fx) {
  /* on a phone the report slides up over the charts; on a computer it is always beside them */
  if (k === 'up') { S.up = ''; return; }
  const r = act2(D, S, k, v, fx); S.up = r !== false && narrow() && SHEET.includes(k) && (S[k] !== '' || k === 'pday' || k === 'hwp') ? 1 : ''; return r;
}
function act2(D, S, k, v, fx) {
  if (k === 'redo') { fx.redo(hit(mistakesIn(D, S), S).filter(x => x.st < 2).sort((a, b) => b.st - a.st || (a.u < b.u ? -1 : 1)).slice(0, 20).map(x => x.i)); return false; }
  if (k === 'go') { const [w, key, val] = v.split(' '); fx.go(w, { ...(w === 'err' ? { s: '', c: '', d: '', src: '', wk: '', p: '', st: 'open' } : {}), [key]: val, who: S.who, cls: S.cls }); return false; }
  if (k === 'all') { DIMS.forEach(d => { if (d !== 'st') S[d] = ''; }); return; }
  if (k === 'lc' || k === 'wk1') return false;
  if (k === 'pday') { S.day = v.split(' ')[1]; return; } if (k === 'hwp') { S.f = 't:' + v.split(' ')[1]; return; } if (k === 'pd') { S.who = v.split(' ')[0]; return; }
  if (k === 'cls') { S.cls = v; S.who = ''; S.p = ''; S.f = ''; return; } if (k === 'who') { S.who = v; S.p = ''; if (!/^[tw]:/.test(S.f || '')) S.f = ''; S.test = ''; return; }
  if (k === 'part') { S.part = v; S.bd = ''; return; }
  const always = ['st', 'sk', 'by', 'test', 'day', 'mon'].includes(k); S[k] = !always && String(S[k]) === v ? '' : v;
}
function mount(el, view, D, S, fx, after) { const st = { ...blank(), ...S }; return K.mount(el, st, s => html(view, D, s), (s, k, v) => act1(D, s, k, v, fx), after && (s => after(s, hit(mistakesIn(D, s), s)))); }

/* one student's saved progress in the shape above */
function person(o) {
  const day = t => new Date(+t + 7 * 3600e3).toISOString().slice(0, 10), e = Object.entries(o.err || {}).flatMap(([i, x]) => { const q = o.q(i); return q ? [{ i, s: q.skill, d: q.d, c: typeof x.cause === 'number' ? x.cause : -1, t: day(x.t || 0), u: day(x.u || x.t || 0), st: x.done ? 2 : x.due <= o.today ? 1 : 0, b: x.back || 0, src: x.src || '' }] : []; });
  return { id: o.id || '', n: o.n || '', href: o.href || '', cls: o.cls || [], goal: o.goal || 0, days: o.days || {}, sk: o.sk || {}, res: o.res || [], err: e, hw: o.hw || [], att: o.att || [], learn: o.learn || { n: [0, 0, 0, 0], l: [] } };
}
const api = { html, mount, person, blank, srcOf };
if (typeof module !== 'undefined') module.exports = api; else root.Board = api;
})(typeof window !== 'undefined' ? window : globalThis);
