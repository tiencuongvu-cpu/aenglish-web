import { createRequire } from "module";
const require = createRequire("/opt/node-tools/node_modules/");
const { chromium } = require("playwright");
import fs from "fs";
const BASE = "http://localhost:3100";
const OUT = "/tmp/crawl/site";
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT + "/assets/static/css", { recursive: true });
const ADMIN = "d0000000-0000-4000-8000-000000000001", PENDING = "d0000000-0000-4000-8000-000000000003", STUDENT = "d1000000-0000-4000-8000-000000000001";
const roleFor = (p) => p.startsWith("/student") ? STUDENT : (p.startsWith("/teacher") || p.startsWith("/admin")) ? ADMIN : p.startsWith("/pending") ? PENDING : null;
const nameFor = (p) => p === "/" ? "home" : p.slice(1).replace(/\/$/, "").replace(/\//g, "__");
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
const ctxs = {};
async function ctxFor(uid) {
  const k = uid ?? "guest";
  if (!ctxs[k]) {
    ctxs[k] = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    if (uid) await ctxs[k].addCookies([{ name: "an_demo_user", value: uid, url: BASE }]);
  }
  return ctxs[k];
}
const seeds = ["/", "/play", "/student", "/teacher", "/teacher/posts", "/admin", "/admin/posts", "/admin/posts/new", "/admin/site", "/admin/people", "/admin/classes", "/admin/game", "/admin/messages", "/pending", "/this-page-does-not-exist"];
const queue = [...seeds], seen = new Set(queue), pages = {};
const skip = (p) => p.startsWith("/api") || p.startsWith("/auth") || p.startsWith("/_next") || /\.(svg|png|xml|txt|ico)$/.test(p) || p.startsWith("/opengraph");
while (queue.length && Object.keys(pages).length < 400) {
  const path = queue.shift();
  const ctx = await ctxFor(roleFor(path));
  const page = await ctx.newPage();
  const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
  const finalPath = new URL(page.url()).pathname;
  if (finalPath !== path && path !== "/this-page-does-not-exist") { console.log("redirect", path, "->", finalPath); await page.close(); continue; }
  await page.waitForTimeout(300);
  const links = await page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")));
  for (const h of links) {
    if (!h || !h.startsWith("/") || h.startsWith("//")) continue;
    const p = h.split("#")[0].split("?")[0].replace(/(.)\/$/, "$1");
    if (!seen.has(p) && !skip(p)) { seen.add(p); queue.push(p); }
  }
  const html = await page.evaluate((path) => {
    document.querySelectorAll("script, link[rel=preload], link[rel=modulepreload], next-route-announcer, nextjs-portal, dialog.pig-window, button[aria-label='Play Pig Talk, a speaking game']").forEach((e) => e.remove());
    if (path === "/play") {
      const g = document.querySelector('textarea[aria-label="Your answer"]')?.closest(".card-pop");
      if (g) g.innerHTML = '<div id="pig-page"><p class="p-10 text-center text-mute">Opening the pig pen…</p></div>';
    }
    [...document.querySelectorAll("div,p")].filter((e) => e.children.length < 3 && /^Demo mode: sample data only/.test(e.textContent.trim())).slice(-1).forEach((e) => e.remove());
    document.querySelectorAll("[hidden]").forEach((e) => { if (/^S:/.test(e.id)) e.remove(); });
    return "<!DOCTYPE html>" + document.documentElement.outerHTML;
  }, path);
  pages[path] = html;
  console.log(res?.status(), path, (html.length / 1024).toFixed(0) + "KB");
  await page.close();
}
await browser.close();
const names = Object.keys(pages).map(nameFor);
const css = new Set();
const mapHref = (h) => {
  if (!h.startsWith("/") || h.startsWith("//")) return h;
  if (h.startsWith("/_next/")) { if (h.endsWith(".css")) css.add(h); return "assets/" + h.slice(7); }
  if (h.startsWith("/icon.svg")) return "icon.svg";
  const [pq, hash] = h.split("#");
  const p = pq.split("?")[0].replace(/(.)\/$/, "$1");
  const n = nameFor(p);
  return (names.includes(n) ? n + ".html" : "not-in-preview.html") + (hash ? "#" + hash : "");
};
const banner = `<div id="preview-note" style="position:relative;z-index:60;background:#17152b;color:#fff;font:600 13px/1.4 system-ui,sans-serif;padding:7px 14px;text-align:center">Preview of the An English website with sample data. Pig Talk works here (built-in coach). Forms and admin buttons do not save here. Look around as: <a href="home.html" style="color:#facc15">Visitor</a> · <a href="student.html" style="color:#facc15">Student</a> · <a href="teacher.html" style="color:#facc15">Teacher</a> · <a href="admin.html" style="color:#facc15">Admin</a></div>`;
const toast = `<script>document.addEventListener("submit",function(e){e.preventDefault();var t=document.getElementById("pv-toast");if(!t){t=document.createElement("div");t.id="pv-toast";t.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;background:#17152b;color:#fff;padding:10px 16px;border-radius:12px;font:600 14px system-ui,sans-serif;box-shadow:4px 4px 0 #f59e0b";document.body.appendChild(t)}t.textContent="Saving is turned off in this preview. On the real website this works.";clearTimeout(t._h);t._h=setTimeout(function(){t.remove()},3200)},true);</script>`;
for (const [path, html0] of Object.entries(pages)) {
  let html = html0.replace(/(href|src|action|formaction)="(\/[^"]*)"/g, (m, a, h) => (a === "action" || a === "formaction") ? `${a}="#"` : `${a}="${mapHref(h)}"`);
  html = html.replace(/url\((\/_next\/[^)]*)\)/g, (m, u) => `url(assets/${u.slice(7)})`);
  const showBtn = !["/admin", "/teacher", "/play", "/login", "/join", "/teach", "/pending", "/student"].some((p) => path.startsWith(p));
  html = html.replace(/<body([^>]*)>/, `<body$1>${banner}`);
  html = html.replace("</body>", `${toast}<script>window.__route=${JSON.stringify(path)};window.__pages=${JSON.stringify(names)};window.__pigButton=${showBtn}</script><script src="pig.js"></script></body>`);
  fs.writeFileSync(`${OUT}/${nameFor(path)}.html`, html);
}
for (const c of css) {
  let s = fs.readFileSync("/home/claude/work/anenglish-web/.next" + c.slice(6), "utf8");
  s = s.replace(/url\(\/_next\/static\/media\//g, "url(../media/");
  fs.writeFileSync(OUT + "/assets/" + c.slice(7), s);
}
fs.cpSync("/home/claude/work/anenglish-web/.next/static/media", OUT + "/assets/static/media", { recursive: true });
fs.copyFileSync("/home/claude/work/anenglish-web/src/app/icon.svg", OUT + "/icon.svg");
fs.copyFileSync("/tmp/bundler/out/pig.js", OUT + "/pig.js");
fs.copyFileSync(OUT + "/this-page-does-not-exist.html", OUT + "/not-in-preview.html");
fs.writeFileSync(OUT + "/index.html", `<!doctype html><title>An English Preview</title><style>body{background:#fbf7ef;color:#17152b;font:16px/1.5 system-ui,sans-serif;display:grid;place-items:center;min-height:90vh;padding:16px}a{color:#4433f0;font-weight:700}</style><p>Opening the An English preview… <a href="home.html">Open the home page</a></p><script>location.replace('home.html')</script>`);
console.log("pages", names.length, "css", [...css]);
