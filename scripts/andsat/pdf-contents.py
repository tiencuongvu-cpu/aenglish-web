"""Gives a printed book its contents: bookmarks (part > chapter > section, clean titles) and, on every page, a link from "Mục lục" in the footer to the contents page.
   python3 pdf-contents.py file.pdf < plan.json     plan: {"ch": [{"n", "t", "p", "h": [[section title, its words before a formula]]}]}   Called by build-books-pdf.js."""
import json, sys
from pypdf import PdfReader, PdfWriter
from pypdf.annotations import Link
from pypdf.generic import Fit, NameObject

f, plan = sys.argv[1], json.load(sys.stdin)
r = PdfReader(f)
dest = {k.lstrip("/"): v for k, v in r.named_destinations.items()}

def flat(o, d=0):
    for x in o:
        if isinstance(x, list): yield from flat(x, d + 1)
        else: yield d, x.title, r.get_destination_page_number(x), x.top
items = list(flat(r.outline))
pos = {c["n"]: (r.get_destination_page_number(dest["c-" + c["n"]]), dest["c-" + c["n"]].top) for c in plan["ch"]}
squash = lambda s: "".join(ch for ch in s if ch.isalnum()).lower()
same = lambda a, b: squash(a) in (squash(b), squash(b) * 2)      # Chromium repeats a title that runs over two lines
toc = next(p for d, t, p, _ in items if d == 0 and same(t, "Mục lục"))

w = PdfWriter(clone_from=r)
w._root_object.pop(NameObject("/Outlines"), None)
at = lambda y: Fit.xyz(left=0, top=float(y) + 6 if y is not None else 842, zoom=0)
w.add_outline_item("Mục lục", toc)
part, parent, pn, bad = None, None, 0, []
for i, c in enumerate(plan["ch"]):
    start = pos[c["n"]]
    end = pos[plan["ch"][i + 1]["n"]][0] if i + 1 < len(plan["ch"]) else len(r.pages)
    if c["p"] != part:
        part, pn = c["p"], pn + 1
        name = part if part.lower().startswith(("phần", "part")) else f"Phần {pn}: {part}"
        parent = w.add_outline_item(name, max(0, start[0] - 1), bold=True, is_open=True)
    node = w.add_outline_item(f"{int(c['n'])}. {c['t']}", start[0], parent=parent, fit=at(start[1]), is_open=False)
    rows, k = [x for x in items if x[0] > 0 and start[0] <= x[2] < end], 0
    for t, math in c["h"]:                                           # in page order, so the search goes on from the last one found
        m = next((j for j in range(k, len(rows)) if same(rows[j][1], t) or math and squash(rows[j][1]).startswith(squash(math))), None)
        if m is None: bad.append(f"{c['n']} {t}"); continue
        w.add_outline_item(t, rows[m][2], parent=node, fit=at(rows[m][3])); k = m + 1
    m = next((x for x in rows if same(x[1], f"Lời giải chương {int(c['n'])}")), None)
    if m: w.add_outline_item("Lời giải", m[2], parent=node, fit=at(m[3]))

n = 0
for i, page in enumerate(r.pages):
    if i <= toc or "vềmụclục" not in squash(page.extract_text()): continue
    W = float(page.mediabox.width)
    w.add_annotation(i, Link(rect=(W / 2 - 62, 24, W / 2 + 62, 52), target_page_index=toc, border=[0, 0, 0])); n += 1
w._root_object[NameObject("/PageMode")] = NameObject("/UseOutlines")
w.write(f)
print(f"  contents: {len(plan['ch'])} chapters, {n} of {len(r.pages)} pages link back to page {toc + 1}")
if bad: print("  sections without a bookmark:", bad); sys.exit(1)
