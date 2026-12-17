/**
 * Builds the two language books, "Academic IELTS Vocabulary" and "Academic IELTS Grammar", as PDF files,
 * the same way as scripts/build-ielts-book.mjs builds the Writing & Speaking book.
 *
 *   node scripts/build-academic-books.mjs             (both books)
 *   node scripts/build-academic-books.mjs grammar     (one book: listening | reading | vocabulary | grammar)
 *   node scripts/build-academic-books.mjs --out DIR   (write the PDFs to DIR only; no manifest or covers)
 *
 * Output: private/downloads/*.pdf (members only, served by /downloads/file/[vol]),
 *         public/book/<book>-cover.png and src/lib/academic-books/manifest.json.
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

const VOLS = ["listening", "reading", "vocabulary", "grammar"];
const wanted = process.argv.slice(2).filter((v) => VOLS.includes(v));
const vols = wanted.length ? wanted : VOLS;
const outArg = process.argv.indexOf("--out");
const previewDir = outArg > 0 ? path.resolve(process.argv[outArg + 1]) : null;
const PORT = 3192;
const BASE = `http://localhost:${PORT}`;
const buildDir = path.join(root, ".book-build");
const manifestFile = path.join(root, "src/lib/academic-books/manifest.json");
const outDir = previewDir ?? path.join(root, "private", "downloads");
const coverDir = path.join(root, "public", "book");
const FILE = { listening: "aenglish-academic-ielts-listening.pdf", reading: "aenglish-academic-ielts-reading.pdf", vocabulary: "aenglish-academic-ielts-vocabulary.pdf", grammar: "aenglish-academic-ielts-grammar.pdf" };
const TITLE = { listening: "Academic IELTS Listening", reading: "Academic IELTS Reading", vocabulary: "Academic IELTS Vocabulary", grammar: "Academic IELTS Grammar" };
const SUBJECT = { listening: "Academic IELTS Listening: every question type and every part, aimed at Band 9", reading: "Academic IELTS Reading: every question type, with original passages, aimed at Band 9", vocabulary: "Academic IELTS vocabulary for Writing and Speaking, with examples from Band 9 models", grammar: "Academic IELTS grammar for Writing and Speaking, with examples from Band 9 models" };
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
src, outline_file, title, out, subject = sys.argv[1:6]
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
w.add_metadata({"/Title": title, "/Author": "Aenglish (aenglish.online)", "/Subject": subject, "/Keywords": "IELTS, Academic, Vocabulary, Grammar, Writing, Speaking"})
w.page_mode = "/UseOutlines"
for p in w.pages:
    p.compress_content_streams(level=9)
w.write(out)
`;
function finish(src, outlineJson, title, out, subject) {
  const f = path.join(buildDir, "outline.json");
  writeFileSync(f, outlineJson);
  execFileSync("python3", ["-c", FINISH, src, f, title, out, subject], { stdio: "inherit" });
}

function readMarkers(pdf) {
  return JSON.parse(execFileSync("python3", ["-c", PY, pdf], { maxBuffer: 1 << 28 }).toString());
}

async function render(page, vol, file) {
  await page.goto(`${BASE}/academic-book-print/${vol}`, { waitUntil: "load", timeout: 600_000 });
  await page.evaluate(() => document.fonts.ready);
  // Untagged: a tagged PDF is about 40% bigger. Bookmarks are added afterwards (finish()).
  await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true, timeout: 0 });
  return page.$eval("#bk-outline", (e) => e.textContent);
}

const server = startServer();
const manifest = existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, "utf8")) : {};
try {
  await waitFor(`${BASE}/academic-book-print/grammar`);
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
    finish(printed, outline, TITLE[vol], final, SUBJECT[vol]);
    if (previewDir) {
      console.log(`[${vol}] preview: ${final}, ${count} pages`);
      continue;
    }
    // Cover thumbnail (first page of the PDF)
    execFileSync("pdftoppm", ["-png", "-r", "72", "-f", "1", "-l", "1", "-singlefile", final, path.join(coverDir, `${vol}-cover`)]);
    const bytes = statSync(final).size;
    manifest[vol] = { file: FILE[vol], pages: count, bytes, built: new Date().toISOString().slice(0, 10) };
    writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`[${vol}] done: ${count} pages, ${(bytes / 1e6).toFixed(1)} MB, ${Math.round((Date.now() - t0) / 1000)} s`);
  }
  await browser.close();
} finally {
  try {
    process.kill(-server.pid, "SIGTERM"); // the whole `next dev` process group
  } catch {}
}
process.exit(0);
