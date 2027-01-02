"""Build the Academic IELTS book PDFs with WeasyPrint (for machines without Chromium).
Same two-pass method as scripts/build-ielts-book.mjs: print, read where every anchor landed,
write .book-build/pages-<vol>.json, print again until no page number moves.

  python3 scripts/course-book/build-books-weasy.py BASE_URL vol [vol ...]
  vols: complete writing speaking teachers (served at /book-print) and listening reading vocabulary grammar
  (served at /academic-book-print). The server must run with BOOK_PRINT=1.
Needs: WeasyPrint, pypdf, poppler (pdftoppm), fonts from scripts/course-book/mergefonts.py.
"""
import datetime, json, os, subprocess, sys
import pypdf

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
BASE, VOLS = sys.argv[1].rstrip("/"), sys.argv[2:]
RENDER = os.path.join(ROOT, "scripts/course-book/render.py")
FONTS, FIXES = "/tmp/cbfonts/fonts.css", os.path.join(ROOT, "scripts/course-book/weasy.css")
BUILD = os.path.join(ROOT, ".book-build")
os.makedirs(BUILD, exist_ok=True)
WS = {"complete", "writing", "speaking", "teachers"}
FILE = {
    "complete": "aenglish-academic-ielts-writing-speaking.pdf", "writing": "aenglish-academic-ielts-writing.pdf",
    "speaking": "aenglish-academic-ielts-speaking.pdf", "listening": "aenglish-academic-ielts-listening.pdf",
    "reading": "aenglish-academic-ielts-reading.pdf", "vocabulary": "aenglish-academic-ielts-vocabulary.pdf",
    "grammar": "aenglish-academic-ielts-grammar.pdf",
    "teachers": "aenglish-academic-ielts-writing-speaking-teachers-notes.pdf",
}
TITLE = {
    "complete": "Academic IELTS Writing & Speaking", "writing": "Academic IELTS Writing", "speaking": "Academic IELTS Speaking",
    "listening": "Academic IELTS Listening", "reading": "Academic IELTS Reading",
    "vocabulary": "Academic IELTS Vocabulary", "grammar": "Academic IELTS Grammar",
    "teachers": "Academic IELTS Writing & Speaking: Teacher's notes",
}
SUBJECT = {
    "complete": "Academic IELTS Writing and Speaking: Band 9 models, plans and examiner-style marking",
    "writing": "Academic IELTS Writing: Band 9 models, plans and examiner-style marking",
    "speaking": "Academic IELTS Speaking: Band 9 models, methods and examiner-style marking",
    "listening": "Academic IELTS Listening: every question type and every part, aimed at Band 9",
    "reading": "Academic IELTS Reading: every question type, with original passages, aimed at Band 9",
    "vocabulary": "Academic IELTS vocabulary for Writing and Speaking, with examples from Band 9 models",
    "grammar": "Academic IELTS grammar for Writing and Speaking, with examples from Band 9 models",
    "teachers": "Lesson plans for every chapter of Academic IELTS Writing & Speaking (teachers only)",
}

def markers(pdf):
    r = pypdf.PdfReader(pdf)
    return {k.lstrip("/"): r.get_destination_page_number(v) + 1 for k, v in r.named_destinations.items()}, len(r.pages)

def render(vol, out):
    url = f"{BASE}/{'book-print' if vol in WS else 'academic-book-print'}/{vol}"
    subprocess.run(["python3", RENDER, url, out, FONTS, FIXES], check=True, stderr=subprocess.DEVNULL)
    from bs4 import BeautifulSoup
    el = BeautifulSoup(open(out.replace(".pdf", ".html")).read(), "lxml").select_one("#bk-outline")
    return json.loads(el.string) if el else []

def finish(src, outline, vol, out):
    r = pypdf.PdfReader(src)
    w = pypdf.PdfWriter(clone_from=r)
    dests = {k.lstrip("/"): r.get_destination_page_number(v) for k, v in r.named_destinations.items()}
    # WeasyPrint has already made bookmarks from the headings; the book's own list replaces them, or every line shows twice.
    w._root_object.pop("/Outlines", None)
    def add(items, parent=None):
        for it in items:
            page = dests.get(it["anchor"])
            if page is None:
                continue
            node = w.add_outline_item(it["title"], page, parent=parent)
            if it.get("children"):
                add(it["children"], node)
    add(outline)
    w.add_metadata({"/Title": TITLE[vol], "/Author": "Aenglish (aenglish.online)", "/Subject": SUBJECT[vol], "/Keywords": "IELTS, Academic, Band 9"})
    w.page_mode = "/UseOutlines"
    for p in w.pages:
        p.compress_content_streams(level=9)
    w.write(out)

for vol in VOLS:
    pages_file = os.path.join(BUILD, f"pages-{vol}.json")
    if os.path.exists(pages_file):
        os.remove(pages_file)
    draft = os.path.join(BUILD, f"{vol}-draft.pdf")
    render(vol, draft)
    m, count = markers(draft)
    print(f"[{vol}] pass 1: {count} pages, {len(m)} anchors", flush=True)
    printed = os.path.join(BUILD, f"{vol}-print.pdf")
    for p in range(2, 5):
        json.dump(m, open(pages_file, "w"))
        outline = render(vol, printed)
        m2, count = markers(printed)
        moved = [k for k in m if m2.get(k) != m[k]]
        print(f"[{vol}] pass {p}: {count} pages, {len(moved)} page numbers moved", flush=True)
        if not moved:
            break
        m = m2
    final = os.path.join(BUILD, FILE[vol])
    finish(printed, outline, vol, final)
    print(f"[{vol}] done: {final} {count} pages {os.path.getsize(final)/1e6:.1f} MB", flush=True)
