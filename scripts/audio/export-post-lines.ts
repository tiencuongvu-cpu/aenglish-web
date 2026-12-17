/**
 * Voice lines for lessons that live only in the database (written in Admin after the archive was built).
 * Input: a JSON array of posts {slug, title, excerpt, body, level}. Output: the same line format as
 * export-voice-lines.ts, for render_voice.py: story sentences (both accents) and every Pig line for the story.
 *   npx jiti scripts/audio/export-post-lines.ts posts.json lines.json
 */
import { readFileSync, writeFileSync } from "node:fs";
import { parseLesson, readingText } from "../../src/lib/lesson";
import { splitSentences } from "../../src/lib/story-practice";
import { voiceKey, voiceText } from "../../src/lib/voice/key";
import { toStory } from "../../src/lib/pig/coach";
import { pigSentences, pigStoryLines } from "../../src/lib/pig/lines";

type Post = { slug: string; title: string; excerpt: string | null; body: string; level: string | null };
const [inFile, outFile] = process.argv.slice(2);
const posts = JSON.parse(readFileSync(inFile, "utf8")) as Post[];
const out = new Map<string, { key: string; text: string; accent: string; kind: string }>();
const add = (text: string, kind: string, accents = ["en-GB"]) => {
  const t = voiceText(text);
  if (!t) return;
  for (const accent of accents) {
    const key = voiceKey(t, accent as "en-GB" | "en-US");
    if (!out.has(key)) out.set(key, { key, text: t, accent, kind });
  }
};
for (const p of posts) {
  for (const s of splitSentences(readingText(parseLesson(p.body)))) add(s, "story-sentence", ["en-GB", "en-US"]);
  const st = toStory({ slug: p.slug, title: p.title, excerpt: p.excerpt ?? "", body: p.body, level: p.level, published_at: null });
  for (const l of pigStoryLines(st)) for (const x of pigSentences(l)) add(x, "pig");
}
writeFileSync(outFile, JSON.stringify([...out.values()]));
console.log(out.size, "lines");
