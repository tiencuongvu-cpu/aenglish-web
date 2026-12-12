/**
 * AI lesson generator, part 1: what the AI must return (zod schemas) and how its answer is
 * turned into the Aenglish lesson format (src/lib/lesson.ts), with the same headings, IELTS
 * instructions and level tips as the lessons in content/news-2026. Pure code, no AI calls,
 * so it can be checked with scripts/check-lesson-gen.ts.
 *
 * The AI only writes content. Everything that must be exactly right (headings, the IELTS
 * rubric sentences, answer positions, "Paragraph B (…)" quotes, the source line) is added here.
 */
import { z } from "zod";

import { GEN_LEVELS, type GenLevel, type LessonType } from "./levels";

export { GEN_LEVELS, type GenLevel, type LessonType };

/** Length of the story and how hard the questions are, per level (matches the archive). */
export const LEVEL_SPEC: Record<GenLevel, { words: [number, number]; paras: [number, number]; ynng: boolean; writeWords: string; style: string }> = {
  A1: { words: [110, 170], paras: [4, 5], ynng: false, writeWords: "50–80", style: "very short simple sentences, present simple, the 1,000 most common words" },
  A2: { words: [170, 240], paras: [5, 6], ynng: false, writeWords: "80–100", style: "short sentences, present and past simple, common everyday words" },
  "A2–B1": { words: [220, 300], paras: [5, 6], ynng: false, writeWords: "100–120", style: "clear sentences, simple linking words, a few useful new words explained by context" },
  B1: { words: [240, 320], paras: [5, 6], ynng: false, writeWords: "120–150", style: "clear sentences with some complex ones, topic vocabulary" },
  "B1–B2": { words: [260, 360], paras: [5, 7], ynng: false, writeWords: "150–180", style: "a mix of simple and complex sentences, topic vocabulary and some collocations" },
  B2: { words: [320, 420], paras: [5, 7], ynng: false, writeWords: "180–220", style: "varied complex sentences, passive voice, precise vocabulary" },
  "B2–C1": { words: [360, 460], paras: [6, 7], ynng: false, writeWords: "200–250", style: "varied complex sentences, hedging, precise and academic vocabulary" },
  C1: { words: [400, 520], paras: [6, 7], ynng: true, writeWords: "250", style: "academic style like an IELTS Reading passage: hedging, nominalisation, a clear writer's view" },
  C2: { words: [440, 580], paras: [6, 8], ynng: true, writeWords: "250–300", style: "sophisticated academic prose with nuance, irony and a clear argued view" },
};

// ---------------------------------------------------------------- what the AI returns

const line = (max: number) => z.string().trim().min(1).max(max);
const four = z.object({ correct: line(200), wrong: z.array(line(200)).length(3) });

/** Step 1: the story, the key words and the comprehension quiz. */
export const StorySchema = z.object({
  title: line(90),
  excerpt: line(260),
  paragraphs: z.array(line(1500)).min(4).max(8),
  vocab: z.array(z.object({ word: line(40), meaning: line(160), example: line(220) })).min(6).max(10),
  quiz: z
    .array(z.object({ question: line(200) }).and(four))
    .min(4)
    .max(6),
});
export type Story = z.infer<typeof StorySchema>;

/** Step 2: IELTS Reading questions about the story. */
export const ReadingSchema = z.object({
  tfng: z.array(z.object({ statement: line(220), answer: z.enum(["TRUE", "FALSE", "NOT GIVEN"]) })).min(3).max(5),
  ynng: z.array(z.object({ statement: line(220), answer: z.enum(["YES", "NO", "NOT GIVEN"]) })).max(4).optional(),
  headings: z.array(z.object({ paragraph: z.string().trim().regex(/^[A-H]$/i), correct: line(90), wrong: z.array(line(90)).length(3) })).min(2).max(4),
  completion: z.array(z.object({ sentence: line(220), answer: line(40) })).min(3).max(6),
});
export type Reading = z.infer<typeof ReadingSchema>;

/** Step 3: grammar, speaking and writing practice. */
export const PracticeSchema = z.object({
  grammar: z.object({ title: line(80), examples: z.array(line(200)).min(2).max(4), tip: line(500) }),
  talk: z.array(line(200)).min(3).max(5),
  write: line(300),
  task1: z.object({
    intro: line(260),
    columns: z.array(line(40)).min(2).max(4),
    rows: z.array(z.array(z.union([z.string(), z.number()]).transform(String))).min(3).max(6),
  }),
  task2: line(450),
});
export type Practice = z.infer<typeof PracticeSchema>;

