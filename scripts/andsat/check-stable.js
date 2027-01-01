/* After editing live questions: proves that only passages, notes and explanations changed, so codes, saved answers and the error log stay right.
   Run: node scripts/andsat/check-stable.js [git ref, default origin/main] */
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path'), F = 'private/andsat/rw.json', root = path.join(__dirname, '../..');
const ref = process.argv[2] || "origin/main", show = f => { try { return execFileSync("git", ["show", ref + ":" + f], { cwd: root, maxBuffer: 1 << 28, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }); } catch { return ""; } };
const old = JSON.parse((show(F) || show("public/andsat/data/rw.json")).replace(/\u00a4/g, '$')), now = new Map(JSON.parse(fs.readFileSync(path.join(root, F), 'utf8').replace(/\u00a4/g, '$')).map(q => [q.id, q]));
const bad = []; let text = 0, choices = 0;
for (const q of old) {
  const n = now.get(q.id); if (!n) { bad.push(q.id + ' is gone'); continue; }
  for (const k of ['sec', 'skill', 'd', 'v', 'ans']) if (q[k] !== n[k]) bad.push(`${q.id} ${k}: ${q[k]} is now ${n[k]}`);
  if (q.choices) { if (q.choices[q.ans].t !== n.choices[n.ans].t) bad.push(q.id + ' correct answer reworded'); q.choices.forEach((c, i) => { if (c.t !== n.choices[i].t) { choices++; console.log('wrong choice reworded', q.id, 'ABCD'[i], JSON.stringify(c.t), '->', JSON.stringify(n.choices[i].t)); } }); }
  if (JSON.stringify([q.p, q.p1, q.p2, q.notes]) !== JSON.stringify([n.p, n.p1, n.p2, n.notes])) text++;
}
console.log(`${old.length} live questions: ${text} passages changed, ${choices} wrong choices reworded, ${now.size - old.length} added, ${bad.length} problems`); bad.forEach(b => console.log(' ', b)); if (bad.length) process.exitCode = 1;
