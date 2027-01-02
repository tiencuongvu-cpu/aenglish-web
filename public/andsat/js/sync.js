/* ADSAT accounts: saves progress to the Aenglish account and sends finished sets to the teacher.
   Works only where the site has /api/andsat. On a plain static host, or when nobody is signed in, ADSAT keeps saving on the device as before. */
(function (root) {
'use strict';
const E = root.Eng, API = '/api/andsat', UID = 'andsat.uid', OUT = 'andsat.out';
const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } } };
const signed = () => /(?:^|;\s*)(sb-[^=]*auth-token|an_demo_hint)/.test(document.cookie);
const Sync = { user: null, tasks: [], comments: [], on: false, state: '', signed };
let timer = 0, busy = false, again = false, ready = false;
const call = (path, o) => fetch(API + path, { credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, ...o });
const box = () => 'andsat.v1.' + Sync.user.id, outKey = () => OUT + '.' + Sync.user.id;
const outbox = () => { try { return JSON.parse(ls.get(outKey()) || '[]'); } catch (e) { return []; } };
const examOpen = () => !document.getElementById('exam').hidden;

async function push() {
  if (!Sync.on) return; if (busy) { again = true; return; } busy = true; clearTimeout(timer); timer = 0;
  try {
    for (const R of outbox()) { const r = await call('/result', { method: 'POST', body: JSON.stringify(R) }); if (r.ok || r.status === 400) { const v = r.ok ? await r.json() : {}; ls.set(outKey(), JSON.stringify(outbox().filter(x => x.id !== R.id))); if (v.handedIn) { const t = Sync.tasks.find(x => x.id === R.task); if (t) t.done = v.score; root.App.toast('Đã nộp bài cho thầy cô'); } } else if (r.status === 401) { Sync.on = false; Sync.state = 'out'; } }
    const r = await call('', { method: 'PUT', body: JSON.stringify({ data: E.D }) });
    if (r.status === 401) { Sync.on = false; Sync.state = 'out'; } else if (!r.ok) throw new Error(r.status);
    else { const v = await r.json(); Sync.state = 'ok'; if (v.data && !examOpen() && !again) E.raw = E.merge(v.data, E.D); }
  } catch (e) { Sync.state = 'err'; later(60000); }
  busy = false; if (again) { again = false; later(2000); } paint();
}
/* the earliest wish wins: saving happens every few seconds during a set, so a later wish must not push the sending back */
let dueAt = 0; const later = ms => { if (!Sync.on) return; const t = Date.now() + ms; if (timer && dueAt <= t) return; clearTimeout(timer); dueAt = t; timer = setTimeout(push, ms); };
const paint = () => { const b = document.getElementById('acc'), h = Sync.button(); if (b && h !== painted) b.outerHTML = h; };

