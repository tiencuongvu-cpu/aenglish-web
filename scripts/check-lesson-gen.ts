/**
 * Checks the AI lesson generator's formatter: renders the demo sample at every level and makes
 * sure the result parses into the same sections as the archive lessons, every question has one
 * right answer and every gap answer is in the story. Run: npx jiti scripts/check-lesson-gen.ts
 */
import { GEN_LEVELS, checkPractice, checkReading, checkStory, renderLesson } from "../src/lib/lesson-gen/format";
import { SAMPLE_PRACTICE, SAMPLE_READING, SAMPLE_STORY } from "../src/lib/lesson-gen/sample";
import { parseLesson } from "../src/lib/lesson";

let bad = 0;
const fail = (m: string) => {
  bad++;
  console.error("✗", m);
};
for (const level of GEN_LEVELS) {
  for (const type of ["news", "topic"] as const) {
    const ynng = level === "C1" || level === "C2" ? [{ statement: "The writer thinks street libraries can replace public ones.", answer: "NO" as const }, { statement: "The writer believes the boxes help neighbours meet.", answer: "YES" as const }] : [];
    const reading = { ...SAMPLE_READING, ynng };
    const body = renderLesson({ type, level, topic: "x", facts: "", source: "" }, SAMPLE_STORY, reading, SAMPLE_PRACTICE);
    const blocks = parseLesson(body);
    const heads = blocks.filter((b) => b.type === "h2").map((b) => (b as { text: string }).text.replace(/:.*/, ":"));
    const want = ["Key vocabulary", "Check your understanding", "IELTS Reading practice", "Grammar spot:", type === "topic" ? "Talk about it (IELTS Speaking style)" : "Talk about it", ...(type === "news" ? ["Write"] : []), "IELTS Writing practice"];
    if (heads.join("|") !== want.join("|")) fail(`${level} ${type}: headings ${heads.join(" | ")}`);
    for (const b of blocks) {
      if (b.type === "quiz") for (const q of b.items) if (q.options.filter((o) => o.correct).length !== 1) fail(`${level}: question without exactly one answer: ${q.question}`);
      if (b.type === "vocab") for (const v of b.items) if (!v.word || !v.meaning || !v.example) fail(`${level}: bad vocab ${JSON.stringify(v)}`);
      if (b.type === "table" && b.rows.some((r) => r.length !== b.head.length)) fail(`${level}: table rows`);
    }
    const gaps = blocks.filter((b) => b.type === "gaps").flatMap((b) => (b.type === "gaps" ? b.items : []));
    if (gaps.length !== 4) fail(`${level}: ${gaps.length} gaps`);
    const yn = body.includes("**Yes / No / Not Given.**");
    if (yn !== (level === "C1" || level === "C2")) fail(`${level}: Yes/No/Not Given ${yn}`);
    if (!body.endsWith("Text written by Aenglish.")) fail(`${level}: no source line`);
    if (blocks[0].type !== "p" || blocks.slice(0, 6).some((b) => b.type !== "p")) fail(`${level}: story paragraphs`);
  }
}
const cs = checkStory(SAMPLE_STORY, "B1");
const cr = checkReading(SAMPLE_READING, SAMPLE_STORY, "B1");
const cp = checkPractice(SAMPLE_PRACTICE);
for (const p of [...cs.problems, ...cr.problems, ...cp.problems]) fail(`sample: ${p}`);
if (cr.reading.completion.length !== 4) fail("sample: completion items dropped");
// a bad answer must be caught
const badR = checkReading({ ...SAMPLE_READING, completion: SAMPLE_READING.completion.map((c) => ({ ...c, answer: "elephants" })) }, SAMPLE_STORY, "B1");
if (!badR.problems.length) fail("checkReading did not catch answers that are not in the story");
console.log(bad ? `${bad} problem(s)` : `OK: ${GEN_LEVELS.length * 2} lessons rendered and checked`);
if (bad) process.exit(1);
