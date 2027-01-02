"""Check that every book PDF is easy to move around in: a Contents page whose lines are links, and bookmarks that
open the page they name (the app's file viewer and PDF readers build their contents list from the bookmarks).
usage: python3 scripts/course-book/check-pdf-contents.py [FILE.pdf ...]   (default: private/downloads/*.pdf)"""
import glob, os, re, sys
from concurrent.futures import ProcessPoolExecutor
import pypdf

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
flat = lambda s: re.sub(r"[\W_]+", "", s).lower()

def check(f):
    r, bad, marks = pypdf.PdfReader(f), [], []
    def walk(items, depth=0):
        for x in items:
            if isinstance(x, list): walk(x, depth + 1)
            else: marks.append((depth, r.get_destination_page_number(x), x.title))
    walk(r.outline)
    front = r.pages[:12]
    links = sum(1 for p in front for a in (p.get("/Annots") or []) if a.get_object().get("/Subtype") == "/Link")
    if not any(flat(p.extract_text()[:400]).find("contents") >= 0 for p in front[:6]): bad.append("no Contents page near the front")
    tops = sum(1 for d, _, _ in marks if d == 0)
    if links < tops: bad.append(f"only {links} links on the front pages for {tops} top bookmarks")
    if "course" in f or "core-english" in f or "grade-10" in f or "teachers-book" in f or "homework" in f:
        if not any(d for d, _, _ in marks): bad.append("bookmarks stop at the units")
    names = [(n, flat(t)) for d, n, t in marks if d == 0]
    if len(set(names)) < len(names): bad.append("the list of bookmarks is there twice")
    last, text = -1, {}
    for d, n, t in marks:
        if n < last: bad.append(f"bookmark out of order: {t}")
        last = n
        if n not in text: text[n] = flat(r.pages[n].extract_text())
        want = flat(re.sub(r"^(Unit \d+|Starter unit|Chapter \d+|Week \d+, Day \d+): ", "", t))
        # A long title can be cut into lines with a hyphen; the first letters are enough to know the page.
        words = [flat(w) for w in re.findall(r"\w{4,}", t)][:3]
        if want[:12] not in text[n] and not all(w in text[n] for w in words): bad.append(f"p.{n + 1} does not show “{t}”")
    return os.path.basename(f), len(r.pages), os.path.getsize(f) / 1e6, tops, len(marks) - tops, links, bad

if __name__ == "__main__":
    files = sys.argv[1:] or sorted(glob.glob(os.path.join(ROOT, "private/downloads/*.pdf")))
    fails = 0
    with ProcessPoolExecutor(3) as e:
        for name, pages, mb, tops, subs, links, bad in e.map(check, files):
            print(f"{'FAIL' if bad else 'ok  '} {name}: {pages} pages, {mb:.1f} MB, bookmarks {tops} + {subs}, {links} links on the front pages")
            for b in bad[:6]: print("     -", b)
            fails += bool(bad)
    print(f"{len(files) - fails}/{len(files)} books pass")
    sys.exit(bool(fails))
