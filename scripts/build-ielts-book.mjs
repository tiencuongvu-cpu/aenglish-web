/**
 * Builds the downloadable book "Academic IELTS Writing & Speaking" as PDF files.
 *
 *   node scripts/build-ielts-book.mjs            (all three volumes)
 *   node scripts/build-ielts-book.mjs writing    (one volume: complete | writing | speaking)
 *
 * How it works: starts `next dev` in demo mode with BOOK_PRINT=1 (which turns on /book-print/[vol]),
 * prints that page with Chromium (Playwright), finds on which page every chapter and unit starts
 * (the PDF's named link destinations, read with Python pypdf), then prints again with the real page
 * numbers in the contents, question finders and index. Needs Playwright + Chromium, poppler-utils
 * (pdftoppm, for the cover thumbnails) and Python with pypdf.
 *
 * Output: private/downloads/*.pdf (served to members only by /downloads/[file]),
 *         public/book/<vol>-cover.png (cover thumbnails) and src/lib/book/manifest.json.
 */
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  ({ chromium } = require(path.join(execFileSync("npm", ["root", "-g"]).toString().trim(), "playwright")));
}

const VOLS = ["complete", "writing", "speaking"];
const wanted = process.argv.slice(2).filter((v) => VOLS.includes(v));
const vols = wanted.length ? wanted : VOLS;
const PORT = 3191;
const BASE = `http://localhost:${PORT}`;
const buildDir = path.join(root, ".book-build");
const outDir = path.join(root, "private", "downloads");
const coverDir = path.join(root, "public", "book");
const FILE = { complete: "aenglish-academic-ielts-writing-speaking.pdf", writing: "aenglish-academic-ielts-writing.pdf", speaking: "aenglish-academic-ielts-speaking.pdf" };
const TITLE = { complete: "Academic IELTS Writing & Speaking", writing: "Academic IELTS Writing", speaking: "Academic IELTS Speaking" };
for (const d of [buildDir, outDir, coverDir]) mkdirSync(d, { recursive: true });

function startServer() {
  const child = spawn("npx", ["next", "dev", "-p", String(PORT)], {
    cwd: root,
    detached: true,
    env: { ...process.env, NEXT_PUBLIC_DEMO_MODE: "1", BOOK_PRINT: "1", NEXT_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  child.stdout.on("data", (d) => process.env.BOOK_DEBUG && process.stdout.write(d));
  child.stderr.on("data", (d) => process.stderr.write(d));
  return child;
}

async function waitFor(url, ms = 180_000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      const r = await fetch(url);
      if (r.status < 500) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 1500));
  }
  throw new Error(`Server did not start: ${url}`);
}

/** Map anchor -> page number, read from the PDF's named destinations (every anchor is a link target). */
const PY = `
import json, sys, pypdf
r = pypdf.PdfReader(sys.argv[1])
out = {k.lstrip("/"): r.get_destination_page_number(v) + 1 for k, v in r.named_destinations.items()}
print(json.dumps({"map": out, "count": len(r.pages)}))
`;
/** Adds bookmarks (from the page's outline JSON), document info and opens with the bookmarks panel. */
const FINISH = `
import json, sys, pypdf
src, outline_file, title, out = sys.argv[1:5]
r = pypdf.PdfReader(src)
w = pypdf.PdfWriter(clone_from=r)
dests = {k.lstrip("/"): r.get_destination_page_number(v) for k, v in r.named_destinations.items()}
def add(items, parent=None):
    for it in items:
        page = dests.get(it["anchor"])
        if page is None:
            continue
        node = w.add_outline_item(it["title"], page, parent=parent)
        if it.get("children"):
            add(it["children"], node)
add(json.load(open(outline_file)))
w.add_metadata({"/Title": title, "/Author": "Aenglish (aenglish.online)", "/Subject": "IELTS Academic Writing and Speaking: Band 9 models, plans and examiner-style marking", "/Keywords": "IELTS, Academic Writing, Speaking, Band 9"})
w.page_mode = "/UseOutlines"
for p in w.pages:
    p.compress_content_streams(level=9)
w.write(out)
`;
function finish(src, outlineJson, title, out) {
  const f = path.join(buildDir, "outline.json");
  writeFileSync(f, outlineJson);
  execFileSync("python3", ["-c", FINISH, src, f, title, out], { stdio: "inherit" });
}

function readMarkers(pdf) {
  return JSON.parse(execFileSync("python3", ["-c", PY, pdf], { maxBuffer: 1 << 28 }).toString());
}

async function render(page, vol, file) {
  await page.goto(`${BASE}/book-print/${vol}`, { waitUntil: "load", timeout: 600_000 });
  await page.evaluate(() => document.fonts.ready);
  // Untagged: a tagged PDF is about 40% bigger. Bookmarks are added afterwards (finish()).
  await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true, timeout: 0 });
  return page.$eval("#bk-outline", (e) => e.textContent);
}

const server = startServer();
const manifest = existsSync(path.join(root, "src/lib/book/manifest.json")) ? JSON.parse(readFileSync(path.join(root, "src/lib/book/manifest.json"), "utf8")) : {};
try {
  await waitFor(`${BASE}/book-print/writing`);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  page.setDefaultTimeout(600_000);
  for (const vol of vols) {
    const t0 = Date.now();
    const pagesFile = path.join(buildDir, `pages-${vol}.json`);
    rmSync(pagesFile, { force: true });
    const draft = path.join(buildDir, `${vol}-draft.pdf`);
    console.log(`[${vol}] pass 1…`);
    await render(page, vol, draft);
    let { map, count } = readMarkers(draft);
    console.log(`[${vol}] ${count} pages, ${Object.keys(map).length} anchors (${Math.round((Date.now() - t0) / 1000)} s)`);
    const final = path.join(outDir, FILE[vol]);
    const printed = path.join(buildDir, `${vol}-print.pdf`);
    let outline = "[]";
    for (let pass = 2; pass <= 4; pass++) {
      writeFileSync(pagesFile, JSON.stringify(map));
      console.log(`[${vol}] pass ${pass}…`);
      outline = await render(page, vol, printed);
      const check = readMarkers(printed);
      const changed = Object.keys(map).filter((k) => check.map[k] !== map[k]);
      count = check.count;
      if (!changed.length) break;
      console.log(`[${vol}] ${changed.length} page numbers moved; repeating`);
      map = check.map;
    }
    finish(printed, outline, TITLE[vol], final);
    // Cover thumbnail (first page of the PDF)
    execFileSync("pdftoppm", ["-png", "-r", "72", "-f", "1", "-l", "1", "-singlefile", final, path.join(coverDir, `${vol}-cover`)]);
    const bytes = statSync(final).size;
    manifest[vol] = { file: FILE[vol], pages: count, bytes, built: new Date().toISOString().slice(0, 10) };
    writeFileSync(path.join(root, "src/lib/book/manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`[${vol}] done: ${count} pages, ${(bytes / 1e6).toFixed(1)} MB, ${Math.round((Date.now() - t0) / 1000)} s`);
  }
  await browser.close();
} finally {
  try {
    process.kill(-server.pid, "SIGTERM"); // the whole `next dev` process group
  } catch {}
}
process.exit(0);
