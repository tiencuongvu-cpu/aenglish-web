/**
 * Checks the homework books: in every course, each unit's homework days cover every part of the unit exactly once
 * (so every exercise of every unit is in the homework book), and every review has a "Review online" day.
 * Run: JITI_ALIAS='{"@/":"<repo>/src/"}' npx jiti scripts/course-book/check-workbook.ts
 */
import { COURSES, schedule, type Week } from "@/lib/course/catalogue";
import { partsOfUnitWeeks } from "@/lib/course/homework-parts";

const NEED = ["words", "vocab", "reading", "grammar", "pron", "listening", "card", "writing", "study", "review"];
let bad = 0;
for (const c of COURSES) {
  const byCode = new Map<string, Week[]>();
  for (const w of schedule(c)) if (w.code) byCode.set(w.code, [...(byCode.get(w.code) ?? []), w]);
  for (const [code, ws] of byCode) {
    if (ws[0].kind === "unit") {
      const parts = partsOfUnitWeeks(ws);
      for (const p of NEED) {
        const n = parts.filter((x) => x === p).length;
        if (n !== 1) { bad++; console.log(`${code}: part ${p} appears ${n} times`); }
      }
    } else if (ws[0].kind === "review" && !ws[0].days.some((d) => d.title === "Review online")) {
      bad++; console.log(`${code}: no "Review online" day`);
    }
  }
}
console.log(bad ? `${bad} problems` : `homework books: every part of every unit is on one homework day (${COURSES.length} courses)`);
process.exit(bad ? 1 : 0);
