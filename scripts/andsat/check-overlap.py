"""Finds new Reading & Writing questions whose topic is already in the bank.
Run after build-rw.js: python3 scripts/andsat/check-overlap.py t13a t13e t13h
Prints the closest older question for each; read any pair above about 0.3 and change the topic if both ask the same thing."""
import json, re, math, sys, collections, os
D = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/andsat/data/rw.json')))
text = lambda q: ' '.join([q.get('p1') or '', q.get('p2') or '', q.get('p') or ''] + (q.get('notes') or []))
S = {q['id']: set(re.findall(r'[a-z]{4,}', text(q).lower())) for q in D}
df = collections.Counter(w for s in S.values() for w in s)
idf = {w: math.log(len(S) / c) for w, c in df.items()}
norm = {i: math.sqrt(sum(idf[w] ** 2 for w in s)) or 1 for i, s in S.items()}
rows = []
for i in S:
    if i.split('.')[1] not in sys.argv[1:]: continue
    v, j = max((sum(idf[w] ** 2 for w in S[i] & S[j]) / norm[i] / norm[j], j) for j in S if j != i)
    rows.append((round(v, 2), i, j, ' '.join(sorted(S[i] & S[j], key=lambda w: -idf[w])[:7])))
for r in sorted(rows, reverse=True): 
    if r[0] >= .2: print(*r)