export type GenInput = { type: LessonType; level: GenLevel; topic: string; facts: string; source: string };

// ---------------------------------------------------------------- cleaning

/** One line of text that cannot break the lesson format. */
export function clean(s: string) {
  return s
    .replace(/\s+/g, " ")
    .replace(/::/g, ":")
    .replace(/\[\[|\]\]/g, "")
    .replace(/^[#>?_|\-\s]+/, "")
    .replace(/^\((x|X| )?\)\s*/, "")
    .trim();
}
const cell = (s: string) => clean(s).replace(/\|/g, "/");
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9%' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Deterministic shuffle (same lesson -> same order) so the right answer is not always first. */
function place<T>(correct: T, wrong: T[], seed: string): { items: T[]; at: number } {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const at = h % (wrong.length + 1);
  const items = [...wrong];
  items.splice(at, 0, correct);
  return { items, at };
}

const LETTERS = "ABCDEFGH";
/** First few words of a paragraph, as in the archive: Paragraph B ("In the 1970s, otters disappeared…"). */
function opening(p: string) {
  const w = p.replace(/\*+/g, "").split(/\s+/).slice(0, 5).join(" ").replace(/[.,;:!?]+$/, "");
  return `${w}…`;
}

// ---------------------------------------------------------------- checks

export type Check = { problems: string[]; notes: string[] };

/** Hard problems mean "ask the AI again"; notes are shown to the teacher. */
export function checkStory(s: Story, level: GenLevel): Check {
  const spec = LEVEL_SPEC[level];
  const problems: string[] = [];
  const notes: string[] = [];
  const text = s.paragraphs.join(" ");
  const n = words(text);
  if (s.paragraphs.length < spec.paras[0]) problems.push(`The story needs at least ${spec.paras[0]} paragraphs (it has ${s.paragraphs.length}).`);
  if (n < spec.words[0] * 0.8) problems.push(`The story is too short for ${level}: ${n} words, it needs about ${spec.words[0]}–${spec.words[1]}.`);
  if (n > spec.words[1] * 1.35) notes.push(`The story is a little long for ${level} (${n} words).`);
  const t = norm(text);
  const missing = s.vocab.filter((v) => !t.includes(norm(v.word).split(" ")[0].slice(0, 5)));
  if (missing.length > 2) problems.push(`Some key words are not in the story: ${missing.map((v) => v.word).join(", ")}.`);
  else if (missing.length) notes.push(`Check these key words, they may not appear in the story: ${missing.map((v) => v.word).join(", ")}.`);
  return { problems, notes };
}

export function checkReading(r: Reading, story: Story, level: GenLevel): Check & { reading: Reading } {
  const problems: string[] = [];
  const notes: string[] = [];
  const t = ` ${norm(story.paragraphs.join(" "))} `;
  const maxWords = level === "A1" ? 1 : 2;
  const completion = r.completion.filter((c) => {
    const a = norm(c.answer);
    const ok = a && words(a) <= maxWords + (/\d/.test(a) ? 1 : 0) && t.includes(` ${a} `) && c.sentence.includes("___");
    return ok;
  });
  if (completion.length < 3) problems.push(`Sentence completion: the answers must be ${maxWords === 1 ? "ONE word" : "one or two words"} copied exactly from the story, and each sentence needs ___ for the gap.`);
  else if (completion.length < r.completion.length) notes.push(`${r.completion.length - completion.length} sentence-completion item(s) were dropped because the answer was not copied from the story.`);
  const headings = r.headings.filter((h) => LETTERS.indexOf(h.paragraph.toUpperCase()) < story.paragraphs.length);
  if (headings.length < 2) problems.push(`Matching headings must use paragraph letters A–${LETTERS[story.paragraphs.length - 1]}.`);
  if (LEVEL_SPEC[level].ynng && (r.ynng?.length ?? 0) < 2) problems.push("C1 and C2 lessons need 3 Yes / No / Not Given statements about the writer's views.");
  if (!r.tfng.some((x) => x.answer === "NOT GIVEN")) notes.push("No True/False/Not Given statement has the answer NOT GIVEN; you may want to change one.");
  return { problems, notes, reading: { ...r, completion, headings } };
}

export function checkPractice(p: Practice): Check {
  const problems: string[] = [];
  const cols = p.task1.columns.length;
  const rows = p.task1.rows.filter((r) => r.length === cols);
  if (rows.length < 3) problems.push(`The Task 1 table needs at least 3 rows with ${cols} cells each.`);
  if (!rows.every((r) => r.slice(1).some((c) => /\d/.test(c)))) problems.push("The Task 1 table needs numbers in it.");
  return { problems, notes: [] };
}

// ---------------------------------------------------------------- the lesson text

const READING_INTRO: Record<"gentle" | "real" | "ten" | "eight", string> = {
  gentle: "This is a gentle first step towards IELTS: short statements and one-word answers.",
  real: "This is real IELTS practice, so some questions may feel hard at your level. Read the story again before you answer.",
  ten: "Aim to finish these questions in about 10 minutes, as in the real test.",
  eight: "Aim to finish these questions in about 8 minutes. Watch out for paraphrases: the answers rarely use the same words as the question.",
};
function readingIntro(level: GenLevel) {
  if (level === "A1") return READING_INTRO.gentle;
  if (level === "A2" || level === "A2–B1") return READING_INTRO.real;
  if (level === "C1" || level === "C2") return READING_INTRO.eight;
  return READING_INTRO.ten;
}
function levelTip(level: GenLevel) {
  if (level === "A1") return "Level tip (A1): write short, simple sentences. Use *is*, *are*, *has* and *have*, and numbers from the table. It is fine to write less than the IELTS word count.";
  if (level === "A2" || level === "A2–B1") return "Level tip (A2–B1): this is real IELTS practice, so it is hard at your level. Aim for 80–120 words in Task 1 and 120–180 words in Task 2. Use short, clear sentences and words from this lesson.";
  if (level === "B1" || level === "B1–B2") return "Level tip (B1–B2): aim for band 5.5–6.5. In Task 1, start with an overview: the biggest number or the biggest change. In Task 2, give your opinion in the introduction and support it with two clear reasons and examples.";
  if (level === "B2" || level === "B2–C1") return "Band 7 tip: in Task 1, group the data and compare it rather than listing every number. In Task 2, keep one clear position from the introduction to the conclusion and use precise vocabulary from the article.";
  return "Band 7+ tip: in Task 1, group the data and compare it rather than listing every number. In Task 2, keep one clear position from the introduction to the conclusion and use precise vocabulary from the article.";
}

const sentenceEnd = (s: string) => (/[.?!…"”*)]$/.test(s) ? s : `${s}.`);

function quiz(question: string, options: string[], at: number) {
  return [`? ${clean(question)}`, ...options.map((o, i) => `${i === at ? "(x)" : "( )"} ${clean(o)}`)].join("\n");
}

/** Turns the three AI answers into one lesson body in the Aenglish format. */
export function renderLesson(input: GenInput, s: Story, r: Reading, p: Practice): string {
  const { level, type } = input;
  const spec = LEVEL_SPEC[level];
  const out: string[] = [];
  const seed = s.title;

  out.push(...s.paragraphs.map((x) => x.replace(/\s*\n+\s*/g, " ").replace(/^[#>?_|\-\s]+/, "").replace(/::/g, ":").trim()));

  out.push("## Key vocabulary");
  out.push(s.vocab.map((v) => `${clean(v.word)} :: ${clean(v.meaning)} :: ${clean(v.example)}`).join("\n"));

  out.push("## Check your understanding");
  s.quiz.forEach((q, i) => {
    const { items, at } = place(q.correct, q.wrong, `${seed}${i}`);
    out.push(quiz(q.question, items, at));
  });

  out.push("## IELTS Reading practice");
  out.push(`> These questions follow the IELTS Academic Reading test. On a computer screen, the paragraphs of the story are labelled A, B, C… ${readingIntro(level)}`);
  out.push(
    "**True / False / Not Given.** Do the following statements agree with the information in the text? Choose **TRUE** if the statement agrees with the information, **FALSE** if the statement contradicts the information, or **NOT GIVEN** if there is no information on this.",
  );
  for (const x of r.tfng) out.push(quiz(sentenceEnd(clean(x.statement)), ["TRUE", "FALSE", "NOT GIVEN"], ["TRUE", "FALSE", "NOT GIVEN"].indexOf(x.answer)));
  if (spec.ynng && r.ynng?.length) {
    out.push(
      "**Yes / No / Not Given.** Do the following statements agree with the views of the writer? Choose **YES** if the statement agrees with the views of the writer, **NO** if it contradicts them, or **NOT GIVEN** if it is impossible to say what the writer thinks about this.",
    );
    for (const x of r.ynng) out.push(quiz(sentenceEnd(clean(x.statement)), ["YES", "NO", "NOT GIVEN"], ["YES", "NO", "NOT GIVEN"].indexOf(x.answer)));
  }
  out.push("**Matching headings.** Choose the best heading for each paragraph.");
  const seen = new Set<string>();
  [...r.headings]
    .sort((a, b) => a.paragraph.localeCompare(b.paragraph))
    .forEach((h, i) => {
      const L = h.paragraph.toUpperCase();
      if (seen.has(L)) return;
      seen.add(L);
      const para = s.paragraphs[LETTERS.indexOf(L)];
      const { items, at } = place(h.correct, h.wrong, `${seed}h${i}`);
      out.push(quiz(`Paragraph ${L} ("${opening(para)}")`, items, at));
    });
  out.push(
    `**Sentence completion.** Complete the sentences below. Choose **${level === "A1" ? "ONE WORD AND/OR A NUMBER" : "NO MORE THAN TWO WORDS AND/OR A NUMBER"}** from the text for each answer.`,
  );
  out.push(
    r.completion
      .map((c) => {
        const answers = [cell(c.answer)];
        const pct = c.answer.match(/^(\d[\d,.]*)%$/);
        if (pct) answers.push(`${pct[1]} percent`);
        const [before, ...rest] = c.sentence.split(/_{3,}/);
        return `_ ${clean(before)} [[${answers.join("|")}]]${rest.join(" ").replace(/\s+/g, " ").replace(/\[\[|\]\]|::/g, "")}`.replace(/\s+$/, "");
      })
      .join("\n"),
  );

  out.push(`## Grammar spot: ${clean(p.grammar.title)}`);
  out.push(p.grammar.examples.map((e) => `- ${clean(e)}`).join("\n"));
  out.push(`> ${clean(p.grammar.tip)}`);

  out.push(type === "topic" ? "## Talk about it (IELTS Speaking style)" : "## Talk about it");
  out.push(p.talk.map((q) => `- ${clean(q)}`).join("\n"));

  if (type === "news") {
    out.push("## Write");
    const w = clean(p.write).replace(/^write [\d–-]+ words:?\s*/i, "");
    out.push(`Write ${spec.writeWords} words: "${w.replace(/^"|"$/g, "")}"`);
  }

  out.push("## IELTS Writing practice");
  const cols = p.task1.columns.length;
  const rows = p.task1.rows.filter((row) => row.length === cols);
  let intro = clean(p.task1.intro).replace(/\s*\((practice data|invented)[^)]*\)/gi, "").replace(/[.\s]+$/, "");
  if (!/^the table/i.test(intro)) intro = `The table below shows ${intro.replace(/^(this|the) (table|data) (below )?shows?\s*/i, "")}`;
  if (level === "A1") {
    out.push(`**Task 1 · IELTS starter.** ${intro} (practice data). Write about the main facts and compare them. Write at least 50 words.`);
  } else {
    out.push(
      `**Task 1 · about 20 minutes.** ${intro} (practice data invented for this task). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`,
    );
  }
  out.push([p.task1.columns, ...rows].map((row) => `| ${row.map(cell).join(" | ")} |`).join("\n"));
  const t2 = clean(p.task2).replace(/^\*+|\*+$/g, "");
  if (level === "A1") out.push(`**Task 2 · IELTS starter.** *${t2}* Give reasons and examples. Write at least 80 words.`);
  else
    out.push(
      `**Task 2 · about 40 minutes.** Write about the following topic: *${t2}* Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.`,
    );
  out.push(`> ${levelTip(level)}`);

  const source = clean(input.source) || (input.facts.trim() ? "facts supplied by the teacher" : "general knowledge");
  out.push(`Source of facts: ${source.replace(/[.\s]+$/, "")}. Text written by Aenglish.`);
  return out.join("\n\n");
}
