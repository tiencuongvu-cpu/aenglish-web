export const dynamic = "force-static";

/**
 * The opening screen of the installed apps (iPhone, iPad, Mac, Android, Windows). An iPhone shows plain white until
 * the first page answers, so while the server was busy the app looked dead (Vu, 2 Jan 2027). This page has the logo
 * and no files of its own; public/app-start-sw.js keeps it on the device, so it appears at once, also without internet.
 * It then opens the dashboard remembered by /start/go, or asks /start/go the first time.
 * After any change here, raise V in public/app-start-sw.js.
 */
const PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Aenglish</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex"><meta name="theme-color" content="#ffffff">
<link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/apple-icon.png"><meta name="apple-mobile-web-app-title" content="Aenglish">
<noscript><meta http-equiv="refresh" content="0;url=/start/go"></noscript>
<style>
html,body{height:100%;margin:0;background:#fff;color:#121117;font:600 17px/1.5 system-ui,-apple-system,sans-serif}
body{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;box-sizing:border-box;text-align:center}
svg{width:88px;height:88px}p{margin:0;max-width:20rem}
.bar{width:120px;height:5px;border-radius:5px;background:#ececf1;overflow:hidden}.bar i{display:block;width:40%;height:100%;border-radius:5px;background:#121117;animation:go 1.1s ease-in-out infinite alternate}
@keyframes go{to{transform:translateX(150%)}}@media (prefers-reduced-motion:reduce){.bar i{animation:none;width:100%}}
button{font:inherit;font-weight:700;min-height:48px;padding:0 24px;border:2px solid #121117;border-radius:12px;background:#ffc83d;color:#121117}[hidden]{display:none}
</style></head><body>
<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 40 40"><rect x="1" y="1" width="38" height="38" rx="11" fill="#121117"/><path d="M8.6 31 16.4 9.5h5.1L29.3 31h-5.2l-1.7-5H15.5l-1.7 5H8.6Zm8.3-9.1h4.1l-2-6.3-2.1 6.3Z" fill="#fff"/></svg>
<div class="bar" id="bar"><i></i></div><p id="say" role="status">Opening Aenglish…</p><button id="again" type="button" hidden>Try again</button>
<script>
(function () {
  var $ = function (id) { return document.getElementById(id); }, timer;
  function show(text, again) { $("say").textContent = text; $("bar").hidden = again && !navigator.onLine; $("again").hidden = !again; }
  function open() {
    clearTimeout(timer);
    if (!navigator.onLine) return show("You are offline. Connect to the internet and Aenglish will open.", true);
    show("Opening Aenglish…", false);
    var m = /(?:^|; )app_home=(student|teacher|admin)(?:;|$)/.exec(document.cookie);
    location.replace(m ? "/" + m[1] : "/start/go");
    timer = setTimeout(function () { show("This is taking longer than usual. Please wait a little, or try again.", true); }, 10000);
  }
  $("again").onclick = open;
  addEventListener("online", open);
  addEventListener("pageshow", function (e) { if (e.persisted) open(); });
  setTimeout(open, 60); // first let the phone draw this screen, then leave
})();
</script></body></html>`;

export function GET() {
  return new Response(PAGE, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
