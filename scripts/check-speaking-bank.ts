/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Checks the IELTS Speaking question bank: unique ids, complete fields and sensible answer lengths.
 * Run: node --experimental-strip-types scripts/check-speaking-bank.ts
 */
import { readdirSync } from "node:fs";

const problems: string[] = [];

// every file in the bank folder: Part 1 topics have part 1, cue cards part 2
const dir = new URL("../src/lib/speaking/bank/", import.meta.url);
const sets: any[] = [];
for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts")).sort()) {
  const mod = await import(new URL(f, dir).href);
  for (const v of Object.values(mod)) if (Array.isArray(v)) sets.push(...(v as any[]));
}
const PART1 = sets.filter((s) => s.part === 1);
const PART2 = sets.filter((s) => s.part === 2);
// "Language to remember": inline, or in src/lib/speaking/study/*.ts
const { studyIssues } = await import(new URL("../src/lib/study.ts", import.meta.url).href);
const sdir = new URL("../src/lib/speaking/study/", import.meta.url);
const STUDY: Record<string, any> = {};
for (const f of readdirSync(sdir).filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
  const mod = await import(new URL(f, sdir).href);
  for (const v of Object.values(mod)) if (v && typeof v === "object" && !Array.isArray(v)) Object.assign(STUDY, v);
}
// plans, second answers and "why Band 9" notes: inline, or in src/lib/speaking/extra/*.ts
const edir = new URL("../src/lib/speaking/extra/", import.meta.url);
const EXTRA: Record<string, any[]> = {};
for (const f of readdirSync(edir).filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
  const mod = await import(new URL(f, edir).href);
  for (const v of Object.values(mod)) if (v && typeof v === "object" && !Array.isArray(v)) Object.assign(EXTRA, v);
}
let extraDone = 0;
let extraTotal = 0;
/** Merge extras into questions and check them; returns both answers joined for the study check. */
const withExtra = (qs: any[], key: string, label: string, min: number, max: number) => {
  const ex = EXTRA[key];
  if (ex && ex.length !== qs.length) problems.push(`${label}: extra has ${ex.length} entries for ${qs.length} questions`);
  return qs
    .map((q: any, i: number) => {
      const m = q.sample2 ? q : { ...q, ...(ex?.[i] ?? {}) };
      extraTotal++;
      if (m.sample2) {
        extraDone++;
        const n = words(m.sample2);
        if (n < min || n > max) problems.push(`${label} Q${i + 1}: sample2 is ${n} words (${min}–${max})`);
        if (!m.ideas?.length || m.ideas.length < 2) problems.push(`${label} Q${i + 1}: needs 2+ main ideas`);
        if (!m.why || m.why.length < 60) problems.push(`${label} Q${i + 1}: why note missing or too short`);
        if (m.sample2.trim() === m.sample.trim()) problems.push(`${label} Q${i + 1}: sample2 repeats sample`);
      }
      return `${m.sample} ${m.sample2 ?? ""}`;
    })
    .join(" ");
};
let studyDone = 0;
let studyTotal = 0;
const checkStudy = (st: any, text: string, label: string) => {
  studyTotal++;
  if (!st) return;
  studyDone++;
  problems.push(...studyIssues(st, text, label, { minGrammar: 2, minVocab: 4, minPhrases: 3 }));
};
const words = (s: string) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’\-%.,]*/g) ?? []).length;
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
  checkStudy(t.study ?? STUDY[t.id], withExtra(t.questions, t.id, `${t.id}`, 25, 110), `${t.id} Part 1`);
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
    checkStudy(t.study ?? STUDY[`${c.id}#${i + 1}`], t.text, `${c.id} sample ${i + 1}`);
  });
  if (c.part3.length < 4) problems.push(`${c.id}: needs 4 Part 3 questions`);
  c.part3.forEach((q: any, i: number) => {
    const n = words(q.sample);
    if (!q.q.endsWith("?") || !q.tip) problems.push(`${c.id} P3 Q${i + 1}: question/tip`);
    if (n < 35 || n > 130) problems.push(`${c.id} P3 Q${i + 1}: sample is ${n} words (35–130)`);
  });
  checkStudy(c.part3Study ?? STUDY[`${c.id}#p3`], withExtra(c.part3, `${c.id}#p3`, `${c.id} P3`, 35, 130), `${c.id} Part 3`);
}

console.log(`Part 1 topics: ${PART1.length} (${PART1.length * 4} questions) · Part 2 cards: ${PART2.length} (${PART2.length * 2} long turns, ${PART2.reduce((t: number, c: any) => t + c.part3.length, 0)} Part 3 questions)`);
for (const k of Object.keys(STUDY)) if (!sets.some((x) => x.id === k.split("#")[0])) problems.push(`study note for unknown set ${k}`);
console.log(`Language to remember: ${studyDone}/${studyTotal} done · Second answers + plans: ${extraDone}/${extraTotal} questions`);
for (const k of Object.keys(EXTRA)) if (!sets.some((x) => x.id === k.split("#")[0])) problems.push(`extra for unknown set ${k}`);
if (problems.length) {
  console.log(`${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
} else console.log("No problems found.");
