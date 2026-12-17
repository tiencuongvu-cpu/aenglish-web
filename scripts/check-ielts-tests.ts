/**
 * Checks every Reading and Listening test: questions 1–40 with no gaps, valid answer letters,
 * every quote really in the passage or script, gap answers within the word limit, and a full
 * marking run (all answers right = 40, band 9), and Reading passages at real exam length. Run: npx jiti scripts/check-ielts-tests.ts
 */
import { LISTENING_TESTS, READING_TESTS } from "../src/lib/ielts-tests/index";
import { keyOf, markTest, norm, sectionsOf } from "../src/lib/ielts-tests/marking";
import type { Test } from "../src/lib/ielts-tests/types";

const problems: string[] = [];
const flat = (s: string) => s.replace(/[’‘]/g, "'").replace(/\s+/g, " ").toLowerCase();
const limitWords: Record<string, number> = { "ONE WORD ONLY": 1, "ONE WORD AND/OR A NUMBER": 1, "NO MORE THAN TWO WORDS": 2, "NO MORE THAN TWO WORDS AND/OR A NUMBER": 2, "NO MORE THAN THREE WORDS": 3 };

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
    lens.forEach((n, i) => n < 640 && p(`passage ${i + 1} has only ${n} words (real tests: about 650–950)`));
    const total = lens.reduce((x, y) => x + y, 0);
    if (total < 2050) p(`only ${total} words in all (real tests: about 2,150–2,750)`);
  }
  const r = markTest(t, all);
  if (r.score !== 40 || r.band !== 9) p(`full marks gives ${r.score}/40, band ${r.band}`);
  const none = markTest(t, {});
  if (none.score !== 0) p(`empty answers score ${none.score}`);
}

if (problems.length) {
  console.log(problems.join("\n"));
  process.exit(1);
}
console.log(`Checked ${READING_TESTS.length} reading and ${LISTENING_TESTS.length} listening tests. No problems found.`);
