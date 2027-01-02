/**
 * Checks every Reading and Listening test: questions 1–40 with no gaps, valid answer letters,
 * every quote really in the passage or script, gap answers within the word limit, and a full
 * marking run (all answers right = 40, band 9), Reading passages at real exam length, and labelled
 * diagrams (every blank labelled once, everything inside the drawing). Run: npx jiti scripts/check-ielts-tests.ts
 */
import { LISTENING_TESTS, READING_TESTS } from "../src/lib/ielts-tests/index";
import { keyOf, markTest, norm, sectionsOf } from "../src/lib/ielts-tests/marking";
import type { PlanSpec, QGroup, Test } from "../src/lib/ielts-tests/types";
import { LEARN } from "../src/lib/ielts-learn/index";

const problems: string[] = [];
const flat = (s: string) => s.replace(/[’‘]/g, "'").replace(/\s+/g, " ").toLowerCase();
const limitWords: Record<string, number> = { "ONE WORD ONLY": 1, "ONE WORD AND/OR A NUMBER": 1, "NO MORE THAN TWO WORDS": 2, "NO MORE THAN TWO WORDS AND/OR A NUMBER": 2, "NO MORE THAN THREE WORDS": 3 };

/** A labelled diagram: shapes, lines' labels and captions inside w × h; with `ns`, every blank labelled exactly once. */
function drawingProblems(d: PlanSpec, ns?: number[]): string[] {
  const out: string[] = [];
  const inside = (x: number, y: number) => x >= 0 && y >= 0 && x <= d.w && y <= d.h;
  for (const s of d.shapes) if (s.x < 0 || s.y < 0 || s.x + s.w > d.w || s.y + s.h > d.h) out.push(`diagram "${d.title}": shape ${s.name ?? s.key ?? `at ${s.x},${s.y}`} is outside ${d.w} × ${d.h}`);
  for (const l of d.labels ?? []) {
    if (!inside(l.x, l.y)) out.push(`diagram "${d.title}": label ${l.n} points outside the drawing`);
    // The number box is about 26 × 20, centred on (tx, ty).
    if (l.tx - 13 < 0 || l.ty - 10 < 0 || l.tx + 13 > d.w || l.ty + 10 > d.h) out.push(`diagram "${d.title}": the box for ${l.n} is outside the drawing`);
  }
  for (const c of d.captions ?? []) if (!inside(c.x, c.y) || !inside(c.tx, c.ty)) out.push(`diagram "${d.title}": caption "${c.text}" is outside the drawing`);
  if (ns) {
    const labelled = (d.labels ?? []).map((l) => l.n);
    for (const n of ns) if (labelled.filter((x) => x === n).length !== 1) out.push(`Q${n} should be labelled on the diagram exactly once`);
    for (const n of labelled) if (!ns.includes(n)) out.push(`diagram label ${n} is not a question in this group`);
  }
  return out;
}
const diagramProblems = (g: Extract<QGroup, { kind: "gap" }>) => drawingProblems(g.diagram!, Object.keys(g.answers).map(Number));

function textOf(t: Test, where: number) {
  return t.skill === "reading" ? t.passages[where - 1].paragraphs.map((p) => p.text).join(" ") : t.parts[where - 1].script.map((l) => l.text).join(" ");
}

