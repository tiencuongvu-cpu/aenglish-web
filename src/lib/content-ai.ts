/**
 * "✨ Write with AI" for everyone who writes content on the site (server only): study tips, Hall of
 * Fame notes, improving any text (lessons too), teacher notes to a student, editable site text and
 * replies to Contact messages.
 *
 * Same free AI as the rest of the site (src/lib/ai/chat.ts: Gemini, then Groq). Groq's free tier is
 * about 8,000 tokens a minute, so every call is ONE small request. The AI answers JSON only; the
 * answer is tidied into the lesson format (src/lib/lesson.ts) and checked. When the AI is busy, not
 * set up or the daily budget (CONTENT_AI_DAILY_LIMIT, default 60) is used up, a clearly labelled
 * ready-made text comes back instead, so the button always gives something to edit.
 * Nothing here saves, publishes or sends anything: the person reads the result and decides.
 */
import { translateText } from "@/lib/translate";
import { tipBrief, TIP_STYLE, type TipChoice } from "./tips/guides";
import { SKILL_LABEL, TYPE_LABEL } from "./tips/taxonomy";
import { z } from "zod";
import { aiProviders, askJson, takeBudget, type Provider } from "./ai/chat";
import { parseLesson } from "./lesson";

export const contentDailyLimit = () => Number(process.env.CONTENT_AI_DAILY_LIMIT ?? 60) || 0;

export type Length = "short" | "medium" | "long";
export type Tone = "friendly" | "neutral" | "fun" | "serious";
export type ImproveHow = "rewrite" | "shorten" | "grammar" | "simpler";

/** What every helper returns. ai = false means the ready-made text was used; notes = things to check. */
export type AiDraft = { ai: boolean; title?: string; excerpt?: string; subject?: string; body: string; /** The same text in Vietnamese (replies to Contact messages, often from parents). */ vi?: string; notes: string[] };

export const FALLBACK_NOTE = "Ready-made text: the AI is busy, not set up or today's AI limit is used up. Edit it, or try again in a minute.";

const SYSTEM = `You help the teachers of Aenglish (teacher An's English school for Vietnamese learners) write for their website.
Write warm, clear, natural British English. Everything you write is in English (never Vietnamese).
Use only facts the teacher gives you; never invent names, scores, dates, prices, statistics or quotations.
Never mention Cambridge or copy published exam material. No links, no hashtags.
Reply with ONE JSON object only, in the exact shape requested, with no markdown around it.`;

const FORMAT = `The body uses the site's plain-text lesson format (NOT markdown):
- "## Heading" lines for sections; an empty line between every part
- normal paragraphs; **bold** for key words is fine
- "- item" for bullet lists
- "> text" for ONE tip box
- word cards, one per line: "word :: simple meaning :: example sentence"
- a quiz: "? Question" on one line, then options on the next lines: "( ) wrong", "(x) right" (exactly one (x))
Do not use #, ###, numbered lists with "1)", tables, links or emojis.`;

const LENGTH_WORDS: Record<Length, string> = { short: "150–250", medium: "300–450", long: "500–700" };
const TONE: Record<Tone, string> = {
  friendly: "friendly and encouraging",
  neutral: "clear and neutral",
  fun: "light and fun, with a small joke if it fits",
  serious: "calm and serious, like a good exam coach",
};
const HOW: Record<ImproveHow, string> = {
  rewrite: "Rewrite it so it reads better: clearer sentences, better flow, the same meaning and roughly the same length.",
  shorten: "Make it about 40% shorter. Keep the most useful ideas and every exercise; cut repetition.",
  grammar: "Only fix grammar, spelling and punctuation mistakes. Keep the writer's words and style; change as little as possible.",
  simpler: "Rewrite it in simpler English (about CEFR A2–B1): short sentences, common words, the same meaning.",
};

// ---------------------------------------------------------------- tidying and checks (pure)

