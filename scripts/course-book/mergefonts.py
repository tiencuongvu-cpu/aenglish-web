"""WeasyPrint uses only one subset per @font-face family, so merge the latin, latin-ext and vietnamese subsets into one file each."""
# usage: python3 scripts/course-book/mergefonts.py REPO_ROOT  (writes /tmp/cbfonts/fonts.css; families get a W suffix so they never mix with the web subsets)
import re, os, sys
os.makedirs("/tmp/cbfonts", exist_ok=True)
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
root = sys.argv[1]
css = open(os.path.join(root, "src/app/book-print/[vol]/book-fonts.css")).read()
groups = {}
for f in re.findall(r"@font-face\s*{([^}]*)}", css):
    fam = re.search(r"font-family:\s*'([^']+)'", f).group(1)
    w = re.search(r"font-weight:\s*(\d+)", f).group(1)
    st = re.search(r"font-style:\s*(\w+)", f).group(1)
    src = re.search(r"url\(([^)]+)\)", f).group(1).replace("../../../../", "")
    groups.setdefault((fam, w, st), []).append(os.path.join(root, src))
out = []
for (fam, w, st), srcs in groups.items():
    tmp = []
    for i, s in enumerate(srcs):
        t = TTFont(s); t.flavor = None
        p = f"/tmp/cbfonts/{fam}-{w}-{st}-{i}.ttf"; t.save(p); tmp.append(p)
    m = Merger().merge(tmp)
    dst = f"/tmp/cbfonts/{fam}-{w}-{st}.ttf"; m.save(dst)
    out.append(f"@font-face {{ font-family: '{fam}W'; font-weight: {w}; font-style: {st}; src: url(file://{dst}); }}")
open("/tmp/cbfonts/fonts.css", "w").write("\n".join(out))
print(len(out))