for (const t of [...READING_TESTS, ...LISTENING_TESTS]) {
  const p = (m: string) => problems.push(`${t.id}: ${m}`);
  const key = keyOf(t);
  const ns = key.map((k) => k.n);
  ns.forEach((n, i) => n !== i + 1 && p(`question numbers jump at ${n}`));
  if (ns.length !== 40) p(`${ns.length} questions, not 40`);
  for (const k of key) if (k.quote && !flat(textOf(t, k.where)).includes(flat(k.quote))) p(`Q${k.n} quote not found: "${k.quote}"`);
  // Full explanations ("bài chữa"): every answer has a reason, the paraphrase link, the trap and a skill tip.
  const words = (x?: string) => (x ?? "").trim().split(/\s+/).filter(Boolean).length;
  const tips = new Set<string>();
  for (const k of key) {
    const ng = /^NOT GIVEN$/.test(k.shown ?? "");
    if (words(k.why) < 6) p(`Q${k.n} explanation too short`);
    if (!k.para || words(k.para) < 3) p(`Q${k.n} has no paraphrase note`);
    if (!k.trap || words(k.trap) < 5) p(`Q${k.n} has no trap note`);
    if (!k.tip || words(k.tip) < 5) p(`Q${k.n} has no skill tip`);
    if (!ng && !k.quote) p(`Q${k.n} has no quote from the ${t.skill === "reading" ? "passage" : "script"}`);
    for (const [name, v] of [["why", k.why], ["para", k.para], ["trap", k.trap], ["tip", k.tip]] as const) if (words(v) > 45) p(`Q${k.n} ${name} longer than 45 words`);
    if (k.tip) tips.add(k.tip);
  }
  if (tips.size < 12) p(`only ${tips.size} different skill tips; vary them by question`);
  for (const { where, section } of sectionsOf(t)) {
    const g = section.group;
    if (g.kind === "mcq") for (const i of g.items) if (!"ABCDEFG".slice(0, i.options.length).includes(i.answer)) p(`Q${i.n} answer ${i.answer} not an option`);
    if (g.kind === "match" || g.kind === "headings") {
      const keys = new Set(g.options.map((o) => o.key));
      for (const i of g.items) if (!keys.has(i.answer)) p(`Q${i.n} answer ${i.answer} not in the list`);
      if (g.kind === "match" && g.plan) {
        const onMap = g.plan.shapes.filter((x) => x.key).map((x) => x.key as string);
        for (const k of keys) if (onMap.filter((x) => x === k).length !== 1) p(`map letter ${k} should be on the plan exactly once`);
        for (const k of onMap) if (!keys.has(k)) p(`map letter ${k} is not in the options`);
        for (const x of g.plan.shapes) {
          if (x.x < 0 || x.y < 0 || x.x + x.w > g.plan.w || x.y + x.h > g.plan.h) p(`map shape ${x.name ?? x.key} is outside the plan`);
          if (x.key && x.name) p(`map shape ${x.key} has both a letter and a name`);
        }
      }
      if (g.kind === "match" && !g.reuse) {
        const used = g.items.map((i) => i.answer);
        if (new Set(used).size !== used.length) p(`a letter is used twice in ${section.instruction.slice(0, 30)} but reuse is off`);
      }
    }
    if (g.kind === "gap") {
      const max = limitWords[g.limit];
      if (!max) p(`unknown limit ${g.limit}`);
      const body = g.lines.join(" ");
      for (const [n, a] of Object.entries(g.answers)) {
        if (!body.includes(`{${n}}`)) p(`Q${n} gap missing from the lines`);
        // The first accepted answer is the main one; others are spellings of the same thing.
        const words = norm(a.a[0]).split(" ").filter((w) => !/^\d+(th|st|nd|rd)?$/.test(w));
        if (words.length > max) p(`Q${n} answer "${a.a[0]}" is longer than ${g.limit}`);
        // Reading answers must be words from the passage; listening answers must be heard in the script.
        if (!flat(textOf(t, where)).includes(flat(a.a[0])) && !/^\d/.test(a.a[0])) p(`Q${n} answer "${a.a[0]}" not in the text`);
      }
      if (g.diagram) for (const m of diagramProblems(g)) p(m);
    }
  }
  const all = Object.fromEntries(key.map((k) => [k.n, k.type === "multi" ? "" : k.shown]));
  // Multi sets: hand out the letters one per box.
  for (const k of key.filter((k) => k.type === "multi")) {
    const set = key.filter((x) => x.set === k.set);
    all[k.n] = k.setAnswers![set.indexOf(k)] ?? "";
  }
  // Real Academic IELTS length: three passages of about 650–950 words, roughly 2,150–2,750 in all.
  if (t.skill === "reading") {
    const lens = t.passages.map((ps) => ps.paragraphs.map((x) => x.text).join(" ").trim().split(/\s+/).length);
    lens.forEach((n, i) => n < 700 && p(`passage ${i + 1} has only ${n} words (real tests: about 700–950)`));
    const total = lens.reduce((x, y) => x + y, 0);
    if (total < 2250 || total > 2750) p(`${total} words in all (real tests: about 2,150–2,750; ours 2,250–2,750)`);
  }
  // Real Listening: about 600–800 words a part, the exam's narrator lines, and half a minute to check after each part.
  if (t.skill === "listening") {
    t.parts.forEach((pt, i) => {
      const words = pt.script.filter((l) => l.who !== "Narrator").map((l) => l.text).join(" ").trim().split(/\s+/).length;
      if (words < 600 || words > 800) p(`part ${i + 1} has ${words} words of speech (real tests: about 600–800)`);
      const narr = pt.script.filter((l) => l.who === "Narrator").map((l) => l.text);
      if (!narr.some((x) => x.includes("time to look at questions"))) p(`part ${i + 1} has no time to look at the questions`);
      const last = pt.script[pt.script.length - 1];
      if (last.who !== "Narrator" || last.text !== `That is the end of Part ${i + 1}. You now have half a minute to check your answers.`)
        p(`part ${i + 1} does not end with the half minute to check answers`);
    });
  }
  const r = markTest(t, all);
  if (r.score !== 40 || r.band !== 9) p(`full marks gives ${r.score}/40, band ${r.band}`);
  const none = markTest(t, {});
  if (none.score !== 0) p(`empty answers score ${none.score}`);
}

// Diagrams drawn in the Learn lessons follow the same drawing rules.
for (const l of Object.values(LEARN).flat()) if (l.diagram) for (const m of drawingProblems(l.diagram)) problems.push(`learn ${l.skill}/${l.slug}: ${m}`);

// Over the whole bank, the right option of a multiple-choice question must not be recognisable by its length or its letter.
for (const [skill, tests] of [["reading", READING_TESTS], ["listening", LISTENING_TESTS]] as const) {
  const items = tests.flatMap((t) => ("passages" in t ? t.passages : t.parts).flatMap((x) => x.sections.flatMap((s) => (s.group.kind === "mcq" ? s.group.items : []))));
  const letters: Record<string, number> = {};
  let longest = 0;
  for (const i of items) {
    letters[i.answer] = (letters[i.answer] ?? 0) + 1;
    const right = i.options["ABCD".indexOf(i.answer)].length;
    if (i.options.every((o, k) => k === "ABCD".indexOf(i.answer) || o.length * 1.3 < right)) longest++;
  }
  if (longest > items.length * 0.05) problems.push(`${skill}: in ${longest} of ${items.length} multiple-choice questions the right option is clearly the longest`);
  const n = skill === "reading" ? 4 : 3;
  for (const l of "ABCD".slice(0, n)) if ((letters[l] ?? 0) < (items.length / n) * 0.8) problems.push(`${skill}: only ${letters[l] ?? 0} of ${items.length} multiple-choice answers are ${l}`);
}

if (problems.length) {
  console.log(problems.join("\n"));
  process.exit(1);
}
console.log(`Checked ${READING_TESTS.length} reading and ${LISTENING_TESTS.length} listening tests. No problems found.`);
