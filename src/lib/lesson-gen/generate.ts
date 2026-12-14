/**
 * AI lesson generator, part 2: the free AI calls (server only).
 *
 * Uses the same free providers as Writing/Speaking marking (src/lib/ai/chat.ts): Gemini if
 * GEMINI_API_KEY is set, then Groq (env GROK, model openai/gpt-oss-120b). The Groq free tier
 * allows about 8,000 tokens a minute, so one lesson is made in three small calls (story → reading
 * questions → practice) that the admin page runs one after another. When the free limit is hit,
 * the call returns { wait: seconds } and the page counts down and tries again by itself, so no
 * single request runs for minutes.
 */
import type { ZodType } from "zod";
import { aiProviders, takeBudget, type Provider } from "@/lib/ai/chat";
import {
  LEVEL_SPEC,
  PracticeSchema,
  ReadingSchema,
  StorySchema,
  checkPractice,
  checkReading,
  checkStory,
  type GenInput,
  type Practice,
  type Reading,
  type Story,
} from "./format";

export type StepResult<T> = { ok: true; data: T; notes: string[]; model: string } | { ok: false; wait: number; error: string } | { ok: false; wait?: undefined; error: string };

const MAX_TOKENS = { story: 3600, reading: 3000, practice: 2400, topics: 1500 };
const pausedUntil = new Map<string, number>();

export const lessonAiReady = () => aiProviders({ gemini: 1, groq: 1 }).length > 0;
export const lessonDailyLimit = () => Number(process.env.LESSON_AI_DAILY_LIMIT ?? 15) || 0;

const SYSTEM = `You write original English lessons for Aenglish, an online English school for Vietnamese learners (teacher An).
Write natural British English at exactly the CEFR level asked for. Everything you write is in English.
Never copy text from Cambridge or any published book or exam; never mention Cambridge.
Be factually careful: use only facts the teacher gives you, or very well-known general knowledge. Never invent statistics, studies, dates, names or quotations.
Reply with ONE JSON object only, in the exact shape requested, with no markdown around it.`;

function waitFrom(res: Response, body: string) {
  const h = Number(res.headers.get("retry-after"));
  if (h > 0) return Math.ceil(h);
  const m = body.match(/try again in (?:(\d+)m)?([\d.]+)s/i);
  if (m) return Math.ceil(Number(m[1] ?? 0) * 60 + Number(m[2]));
  return 30;
}

/** One JSON call to the first provider that is free. Short waits are taken here; long ones go back to the page. */
export async function callJson<T>(opts: { system: string; user: string; schema: ZodType<T>; maxTokens: number; temperature: number }): Promise<{ data: T; model: string } | { wait: number; error: string } | { error: string }> {
  const providers: Provider[] = aiProviders({ gemini: Math.max(opts.maxTokens * 2, 8000), groq: opts.maxTokens });
  if (!providers.length) return { error: "No free AI key is set on the server (GROK or GEMINI_API_KEY)." };
  let wait = 0;
  let lastError = "";
  for (const p of providers) {
    const until = pausedUntil.get(p.name) ?? 0;
    if (until > Date.now()) {
      wait = wait ? Math.min(wait, Math.ceil((until - Date.now()) / 1000)) : Math.ceil((until - Date.now()) / 1000);
      continue;
    }
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(`${p.base}/chat/completions`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.key}` },
          body: JSON.stringify({
            model: p.model,
            messages: [
              { role: "system", content: opts.system },
              { role: "user", content: opts.user },
            ],
            response_format: { type: "json_object" },
            temperature: opts.temperature,
            reasoning_effort: "low",
            max_tokens: p.maxTokens,
          }),
          signal: AbortSignal.timeout(80_000),
        });
        if (res.status === 429 || res.status === 413) {
          const body = await res.text();
          const w = waitFrom(res, body);
          if (/per day|TPD|RPD|daily/i.test(body)) {
            pausedUntil.set(p.name, Date.now() + Math.max(w, 600) * 1000);
            lastError = `The free AI (${p.name}) has used up today's free limit.`;
            break;
          }
          if (w <= 8 && attempt === 0) {
            await new Promise((r) => setTimeout(r, w * 1000 + 300));
            continue;
          }
          pausedUntil.set(p.name, Date.now() + w * 1000);
          wait = wait ? Math.min(wait, w) : w;
          lastError = "The free AI allows only a few thousand words a minute.";
          break;
        }
        const text = await res.text();
        if (!res.ok) throw new Error(`${p.name} answered ${res.status}: ${text.slice(0, 160)}`);
        const json = JSON.parse(text) as { choices?: { message?: { content?: string }; finish_reason?: string }[] };
        const content = json.choices?.[0]?.message?.content ?? "";
        if (!content.includes("{")) throw new Error(json.choices?.[0]?.finish_reason === "length" ? "the answer was cut off" : "empty answer");
        const data = opts.schema.parse(JSON.parse(content.slice(content.indexOf("{"), content.lastIndexOf("}") + 1)));
        return { data, model: `${p.name}:${p.model}` };
      } catch (e) {
        lastError = (e as Error).message.slice(0, 300);
        console.error("AI (lesson):", lastError);
        break;
      }
    }
  }
  if (wait) return { wait, error: lastError };
  return { error: lastError || "The AI did not answer." };
}