/* The account corner, always in the header (Vu, 2 Jan 2027): sign in and sign up for visitors; for someone signed in, their own pages, another account, sign out. */
let painted = '';
Sync.button = () => {
  const u = Sync.user; if (!u) return painted = Sync.api === false ? '<span id="acc" hidden></span>' : '<span class="acc" id="acc"><a class="btn s" href="/andsat/login">Đăng nhập</a><a class="btn s y" href="/andsat/join">Đăng ký</a></span>';
  const esc = root.Exam.esc, out = Sync.state === 'out', bad = out || Sync.state === 'err', name = u.name.trim() || 'Tài khoản';
  const own = { admin: 'Vào trang quản trị', teacher: 'Vào lớp của tôi' }[u.role] || 'Vào trang của tôi';
  return painted = `<span class="acc" id="acc"><button class="btn s" type="button" id="accb" aria-expanded="false" aria-controls="accm"><span class="an">${esc(name.split(/\s+/).pop())}</span>${bad ? ' <b>!</b>' : ''}<i aria-hidden="true"></i></button><span class="am" id="accm" hidden><span class="aw"><b>${esc(name)}</b>${{ admin: 'Quản trị', teacher: 'Giáo viên' }[u.role] || 'Học sinh'}${bad ? `<em>${out ? 'Hãy đăng nhập lại để lưu bài' : 'Chưa lưu được, máy sẽ thử lại'}</em>` : ''}</span><a class="go" href="${out ? '/andsat/login' : '/andsat/app'}">${out ? 'Đăng nhập lại' : own}</a>${out ? '' : '<a href="/andsat/tai-khoan">Tài khoản và mật khẩu</a>'}<a href="/andsat/login?khac=1">Đăng nhập tài khoản khác</a><a href="/andsat/join?khac=1">Đăng ký tài khoản mới</a>${out ? '' : '<button type="button" id="acco">Đăng xuất</button>'}</span></span>`;
};
const menu = on => { const b = document.getElementById('accb'), m = document.getElementById('accm'); if (!b || m.hidden !== on) return; m.hidden = !on; b.setAttribute('aria-expanded', on); };
document.addEventListener('click', e => {
  if (e.target.closest('#accb')) { const on = document.getElementById('accm').hidden; menu(on); if (on) { const n = document.getElementById('nav'); if (n.classList.contains('on')) document.querySelector('.mb').click(); } return; }
  const o = e.target.closest('#acco'); if (o) { o.disabled = true; o.textContent = 'Đang đăng xuất…'; leave().catch(() => { o.disabled = false; o.textContent = 'Đăng xuất'; root.App.toast('Chưa đăng xuất được. Kiểm tra mạng rồi thử lại.'); }); return; }
  if (!e.target.closest('#accm')) menu(false);
});
document.addEventListener('keydown', e => { const m = document.getElementById('accm'); if (e.key === 'Escape' && m && !m.hidden) { menu(false); document.getElementById('accb').focus(); } });
document.addEventListener('focusin', e => { if (!e.target.closest('#acc')) menu(false); });
/* send what is not saved yet, then end the session; work that could not be sent stays on this device under its own account */
async function leave() {
  await Promise.race([push(), new Promise(k => setTimeout(k, 4000))]);
  const r = await call('/sign-out', { method: 'POST' }); if (!r.ok) throw new Error(r.status);
  Sync.on = false; ls.set(UID, null); location.replace('/andsat/index.html');
}
/* called by the exam room when a set or test ends */
Sync.result = R => { if (!Sync.on) { if (Sync.wait) Sync.wait.then(() => Sync.on && Sync.result(R)); return; } ls.set(outKey(), JSON.stringify([...outbox(), R].slice(-30))); later(50); };
Sync.flush = push;
Sync.known = () => signed() ? ls.get(UID) : '';
Sync.init = () => (Sync.wait = init().finally(() => { Sync.wait = null; }));
const init = async () => {
  if (!signed()) { ls.set(UID, null); E.useKey('andsat.v1'); return; }
  const known = ls.get(UID); if (known) { E.useKey('andsat.v1.' + known); }
  let v = null; try { const c = new AbortController(), t = setTimeout(() => c.abort(), 6000), r = await call('', { signal: c.signal }); clearTimeout(t); if (r.status === 404) Sync.api = false; else if (r.ok) v = await r.json(); else throw new Error(r.status); } catch (e) { if (known) { Sync.user = { id: known, name: E.D.name || '', role: 'student' }; Sync.state = 'err'; Sync.on = true; later(30000); hook(); } return; }
  if (!v || !v.user) { ls.set(UID, null); E.useKey('andsat.v1'); return; }
  Sync.user = v.user; Sync.tasks = v.tasks || []; Sync.comments = v.comments || []; Sync.on = true; ls.set(UID, v.user.id);
  /* work done on this device before the first sign-in moves into the account once */
  const guest = E.useKey('andsat.v1'), had = ['att', 'voc', 'wk', 'read', 'vid'].some(k => Object.keys(guest[k]).length); const mine = E.useKey(box());
  let all = v.data ? E.merge(mine, v.data) : mine; const move = had && !v.data && v.user.role === 'student'; if (move) { all = E.merge(all, guest); sendAll(guest); }
  if (!all.name) all.name = v.user.name; E.raw = all; if (move) { if (E.ok) E.drop('andsat.v1'); later(100); } if (outbox().length) later(500); else if (!move && JSON.stringify(all) !== JSON.stringify(v.data) && Object.keys(all.days).length) later(3000); /* work this device saved but never sent */ Sync.state = 'ok'; hook(); if (had && !move && v.user.role === 'student') offer(guest); if (examOpen()) root.Exam.hold();
};
/* finished sets done signed out go to the server too, so the teacher sees them; it marks them again and never keeps one twice */
const sendAll = g => { const L = (g.tests || []).filter(t => t.mods).slice(-20); if (L.length) ls.set(outKey(), JSON.stringify([...outbox(), ...L].slice(-30))); };
/* Work done signed out on a device whose account already has progress: it may be a brother's or sister's, so ask. "No" leaves it where it is and asks again only if more is done. */
const NO = 'andsat.guest.no';
function offer(g) {
  const n = Object.keys(g.att).length, sig = [n, ...['voc', 'wk', 'read', 'vid'].map(k => Object.keys(g[k]).length), (g.tests || []).length, Sync.user.id].join('.'); if (ls.get(NO) === sig) return;
  const d = document.createElement('section'); d.className = 'gst'; d.setAttribute('aria-label', 'Bài làm lúc chưa đăng nhập');
  d.innerHTML = `<p><b>Máy này có bài làm lúc chưa đăng nhập${n ? `, ${n} câu` : ''}.</b> Nếu là bài của bạn, hãy đưa vào tài khoản ${root.Exam.esc(Sync.user.name)} để được lưu và báo cáo.</p><p class="row"><button class="btn s y" data-g="1">Đưa vào tài khoản</button><button class="btn s" data-g="0">Không phải của tôi</button></p>`;
  d.onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; d.remove(); if (b.dataset.g === '0') return ls.set(NO, sig); E.raw = E.merge(E.D, g); sendAll(g); if (E.ok) E.drop('andsat.v1'); later(50); root.App.toast('Đã đưa bài vào tài khoản'); if (root.App.redraw) root.App.redraw(); };
  document.getElementById('main').before(d);
}
function hook() { if (ready) return; ready = true; E.onsave = () => later(10000); document.addEventListener('visibilitychange', () => { if (document.hidden && timer) push(); }); addEventListener('online', () => later(500)); }
/* one marked result, for the student, their teacher or the admin */
Sync.get = async id => { const r = await call('/result?id=' + encodeURIComponent(id)); if (!r.ok) throw new Error(r.status); return r.json(); };
/* The question bank, books and PDFs: the server sends each account only what it may open (src/lib/andsat/access.ts). */
root.AdsatFile = p => '/api/andsat/file?p=' + p;
/* level: free (visitor), waiting (not approved yet), member, staff; no answer from our server = open, as on a plain static host */
const A = root.Access = { level: 'staff', courses: ['S15', 'S16'], member: () => A.level === 'member' || A.level === 'staff', staff: () => A.level === 'staff', course: c => A.courses.includes(c),
  read: r => { const l = r.headers.get('X-Adsat'); if (!l) return; A.level = l; A.courses = (r.headers.get('X-Adsat-Courses') || '').split(',').filter(Boolean); if (!A.member() && root.caches) caches.keys().then(k => k.forEach(n => n.startsWith('adsat-') && caches.open(n).then(c => c.keys().then(q => q.forEach(x => /file\?p=(bank\/|books\/(?!index))/.test(x.url) && c.delete(x)))))).catch(() => {}); } };
