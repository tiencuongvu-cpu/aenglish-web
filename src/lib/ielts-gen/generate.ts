/**
 * AI writer for IELTS questions the admin adds (server only).
 *
 * The admin types (or pastes) a question; the free AI (Gemini or Groq, see src/lib/ai/chat.ts)
 * fills in everything a built-in item has: title, topic, question type, Task 1 chart data, plan,
 * two Band 9 answers with examiner notes per criterion and "Language to remember" for each.
 * To stay under the Groq free limit (about 8,000 tokens a minute) the work is split into small
 * steps that the admin page runs one after another (see STEPS). Each step's answer is checked
 * (shape, word counts, quotes in the study notes, Task 1 figures) and retried once with the
 * problems listed; small study-note slips are repaired by dropping the bad lines.
 */
import { z, type ZodType } from "zod";
import { GEMINI_BASE, geminiModel } from "@/lib/ai/chat";
import { classifyFigures } from "@/lib/band-proof";
import { callJson } from "@/lib/lesson-gen/generate";
import { SPEAK_TOPICS, STOPIC_LABEL, wordCount } from "@/lib/speaking/types";
import { studyIssues, type Study } from "@/lib/study";
import { TYPE_GUIDE } from "@/lib/writing/guide";
import { CALIBRATION } from "@/lib/writing/rubric";
import { visualAsText } from "@/lib/writing/text";
import { TASK1_TYPES, TASK2_TYPES, TYPE_LABEL, WRITING_TOPICS, countWords, type Visual } from "@/lib/writing/types";
import { LongTurnSchema, PlanSchema, SpeakQuestionSchema, StudySchema, VisualSchema, WSampleSchema, type ItemKind } from "./schemas";

export type GenInput = { kind: ItemKind; question: string; data: string; notes: string };
export type StepName = "frame" | "sample1" | "sample2" | "study" | "part3";
export type StepResult = { ok: true; data: Record<string, unknown>; notes: string[]; model: string } | { ok: false; wait?: number; error: string };

/** The steps the admin page runs, in order, for each kind of item. */
export const STEPS: Record<ItemKind, { step: StepName; label: string }[]> = {
  t1: [
    { step: "frame", label: "Chart data, question type and plan" },
    { step: "sample1", label: "Band 9 answer 1 + notes" },
    { step: "sample2", label: "Band 9 answer 2 + notes" },
  ],
  t2: [
    { step: "frame", label: "Question type and plan" },
    { step: "sample1", label: "Band 9 answer 1 + notes" },
    { step: "sample2", label: "Band 9 answer 2 + notes" },
  ],
  p1: [
    { step: "frame", label: "Questions, tips, ideas and two Band 9 answers each" },
    { step: "study", label: "Language to remember" },
  ],
  p2: [
    { step: "frame", label: "Cue card and how to prepare" },
    { step: "sample1", label: "Band 9 long turn 1 + notes" },
    { step: "sample2", label: "Band 9 long turn 2 + notes" },
    { step: "part3", label: "Part 3 questions with two Band 9 answers each" },
  ],
};

const SYSTEM = `You are a senior Academic IELTS examiner and materials writer for Aenglish, an online English school for Vietnamese learners (teacher An).
Write natural, precise British English. Every model answer must truly deserve Band 9 from a strict examiner: it answers the exact question, has one clear position or overview, logical paragraphing, precise vocabulary used naturally (never showy), a wide range of accurate grammar, and no errors.
Write original material. Never copy from Cambridge or any published book; never mention Cambridge.
Never invent statistics beyond the data given; use well-known general knowledge only.
Reply with ONE JSON object only, in the exact shape requested, with no markdown around it.`;

