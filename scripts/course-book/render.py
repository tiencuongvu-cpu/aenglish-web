"""Fetch a /course-print page from the local dev server, put Next's streamed chunks in place
(what React's $RC script does in a browser), and print it with WeasyPrint.
usage: render.py URL OUT.pdf FONTS_CSS WEASY_CSS"""
import sys, urllib.request
from bs4 import BeautifulSoup
import weasyprint
url, out, fonts, fixes = sys.argv[1:5]
soup = BeautifulSoup(urllib.request.urlopen(url).read().decode("utf8"), "lxml")
for _ in range(50):
    done = True
    for t in soup.find_all("template", id=lambda x: x and x[:2] in ("B:", "P:")):
        seg = soup.find("div", id="S:" + t["id"][2:])
        if seg is None:
            continue
        done = False
        for c in list(seg.contents):
            t.insert_before(c.extract())
        t.decompose(); seg.decompose()
    if done:
        break
root = soup.select_one(".bk-root")
head = soup.head
for s in head.find_all("script"):
    s.decompose()
extra = open(fonts).read() + "\n" + open(fixes).read()
doc = f"<!doctype html><html lang='en'>{head}<body>{root}<style>{extra}</style></body></html>"
open(out.replace(".pdf", ".html"), "w").write(doc)
weasyprint.HTML(string=doc, base_url=url).write_pdf(out)
