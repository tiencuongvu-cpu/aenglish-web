/**
 * Weekly story email (server only): who gets it, the AI draft, and the facts the draft is built from.
 *
 * Recipients = ACTIVE students who turned the email on (email_prefs.weekly) AND have a real email
 * address (not the internal <username>@STUDENT_EMAIL_DOMAIN address of username accounts).
 * The admin always sees, edits and sends the email by hand on /admin/email; nothing is automatic.
 */
import { z } from "zod";
import { aiProviders, askJson, takeBudget } from "./ai/chat";
import { contentDailyLimit, stripLinks } from "./content-ai";
import { parseLesson, type VocabItem } from "./lesson";
import { SITE_URL } from "./story-email-format";

const STUDENT_DOMAIN = process.env.STUDENT_EMAIL_DOMAIN || "students.aenglish.online";
export const isRealEmail = (email: string | null | undefined) => !!email && email.includes("@") && !email.toLowerCase().endsWith(`@${STUDENT_DOMAIN}`);
/** Gmail allows about 500 emails a day; keep room for class emails. */
export const storyEmailMax = () => Number(process.env.STORY_EMAIL_MAX ?? 400) || 0;
/** Pause between two emails, so Gmail doesn't see a burst. */
export const storyEmailPaceMs = () => Math.max(0, Number(process.env.STORY_EMAIL_PACE_MS ?? 600) || 0);

export type LessonFacts = { slug: string; title: string; level: string | null; excerpt: string; opening: string; words: VocabItem[]; question: string | null };

/** What the email is built from: the opening of the story, 3 key words and one discussion question. */
export function lessonFacts(p: { slug: string; title: string; level: string | null; excerpt: string; body: string }): LessonFacts {
  const blocks = parseLesson(p.body);
  const opening: string[] = [];
  for (const b of blocks) {
    if (b.type === "h2") break;
    if (b.type === "p") opening.push(b.text.replace(/\*+/g, ""));
    if (opening.join(" ").length > 700) break;
  }
  const words = blocks.flatMap((b) => (b.type === "vocab" ? b.items : [])).filter((v) => v.word && v.meaning).slice(0, 3);
  let question: string | null = null;
  let inTalk = false;
  for (const b of blocks) {
    if (b.type === "h2") inTalk = /talk|speak|discuss/i.test(b.text);
    else if (inTalk && b.type === "ul") {
      question = b.items.find((q) => q.trim().endsWith("?")) ?? null;
      if (question) break;
    }
  }
  return { slug: p.slug, title: p.title, level: p.level, excerpt: p.excerpt, opening: opening.join(" ").slice(0, 900), words, question };
}

export const lessonUrl = (slug: string) => `${SITE_URL}/library/${slug}`;
export const GAME_URL = `${SITE_URL}/word-game`;

/** Puts the parts together as the editable email body. */
export function composeBody(f: LessonFacts, intro: string, question: string, signer: string) {
  const words = f.words.map((w) => `- **${w.word}**: ${w.meaning}`).join("\n");
  return [
    "Hi {name},",
    intro.trim(),
    words ? `3 words from this week's story:\n${words}` : "",
    question.trim() ? `Think about it: ${question.trim()}` : "",
    `Read the lesson: ${lessonUrl(f.slug)}\nPlay the Word of the Week: ${GAME_URL}`,
    `Have a great week!\n${signer}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function fallbackStoryEmail(f: LessonFacts, signer: string) {
  const intro = `This week's story is "${f.title}". ${f.excerpt || f.opening.split(/(?<=[.!?])\s/).slice(0, 2).join(" ")}`.trim();
  return {
    ai: false,
    subject: `This week's story: ${f.title}`.slice(0, 120),
    body: composeBody(f, intro, f.question ?? "What do you think about this story?", signer),
  };
}

const Schema = z.object({ subject: z.string().min(5).max(140), intro: z.string().min(20).max(900), question: z.string().min(5).max(300) });

export function storyPrompt(f: LessonFacts) {
  return `Write the weekly email that invites students of an English school to read this week's news lesson.
Lesson title: ${f.title}. Level: ${f.level ?? "B1"}.
Summary: ${f.excerpt}
Start of the story: """${f.opening.slice(0, 700)}"""
${f.question ? `A discussion question from the lesson: ${f.question}` : ""}
Return {"subject":"","intro":"","question":""}:
- subject: friendly and curious, under 70 characters, no emojis at the start, no "Newsletter".
- intro: 2–3 short sentences (under 60 words) that hook the reader with the most surprising fact of the story, in simple English at the lesson's level. Only facts from the text above. No greeting, no links, no sign-off.
- question: ONE short question for the reader to think about (you may use the lesson's question).`;
}

/** Checks the AI's parts; throws if they can't be used. */
export function checkStoryParts(d: z.infer<typeof Schema>) {
  const subject = stripLinks(d.subject).replace(/^["“]|["”]$/g, "").replace(/\s+/g, " ").trim();
  const intro = stripLinks(d.intro).replace(/^(hi|hello|dear)\b[^,\n]*,\s*/i, "").replace(/\s+/g, " ").trim();
  let question = stripLinks(d.question).replace(/\s+/g, " ").trim();
  if (!question.endsWith("?")) question = `${question.replace(/[.!]+$/, "")}?`;
  if (subject.length < 5 || intro.split(/\s+/).length < 8) throw new Error("too short");
  return { subject: subject.slice(0, 120), intro, question };
}

export async function draftStoryEmail(f: LessonFacts, signer: string): Promise<{ ai: boolean; subject: string; body: string }> {
  const providers = aiProviders({ gemini: 3000, groq: 900 });
  if (providers.length && takeBudget("content-ai", contentDailyLimit())) {
    const r = await askJson({ feature: "story-email", system: "You write short, friendly emails for Aenglish, an English school for Vietnamese learners. Simple, natural British English only. Never invent facts. Reply with ONE JSON object only.", user: storyPrompt(f), schema: Schema, providers, timeoutMs: 40_000 });
    if (r) {
      try {
        const p = checkStoryParts(r.data);
        return { ai: true, subject: p.subject, body: composeBody(f, p.intro, p.question, signer) };
      } catch {
        /* ready-made */
      }
    }
  }
  return fallbackStoryEmail(f, signer);
}
