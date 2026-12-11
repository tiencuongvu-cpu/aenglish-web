/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Checks the IELTS Speaking question bank: unique ids, complete fields and sensible answer lengths.
 * Run: node --experimental-strip-types scripts/check-speaking-bank.ts
 */
import { PART1 } from "../src/lib/speaking/bank/part1.ts";
import { PART2_A } from "../src/lib/speaking/bank/part2-a.ts";
import { PART2_B } from "../src/lib/speaking/bank/part2-b.ts";
import { PART2_C } from "../src/lib/speaking/bank/part2-c.ts";
import { PART2_D } from "../src/lib/speaking/bank/part2-d.ts";

const PART2 = [...PART2_A, ...PART2_B, ...PART2_C, ...PART2_D];
const words = (s: string) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’\-%.,]*/g) ?? []).length;
const problems: string[] = [];
const ids = new Set<string>();
const TOPICS = ["people", "places", "objects", "experiences", "activities", "media", "work-study", "society", "nature"];

for (const s of [...PART1, ...PART2] as any[]) {
  if (ids.has(s.id)) problems.push(`${s.id}: duplicate id`);
  ids.add(s.id);
  if (!/^p[12]-[a-z0-9-]+$/.test(s.id)) problems.push(`${s.id}: bad id`);
  if (!TOPICS.includes(s.topic)) problems.push(`${s.id}: unknown topic ${s.topic}`);
  if (!s.title || !s.language?.length) problems.push(`${s.id}: missing title or language`);
}
for (const t of PART1 as any[]) {
  if (t.part !== 1 || !t.id.startsWith("p1-")) problems.push(`${t.id}: should be Part 1`);
  if (t.questions.length < 4) problems.push(`${t.id}: needs 4 questions`);
  t.questions.forEach((q: any, i: number) => {
    const n = words(q.sample);
    if (!q.q.endsWith("?") || !q.tip) problems.push(`${t.id} Q${i + 1}: question/tip`);
    if (n < 25 || n > 110) problems.push(`${t.id} Q${i + 1}: sample is ${n} words (25–110)`);
  });
}
for (const c of PART2 as any[]) {
  if (c.part !== 2 || !c.id.startsWith("p2-")) problems.push(`${c.id}: should be Part 2`);
  if (!c.cue.startsWith("Describe") || c.points.length < 3 || !c.explain.startsWith("and explain")) problems.push(`${c.id}: cue card format`);
  if (c.samples.length !== 2) problems.push(`${c.id}: needs 2 samples`);
  c.samples.forEach((t: any, i: number) => {
    const n = words(t.text);
    if (n < 230 || n > 360) problems.push(`${c.id} sample ${i + 1}: ${n} words (230–360 ≈ 1.5–2.5 min)`);
    if (t.notes.length < 3 || !t.approach) problems.push(`${c.id} sample ${i + 1}: notes/approach`);
    for (const k of ["fc", "lr", "gra", "pr"]) if (!t.why?.[k]) problems.push(`${c.id} sample ${i + 1}: why.${k} missing`);
  });
  if (c.part3.length < 4) problems.push(`${c.id}: needs 4 Part 3 questions`);
  c.part3.forEach((q: any, i: number) => {
    const n = words(q.sample);
    if (!q.q.endsWith("?") || !q.tip) problems.push(`${c.id} P3 Q${i + 1}: question/tip`);
    if (n < 35 || n > 130) problems.push(`${c.id} P3 Q${i + 1}: sample is ${n} words (35–130)`);
  });
}

console.log(`Part 1 topics: ${PART1.length} (${PART1.length * 4} questions) · Part 2 cards: ${PART2.length} (${PART2.length * 2} long turns, ${PART2.reduce((t: number, c: any) => t + c.part3.length, 0)} Part 3 questions)`);
if (problems.length) {
  console.log(`${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
} else console.log("No problems found.");
