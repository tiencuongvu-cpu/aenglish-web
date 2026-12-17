/**
 * Every fixed text the site reads aloud, in one place. scripts/audio/export-voice-lines.ts writes this list
 * to JSON and scripts/audio/render_voice.py records each line with the site's one natural voice (Kokoro:
 * Emma for British English, Heart for American English). The browser plays /voice/<key>.mp3 through
 * speak() in src/components/Speak.tsx; only text that cannot be recorded in advance (a student's own words,
 * AI replies, lessons published later from the admin area) falls back to the browser's voice.
 *
 * When you add a new thing that reads text aloud, add its texts here, then run `npm run voice`.
 */
import { NEWS_2026 } from "../content/news-2026";
import { STUDY_TIPS } from "../content/tips";
import { SAMPLE_POSTS } from "../content/sample-posts";
import LIVE_POSTS from "./live-posts.json";
import { parseLesson, readingText } from "../lesson";
import { splitSentences } from "../story-practice";
import { PART1, PART2 } from "../speaking/index";
import { EXAMINER_LINES, part2Intro, topicLead } from "../speaking/examiner";
import { COURSE_UNITS, COURSE_CHECKS } from "../course/units";
import { coursePost, unitSlug } from "../course/online";
import { LANG_BOOKS } from "../academic-books";
import { isVietnamese, voiceKey, voiceText } from "./key";
import { toStory } from "../pig/coach";
import { pigFixedLines, pigSentences, pigStoryLines } from "../pig/lines";

export type Accent = "en-GB" | "en-US";
export type VoiceLine = { key: string; text: string; accent: Accent; kind: string };

const BOTH: Accent[] = ["en-GB", "en-US"];

/** Rows of every "words" table in the Academic IELTS books (first cell = the word). */
function bookWords(): string[] {
  const out: string[] = [];
  const walk = (x: unknown) => {
    if (!x || typeof x !== "object") return;
    if (Array.isArray(x)) return x.forEach(walk);
    const o = x as Record<string, unknown>;
    if (o.type === "words" && Array.isArray(o.rows)) for (const r of o.rows) if (Array.isArray(r) && typeof r[0] === "string") out.push(r[0]);
    Object.values(o).forEach(walk);
  };
  walk(LANG_BOOKS);
  return out;
}

export function voiceLines(): VoiceLine[] {
  const out = new Map<string, VoiceLine>();
  const add = (text: string | undefined, kind: string, accents: Accent[] = ["en-GB"]) => {
    const t = voiceText(text ?? "");
    if (!t || isVietnamese(t)) return;
    for (const accent of accents) {
      const key = voiceKey(t, accent);
      if (!out.has(key)) out.set(key, { key, text: t, accent, kind });
    }
  };

  // IELTS Speaking: the examiner (live practice and mock test) and the study pages (ListenText boxes).
  const question = (x: (typeof PART1)[number]["questions"][number]) => {
    add(x.q, "speaking-question");
    add([x.tip, x.ideas?.length ? `Main ideas: ${x.ideas.join(", ")}.` : ""].filter(Boolean).join(" "), "speaking-plan");
    add(x.sample, "speaking-answer");
    add(x.sample2, "speaking-answer");
  };
  for (const t of PART1) t.questions.forEach(question);
  for (const c of PART2) {
    add(part2Intro(c.cue), "speaking-card");
    add(c.cue, "speaking-card");
    add(c.thinking.join(" "), "speaking-plan");
    for (const s of c.samples) {
      add(s.notes.join(". "), "speaking-plan");
      add(s.text, "speaking-answer");
    }
    (c.part3 ?? []).forEach(question);
  }
  for (const l of EXAMINER_LINES) add(l, "examiner");
  for (const t of PART1) {
    add(topicLead(t.title, true), "examiner");
    add(topicLead(t.title), "examiner");
  }

  // Lessons: every story sentence in both accents. "Listen to the story" plays them one after another
  // (British or American); "Listen & repeat" and dictation use the British ones. Key words: both accents.
  const courseBodies = [...COURSE_UNITS, ...COURSE_CHECKS].map((u) => coursePost(unitSlug(u.code))?.body ?? "");
  // Live posts written on the site (not in the code), e.g. An's welcome letter: src/lib/voice/live-posts.json
  // keeps the part that is read aloud, copied from the database (check the md5 matches before recording).
  const lessonBodies = [
    ...NEWS_2026.map((p) => ({ body: p.body })),
    ...SAMPLE_POSTS.filter((p) => p.kind !== "shoutout").map((p) => ({ body: p.body })),
    ...LIVE_POSTS.map((p) => ({ body: p.body })),
  ];
  for (const { body } of lessonBodies) {
    const story = readingText(parseLesson(body));
    for (const s of splitSentences(story)) add(s, "story-sentence", BOTH);
  }
  // Study tips: key words only (tips have no story to read aloud).
  for (const body of [...lessonBodies.map((l) => l.body), ...courseBodies, ...STUDY_TIPS.map((t) => t.body)])
    for (const b of parseLesson(body)) if (b.type === "vocab") for (const v of b.items) add(v.word, "word", BOTH);

  // Academic IELTS books (web edition): word tables.
  for (const w of bookWords()) add(w, "word", BOTH);

  // Pig Talk: every sentence the pig can say (fixed lines + each news story's summary and questions),
  // cut the same way the game cuts them (pigSentences), British voice only.
  for (const l of pigFixedLines()) for (const p of pigSentences(l)) add(p, "pig");
  for (const p of NEWS_2026) {
    const st = toStory({ slug: p.slug, title: p.title, excerpt: p.excerpt ?? "", body: p.body, level: p.level ?? null, published_at: null });
    for (const l of pigStoryLines(st)) for (const x of pigSentences(l)) add(x, "pig");
  }

  return [...out.values()];
}