/** Up to two tries per step: the second one is told what was wrong with the first. */
async function step<T>(user: (fix: string) => string, schema: ZodType<T>, maxTokens: number, temperature: number, check: (d: T) => { problems: string[]; notes: string[]; fixed?: T }): Promise<StepResult<T>> {
  let fix = "";
  for (let i = 0; i < 2; i++) {
    const r = await callJson({ system: SYSTEM, user: user(fix), schema, maxTokens, temperature });
    if ("wait" in r) return { ok: false, wait: r.wait, error: r.error };
    if (!("data" in r)) {
      if (i === 0 && !/key is set|today's free limit/.test(r.error)) {
        fix = "\n\nIMPORTANT: your previous answer was not valid JSON in the requested shape. Follow the shape exactly.";
        continue;
      }
      return { ok: false, error: r.error };
    }
    const c = check(r.data);
    if (!c.problems.length) return { ok: true, data: c.fixed ?? r.data, notes: c.notes, model: r.model };
    if (i === 1) return { ok: false, error: `The AI's draft still had problems: ${c.problems.join(" ")}` };
    fix = `\n\nIMPORTANT: your previous answer had these problems. Fix them:\n- ${c.problems.join("\n- ")}`;
  }
  return { ok: false, error: "The AI did not answer." };
}

const kindLine = (i: GenInput) =>
  i.type === "news"
    ? "Lesson type: NEWS LESSON (English from the News). Retell the news story below for learners: what happened, the background, why it matters, and what happens next."
    : "Lesson type: TOPIC LESSON on a common IELTS theme. Write an informative, engaging article (like an IELTS Reading passage, adapted to the level) about the topic below.";

const factsBlock = (i: GenInput) =>
  i.facts.trim()
    ? `Facts from the teacher (use ONLY these facts for names, numbers, dates and quotations; do not add any others):\n"""\n${i.facts.trim().slice(0, 6000)}\n"""`
    : "No facts were supplied: write from well-established general knowledge only. Do not invent numbers, studies, named people or quotations; describe ideas in general terms instead.";

export function generateStory(i: GenInput): Promise<StepResult<Story>> {
  const spec = LEVEL_SPEC[i.level];
  return step(
    (fix) => `${kindLine(i)}
Level: ${i.level}. Style: ${spec.style}.
Topic: ${i.topic}
${factsBlock(i)}

Write:
- "title": a short, lively headline (3–8 words, no full stop).
- "excerpt": one or two sentences that make students want to read (max 40 words).
- "paragraphs": ${spec.paras[0]}–${spec.paras[1]} paragraphs, ${spec.words[0]}–${spec.words[1]} words in total. Each paragraph has ONE clear main idea (they will be labelled A, B, C… for IELTS matching headings). Plain text, no headings, no lists.
- "vocab": 8 key words or phrases that appear EXACTLY in the story, useful at ${i.level}. "meaning" is a simple English definition; "example" is the short phrase from the story where the word appears.
- "quiz": 5 multiple-choice questions that check understanding of the story, in story order. Each has one "correct" answer and exactly 3 "wrong" answers of similar length.

Shape: {"title":"","excerpt":"","paragraphs":["",""],"vocab":[{"word":"","meaning":"","example":""}],"quiz":[{"question":"","correct":"","wrong":["","",""]}]}${fix}`,
    StorySchema,
    MAX_TOKENS.story,
    0.7,
    (d) => checkStory(d, i.level),
  );
}

const lettered = (s: Story) => s.paragraphs.map((p, k) => `${"ABCDEFGH"[k]}. ${p}`).join("\n\n");

