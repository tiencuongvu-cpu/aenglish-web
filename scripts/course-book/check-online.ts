/**
 * Checks every course unit, review and test, and every unit's "Before class" and "Extra practice" sheet, as the website shows them:
 * every quiz has exactly one right answer, every gap has an answer, and the right answers score full marks.
 * Run: JITI_ALIAS='{"@/": "<repo>/src/"}' npx jiti scripts/course-book/check-online.ts
 */
import { COURSE_CHECKS, COURSE_UNITS } from "@/lib/course/units";
import { coursePost, unitSlug } from "@/lib/course/online";
import { parseLesson } from "@/lib/lesson";
import { exercisesOf, gradeExercise } from "@/lib/progress/study";
import { writingPartsOf } from "@/lib/lesson-writing";

let errors = 0;
const codes = [...COURSE_UNITS.map((u) => u.code), ...COURSE_CHECKS.map((c) => c.code), ...COURSE_UNITS.flatMap((u) => [`${u.code}-prep`, `${u.code}-extra`])];
const sheet = (code: string) => /-(prep|extra)$/i.test(code);
for (const code of codes) {
  const post = coursePost(unitSlug(code));
  if (!post) { console.log(code, "no post"); errors++; continue; }
  const blocks = parseLesson(post.body);
  const exs = exercisesOf(blocks);
  if (!exs.length) { console.log(code, "no exercises"); errors++; }
  exs.forEach((e, i) => {
    let right: unknown[];
    if (e.kind === "quiz") {
      e.items.forEach((q, n) => {
        const c = q.options.filter((o) => o.correct).length;
        if (c !== 1) { console.log(code, `ex ${i} q${n + 1}: ${c} right options: ${q.question.slice(0, 60)}`); errors++; }
      });
      right = e.items.map((q) => q.options.findIndex((o) => o.correct));
    } else {
      const gaps = e.items.flat().filter((p): p is { answers: string[] } => "answers" in p);
      gaps.forEach((g, n) => { if (!g.answers.length || g.answers.some((a) => !a.trim())) { console.log(code, `ex ${i} gap ${n + 1}: empty answer`); errors++; } });
      right = gaps.map((g) => g.answers[0]);
    }
    const r = gradeExercise(e, right);
    if (!r || r.score !== r.total) { console.log(code, `ex ${i}: right answers do not score full marks`, r); errors++; }
  });
  const writes = writingPartsOf(blocks).length;
  // The Grade 10 entrance paper (test and mocks) is all multiple choice, with no writing part.
  if (!writes && !sheet(code) && !/^G9-(T|M\d+)$/.test(code)) { console.log(code, "no writing box"); errors++; }
  if (sheet(code) && /-extra$/i.test(code) && exs.length < 3) { console.log(code, `only ${exs.length} exercises`); errors++; }
  if (/\]\]|\[\[/.test(blocks.filter((b) => b.type === "p").map((b) => JSON.stringify(b)).join(""))) { console.log(code, "stray [[ ]] in text"); errors++; }
}
console.log(`Checked ${codes.length} items online. ${errors ? errors + " errors." : "No errors."}`);
