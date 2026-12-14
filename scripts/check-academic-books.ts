/** Checks every quotation in the written chapters of the Academic IELTS language books.
 *  Run: npx jiti scripts/check-academic-books.ts */
import { LANG_BOOKS } from "../src/lib/academic-books";
import { chapterIssues } from "../src/lib/academic-books/cite";

let problems = 0;
let chapters = 0;
for (const o of Object.values(LANG_BOOKS)) {
  const codes = new Set<string>();
  for (const p of o.parts)
    for (const c of p.chapters) {
      for (const u of c.units) {
        if (codes.has(u.code)) { console.log(`${o.book}: duplicate unit code ${u.code}`); problems++; }
        codes.add(u.code);
      }
      if (!c.body) continue;
      chapters++;
      const outlineCodes = c.units.map((u) => u.code).join(",");
      const bodyCodes = c.body.units.map((u) => u.code).join(",");
      if (outlineCodes !== bodyCodes) { console.log(`${o.book} ch ${c.no}: outline units ${outlineCodes} but body ${bodyCodes}`); problems++; }
      for (const issue of chapterIssues(c.body, `${o.book} ch ${c.no}`)) { console.log(issue); problems++; }
    }
}
console.log(`${chapters} written chapters checked, ${problems} problem(s).`);
if (problems) process.exit(1);
