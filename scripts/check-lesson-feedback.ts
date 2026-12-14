/**
 * Checks lessonWorkText, the summary of a student's lesson work that the AI feedback draft reads
 * on a lesson task. Run: JITI_ALIAS='{"@":"'$PWD'/src"}' npx jiti scripts/check-lesson-feedback.ts
 */
import { readFileSync } from "node:fs";
import { parseLesson } from "../src/lib/lesson";
import { exercisesOf, type PartResult } from "../src/lib/progress/study";
import { lessonWorkText } from "../src/lib/progress/work";

let bad = 0;
const ok = (name: string, cond: boolean) => {
  if (!cond) bad++;
  console.log(`${cond ? "ok  " : "FAIL"} ${name}`);
};
const raw = readFileSync(process.cwd() + "/content/news-2026/99-plant-based-food.md", "utf8").replace(/^---[\s\S]*?---/, "");
const ex = exercisesOf(parseLesson(raw));
const qi = ex.findIndex((e) => e.kind === "quiz");
const gi = ex.findIndex((e) => e.kind === "gaps");
const q = ex[qi] as Extract<(typeof ex)[number], { kind: "quiz" }>;
const parts: Record<string, PartResult> = {
  [qi]: { s: q.items.length - 1, b: q.items.length - 1, t: q.items.length, n: 1, at: "x", a: q.items.map((it, i) => (i === 0 ? it.options.findIndex((o) => !o.correct) : it.options.findIndex((o) => o.correct))) },
};
if (gi >= 0) {
  const g = ex[gi] as Extract<(typeof ex)[number], { kind: "gaps" }>;
  const n = g.items.reduce((k, l) => k + l.filter((p) => "answers" in p).length, 0);
  parts[gi] = { s: 0, b: 0, t: n, n: 1, at: "x", a: Array(n).fill("zzz") };
}
const text = lessonWorkText(ex, parts, [{ part: "write", body: "I think plant food is good." }, { part: "ielts-task-2", body: "  " }]);
console.log(text);
ok("wrong quiz answer named with the right one", /chose ".+" \(right: ".+"\)/.test(text));
ok("untried exercise marked", text.includes("not tried"));
ok("writing included", text.includes("I think plant food is good."));
ok("empty writing left out", !text.includes("IELTS Writing Task 2"));
if (gi >= 0) ok("wrong gap answer named", text.includes('wrote "zzz"'));
ok("no work at all gives only 'not tried' lines", lessonWorkText(ex, null, []).split("\n").every((l) => l.endsWith("not tried.")));
ok("kept short", lessonWorkText(ex, parts, [{ part: "write", body: "x ".repeat(5000) }]).length <= 2400);
if (bad) process.exit(1);