/** Turns common markdown habits of AI models into the site's lesson format. */
export function tidyLessonText(raw: string) {
  let s = raw.replace(/\r\n/g, "\n").replace(/^```[a-z]*\n?|```\s*$/gim, "");
  s = s
    .split("\n")
    .map((l) => {
      const t = l.replace(/\s+$/, "");
      if (/^#{1,6}\s+/.test(t)) return `## ${t.replace(/^#{1,6}\s+/, "").replace(/\*\*/g, "")}`;
      if (/^\s*[*•–]\s+/.test(t)) return `- ${t.replace(/^\s*[*•–]\s+/, "")}`;
      if (/^\s*\[(x|X| )?\]\s+/.test(t)) return t.replace(/^\s*\[(x|X| )?\]/, (_m, x) => (x && x.trim() ? "(x)" : "( )")); // [x] -> (x)
      return t.replace(/^\s+(?=[-?>(_|])/, "");
    })
    .join("\n");
  // The parser needs an empty line between different parts (a heading, a list, a question…):
  // models often leave it out, so add it wherever the kind of line changes.
  const kind = (l: string) =>
    l.startsWith("## ") ? "h" : l.startsWith("? ") ? "q" : /^\((x|X| )?\)/.test(l) ? "o" : l.startsWith("- ") ? "ul" : l.includes(" :: ") ? "v" : l.startsWith("> ") ? "tip" : l.startsWith("_ ") || l.startsWith("_~ ") ? "gap" : l.startsWith("|") ? "table" : "p";
  const out: string[] = [];
  for (const line of s.split("\n")) {
    const prev = out[out.length - 1];
    if (prev && line.trim()) {
      const [a, b] = [kind(prev), kind(line)];
      const sameBlock = a === b ? a !== "h" && b !== "q" : a === "q" && b === "o";
      if (!sameBlock && !(a === "tip" && b === "p")) out.push("");
    }
    out.push(line);
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

/** Things a person should check in a lesson-format text (missing right answers, broken word cards…). */
export function lessonChecks(body: string, opts: { needHeading?: boolean } = {}) {
  const notes: string[] = [];
  const blocks = parseLesson(body);
  let q = 0;
  for (const b of blocks) {
    if (b.type === "quiz")
      for (const item of b.items) {
        q++;
        const right = item.options.filter((o) => o.correct).length;
        if (item.options.length < 2) notes.push(`Quiz question ${q} has fewer than two answers.`);
        else if (right !== 1) notes.push(`Quiz question ${q} needs exactly one right answer marked (x); it has ${right}.`);
      }
    if (b.type === "vocab") for (const v of b.items) if (!v.word || !v.meaning) notes.push(`The word card "${v.word || "?"}" is missing its meaning.`);
  }
  if (opts.needHeading && !blocks.some((b) => b.type === "h2")) notes.push("There are no ## headings yet.");
  return notes;
}

/** The parts of a lesson that must survive an "Improve": headings, word cards, questions, right answers, gaps, tables. */
export function lessonSignature(body: string) {
  const blocks = parseLesson(body);
  const answers: string[] = [];
  let questions = 0;
  let right = 0;
  let rows = 0;
  const words: string[] = [];
  for (const b of blocks) {
    if (b.type === "quiz")
      for (const it of b.items) {
        questions++;
        right += it.options.filter((o) => o.correct).length;
      }
    if (b.type === "vocab") words.push(...b.items.map((v) => v.word.toLowerCase()));
    if (b.type === "gaps") for (const g of b.items) for (const p of g) if ("answers" in p) answers.push(p.answers.join("|").toLowerCase());
    if (b.type === "table") rows += b.rows.length + 1;
  }
  return { headings: blocks.filter((b) => b.type === "h2").length, words, questions, right, answers, rows };
}

/** Warnings when an improved text lost or changed exercises that the original had. */
export function compareStructure(before: string, after: string) {
  const a = lessonSignature(before);
  const b = lessonSignature(after);
  const notes: string[] = [];
  if (b.headings < a.headings) notes.push(`${a.headings - b.headings} heading(s) were removed.`);
  const lostWords = a.words.filter((w) => !b.words.includes(w));
  if (lostWords.length) notes.push(`Word cards changed or removed: ${lostWords.slice(0, 5).join(", ")}.`);
  if (b.questions !== a.questions || b.right !== a.right) notes.push(`The quiz changed (${a.questions} questions before, ${b.questions} now): check the right answers (x).`);
  const lostGaps = a.answers.filter((x) => !b.answers.includes(x));
  if (lostGaps.length) notes.push(`Gap-fill answers changed: ${lostGaps.slice(0, 4).join(", ")}.`);
  if (b.rows !== a.rows) notes.push("A table changed.");
  // Gap answers must still be words from the story (they are copied from it).
  const plain = after.toLowerCase();
  const missing = b.answers.map((x) => x.split("|")[0]).filter((ans) => ans && !plain.replace(/\[\[[^\]]*\]\]/g, "").includes(ans));
  if (a.answers.length && missing.length) notes.push(`These gap answers are no longer in the story text: ${missing.slice(0, 4).join(", ")}.`);
  return notes;
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** A small rule-based clean-up, used when the AI cannot help: spaces, capitals, "i" → "I", doubled words. */
export function quickTidy(text: string) {
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => {
      // Leave exercise lines alone: their exact words matter.
      if (/^\s*(\?|\(|_ |\||.* :: )/.test(line)) return line.trimEnd();
      let l = line.replace(/[ \t]+/g, " ").replace(/\s+([,.!?;:])/g, "$1").replace(/([,;!?])(?=[A-Za-z])/g, "$1 ");
      l = l.replace(/\bi\b(?=['’ ,.!?]|$)/g, "I").replace(/\b(the|a|an|to|and|is|are|of|in|on|for|it) \1\b/gi, "$1");
      l = l.replace(/(^|[.!?]\s+)([a-z])/g, (_m, p, c) => p + c.toUpperCase());
      l = l.replace(/^(\s*(?:- |> |## )?)([a-z])/, (_m, p, c) => p + c.toUpperCase());
      return l.trimEnd();
    })
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Takes out web addresses the AI may have made up (we add the real links ourselves). */
export const stripLinks = (s: string, keep?: string) =>
  s
    .replace(/\bhttps?:\/\/[^\s)]+/gi, (u) => (keep && u.startsWith(keep) ? u : ""))
    .replace(/\bwww\.[^\s)]+/gi, "")
    .replace(/\(\)/g, "") // "(https://…)" leaves "()"; quiz options "( )" have a space and stay
    .replace(/[ \t]{2,}/g, " ");

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n).replace(/\s+\S*$/, "")}…` : s);

// ---------------------------------------------------------------- the AI call

function providers(groqTokens: number) {
  return aiProviders({ gemini: Math.max(4000, groqTokens * 2), groq: groqTokens });
}

/** One small JSON request, or null (busy, no key, budget used up, bad answer). */
async function ask<T>(feature: string, user: string, schema: z.ZodType<T>, groqTokens: number, list?: Provider[]) {
  const ps = list ?? providers(groqTokens);
  if (!ps.length || !takeBudget("content-ai", contentDailyLimit())) return null;
  const r = await askJson({ feature, system: SYSTEM, user, schema, providers: ps, timeoutMs: 45_000 });
  return r?.data ?? null;
}

// ---------------------------------------------------------------- posts: study tips and Hall of Fame notes

const PostSchema = z.object({
  title: z.string().min(3).max(160),
  excerpt: z.string().min(10).max(400),
  body: z.string().min(40).max(14000),
});

export type WriteRequest = { kind: "blog" | "shoutout"; brief: string; level?: string; length?: Length; tone?: Tone; tip?: TipChoice };

export function writePrompt(r: WriteRequest) {
  const length = r.length ?? "medium";
  const tone = TONE[r.tone ?? "friendly"];
  if (r.kind === "shoutout")
    return `Write a Hall of Fame note for the school website celebrating a student.
Facts from the teacher (use ONLY these; first name only; do not add scores or details that are not here): """${r.brief.slice(0, 1200)}"""
Tone: warm, proud and ${tone}. Speak about the student (third person), and end with one short line of encouragement to them.
Body: 2–4 short paragraphs (about ${length === "short" ? "60–100" : length === "long" ? "180–250" : "100–160"} words), no headings, no lists.
Title: under 80 characters, e.g. "Well done, Lan: ...". Excerpt: one sentence under 160 characters for the card.
Return {"title":"","excerpt":"","body":""}.`;
  if (r.tip && (r.tip.type || r.tip.skill))
    return `You are an experienced IELTS examiner trainer and English teacher writing a study tip for Aenglish, an English school in Viet Nam.
${tipBrief(r.tip)}
${r.brief.trim() ? `Extra focus from the teacher: """${r.brief.slice(0, 800)}"""` : ""}
Write in English${r.tip.course ? "" : ` at level ${r.level || "B2"}`}. Length: ${LENGTH_WORDS[length]} words. Tone: ${tone}. Explain clearly and in depth, as a good teacher would to a student who is preparing for the real exam.
${TIP_STYLE}
${FORMAT}
Title: under 80 characters, specific (e.g. "Map labelling: follow the speaker's route"). Excerpt: one sentence under 160 characters for the card.
Return {"title":"","excerpt":"","body":""}.`;
  return `Write a study tip article for students of an English school's website.
What the teacher wants: """${r.brief.slice(0, 800)}"""
Students' level: ${r.level || "B1"} (write the article in English at that level). Length: ${LENGTH_WORDS[length]} words. Tone: ${tone}.
Include: 2–4 sections with ## headings, at least one bullet list, practical steps students can do today, one "> " tip box${length === "short" ? "" : ", 3–5 word cards for useful words or phrases, and a 2–3 question quiz under \"## Quick check\""}.
${FORMAT}
Title: under 80 characters. Excerpt: one sentence under 160 characters for the card.
Return {"title":"","excerpt":"","body":""}.`;
}

/** Checks and tidies the AI's post. Throws if it cannot be used (then the ready-made text is used). */
export function checkPost(kind: WriteRequest["kind"], d: z.infer<typeof PostSchema>): AiDraft {
  const title = stripLinks(d.title).replace(/^["“]|["”]$/g, "").replace(/\s+/g, " ").trim().slice(0, 120);
  const excerpt = stripLinks(d.excerpt).replace(/\s+/g, " ").trim().slice(0, 300);
  let body = tidyLessonText(stripLinks(d.body));
  if (kind === "shoutout") body = body.replace(/^## .*$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
  if (words(body) < (kind === "blog" ? 25 : 15)) throw new Error("too short");
  return { ai: true, title, excerpt, body, notes: lessonChecks(body, { needHeading: kind === "blog" }) };
}

export function fallbackPost(r: WriteRequest): AiDraft {
  const tipName = r.tip?.type ? TYPE_LABEL[r.tip.type] : r.tip?.skill ? SKILL_LABEL[r.tip.skill] : "";
  const brief = (r.brief.trim() || tipName).replace(/\s+/g, " ").trim().replace(/[.!?]*$/, "");
  if (r.kind === "shoutout")
    return {
      ai: false,
      title: "A big well done from Aenglish!",
      excerpt: clip(`${cap(brief)}.`, 150),
      body: `Here is some great news from our classes: ${brief}.\n\nThis shows what steady practice can do. Every lesson, every new word and every speaking answer adds up.\n\nCongratulations, and keep going! Everyone at Aenglish is cheering for you.`,
      notes: [FALLBACK_NOTE, "Check the name and add one detail about how the student did it."],
    };
  // "a study tip about phrasal verbs for B1 students" → "phrasal verbs"
  const topic = clip(
    brief
      .replace(/^(please\s+)?(write|make|create)?\s*(me\s+)?(a|an|some)?\s*(short|long|quick)?\s*(study\s+)?(tip|tips|article|post|blog post)\s+(about|on)\s+/i, "")
      .replace(/\s+for\s+(A1|A2|B1|B2|C1|C2)(\s+students|\s+learners)?$/i, "") || brief,
    70,
  );
  return {
    ai: false,
    title: `Study tip: ${cap(topic)}`,
    excerpt: clip(`A short, practical tip for ${r.level || "B1"} learners: ${topic}.`, 160),
    body: `## Why it matters

Write two or three sentences on what ${topic.toLowerCase()} is and why students lose marks on it.

## How to do it

- Step 1: write what students do first, and why.
- Step 2: write what they do next.
- Step 3: say how they check their answer.

## Worked example

Write a short, new exam-style item here, then the answer and why it is right.

## Common mistakes

- Mistake: write a common mistake. Fix: write how to avoid it.
- Mistake: write another one. Fix: write the fix.

> Write the single most useful habit here.

## Useful language

word or phrase :: what it means :: an example sentence

## Quick check

? Write a question here.
( ) A wrong option
(x) The right option`,
    notes: [FALLBACK_NOTE, "Replace each line with your own words before you save."],
  };
}

export async function writePost(r: WriteRequest): Promise<AiDraft> {
  const groq = r.kind === "shoutout" ? 900 : { short: 1400, medium: 2000, long: 2600 }[r.length ?? "medium"];
  const d = await ask(`content-${r.kind}`, writePrompt(r), PostSchema, groq);
  if (d) {
    try {
      return checkPost(r.kind, d);
    } catch {
      /* fall through to the ready-made text */
    }
  }
  return fallbackPost(r);
}

// ---------------------------------------------------------------- improve any text

export const IMPROVE_MAX = 6000;
const TextSchema = z.object({ text: z.string().min(1).max(12000) });

export type ImproveRequest = { how: ImproveHow; text: string; lessonFormat: boolean; level?: string; what?: string };

export function improvePrompt(r: ImproveRequest) {
  return `${HOW[r.how]}
${r.what ? `This is ${r.what}. ` : ""}${r.level ? `The readers are English learners at level ${r.level}. ` : ""}${
    r.lessonFormat
      ? `The text uses the site's lesson format. Keep EXACTLY as they are: every line starting with "## ", "? ", "( )", "(x)", "_ ", "|", every "word :: meaning :: example" line and every [[answer]]. Keep the words that the [[answers]] come from in the story. Only improve the normal sentences, bullets and tips. Keep the empty lines between parts.`
      : "Keep line breaks and lists as they are."
  }
The text: """${r.text}"""
Return {"text":""} with the whole improved text.`;
}

export function checkImproved(r: ImproveRequest, out: string): AiDraft {
  const text = r.lessonFormat ? tidyLessonText(out) : out.replace(/\r\n/g, "\n").trim();
  if (!text || words(text) < Math.min(3, words(r.text))) throw new Error("empty");
  if (r.how !== "shorten" && words(text) < words(r.text) * 0.4) throw new Error("too much was cut");
  const notes = r.lessonFormat ? [...compareStructure(r.text, text), ...lessonChecks(text)] : [];
  return { ai: true, body: text, notes };
}

export async function improveText(r: ImproveRequest): Promise<AiDraft> {
  const fallback = (): AiDraft => {
    const t = quickTidy(r.text);
    return { ai: false, body: t, notes: [`Quick tidy only (spaces, capital letters, "i" → "I"): the AI is busy, not set up or today's AI limit is used up. Try again in a minute.`] };
  };
  if (!r.text.trim()) return { ai: false, body: "", notes: ["There is no text to improve yet."] };
  const tokens = Math.min(4000, Math.ceil(r.text.length / 3) + 500);
  const d = await ask("content-improve", improvePrompt(r), TextSchema, tokens);
  if (d) {
    try {
      return checkImproved(r, d.text);
    } catch {
      /* ready-made */
    }
  }
  return fallback();
}

// ---------------------------------------------------------------- a teacher's note to one student

export type NoteKind = "praise" | "advice" | "reminder";
export type StudentFacts = {
  first: string;
  headline?: string;
  strengths: string[];
  weaknesses: string[];
  nextSteps: string[];
  writing: number[]; // latest bands, newest first
  speaking: number[];
  lessons: { done: number; avgPct: number | null; latest: string | null };
  week: { days: number; streak: number };
};

const NoteSchema = z.object({ text: z.string().min(20).max(1200) });

export function notePrompt(kind: NoteKind, f: StudentFacts, brief: string, current: string) {
  const lines = [
    f.headline && `Summary: ${f.headline}`,
    f.strengths.length && `Strengths: ${f.strengths.slice(0, 3).join(" ")}`,
    f.weaknesses.length && `To improve: ${f.weaknesses.slice(0, 3).join(" ")}`,
    f.nextSteps.length && `Suggested next steps: ${f.nextSteps.slice(0, 3).join(" ")}`,
    f.writing.length && `Latest IELTS Writing practice bands (newest first): ${f.writing.join(", ")}`,
    f.speaking.length && `Latest IELTS Speaking practice bands (newest first): ${f.speaking.join(", ")}`,
    `Lessons with exercises done: ${f.lessons.done}${f.lessons.avgPct != null ? ` (average ${f.lessons.avgPct}%)` : ""}${f.lessons.latest ? `; latest: "${f.lessons.latest}"` : ""}`,
    `Study this week: ${f.week.days} day(s); streak ${f.week.streak} day(s)`,
  ].filter(Boolean);
  const aim = {
    praise: "PRAISE: celebrate one specific thing they did well (from the facts), and encourage them to keep going.",
    advice: "ADVICE: the one most useful thing to work on next, with a concrete way to practise it this week.",
    reminder: "REMINDER: a short, kind reminder to keep studying (e.g. finish a lesson or do one practice), with one easy first step.",
  }[kind];
  return `Write a short note from the teacher to one student, shown on the student's dashboard. Address them as "you", first name ${f.first}.
Type of note: ${aim}
What the website knows about the student:
${lines.join("\n").slice(0, 1800)}
${brief.trim() ? `What the teacher wants to say: """${brief.slice(0, 400)}"""` : ""}
${current.trim() ? `The teacher has started writing: """${current.slice(0, 600)}""" Keep its ideas and improve it.` : ""}
Write 35–80 words, simple English (about B1), no headings, at most one emoji. Use only the facts above. Return {"text":""}.`;
}

export function fallbackNote(kind: NoteKind, f: StudentFacts) {
  const strong = f.strengths[0]?.replace(/\.$/, "");
  const step = f.nextSteps[0]?.replace(/\.$/, "");
  if (kind === "praise")
    return `Well done, ${f.first}! ${strong ? `${strong}.` : f.lessons.done ? `You have already worked through ${f.lessons.done} lesson${f.lessons.done === 1 ? "" : "s"}.` : "I can see you are working hard."} Keep going like this: small steps every day really add up.`;
  if (kind === "reminder")
    return `Hi ${f.first}, just a friendly reminder to keep studying this week${f.week.days ? ` (you have studied on ${f.week.days} day${f.week.days === 1 ? "" : "s"} so far)` : ""}. Start with one lesson or one short practice today: ten minutes is enough to keep your English moving.`;
  return `Hi ${f.first}, here is my advice for this week: ${step ? `${step.charAt(0).toLowerCase()}${step.slice(1)}.` : "do one IELTS Writing or Speaking practice and read the feedback carefully."} Try it two or three times and tell me how it goes.`;
}

export async function draftNote(kind: NoteKind, f: StudentFacts, brief: string, current: string): Promise<AiDraft> {
  const d = await ask("content-note", notePrompt(kind, f, brief, current), NoteSchema, 700);
  const text = d ? stripLinks(d.text).replace(/^#+\s.*$/gm, "").trim() : "";
  if (text && words(text) >= 10) return { ai: true, body: text, notes: ["Drafted by AI from the student's results. Read it and change anything that isn't right before you save."] };
  return { ai: false, body: fallbackNote(kind, f), notes: [FALLBACK_NOTE] };
}

// ---------------------------------------------------------------- editable site text

export type SiteTextRequest = { section: string; label: string; current: string; brief: string; short: boolean; context: string };

export function siteTextPrompt(r: SiteTextRequest) {
  return `${r.current.trim() ? "Improve this piece of text on the school's website." : "Suggest this piece of text for the school's website."}
Part of the site: ${r.section}. Field: ${r.label}.
${r.context ? `Other text in the same part (for context): ${r.context.slice(0, 600)}` : ""}
${r.current.trim() ? `Current text: """${r.current.slice(0, 1500)}"""` : ""}
${r.brief.trim() ? `What the admin wants: """${r.brief.slice(0, 400)}"""` : ""}
${r.short ? "Write ONE line under 120 characters." : "Write 1–3 short sentences (under 60 words)."} Plain text: no markdown, no quotes around it, no links. Keep facts (names, times, emails) exactly as given. Return {"text":""}.`;
}

export async function draftSiteText(r: SiteTextRequest): Promise<AiDraft> {
  const d = await ask("content-site", siteTextPrompt(r), z.object({ text: z.string().min(2).max(600) }), 500);
  let text = d ? stripLinks(d.text).replace(/^["“]|["”]$/g, "").replace(/\*\*/g, "").trim() : "";
  if (r.short) text = text.replace(/\s*\n+\s*/g, " ").slice(0, 160);
  if (text) return { ai: true, body: text, notes: [] };
  if (r.current.trim()) return { ai: false, body: quickTidy(r.current), notes: ["Quick tidy only: the AI is busy, not set up or today's AI limit is used up. Try again in a minute."] };
  return { ai: false, body: "", notes: ["The AI is busy, not set up or today's AI limit is used up, so there is no suggestion. Write the text yourself, or try again in a minute."] };
}

// ---------------------------------------------------------------- replies to Contact messages

export type ReplyRequest = { name: string; topic: string; message: string; brief: string; current: string; signer: string; facts: string };
const ReplySchema = z.object({ subject: z.string().min(3).max(140), body: z.string().min(30).max(3000) });

export function replyPrompt(r: ReplyRequest) {
  return `Write an email reply from the school to someone who wrote on the Contact page.
Their name: ${r.name}. Topic they chose: ${r.topic}.
Their message: """${r.message.slice(0, 1500)}"""
${r.facts ? `Facts about the school you may use: ${r.facts.slice(0, 700)}` : ""}
${r.brief.trim() ? `What the admin wants to say: """${r.brief.slice(0, 500)}"""` : ""}
${r.current.trim() ? `The admin's draft so far: """${r.current.slice(0, 1200)}""" Keep its ideas and improve it.` : ""}
Write in simple, friendly English (they may be a Vietnamese parent or student), 60–150 words. Start with "Hi ${r.name.split(/\s+/).pop() || r.name}," and end with "Best wishes," and then "${r.signer}" on the next line.
Do NOT invent prices, dates, times, class places or promises. Where the answer needs such a detail you don't have, write a placeholder in square brackets, e.g. [class time], for the admin to fill in.
Subject: short, starting with "Re: ". Return {"subject":"","body":""}.`;
}

export const REPLY_SUBJECT = "Re: your message to Aenglish | Trả lời tin nhắn của bạn";

export function fallbackReply(r: ReplyRequest, site: string): AiDraft {
  const first = r.name.trim().split(/\s+/).pop() || "there";
  const course = r.topic.toLowerCase().includes("level") || r.topic.toLowerCase().includes("course");
  const extraVi = course ? `\n\nBước đầu tiên nên làm là bài kiểm tra trình độ miễn phí (tiếng Anh A1 đến C2, hoặc IELTS): ${site}/level-test. Trang sẽ gợi ý khóa học phù hợp và giáo viên cũng xem được kết quả.` : "";
  const extra =
    course
      ? `\n\nA good first step is our free level check (English A1 to C2, or IELTS): ${site}/level-test. It recommends the right course, and your teacher sees the result.`
      : "";
  return {
    ai: false,
    subject: REPLY_SUBJECT,
    body: `Hi ${first},\n\nThank you for your message to Aenglish.\n\n[Write your answer here.]${extra}\n\nBest wishes,\n${r.signer}`,
    vi: `Chào ${first},\n\nCảm ơn bạn đã nhắn cho Aenglish.\n\n[Viết câu trả lời ở đây.]${extraVi}\n\nTrân trọng,\n${r.signer}`,
    notes: [FALLBACK_NOTE],
  };
}

export async function draftReply(r: ReplyRequest, site: string): Promise<AiDraft> {
  const d = await ask("content-reply", replyPrompt(r), ReplySchema, 900);
  if (d) {
    const body = stripLinks(d.body, site).replace(/\*\*/g, "").trim();
    const subject = d.subject.replace(/\s+/g, " ").trim().slice(0, 120);
    if (words(body) >= 15) {
      const notes = /\[[^\]]+\]/.test(body) ? ["Fill in the parts in [square brackets] before you send."] : [];
      const tr = await translateText(body, "vi");
      const viNotes = tr ? tr.notes : ["The Vietnamese translation didn't work this time: press Translate into Vietnamese again in a minute."];
      return { ai: true, subject: /^re:/i.test(subject) ? subject : `Re: ${subject}`, body, vi: tr?.text ?? "", notes: ["Drafted by AI. Check every fact before you send.", ...notes, ...viNotes] };
    }
  }
  return fallbackReply(r, site);
}

// ---------------------------------------------------------------- the top page advertisement

export type PromoRequest = { brief: string; current: string; facts: string };
const PromoSchema = z.object({
  badge: z.string().min(2).max(40),
  title: z.string().min(8).max(90),
  highlight: z.string().max(40),
  text: z.string().min(20).max(320),
  points: z.array(z.string().min(3).max(60)).min(2).max(4),
  ctaLabel: z.string().min(2).max(30),
});
export type PromoDraft = z.infer<typeof PromoSchema>;

export function promoPrompt(r: PromoRequest) {
  return `Write the big advertisement banner at the very top of an English school's home page.
What the admin wants it to promote: """${r.brief.slice(0, 600)}"""
${r.facts ? `True facts about the school and the feature (use only these, never invent numbers, prices or dates): ${r.facts.slice(0, 1500)}` : ""}
${r.current.trim() ? `The banner now (keep what is good, make it better): ${r.current.slice(0, 900)}` : ""}
Audience: Vietnamese students and parents with B1–C1 English, so use short, simple, lively words.
Return JSON {"badge":"","title":"","highlight":"","text":"","points":[],"ctaLabel":""}:
- badge: 2–5 words, e.g. "New · Free for members".
- title: an eye-catching headline, under 60 characters.
- highlight: 1–4 words copied exactly from the title, to be highlighted.
- text: 1–2 sentences, under 220 characters, saying what you get and why it helps.
- points: 3 short benefits, each under 40 characters.
- ctaLabel: the main button, 2–4 words, starting with a verb.
Plain text only: no markdown, no emoji, no links, no quotes around the text.`;
}

export async function draftPromo(r: PromoRequest): Promise<{ ai: boolean; draft: PromoDraft | null; notes: string[] }> {
  const d = await ask("content-promo", promoPrompt(r), PromoSchema, 700);
  if (!d) return { ai: false, draft: null, notes: ["The AI is busy, not set up or today's AI limit is used up, so there is no suggestion. Change the words yourself, or try again in a minute."] };
  const clean = (x: string, n: number) => stripLinks(x).replace(/\*\*/g, "").replace(/^["“]|["”]$/g, "").replace(/\s+/g, " ").trim().slice(0, n);
  const title = clean(d.title, 90);
  const hl = clean(d.highlight, 40);
  return {
    ai: true,
    draft: {
      badge: clean(d.badge, 40),
      title,
      highlight: hl && title.toLowerCase().includes(hl.toLowerCase()) ? hl : "",
      text: clean(d.text, 320),
      points: d.points.map((p) => clean(p, 60)).filter(Boolean).slice(0, 4),
      ctaLabel: clean(d.ctaLabel, 30),
    },
    notes: [],
  };
}