/* ---------- the question bank ----------
   bank.json is a light list (code, skill, level of every question), enough to draw every page. The questions themselves come in
   parts (Eng.partOf), only when a page or a test needs them, and stay on the device: each part's address carries its version. */
let IV = {}; const got = {}, IXC = 'adsat-list', ixKey = () => '/andsat/list?u=' + (Sync.known() || '');
const Bank = root.Bank = {
  sig: () => A.level + A.courses.join(), at: '',
  use(x) { A.read(x.r); IV = x.ix.v; Object.keys(got).forEach(k => delete got[k]); Bank.at = Bank.sig();
    E.setRW(x.ix.q.map(([id, skill, d, v, type, lock]) => { const q = { id, sec: root.Content.SKILLS[skill][0], skill, d }; if (v) q.v = v; if (type) q.type = type; if (lock) q.lock = 1; return q; })); },
  /* the list as this device saw it last time: pages open at once, the newest list is checked behind them */
  async saved() { const k = ixKey(); if (!root.caches || (signed() && !Sync.known())) return null; const r = await (await caches.open(IXC)).match(k); return r ? { r, ix: await r.json() } : null; },
  async fresh() { const r = await fetch(root.AdsatFile('bank.json')); if (!r.ok) throw new Error(r.status); const c = r.clone(); return { r, ix: await r.json(), keep: () => root.caches && caches.open(IXC).then(async s => { const k = ixKey(); for (const q of await s.keys()) if (!q.url.endsWith(k)) await s.delete(q); await s.put(k, c); }).catch(() => {}) }; },
  part(p) { return got[p] && got[p].p || (got[p] = { p: fetch(root.AdsatFile(`bank/${p}.json`) + '&v=' + IV[p]).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(a => { E.fill(a); if (got[p]) got[p].ok = 1; }).catch(e => { delete got[p]; throw e; }) }).p; },
  /* null when every one of these questions is here already, else a promise */
  need(ids, more = []) { const s = new Set(more); ids.forEach(id => { const q = id[0] === 'r' && E.get(id); if (q) s.add(E.partOf(q)); }); const w = [...s].filter(p => IV[p] && !(got[p] && got[p].ok)); return w.length ? Promise.all(w.map(Bank.part)) : null; },
  /* practice questions come down quietly after the page is up, so the next tap does not wait; mock tests only when opened (a few whose questions are lesson examples come too) */
  async warm() { if (navigator.connection && navigator.connection.saveData) return; const ex = new Set(Object.values(root.Content.LESSONS).flatMap(l => l.ex).map(id => id[0] === 'r' && E.get(id)).filter(Boolean).map(E.partOf)); for (const p of Object.keys(IV).filter(p => ex.has(p) || !/^t\d/.test(p))) { await new Promise(k => setTimeout(k, 250)); try { await Bank.part(p); } catch (e) { return; } } }
};
root.Sync = Sync;
})(window);