const STUDY_SHAPE = `{"grammar":[["grammar point","EXACT quote from the answer","why it works / how to reuse it"]],"vocab":[["word or short phrase EXACTLY as in the answer","simple English meaning"]],"phrases":["collocation copied EXACTLY from the answer"],"idioms":[["idiom EXACTLY as in the answer","meaning"]],"sentences":["one whole sentence copied EXACTLY from the answer"]}`;
const STUDY_RULES = `"study" = "Language to remember": 3 grammar points, 5 vocabulary items, 5 phrases, 0–2 idioms and 1–2 sentences worth learning by heart. Every quote, term, phrase and sentence must be copied character for character from the answer text.`;

const MAX = { frame: 3400, sample: 3200, study: 2400, part3: 3600 };
const T = 0.6;

function questionBlock(i: GenInput) {
  return `The teacher's question (keep its meaning and wording; only tidy spelling and layout):
"""
${i.question.trim().slice(0, 2500)}
"""${i.data.trim() ? `\nData / description of the visual from the teacher (use ONLY these figures):\n"""\n${i.data.trim().slice(0, 3000)}\n"""` : ""}${i.notes.trim() ? `\nTeacher's notes: ${i.notes.trim().slice(0, 600)}` : ""}`;
}

/** Problems in a study note, and a repaired copy with the lines that are not in the text removed. */
function repairStudy(study: Study, text: string, label: string) {
  const issues = studyIssues(study, text, label, { minGrammar: 2, minVocab: 3, minPhrases: 3 });
  const bad = (q: string) => issues.some((x) => x.includes(`"${q.slice(0, 60)}`) || x.includes(`"${q}"`));
  const fixed: Study = {
    grammar: study.grammar.filter(([, ex]) => !bad(ex)),
    vocab: study.vocab.filter(([t]) => !bad(t)),
    phrases: study.phrases.filter((p) => !bad(p)),
    idioms: (study.idioms ?? []).filter(([t]) => !bad(t)),
    sentences: (study.sentences ?? []).filter((q) => !bad(q)),
  };
  const enough = fixed.grammar.length >= 2 && fixed.vocab.length >= 3 && fixed.phrases.length >= 3;
  return { issues, fixed, enough };
}

/** Runs one AI call with up to two tries; the second try is told what was wrong. */
async function run<T>(prompt: (fix: string) => string, schema: ZodType<T>, maxTokens: number, check: (d: T) => { problems: string[]; notes: string[]; fixed?: T }): Promise<StepResult> {
  let fix = "";
  let last: { data: T; notes: string[]; model: string } | null = null;
  for (let i = 0; i < 2; i++) {
    const r = await callJson({ system: SYSTEM, user: prompt(fix), schema, maxTokens, temperature: T });
    if ("wait" in r) return { ok: false, wait: r.wait, error: r.error };
    if (!("data" in r)) {
      if (i === 0 && !/key is set|today's free limit/.test(r.error)) {
        fix = "\n\nIMPORTANT: your previous answer was not valid JSON in the requested shape (or a part was too short). Follow the shape and lengths exactly.";
        continue;
      }
      return { ok: false, error: r.error };
    }
    const c = check(r.data);
    if (!c.problems.length) return { ok: true, data: (c.fixed ?? r.data) as Record<string, unknown>, notes: c.notes, model: r.model };
    last = { data: c.fixed ?? r.data, notes: [...c.notes, ...c.problems.map((p) => `Check: ${p}`)], model: r.model };
    fix = `\n\nIMPORTANT: your previous answer had these problems. Fix them:\n- ${c.problems.join("\n- ")}`;
  }
  // Second try still had small problems: keep it, and show the problems to the admin to check.
  if (last) return { ok: true, data: last.data as Record<string, unknown>, notes: last.notes, model: last.model };
  return { ok: false, error: "The AI did not answer." };
}

// ------------------------------------------------------------------------------------------------
// Writing
// ------------------------------------------------------------------------------------------------
const FrameT1 = z.object({ title: z.string().min(3).max(120), topic: z.string(), type: z.enum(TASK1_TYPES), prompt: z.string().min(20), visuals: z.array(VisualSchema).min(1).max(3), plan: PlanSchema });
const FrameT2 = z.object({ title: z.string().min(3).max(120), topic: z.string(), type: z.enum(TASK2_TYPES), prompt: z.string().min(20), plan: PlanSchema });
const topicIds = WRITING_TOPICS.map((t) => t.id);

