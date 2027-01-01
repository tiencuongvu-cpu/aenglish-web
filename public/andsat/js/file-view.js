/* Opens books and files on top of the page when the site runs as an installed app (home screen icon).
   There the phone shows a PDF full screen with no Back button, so the reader was stuck.
   Used by ADSAT (index.html) and by Aenglish (src/app/layout.tsx). In a normal browser tab links work as before. */
(() => {
  const me = document.currentScript.src, LIB = new URL('../vendor/pdfjs/', me).href;
  let vi = document.documentElement.lang === 'vi'; const L = (v, e) => vi ? v : e;
  const app = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || /[?&]fileview=1/.test(location.search);
  const isFile = (a, u) => u.protocol !== 'blob:' && u.origin === location.origin && !/\.apk$/i.test(u.pathname) &&
    (a.hasAttribute('download') || /\.(pdf|docx?|pptx?|xlsx?|csv|zip)$/i.test(u.pathname) || /\/(file|cv|csv|export)(\/|$)/.test(u.pathname) || /^\/downloads\/./.test(u.pathname) || /^\/course\/[^/]+\/book$/.test(u.pathname));
  let box, stop;

  const css = `.fv{position:fixed;inset:0;z-index:2147483000;background:#e9e9ee;color:#121117;display:flex;flex-direction:column;font:600 16px/1.35 "Plus Jakarta Sans",system-ui,sans-serif}
.fv *{box-sizing:border-box}.fv header{display:flex;align-items:center;gap:8px;background:#fff;border-bottom:2px solid #121117;padding:calc(env(safe-area-inset-top) + 8px) max(12px,env(safe-area-inset-right)) 8px max(12px,env(safe-area-inset-left))}
.fv button{font:inherit;font-weight:700;min-height:44px;padding:0 14px;border:2px solid #121117;border-radius:12px;background:#fff;color:#121117;cursor:pointer;white-space:nowrap}.fv button:disabled{opacity:.45}.fv button:focus-visible{outline:3px solid #3b5bff;outline-offset:2px}
.fv .fv-save{background:#ffc83d}.fv-t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}
.fv-b{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:10px 0 90px}.fv-p{position:relative;margin:0 auto 10px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25)}.fv-p canvas{display:block;width:100%;height:100%;border:0;border-radius:0;touch-action:auto!important}.fv-p a{position:absolute}
.fv-m{max-width:26rem;margin:18vh auto 0;padding:0 20px;text-align:center;font-weight:500}.fv-m b{display:block;font-size:20px;margin-bottom:8px}.fv-m progress{width:100%;margin-top:14px}
.fv-f{position:absolute;white-space:nowrap;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 12px);display:flex;gap:6px;align-items:center;background:#fff;border:2px solid #121117;border-radius:16px;padding:5px}.fv-f input{width:4.2em;min-height:44px;font:inherit;text-align:center;border:2px solid #c9c9d2;border-radius:10px}.fv-f[hidden]{display:none}.fv-f button{padding:0;width:44px}`;

  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  function shut() { if (!box) return; stop.abort(); box.remove(); box = null; document.documentElement.style.overflow = ''; }
  function close() { if (history.state && history.state.fv) history.back(); else shut(); }
  addEventListener('popstate', shut);
  addEventListener('keydown', e => { if (box && e.key === 'Escape') close(); });

  async function open(href, given) {
    if (box) return;
    const ctl = stop = new AbortController(), back = document.activeElement;
    if (!document.getElementById('fv-css')) { const s = el('style'); s.id = 'fv-css'; s.textContent = css; document.head.append(s); }
    const v = box = el('div', 'fv'); v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', L('Xem tệp', 'File viewer'));
    const bar = el('header'), bk = el('button', '', '‹ ' + L('Quay lại', 'Back')), ti = el('div', 'fv-t', given || ''), sv = el('button', 'fv-save', L('Lưu', 'Save')), body = el('div', 'fv-b'), foot = el('div', 'fv-f');
    sv.disabled = true; foot.hidden = true; bar.append(bk, ti, sv); v.append(bar, body, foot); document.body.append(v); document.documentElement.style.overflow = 'hidden'; bk.focus();
    history.pushState({ ...history.state, fv: 1 }, ''); bk.onclick = close; ctl.signal.addEventListener('abort', () => back && back.focus && back.focus());
    const note = (h, t) => { const m = el('div', 'fv-m'); m.append(el('b', '', h), t); body.replaceChildren(m); return m; };
    const pg = el('progress'); note(L('Đang mở', 'Opening'), L('Tệp lớn có thể mất vài giây.', 'A large file can take a few seconds.')).append(pg);
    let blob, name;
    if (href instanceof Blob) { blob = href; name = given; } else try {
      const r = await fetch(href, { signal: ctl.signal, credentials: 'same-origin' });
      const type = (r.headers.get('content-type') || '').split(';')[0];
      if (!r.ok || type === 'text/html') { if (r.ok && r.redirected) { shut(); return location.assign(r.url); } throw Error(r.status); }
      const cd = r.headers.get('content-disposition') || '', m = /filename\*=UTF-8''([^;]+)/i.exec(cd) || /filename="?([^";]+)/i.exec(cd);
      name = given || (m ? decodeURIComponent(m[1]) : decodeURIComponent(new URL(r.url || href, location.href).pathname.split('/').pop())) || 'file';
      const all = +r.headers.get('content-length'), rd = r.body.getReader(), parts = []; let got = 0;
      for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; if (all >= got) { pg.max = all; pg.value = got; } }
      blob = new Blob(parts, { type: type || 'application/octet-stream' });
    } catch (e) { if (!ctl.signal.aborted) note(L('Chưa mở được tệp này', "We couldn't open this file"), L('Bạn kiểm tra mạng rồi bấm Quay lại và thử lần nữa.', 'Check your connection, go back and try again.')); return; }
    ti.textContent = name; const file = new File([blob], name, { type: blob.type }); sv.disabled = false;
    sv.onclick = async () => {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch (e) { if (e.name !== 'AbortError') save(); } } else save();
      function save() { const a = el('a'), u = URL.createObjectURL(blob); a.href = u; a.download = name; a.dataset.fv = 'off'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000); }
    };
    const plain = () => note(name, L('Bấm Lưu để cất tệp vào máy hoặc mở bằng ứng dụng khác.', 'Press Save to keep the file on your device or open it in another app.'));
    if (blob.type.startsWith('image/')) { const i = el('img'); i.src = URL.createObjectURL(blob); i.alt = name; i.style.cssText = 'display:block;max-width:100%;margin:auto'; body.replaceChildren(i); return; }
    if (blob.type !== 'application/pdf' && !/\.pdf$/i.test(name)) return plain();
    try {
      const lib = await import(LIB + 'pdf.min.js'); lib.GlobalWorkerOptions.workerSrc = LIB + 'pdf.worker.min.js';
      const doc = await lib.getDocument({ data: await blob.arrayBuffer(), isEvalSupported: false }).promise;
      if (ctl.signal.aborted) return doc.destroy(); ctl.signal.addEventListener('abort', () => doc.destroy());
      await show(doc, body, foot, ctl.signal);
    } catch (e) { if (!ctl.signal.aborted) plain(); }
  }

  /* Draws only the pages near the screen and empties the others: phones have little memory for pictures. */
  async function show(doc, body, foot, signal) {
    const first = (await doc.getPage(1)).getViewport({ scale: 1 }), n = doc.numPages, P = []; let zoom = 1;
    const width = () => Math.floor(Math.min(body.clientWidth - 16, 860) * zoom), size = (d, w, r) => { d.style.width = w + 'px'; d.style.height = Math.round(w * r) + 'px'; };
    const draw = async i => {
      const p = P[i], w = width(); if (p.w === w || p.busy) return; p.busy = true;
      try {
        const page = await doc.getPage(i + 1), v1 = page.getViewport({ scale: 1 }); p.r = v1.height / v1.width; size(p.d, w, p.r);
        const dpr = Math.min(devicePixelRatio || 1, 2.5, 4096 / w), v = page.getViewport({ scale: w / v1.width * dpr }), c = el('canvas'); c.width = v.width; c.height = v.height;
        await page.render({ canvasContext: c.getContext('2d'), viewport: v }).promise;
        const links = (await page.getAnnotations()).filter(a => a.subtype === 'Link' && (a.dest || a.url)).map(a => {
          const [x1, y1, x2, y2] = v1.convertToViewportRectangle(a.rect), l = el('a'); l.style.cssText = `left:${Math.min(x1, x2) / v1.width * 100}%;top:${Math.min(y1, y2) / v1.height * 100}%;width:${Math.abs(x2 - x1) / v1.width * 100}%;height:${Math.abs(y2 - y1) / v1.height * 100}%`;
          if (a.url) { l.href = a.url; l.target = '_blank'; l.rel = 'noopener'; l.setAttribute('aria-label', a.url); }
          else { l.href = '#'; l.setAttribute('aria-label', L('Tới trang', 'Go to page')); l.onclick = async e => { e.preventDefault(); e.stopPropagation(); const d = typeof a.dest === 'string' ? await doc.getDestination(a.dest) : a.dest; if (d) go(typeof d[0] === 'object' ? await doc.getPageIndex(d[0]) : d[0]); }; }
          return l; });
        if (p.near) { p.d.replaceChildren(c, ...links); p.w = w; }
      } catch (e) { /* closed while drawing */ } finally { p.busy = false; if (p.near && p.w !== width() && !signal.aborted) draw(i); }
    };
    const near = new IntersectionObserver(es => es.forEach(e => { const p = P[e.target.i]; p.near = e.isIntersecting; if (p.near) draw(e.target.i); else if (p.w) { const c = p.d.querySelector('canvas'); if (c) c.width = c.height = 0; p.d.replaceChildren(); p.w = 0; } }), { root: body, rootMargin: '120% 0px' });
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) { const d = el('div', 'fv-p'); d.i = i; P.push({ d, r: first.height / first.width, w: 0 }); size(d, width(), P[i].r); frag.append(d); }
    body.replaceChildren(frag); body.scrollTop = 0; P.forEach(p => near.observe(p.d));
    const go = i => { const d = P[Math.max(0, Math.min(n - 1, i))].d; body.scrollTop = d.offsetTop - body.offsetTop - 6; };
    const at = () => { const y = body.scrollTop + body.offsetTop + body.clientHeight / 3; let a = 0, b = n - 1; while (a < b) { const m = (a + b + 1) >> 1; if (P[m].d.offsetTop <= y) a = m; else b = m - 1; } return a; };
    const inp = el('input'), less = el('button', '', '−'), more = el('button', '', '+'); inp.inputMode = 'numeric'; inp.value = 1; inp.setAttribute('aria-label', L('Số trang', 'Page number')); less.setAttribute('aria-label', L('Thu nhỏ', 'Zoom out')); more.setAttribute('aria-label', L('Phóng to', 'Zoom in'));
    foot.replaceChildren(inp, document.createTextNode('/ ' + n), less, more); foot.hidden = false;
    inp.onfocus = () => inp.select(); inp.onchange = () => { const k = parseInt(inp.value, 10); if (k) go(k - 1); inp.blur(); };
    body.addEventListener('scroll', () => { if (document.activeElement !== inp) inp.value = at() + 1; }, { passive: true });
    const resize = z => { const i = at(); zoom = z; P.forEach(p => size(p.d, width(), p.r)); go(i); P.forEach((p, k) => p.near && draw(k)); less.disabled = zoom <= 1; more.disabled = zoom >= 3; };
    less.disabled = true; less.onclick = () => resize(Math.max(1, zoom - .5)); more.onclick = () => resize(Math.min(3, zoom + .5)); let last = body.clientWidth; addEventListener('resize', () => { if (body.clientWidth !== last) { last = body.clientWidth; resize(zoom); } }, { signal });
  }

  /* Capture phase: runs before the page's own link handling. */
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a || a.dataset.fv === 'off' || e.defaultPrevented || !app()) return;
    let u; try { u = new URL(a.href); } catch { return; } if (!isFile(a, u)) return;
    vi = a.closest('[lang]').lang === 'vi'; e.preventDefault(); e.stopPropagation(); open(a.href, a.getAttribute('download'));
  }, true);
  /* For files a page makes itself: openFile(blob, name) is true when the viewer took it. */
  window.openFile = (href, name) => app() ? (open(href, name), true) : false;
})();