export function generateReading(i: GenInput, s: Story): Promise<StepResult<Reading>> {
  const spec = LEVEL_SPEC[i.level];
  const maxWords = i.level === "A1" ? "ONE word (or a number)" : "ONE or TWO words (or a number)";
  return step(
    (fix) => `Write IELTS Academic Reading questions for this ${i.level} lesson. The questions must be fair: every answer must be clearly decided by the text.

Text (paragraphs labelled A–${"ABCDEFGH"[s.paragraphs.length - 1]}):
"""
${lettered(s)}
"""

Write:
- "tfng": 4 True/False/Not Given statements in text order. Paraphrase the text (do not copy sentences). Include at least one TRUE, one FALSE and one NOT GIVEN. FALSE must contradict the text; NOT GIVEN must be about something the text does not say.
${spec.ynng ? '- "ynng": 3 Yes/No/Not Given statements about the WRITER\'S VIEWS or claims (at least one of each answer).\n' : '- "ynng": [] (empty).\n'}- "headings": 3 matching-headings items for three different paragraphs (not paragraph A). "paragraph" is the letter; "correct" is a short heading (3–7 words) that sums up the WHOLE paragraph; "wrong" has 3 believable headings that do not fit.
- "completion": 4 sentence-completion items in text order. "sentence" paraphrases a sentence of the text with ___ for the gap; "answer" is ${maxWords} copied EXACTLY from the text (same spelling and form).
${i.level === "A1" || i.level === "A2" ? "Keep all statements short and simple." : ""}
Shape: {"tfng":[{"statement":"","answer":"TRUE"}],"ynng":[{"statement":"","answer":"YES"}],"headings":[{"paragraph":"B","correct":"","wrong":["","",""]}],"completion":[{"sentence":"... ___ ...","answer":""}]}${fix}`,
    ReadingSchema,
    MAX_TOKENS.reading,
    0.3,
    (d) => {
      const c = checkReading(d, s, i.level);
      return { problems: c.problems, notes: c.notes, fixed: c.reading };
    },
  );
}

export function generatePractice(i: GenInput, s: Story): Promise<StepResult<Practice>> {
  const spec = LEVEL_SPEC[i.level];
  const t2 =
    i.level === "A1"
      ? "a simple personal question about the topic for an A1 learner (one or two sentences, e.g. 'Write about ...: what ..., why ..., and one way to ...')"
      : "a real IELTS Writing Task 2 question on the topic (one of: discuss both views and give your opinion / to what extent do you agree or disagree / advantages and disadvantages / problems and solutions), WITHOUT the instruction lines about word count";
  return step(
    (fix) => `Write the practice part of this ${i.level} lesson. Title: "${s.title}".

Story:
"""
${s.paragraphs.join("\n\n")}
"""

Write:
- "grammar": one grammar point that the story really uses and that suits ${i.level}. "title" names it (e.g. "the present perfect for news"); "examples" are 3 sentences copied from the story with the grammar words in **bold**; "tip" explains the rule simply in 2–3 sentences and ends with a short practice gap, e.g. Try it: "My town has ____ since I was a child."
- "talk": 4 speaking questions (IELTS Speaking Part 1 and Part 3 style), from personal to general. One should be about Vietnam or the student's own country.
- "write": ${i.type === "news" ? `one writing task for ${spec.writeWords} words connected to the story, written as a question or instruction (without the word count)` : '"" (empty)'}.
- "task1": an IELTS Writing Task 1 TABLE with practice data you invent, related to the topic. "intro" starts "The table below shows ..." and says what the numbers are and the units/years. "columns" are 3–4 headings; "rows" are 4 rows, each with exactly one cell per column (first cell a label, the others numbers). Make the numbers show a clear pattern worth describing.
- "task2": ${t2}.

Shape: {"grammar":{"title":"","examples":["","",""],"tip":""},"talk":["","","",""],"write":"","task1":{"intro":"","columns":["","",""],"rows":[["","",""]]},"task2":""}${fix}`,
    PracticeSchema,
    MAX_TOKENS.practice,
    0.5,
    (d) => checkPractice(d),
  );
}

export async function suggestTopicIdeas(level: string, type: string, used: string[]): Promise<{ ideas: string[] } | { wait: number; error: string } | { error: string }> {
  if (!takeBudget("lesson-topics", 40)) return { error: "Topic ideas are used up for today. Type your own topic." };
  const { z } = await import("zod");
  const r = await callJson({
    system: SYSTEM,
    user: `Suggest 6 fresh lesson topics for a ${level} ${type === "news" ? "news lesson (well-known, positive or hopeful recent world news that is suitable for teenagers)" : "topic lesson on a common IELTS theme (education, environment, health, technology, work, society, culture, food, cities, language, nature)"}.
Each topic is one short line (max 12 words) that a teacher could use as the lesson topic. Make them varied and avoid these lessons we already have:
${used.slice(0, 220).join("; ")}

Shape: {"ideas":["","","","","",""]}`,
    schema: z.object({ ideas: z.array(z.string().trim().min(3).max(140)).min(3).max(8) }),
    maxTokens: MAX_TOKENS.topics,
    temperature: 0.9,
  });
  if ("data" in r) return { ideas: r.data.ideas };
  return r;
}