const VISUAL_SHAPES = `Visual shapes (choose the one that matches; a "mixed" task has 2 visuals):
- line: {"kind":"line","title":"","unit":"","x":["2000","2005"],"series":[{"name":"","values":[1,2]}],"yLabel":""}  (one value per x label)
- bar: {"kind":"bar","title":"","unit":"","categories":["",""],"series":[{"name":"","values":[1,2]}]}  (one value per category)
- pie: {"kind":"pie","title":"","pies":[{"label":"1990","slices":[{"name":"","value":40}]}]}  (values are percentages adding to 100)
- table: {"kind":"table","title":"","columns":["",""],"rows":[["",1]],"note":""}
- process: {"kind":"process","title":"","steps":[{"label":"","note":""}],"cycle":false,"natural":false}
- map: {"kind":"map","title":"","maps":[{"label":"1990","features":[{"type":"building","x":10,"y":10,"w":20,"h":12,"label":"School"}]}]}  (grid 100 wide x 70 high; types: building, area, trees, water, road, path, field, car, sport)`;

function frameWriting(i: GenInput): Promise<StepResult> {
  const t1 = i.kind === "t1";
  return run(
    (fix) => `Turn this into a complete Academic IELTS Writing Task ${t1 ? 1 : 2} item for our question bank.
${questionBlock(i)}

Return:
- "title": a short list title (3–8 words), e.g. ${t1 ? '"Water use by sector, 1950–2020"' : '"Should unpaid internships be banned?"'}.
- "topic": one of ${topicIds.join(", ")}.
- "type": one of ${(t1 ? TASK1_TYPES : TASK2_TYPES).map((x) => `${x} (${TYPE_LABEL[x]})`).join(", ")}.
- "prompt": the task as the candidate sees it, WITHOUT the standard lines ("You should spend about…", "Write at least…"). ${t1 ? 'Task 1 style: "The graph below shows … Summarise the information by selecting…" is NOT needed; just the first sentence describing the visual.' : "Keep the statement and the question on separate lines (use \\n\\n)."}
${t1 ? `- "visuals": the chart/table/diagram/map as data so the website can draw it. Use the teacher's figures exactly; if the teacher gave none, create realistic, internally consistent figures. Units in "unit".\n${VISUAL_SHAPES}\n` : ""}- "plan": how a Band 9 candidate plans it:
  "thinking": 3 short notes on analysing the question (key words, traps, what must be covered);
  "thesis": ${t1 ? "the overview in one sentence (main trends/features, no numbers)" : "the position in one sentence"};
  "paragraphs": 4 items with "role" (Introduction, ${t1 ? "Overview, Body 1, Body 2" : "Body 1, Body 2, Conclusion"}), "idea" (the ONE main idea/job of the paragraph) and "develop" (0–3 short notes: ${t1 ? "the data to select and compare" : "explanation → example → result"});
  "language": 6–8 useful topic collocations.
Follow the usual IELTS structure for the type you chose.

Shape: {"title":"","topic":"","type":"","prompt":""${t1 ? ',"visuals":[]' : ""},"plan":{"thinking":["","",""],"thesis":"","paragraphs":[{"role":"","idea":"","develop":[""]}],"language":[""]}}${fix}`,
    (t1 ? FrameT1 : FrameT2) as ZodType<z.infer<typeof FrameT1> | z.infer<typeof FrameT2>>,
    MAX.frame,
    (d) => {
      const problems: string[] = [];
      if (!topicIds.includes(d.topic as (typeof topicIds)[number])) problems.push(`"topic" must be one of: ${topicIds.join(", ")}.`);
      if (t1 && "visuals" in d && d.type === "mixed" && d.visuals.length < 2) problems.push('A "mixed" task needs 2 visuals.');
      return { problems, notes: [] };
    },
  );
}

function sampleWriting(i: GenInput, frame: Record<string, unknown>, n: 1 | 2, other?: { approach: string }): Promise<StepResult> {
  const t1 = i.kind === "t1";
  const plan = frame.plan as z.infer<typeof PlanSchema>;
  const visuals = (frame.visuals ?? []) as Visual[];
  const words = t1 ? [170, 220] : [270, 330];
  const guide = TYPE_GUIDE[frame.type as keyof typeof TYPE_GUIDE];
  return run(
    (fix) => `Write Band 9 model answer ${n} of 2 for this Academic IELTS Writing Task ${t1 ? 1 : 2}.
Task: ${frame.prompt}
${t1 ? `The visual(s):\n${visuals.map(visualAsText).join("\n\n")}\n` : ""}Question type: ${TYPE_LABEL[frame.type as keyof typeof TYPE_LABEL]}. Best structure: ${guide?.structure.join(" ")} Avoid: ${guide?.trap}
Plan: ${plan.thesis} ${plan.paragraphs.map((p) => `${p.role}: ${p.idea}`).join(" | ")}
${n === 2 ? `Answer 1 used the approach "${other?.approach}". Answer 2 MUST take a clearly different approach (${t1 ? "a different grouping or order of the data" : "a different position or a different line of argument"}), still Band 9.` : ""}
What Band 9 looks like: ${CALIBRATION[0]} ${CALIBRATION[5]}

Return:
- "approach": short name of the approach (3–6 words).
- "text": the answer, ${words[0]}–${words[1]} words, 4 paragraphs separated by a blank line (\\n\\n).${t1 ? " Use ONLY figures from the visual (exact values, or simple sums/differences); an overview with no numbers." : ""}
- "notes": why it is Band 9, one note per criterion (2–3 sentences each, quoting short phrases from the text): "ta" (${t1 ? "Task Achievement" : "Task Response"}), "cc", "lr", "gra".
- ${STUDY_RULES}

Shape: {"approach":"","text":"","notes":{"ta":"","cc":"","lr":"","gra":""},"study":${STUDY_SHAPE}}${fix}`,
    WSampleSchema,
    MAX.sample,
    (d) => {
      const problems: string[] = [];
      const notes: string[] = [];
      const w = countWords(d.text);
      if (w < words[0] - 15 || w > words[1] + 40) problems.push(`The answer has ${w} words; it must have ${words[0]}–${words[1]}.`);
      if (d.text.split(/\n\s*\n/).length < 3) problems.push("The answer must have 4 paragraphs separated by a blank line.");
      if (t1) {
        const unknown = classifyFigures(d.text, visuals).unknown;
        if (unknown.length) problems.push(`These figures are not in the visual: ${unknown.slice(0, 6).join(", ")}. Use only the figures in the data.`);
      }
      const st = repairStudy(d.study, d.text, `Answer ${n}`);
      if (st.issues.length && !st.enough) problems.push(...st.issues.slice(0, 5));
      else if (st.issues.length) notes.push(`Removed ${st.issues.length} study line(s) that were not quoted exactly from answer ${n}.`);
      return { problems, notes, fixed: { ...d, study: st.fixed } };
    },
  );
}

// ------------------------------------------------------------------------------------------------
// Speaking
// ------------------------------------------------------------------------------------------------
const topicList = SPEAK_TOPICS.map((t) => `${t} (${STOPIC_LABEL[t]})`).join(", ");
const QSHAPE = `{"q":"","tip":"","ideas":["","",""],"sample":"","sample2":"","why":""}`;

function frameP1(i: GenInput): Promise<StepResult> {
  return run(
    (fix) => `Turn this into a complete IELTS Speaking Part 1 topic for our question bank.
${questionBlock(i)}

If the teacher gave only a topic or fewer than 4 questions, add natural Part 1 questions on the same topic so there are exactly 4 (keep the teacher's questions first and unchanged).
Return:
- "title": the topic name (1–4 words), e.g. "Festivals".
- "topic": one of ${topicList}.
- "questions": 4 items, each with "q" (the question), "tip" (one line: how to answer), "ideas" (3 keyword ideas to plan in 2 seconds), "sample" (Band 9 answer, 40–70 words, natural spoken English with contractions, a direct answer first then a reason/example), "sample2" (a second Band 9 answer, 40–70 words, a DIFFERENT angle), "why" (2 sentences: why both answers are Band 9, quoting short phrases).
- "language": 6–8 useful topic words/phrases.

Shape: {"title":"","topic":"","questions":[${QSHAPE}],"language":[""]}${fix}`,
    z.object({ title: z.string().min(2).max(80), topic: z.enum(SPEAK_TOPICS), questions: z.array(SpeakQuestionSchema).min(3).max(6), language: z.array(z.string()).min(4).max(12) }),
    MAX.frame,
    (d) => {
      const problems: string[] = [];
      d.questions.forEach((q, k) => {
        for (const [name, t] of [["sample", q.sample], ["sample2", q.sample2]] as const) {
          const w = wordCount(t);
          if (w < 30 || w > 95) problems.push(`Question ${k + 1} ${name} has ${w} words; it must have 40–70.`);
        }
      });
      return { problems, notes: [] };
    },
  );
}

function studyP1(frame: Record<string, unknown>): Promise<StepResult> {
  const qs = frame.questions as z.infer<typeof SpeakQuestionSchema>[];
  const text = qs.map((q) => `${q.sample}\n${q.sample2 ?? ""}`).join("\n");
  return run(
    (fix) => `Write the "Language to remember" box for these Band 9 IELTS Speaking Part 1 answers.
Answers:
"""
${text}
"""
${STUDY_RULES.replace('"study" = ', "")}

Shape: {"study":${STUDY_SHAPE}}${fix}`,
    z.object({ study: StudySchema }),
    MAX.study,
    (d) => {
      const st = repairStudy(d.study, text, "Part 1");
      if (st.issues.length && !st.enough) return { problems: st.issues.slice(0, 5), notes: [] };
      return { problems: [], notes: st.issues.length ? [`Removed ${st.issues.length} study line(s) that were not quoted exactly.`] : [], fixed: { study: st.fixed } };
    },
  );
}

function frameP2(i: GenInput): Promise<StepResult> {
  return run(
    (fix) => `Turn this into a complete IELTS Speaking Part 2 cue card for our question bank.
${questionBlock(i)}

Return:
- "title": a short list title (2–6 words).
- "topic": one of ${topicList}.
- "cue": "Describe …" (one line).
- "points": the 3 (or 4) "You should say:" points, each short and without a full stop.
- "explain": the last line, starting "and explain …".
- "thinking": 3 short notes on how to choose a story and use the minute of preparation.
- "language": 6–8 useful topic phrases.

Shape: {"title":"","topic":"","cue":"","points":["","",""],"explain":"","thinking":["","",""],"language":[""]}${fix}`,
    z.object({ title: z.string().min(2).max(80), topic: z.enum(SPEAK_TOPICS), cue: z.string().min(10), points: z.array(z.string()).min(3).max(4), explain: z.string().min(10), thinking: z.array(z.string()).min(2).max(5), language: z.array(z.string()).min(4).max(12) }),
    MAX.frame,
    (d) => ({ problems: /^and explain/i.test(d.explain) ? [] : ['"explain" must start with "and explain".'], notes: [] }),
  );
}

function longTurn(frame: Record<string, unknown>, n: 1 | 2, other?: { approach: string }): Promise<StepResult> {
  return run(
    (fix) => `Write Band 9 long turn ${n} of 2 for this IELTS Speaking Part 2 card.
Card: ${frame.cue} You should say: ${(frame.points as string[]).join("; ")}; ${frame.explain}
${n === 2 ? `Long turn 1 used the approach "${other?.approach}". Long turn 2 MUST tell a different story or take a different angle.` : ""}
Return:
- "approach": short name of the approach (3–6 words), e.g. "Story in time order".
- "notes": the 1-minute notes a candidate could write: 4–6 keyword lines.
- "text": the talk, 230–290 words (about 2 minutes), natural spoken British English with contractions, 4–5 paragraphs separated by a blank line, covering every point on the card, with a personal, specific story.
- "why": why it is Band 9, one note per criterion (1–2 sentences each, quoting short phrases): "fc" (Fluency & Coherence), "lr", "gra", "pr" (what to imitate in delivery: stress, pausing, intonation).
- ${STUDY_RULES}

Shape: {"approach":"","notes":["",""],"text":"","why":{"fc":"","lr":"","gra":"","pr":""},"study":${STUDY_SHAPE}}${fix}`,
    LongTurnSchema,
    MAX.sample,
    (d) => {
      const problems: string[] = [];
      const notes: string[] = [];
      const w = wordCount(d.text);
      if (w < 210 || w > 330) problems.push(`The talk has ${w} words; it must have 230–290.`);
      const st = repairStudy(d.study, d.text, `Long turn ${n}`);
      if (st.issues.length && !st.enough) problems.push(...st.issues.slice(0, 5));
      else if (st.issues.length) notes.push(`Removed ${st.issues.length} study line(s) that were not quoted exactly from long turn ${n}.`);
      return { problems, notes, fixed: { ...d, study: st.fixed } };
    },
  );
}

function part3(frame: Record<string, unknown>): Promise<StepResult> {
  return run(
    (fix) => `Write the IELTS Speaking Part 3 discussion for this Part 2 card: ${frame.cue}
Return:
- "part3": exactly 4 abstract discussion questions linked to the card (society, causes, comparisons, the future), each with "q", "tip" (one line), "ideas" (3 keyword ideas), "sample" (Band 9 answer, 40–75 words: direct answer, reason, example, a nuance), "sample2" (a second Band 9 answer, 40–75 words, a DIFFERENT angle), "why" (2 sentences, quoting short phrases).
- "part3Study": "Language to remember" for the eight answers together. ${STUDY_RULES.replace('"study" = "Language to remember": ', "")}

Shape: {"part3":[${QSHAPE}],"part3Study":${STUDY_SHAPE}}${fix}`,
    z.object({ part3: z.array(SpeakQuestionSchema).min(3).max(6), part3Study: StudySchema }),
    MAX.part3,
    (d) => {
      const problems: string[] = [];
      d.part3.forEach((q, k) => {
        for (const [name, t] of [["sample", q.sample], ["sample2", q.sample2]] as const) {
          const w = wordCount(t);
          if (w < 30 || w > 110) problems.push(`Question ${k + 1} ${name} has ${w} words; it must have 40–75.`);
        }
      });
      const text = d.part3.map((q) => `${q.sample}\n${q.sample2}`).join("\n");
      const st = repairStudy(d.part3Study, text, "Part 3");
      if (st.issues.length && !st.enough) problems.push(...st.issues.slice(0, 5));
      return { problems, notes: st.issues.length && st.enough ? [`Removed ${st.issues.length} study line(s) that were not quoted exactly.`] : [], fixed: { ...d, part3Study: st.fixed } };
    },
  );
}

/** One step of making an item. `done` holds the answers of the earlier steps. */
export function runStep(i: GenInput, step: StepName, done: Partial<Record<StepName, Record<string, unknown>>>): Promise<StepResult> {
  const frame = done.frame;
  if (step === "frame") return i.kind === "p1" ? frameP1(i) : i.kind === "p2" ? frameP2(i) : frameWriting(i);
  if (!frame) return Promise.resolve({ ok: false, error: "The first step is missing. Please start again." });
  const first = done.sample1 as { approach: string } | undefined;
  if (i.kind === "t1" || i.kind === "t2") {
    if (step === "sample1") return sampleWriting(i, frame, 1);
    if (step === "sample2") return sampleWriting(i, frame, 2, first);
  }
  if (i.kind === "p1" && step === "study") return studyP1(frame);
  if (i.kind === "p2") {
    if (step === "sample1") return longTurn(frame, 1);
    if (step === "sample2") return longTurn(frame, 2, first);
    if (step === "part3") return part3(frame);
  }
  return Promise.resolve({ ok: false, error: "Unknown step." });
}

/** Put the step answers together into one bank item (validated later with the full schema). */
export function assemble(kind: ItemKind, id: string, done: Partial<Record<StepName, Record<string, unknown>>>) {
  const f = done.frame ?? {};
  if (kind === "t1" || kind === "t2")
    return { id, task: kind === "t1" ? 1 : 2, type: f.type, topic: f.topic, title: f.title, prompt: f.prompt, ...(kind === "t1" ? { visuals: f.visuals } : {}), plan: f.plan, samples: [done.sample1, done.sample2] };
  if (kind === "p1") return { id, part: 1, topic: f.topic, title: f.title, questions: f.questions, language: f.language, study: done.study?.study };
  return {
    id,
    part: 2,
    topic: f.topic,
    title: f.title,
    cue: f.cue,
    points: f.points,
    explain: f.explain,
    thinking: f.thinking,
    samples: [done.sample1, done.sample2],
    language: f.language,
    part3: done.part3?.part3,
    part3Study: done.part3?.part3Study,
  };
}

/** Quality checks on a whole item (shown to the admin before publishing; they do not block saving). */
export function itemWarnings(item: Record<string, unknown>): string[] {
  const out: string[] = [];
  const id = String(item.id ?? "");
  if (id.startsWith("t")) {
    const t1 = id.startsWith("t1");
    const samples = (item.samples ?? []) as { text: string; study?: Study }[];
    samples.forEach((s, k) => {
      const w = countWords(s.text ?? "");
      if (t1 ? w < 150 : w < 250) out.push(`Answer ${k + 1} has only ${w} words (minimum ${t1 ? 150 : 250}).`);
      if (t1) for (const u of classifyFigures(s.text ?? "", (item.visuals ?? []) as unknown[]).unknown) out.push(`Answer ${k + 1}: the figure ${u} is not in the chart data.`);
      out.push(...studyIssues(s.study, s.text ?? "", `Answer ${k + 1}`));
    });
  } else if (id.startsWith("p1")) {
    const qs = (item.questions ?? []) as { sample: string; sample2?: string }[];
    out.push(...studyIssues(item.study as Study, qs.map((q) => `${q.sample}\n${q.sample2 ?? ""}`).join("\n"), "Part 1"));
  } else {
    const samples = (item.samples ?? []) as { text: string; study?: Study }[];
    samples.forEach((s, k) => out.push(...studyIssues(s.study, s.text ?? "", `Long turn ${k + 1}`)));
    const p3 = (item.part3 ?? []) as { sample: string; sample2?: string }[];
    out.push(...studyIssues(item.part3Study as Study, p3.map((q) => `${q.sample}\n${q.sample2 ?? ""}`).join("\n"), "Part 3"));
  }
  return out;
}

// ------------------------------------------------------------------------------------------------
// Reading a question from photos or scans (Task 1 charts, printed questions, cue cards)
// ------------------------------------------------------------------------------------------------
const ReadSchema = z.object({ question: z.string().max(4000), data: z.string().max(6000).default(""), notes: z.string().max(1000).default("") });
export type ReadResult = { ok: true; question: string; data: string; notes: string; model: string } | { ok: false; wait?: number; error: string };

function visionProviders() {
  const out: { name: string; base: string; key: string; model: string }[] = [];
  const gemini = process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY || "";
  if (gemini) out.push({ name: "gemini", base: GEMINI_BASE, key: gemini, model: geminiModel(process.env.VISION_GEMINI_MODEL) });
  const groq = process.env.WRITING_AI_API_KEY || process.env.AI_API_KEY || process.env.GROQ_API_KEY || process.env.GROQ || process.env.GROK || process.env.GROK_API_KEY || "";
  if (groq) out.push({ name: "groq", base: (process.env.WRITING_AI_BASE_URL || process.env.AI_BASE_URL || "https://api.groq.com/openai/v1").replace(/\/+$/, ""), key: groq, model: process.env.VISION_AI_MODEL || "qwen/qwen3.8-27b" });
  return out;
}
export const visionReady = () => visionProviders().length > 0;

/** Read the question (and, for Task 1, every figure in the visual) from up to 3 images. */
export async function readImages(kind: ItemKind, images: string[], typed: string): Promise<ReadResult> {
  const what =
    kind === "t1"
      ? `an Academic IELTS Writing Task 1 question and its visual (chart, table, process diagram or map). Copy the question sentence(s) into "question". In "data", write out EVERYTHING the visual shows as plain text, so that someone could redraw it: the type of visual, its title, axis labels and units, every category or year, and every value (read values from gridlines as precisely as you can; say "about" where you estimate). For a process, list the steps in order; for maps, describe each feature with its position (north/south/east/west, near/next to) and what changed.`
      : kind === "t2"
        ? `an Academic IELTS Writing Task 2 question. Copy the statement and the question into "question" exactly, keeping line breaks.`
        : kind === "p1"
          ? `IELTS Speaking Part 1 questions. Copy the topic name and every question into "question", one per line.`
          : `an IELTS Speaking Part 2 cue card (and maybe Part 3 questions). Copy the card exactly into "question" ("Describe…", "You should say:", the points, "and explain…"), then any Part 3 questions, one per line.`;
  const providers = visionProviders();
  if (!providers.length) return { ok: false, error: "No free AI key is set on the server (GROK or GEMINI_API_KEY)." };
  let last = "";
  for (const p of providers) {
    try {
      const res = await fetch(`${p.base}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.key}` },
        body: JSON.stringify({
          model: p.model,
          messages: [
            { role: "system", content: "You copy exam questions from images accurately. Reply with ONE JSON object only." },
            {
              role: "user",
              content: [
                { type: "text", text: `The image(s) show ${what}\nDo not answer the question. Do not add anything that is not in the image.${typed.trim() ? `\nThe teacher also typed: """${typed.trim().slice(0, 1500)}"""` : ""}\nIn "notes", mention anything you could not read clearly.\nShape: {"question":"","data":"","notes":""}` },
                ...images.map((url) => ({ type: "image_url", image_url: { url } })),
              ],
            },
          ],
          response_format: { type: "json_object" },
          temperature: 0.1,
          max_tokens: 2500,
        }),
        signal: AbortSignal.timeout(80_000),
      });
      const text = await res.text();
      if (res.status === 429) {
        const m = text.match(/try again in (?:(\d+)m)?([\d.]+)s/i);
        last = `The free AI (${p.name}) is busy.`;
        if (p === providers[providers.length - 1]) return { ok: false, wait: m ? Math.ceil(Number(m[1] ?? 0) * 60 + Number(m[2])) : 30, error: last };
        continue;
      }
      if (!res.ok) throw new Error(`${p.name} answered ${res.status}: ${text.slice(0, 200)}`);
      const content = (JSON.parse(text) as { choices?: { message?: { content?: string } }[] }).choices?.[0]?.message?.content ?? "";
      const d = ReadSchema.parse(JSON.parse(content.slice(content.indexOf("{"), content.lastIndexOf("}") + 1)));
      if (!d.question.trim() && !d.data.trim()) throw new Error("nothing could be read from the image");
      return { ok: true, question: d.question.trim(), data: d.data.trim(), notes: d.notes.trim(), model: `${p.name}:${p.model}` };
    } catch (e) {
      last = (e as Error).message.slice(0, 300);
      console.error("AI (ielts read):", last);
    }
  }
  return { ok: false, error: last || "The AI could not read the image." };
}
