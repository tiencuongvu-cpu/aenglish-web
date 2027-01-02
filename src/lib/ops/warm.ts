import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** People meet these first after an update; everything else follows. */
const FIRST = [/^\/andsat\/(login|app|\(app\)\/(student|teacher|admin)\/page)/, /^\/api\/andsat/, /^\/andsat\//, /^\/(page|login|student|teacher|admin)\b/];
const rank = (k: string) => { const i = FIRST.findIndex((r) => r.test(k)); return i < 0 ? FIRST.length : i; };

/**
 * After each update the server starts again with none of the pages' code in memory. Next.js can load all of it before the
 * first answer (preloadEntriesOnStart), but then everybody waits about 5 s. Here the server answers straight away and the
 * code is read page by page with pauses, so a visitor is never behind more than one page's worth. A page somebody opens
 * before its turn simply loads then. Any problem here is ignored: it only saves time.
 */
export async function warmPages() {
  if (process.env.NODE_ENV !== "production") return;
  try {
    const dir = path.join(process.cwd(), ".next/server"), list = path.join(dir, "app-paths-manifest.json");
    if (!existsSync(list)) return;
    const load = process.getBuiltinModule("node:module").createRequire(list);
    const pages = Object.entries(JSON.parse(readFileSync(list, "utf8")) as Record<string, string>).sort((a, b) => rank(a[0]) - rank(b[0]));
    await sleep(1500);
    let first = true;
    for (const [, file] of pages) {
      const t = Date.now();
      try { load(path.join(dir, file)); } catch { /* the page shows its own error when it is opened */ }
      // Rest at least twice as long as the work took, so visitors always come first.
      await sleep(Math.max(60, (Date.now() - t) * 2));
      // The very first request also starts the middleware and the page renderer (about 1 s): ask for one plain page ourselves.
      if (first) { first = false; await fetch(`${/^\d+$/.test(process.env.PORT ?? "") ? `http://127.0.0.1:${process.env.PORT}` : process.env.NEXT_PUBLIC_SITE_URL || "https://aenglish.online"}/andsat/login`, { cache: "no-store", signal: AbortSignal.timeout(15_000) }).then((r) => r.text()).catch(() => ""); }
    }
  } catch { /* nothing to warm */ }
}
