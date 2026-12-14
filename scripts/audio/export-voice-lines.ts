/**
 * Lists every fixed text the site reads aloud, for the natural voice files:
 * IELTS Speaking examiner questions, Part 2 cue cards and the examiner's set lines, and the key words of
 * every lesson. Run: npx jiti scripts/audio/export-voice-lines.ts lines.json
 */
import { writeFileSync } from "node:fs";
import { NEWS_2026 } from "../../src/lib/content/news-2026";
import { SAMPLE_POSTS } from "../../src/lib/content/sample-posts";
import { parseLesson } from "../../src/lib/lesson";
import { PART1, PART2 } from "../../src/lib/speaking/index";
import { EXAMINER_LINES, part2Intro } from "../../src/lib/speaking/examiner";
import { voiceKey, voiceText } from "../../src/lib/voice/key";

type Line = { key: string; text: string; accent: "en-GB" | "en-US"; kind: string };
const out = new Map<string, Line>();
const add = (text: string, kind: string, accent: "en-GB" | "en-US" = "en-GB") => {
  const t = voiceText(text);
  if (!t) return;
  const key = voiceKey(t, accent);
  if (!out.has(key)) out.set(key, { key, text: t, accent, kind });
};

for (const t of PART1) for (const q of t.questions) add(q.q, "speaking-question");
for (const c of PART2) {
  add(part2Intro(c.cue), "speaking-card");
  add(c.cue, "speaking-card");
  for (const q of c.part3 ?? []) add(q.q, "speaking-question");
}
for (const l of EXAMINER_LINES) add(l, "examiner");

for (const body of [...NEWS_2026.map((p) => p.body), ...SAMPLE_POSTS.map((p) => p.body)])
  for (const b of parseLesson(body)) if (b.type === "vocab") for (const v of b.items) add(v.word, "word");

const list = [...out.values()];
writeFileSync(process.argv[2] ?? "lines.json", JSON.stringify(list));
const by: Record<string, number> = {};
for (const l of list) by[l.kind] = (by[l.kind] ?? 0) + 1;
console.log(list.length, "lines", by, Math.round(list.reduce((s, l) => s + l.text.length, 0) / 1000), "k chars");
