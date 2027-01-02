/* The weeks of a course, as five days of work with ticks. Week data: C.COURSE15 and C.COURSE in content.js.
   Ticks live in E.D.wk: "a0" = the whole week 1 of Basic ("0" for Intensive, "n0" for the foundation stage), "a0.r" = one part of it. Sets and tests tick themselves. */
(function (root) {
'use strict';
const E = root.Eng, C = root.Content, W = {}, PASS = .8;
const BK = { np: 'Ngữ pháp', rw: 'Reading & Writing', tv: 'Từ vựng', math: 'Math', x: 'Intensive 1600', bt: 'Bài tập R&W', bm: 'Bài tập Math' };
/* id 10 = the free foundation stage, 15 = Basic, 16 = Intensive */
const plan = id => ({ 10: C.COURSE10, 15: C.COURSE15, 16: C.COURSE })[id].weeks, pre = id => ({ 10: 'n', 15: 'a', 16: '' })[id], size = id => +id === 15 ? 15 : 10;
const two = n => String(n).padStart(2, '0');
const books = s => s.split(' ').map(x => { const [b, n] = x.split(':'); return `<span class="wkb"><b>${BK[b]}, chương</b>${n.split(',').map(c => `<a href="#sach-${b}-${two(c)}" aria-label="${BK[b]}, chương ${c}">${c}</a>`).join('')}</span>`; }).join('');
const lessons = L => L.map(s => `<a class="wkl" href="#bai-${s.toLowerCase()}">${C.SKILLS[s][2]}</a>`).join('');
/* the last time a set of this week was finished */
const lastOf = (k, p) => E.D.tests.filter(t => t.key === `WK:${k}:${p}`).pop();
const sum = t => t.mods.reduce((a, m) => [a[0] + m.n, a[1] + m.qs.length], [0, 0]);
const parts = w => ['a', 'r', 'b', 'm', ...(w.rev ? ['o'] : []), ...(w.voc ? ['v'] : []), 'e', w.mock ? 't' : 'c'];
/* finished sets and tests become ticks: results are kept only for the last 60, ticks stay */
function sync(id) {
  const D = E.D, P = pre(id); let ch = false; const on = k => { if (!D.wk[k]) { D.wk[k] = true; ch = true; } };
  D.tests.forEach(t => { const m = /^WK:([an]?)(\d+):([rmoc])$/.exec(t.key || ''); if (!m || m[1] !== P) return; const [ok, n] = sum(t); if (m[3] === 'c' ? ok / n >= PASS : n >= 8) on(`${P}${m[2]}.${m[3]}`); });
  plan(id).forEach((w, i) => { const k = P + i; if (w.mock) { const [a, b] = w.mock.split(':'); if (D.tests.some(t => t.kind === a && String(t.key) === b)) on(k + '.t'); } if (!D.wk[k] && parts(w).every(p => D.wk[`${k}.${p}`])) on(k); });
  if (ch) E.save();
}
const box = (k, t) => `<label class="wkt"><input type="checkbox" data-wk="${k}" ${E.D.wk[k] ? 'checked' : ''}><span>${t}</span></label>`;
const auto = (k, t) => `<span class="wkt${E.D.wk[k] ? ' on' : ''}"><i aria-hidden="true">${E.D.wk[k] ? '✓' : ''}</i><span>${t}${E.D.wk[k] ? '<span class="vh"> (đã xong)</span>' : ''}</span></span>`;
const btn = (o, i, p, t, y) => `<button class="btn s${y ? ' y' : ''}" data-do="wk" data-c="${o.id}" data-i="${i}" data-p="${p}">${t}</button>`;
const names = L => L.map(s => C.SKILLS[s][2]).join(', ');
function last(k, p) {
  const t = lastOf(k, p); if (!t) return ''; const [ok, n] = sum(t); if (p !== 'c') return `<p class="mu sm">Lần gần nhất đúng ${ok} trên ${n} câu.</p>`;
  const bad = Object.entries(t.sk || {}).filter(([, v]) => v[0] < v[1]).map(([s]) => s);
  return `<p class="mu sm">Lần gần nhất đúng ${ok} trên ${n} câu. ${ok / n >= PASS ? 'Đạt.' : 'Chưa đạt: xem lại các bài dưới đây, hôm sau kiểm tra lại.'}</p>${ok / n < PASS && bad.length ? `<p class="wkls">${lessons(bad)}</p>` : ''}`;
}
const state = (k, P) => { const n = P.filter(p => E.D.wk[`${k}.${p}`]).length; return E.D.wk[k] ? '<b class="wkok">Đã xong</b>' : n ? `${n}/${P.length} việc` : ''; };
function week(w, i, o, open) {
  const k = o.k + i, h = o.id === 16, n = size(o.id), P = parts(w), [mk, mn] = (w.mock || ':').split(':');
  const day = (d, t, b) => `<li><div class="wkd"><b>Ngày ${d}</b><span>${t}</span></div><div>${b}</div></li>`;
  return `<details class="card wk" id="tuan-${o.id}-${i + 1}" ${open ? 'open' : ''}><summary><h3>${w.t}</h3><span class="mu sm" data-wks="${k}">${state(k, P)}</span><span class="wkg">${w.goal}</span></summary>
<p class="wki">${w.think}</p><ol class="wkw">
${day(1, 'Học đọc viết', `${box(k + '.a', 'Xem bài học và đọc sách')}<p class="wkls">${lessons(w.rw)}</p><p class="wkbs">${books(w.rd)}</p>`)}
${day(2, 'Luyện đọc viết', `${auto(k + '.r', `${n} câu về ${names(w.rw)}`)}<p class="row">${btn(o, i, 'r', 'Làm bộ đọc viết', 1)}</p>${last(k, 'r')}`)}
${day(3, 'Học Toán', `${box(k + '.b', 'Xem bài học và đọc sách')}<p class="wkls">${lessons(w.m)}</p><p class="wkbs">${books(w.md)}</p>`)}
${day(4, 'Luyện Toán', `${auto(k + '.m', `${n} câu về ${names(w.m)}`)}<p class="row">${btn(o, i, 'm', 'Làm bộ Toán', 1)}</p>${last(k, 'm')}${w.rev ? `${auto(k + '.o', `10 câu ôn lại ${names(w.rev)}`)}<p class="row">${btn(o, i, 'o', 'Làm bộ ôn')}</p>${last(k, 'o')}` : ''}`)}
${day(5, 'Chốt tuần', `${box(k + '.e', 'Làm lại các câu tới hạn trong <a href="#so-loi">sổ lỗi</a>')}${w.mock ? `${auto(k + '.t', `${w.task}`)}<p class="row"><button class="btn s y" data-do="${mk}" data-k="${mn}">${mk === 'full' ? 'Mở mock test' : mk === 'rw' ? 'Mở đề Reading and Writing' : 'Mở đề Toán'} ${mn}</button></p>` : `${auto(k + '.c', `Kiểm tra cuối tuần: 12 câu, ${mins} phút, đúng từ ${need} câu là đạt`)}<p class="row">${btn(o, i, 'c', 'Làm bài kiểm tra', 1)}</p>${last(k, 'c')}<p class="mu sm">Việc thêm của tuần: ${w.task}.</p>`}`)}
</ol>${w.voc ? `<div class="wkv">${box(k + '.v', h ? `Ôn từ vựng bài ${w.voc[0]} đến ${w.voc[1]}` : 'Từ vựng, mỗi ngày một bài')}<p class="wkbs"><span class="wkb"><b>Bài</b>${Array.from({ length: w.voc[1] - w.voc[0] + 1 }, (_, j) => w.voc[0] + j).map(u => `<a href="#tu-vung-${u}" aria-label="Từ vựng, bài ${u}">${u}</a>`).join('')}</span></p></div>` : ''}<label class="wkt wka"><input type="checkbox" data-wk="${k}" ${E.D.wk[k] ? 'checked' : ''}><span>Đánh dấu cả tuần đã xong</span></label></details>`;
}
const SEC = 6 * 71 + 6 * 95, mins = Math.round(SEC / 60), need = Math.ceil(12 * PASS);
const head = (a, n) => `<span class="bar"><i style="width:${a / n * 100}%"></i></span><b>${a}/${n} tuần</b>`;
W.weeks = (K, o) => { sync(o.id); const now = Math.max(0, K.weeks.findIndex((w, i) => !E.D.wk[o.k + i])), dn = K.weeks.filter((w, i) => E.D.wk[o.k + i]).length; return `<p class="wkp">${head(dn, K.weeks.length)}</p>${K.weeks.map((w, i) => week(w, i, o, i === now)).join('')}`; };
/* one set of a week, ready to open. p: r reading and writing, m math, o review, c end-of-week check */
W.set = (id, i, p, seed) => {
  const w = plan(id)[i], h = String(id) === '16', k = pre(id) + i, avoid = new Set(Object.keys(E.D.att)), go = (skills, n, diff) => E.pick({ skills, n, diff, seed, avoid }), key = `WK:${k}:${p}`, t = (+id === 10 ? 'Nền tảng, t' : 'T') + w.t.split(':')[0].slice(1), lm = w.lm || w.lv;
  if (p === 'r') return E.practice(`${t}, đọc viết`, go(w.rw, size(id), w.lv), { key });
  if (p === 'm') return E.practice(`${t}, Toán`, go(w.m, size(id), h ? 'X' : lm), { key });
  if (p === 'o') return E.practice(`${t}, ôn Toán`, go(w.rev, 10, lm), { key });
  return E.practice(`${t}, kiểm tra cuối tuần`, [...go(w.rw, 6, w.lv), ...go([...w.m, ...(w.rev || [])], 6, lm)], { key, timed: mins * 60 });
};
/* a tick changes the count beside it; the page itself is not drawn again, so nothing closes or jumps */
document.addEventListener('change', e => { const x = e.target.dataset.wk; if (x === undefined) return; setTimeout(() => {
  const k = x.split('.')[0], id = { a: 15, n: 10 }[k[0]] || 16, w = plan(id)[k.replace(/^[an]/, '')]; sync(id);
  const el = document.querySelector(`[data-wks="${k}"]`), all = document.querySelector(`.wka [data-wk="${k}"]`), top = document.querySelector('.wkp'); if (el) el.innerHTML = state(k, parts(w)); if (all) all.checked = !!E.D.wk[k]; if (top) top.innerHTML = head(plan(id).filter((_, i) => E.D.wk[pre(id) + i]).length, plan(id).length);
}); });
const PAGE = { 10: ['nen-tang', 'Chặng nền tảng'], 15: ['khoa-1450', 'Khóa Basic 1450'], 16: ['khoa-1600', 'Khóa Intensive 1600'] };
const STEP = { a: 'học phần đọc viết', r: 'làm bộ đọc viết', b: 'học phần Toán', m: 'làm bộ Toán', o: 'làm bộ ôn Toán', v: 'học từ vựng', e: 'làm lại câu trong sổ lỗi', t: 'làm đề của tuần', c: 'làm bài kiểm tra cuối tuần' };
const share = t => { const [a, n] = sum(t); return a / n; }, diag = () => E.D.tests.filter(t => t.kind === 'diag').pop();
/* the next thing to do in the course this person follows: their class, else the foundation stage once started or advised */
W.next = () => {
  const A = root.Access; if (!A.member() || A.staff()) return null; const d = diag();
  const id = A.course('S16') ? 16 : A.course('S15') ? 15 : Object.keys(E.D.wk).some(k => k[0] === 'n') || (d && share(d) < .5) ? 10 : 0; if (!id) return null; sync(id);
  const P = pre(id), i = plan(id).findIndex((w, j) => !E.D.wk[P + j]); if (i < 0) return null; const w = plan(id)[i], p = parts(w).find(x => !E.D.wk[`${P}${i}.${x}`]);
  return { href: '#' + PAGE[id][0], name: PAGE[id][1], week: w.t, step: STEP[p] };
};
/* where to start, from the diagnostic: 22 Medium questions, so it can tell "not ready" from "ready", but not 1400 from 1500 */
const CLASS = 'Học cùng lớp thì có thầy cô dạy, giao bài, chấm và theo sát từng tuần.';
W.advice = R => { if (R.total) return R.total < 1000
  ? { t: 'Nên học chặng nền tảng trước', d: 'Điểm ước lượng của bạn dưới 1000. Bốn tuần tự học miễn phí sẽ giúp phần ngữ pháp, từ vựng và tiếng Anh Toán chắc hơn trước khi vào khóa.', href: '#nen-tang', b: 'Mở chặng nền tảng' }
  : R.total < 1450 ? { t: 'Điểm này hợp với khóa Basic 1450', d: `Khóa đi hết 30 kỹ năng trong 12 tuần. ${CLASS}`, href: '#khoa-1450', b: 'Xem khóa Basic 1450' }
  : { t: 'Bạn đã sẵn sàng cho khóa Intensive 1600', d: `Từ mức này, điểm tăng nhờ không mất câu nào ở nhóm khó và cực khó. ${CLASS}`, href: '#khoa-1600', b: 'Xem khóa Intensive 1600' };
  const x = share(R); return x < .5
  ? { t: 'Bắt đầu từ chặng nền tảng', d: 'Bạn đúng chưa tới một nửa số câu mức vừa. Bốn tuần tự học miễn phí sẽ giúp phần ngữ pháp, từ vựng và tiếng Anh Toán chắc trước khi vào khóa.', href: '#nen-tang', b: 'Mở chặng nền tảng' }
  : x < .9 ? { t: 'Bạn hợp với khóa Basic 1450', d: 'Bạn đã có nền. Khóa này đi hết 30 kỹ năng trong 12 tuần. Các kỹ năng sai ở dưới là chỗ cần chú ý nhất.', href: '#khoa-1450', b: 'Xem khóa Basic 1450' }
  : { t: 'Làm một mock test để chọn khóa', d: 'Bạn làm rất tốt các câu mức vừa. Bài này chưa đủ khó để biết bạn đã tới 1450 chưa. Mock test từ 1450 trở lên thì vào Intensive 1600, dưới mức đó thì học Basic 1450.', href: '#thi-thu', b: 'Mở phòng thi thử' }; };
/* the courses laid over the weeks left before the test; null when the first of them does not fit */
W.path = (now, goal, n) => {
  const link = id => `<a href="#${PAGE[id][0]}">${PAGE[id][1]}</a>`, L = []; let at = 1; const add = (id, k, t) => { if (at + k - 1 > n) return false; L.push([`Tuần ${at} đến ${at + k - 1}`, t || `${link(id)}, học theo từng tuần trong khóa.`]); at += k; return true; };
  if (now < 1000) { if (!add(10, 4)) return null; if (!add(15, 12)) { if (at <= n) L.push([`Tuần ${at} đến ${n}`, `Các tuần đầu của ${link(15)}. Chưa đủ thời gian đi hết 12 tuần, nên cân nhắc kỳ thi sau.`]); return L; } }
  else if (now < 1350) { if (!add(15, 12)) return null; } else if (now < 1450) { if (!add(15, 7, `${link(15)}, bắt đầu từ tuần 6. Kỹ năng nào của năm tuần đầu còn yếu thì tự ôn.`)) return null; } else if (!add(16, 8)) return null;
  if (now < 1450 && goal > 1450) add(16, 8, `${link(16)}, khi mock test đã ổn định từ khoảng 1450. Chưa tới thì ôn lại các kỹ năng yếu của khóa Basic.`); if (at <= n) L.push(at === n ? [`Tuần ${n}`, 'Một mock test trên Bluebook đầu tuần. Ba ngày cuối chỉ ôn sổ lỗi.'] : [`Tuần ${at} đến ${n}`, 'Mỗi tuần một mock test, có ít nhất hai đề trên Bluebook. Ba ngày cuối chỉ ôn sổ lỗi.']); return L;
};
/* who still needs the advice: not staff, and not a student whose class already gives the path */
W.guide = () => { const A = root.Access; return !A.staff() && !(A.member() && (A.course('S15') || A.course('S16'))); };
root.Program = W;
})(window);
