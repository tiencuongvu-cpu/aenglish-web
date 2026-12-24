/**
 * The General English level check (A1–C2), built from the Core English course (Vu, 17 Dec 2026).
 *
 * Part 1, grammar and vocabulary: seven questions a level, A1 to C2, taken from each level's second review
 * (the review after units 7–12, so a learner who passes a level's block already knows that course's language).
 * The learner moves up level by level and the check stops after two weak levels in a row.
 * Part 2, reading and listening: the reading of that same review and the listening of unit 12, at the highest
 * level the learner is secure at, to confirm the level with real texts.
 * The end-of-level tests are not used, so the course certificates stay fair.
 */
import { COURSE_CHECKS, COURSE_UNITS } from "@/lib/course/units";
import type { Exercise } from "@/lib/course/types";
import { markTest, publicTest } from "@/lib/ielts-tests/marking";
import type { Answers, ReadingPassage, ReadingTest, Section } from "@/lib/ielts-tests/types";
import { numberer, questionsIn, sectionOf } from "./convert";
import { CEFR_ORDER, LEVELS, type Cefr, type Lv, type Placement, type SkillResult } from "./types";

/** Questions a level in part 1. */
export const GRAMMAR_PER_LEVEL = 4;
export const VOCAB_PER_LEVEL = 3;
export const BLOCK = GRAMMAR_PER_LEVEL + VOCAB_PER_LEVEL;
/** A level block is passed with 5 of 7; a block below 4 of 7 is weak. Two weak blocks in a row end part 1. */
const PASS = 5;
const WEAK = 4;

const review = (lv: Lv) => {
  const c = COURSE_CHECKS.find((x) => x.code === `${lv}-R2`);
  if (!c) throw new Error(`No review ${lv}-R2`);
  return c;
};
const unit12 = (lv: Lv) => {
  const u = COURSE_UNITS.find((x) => x.code === `${lv}-12`);
  if (!u) throw new Error(`No unit ${lv}-12`);
  return u;
};

/** The grammar (choice) and vocabulary exercises of a level's review. */
function partsOf(lv: Lv): { grammar: Exercise; vocab: Exercise } {
  const ex = review(lv).exercises;
  const grammar = ex.find((e) => e.kind === "choice" && /grammar|tense|passive|precision|form/i.test(e.title)) ?? ex.find((e) => e.kind === "choice");
  const vocab = ex.find((e) => e.kind === "choice" && /vocab/i.test(e.title)) ?? ex.find((e) => e.kind === "gaps" && /vocab/i.test(e.title));
  if (!grammar || !vocab) throw new Error(`Review ${lv}-R2 has no grammar or vocabulary part`);
  return { grammar, vocab };
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Part 1, one page a level. Question numbers run on: A1 = 1–7, A2 = 8–14 … C2 = 36–42. */
export type Block = {
  level: Lv;
  sections: Section[];
  grammar: number[];
  vocab: number[];
};

export function partOne(): Block[] {
  const num = numberer(1);
  return LEVELS.map((lv) => {
    const { grammar, vocab } = partsOf(lv);
    const g = sectionOf(grammar, num, {
      pick: range(GRAMMAR_PER_LEVEL),
      instruction: "Choose the best answer.",
    });
    const v = sectionOf(vocab, num, {
      pick: range(VOCAB_PER_LEVEL),
      instruction: vocab.kind === "gaps" ? vocab.instruction : "Choose the best answer.",
    });
    if (!g || !v) throw new Error(`Level check part 1 ${lv}`);
    return {
      level: lv,
      sections: [g, v],
      grammar: questionsIn(g),
      vocab: questionsIn(v),
    };
  });
}

/** Part 2 at one level: the review's reading and unit 12's listening. Reading questions start at 101, listening at 201. */
export type PartTwo = {
  level: Lv;
  reading: {
    title: string;
    paragraphs: { label?: string; text: string }[];
    sections: Section[];
  };
  listening: {
    title: string;
    context: string;
    audio: string;
    sections: Section[];
  };
};

export function partTwo(lv: Lv): PartTwo {
  const r = review(lv).reading;
  const u = unit12(lv);
  if (!r) throw new Error(`Review ${lv}-R2 has no reading`);
  const rn = numberer(101);
  const rs = r.tasks.map((t) => sectionOf(t, rn)).filter((s): s is Section => !!s);
  const lettered = r.tasks.some((t) => /paragraph/i.test(t.instruction + t.title));
  const ln = numberer(201);
  const ls = u.listening.tasks.map((t) => sectionOf(t, ln)).filter((s): s is Section => !!s);
  return {
    level: lv,
    reading: {
      title: r.title,
      paragraphs: r.paras.map((text, i) => ({
        label: lettered ? "ABCDEFGHIJ"[i] : undefined,
        text,
      })),
      sections: rs,
    },
    listening: {
      title: u.listening.title,
      context: u.listening.context,
      audio: `/course-audio/${u.code.toLowerCase()}.mp3`,
      sections: ls,
    },
  };
}

/** Sections wrapped as a one-passage test, so the test marker can mark them. */
const asTest = (id: string, sections: Section[], title = ""): ReadingTest => ({
  id,
  skill: "reading",
  title,
  topics: [],
  level: "Band 5–6",
  passages: [{ title, paragraphs: [], sections } as ReadingPassage] as unknown as ReadingTest["passages"],
});

/** What the browser gets: every question, no answers. */
export function publicGeneral() {
  const blocks = partOne().map((b) => ({
    ...b,
    sections: publicTest(asTest("p1", b.sections)).passages[0].sections,
  }));
  const two = Object.fromEntries(
    LEVELS.map((lv) => {
      const p = partTwo(lv);
      return [
        lv,
        {
          ...p,
          reading: {
            ...p.reading,
            sections: publicTest(asTest("r", p.reading.sections)).passages[0].sections,
          },
          listening: {
            ...p.listening,
            sections: publicTest(asTest("l", p.listening.sections)).passages[0].sections,
          },
        },
      ];
    }),
  ) as Record<Lv, PartTwo>;
  return { blocks, two };
}

export type GeneralPublic = ReturnType<typeof publicGeneral>;

const right = (marked: Map<number, boolean>, ns: number[]) => ns.filter((n) => marked.get(n)).length;

/** Part 1 marked: the score of each level block. */
export function markPartOne(answers: Answers) {
  const blocks = partOne();
  const all = blocks.flatMap((b) => b.sections);
  const m = markTest(asTest("p1", all), answers);
  const ok = new Map(m.questions.map((q) => [q.n, q.correct]));
  return blocks.map((b) => ({
    level: b.level,
    grammar: right(ok, b.grammar),
    vocab: right(ok, b.vocab),
    total: right(ok, [...b.grammar, ...b.vocab]),
    answered: [...b.grammar, ...b.vocab].some((n) => String(answers[n] ?? "").trim()),
  }));
}

export type BlockScore = ReturnType<typeof markPartOne>[number];

/** Part 1 ends after two weak levels in a row (or after C2). */
export function stopAfter(scores: BlockScore[], upto: number) {
  if (upto >= LEVELS.length - 1) return true;
  const a = scores[upto];
  const b = scores[upto - 1];
  return !!a && !!b && a.total < WEAK && b.total < WEAK;
}

/**
 * The highest level whose block is passed, with every block below it at least "not weak".
 * One lucky block above a weak one does not count.
 */
function secure(scores: BlockScore[], pass: (s: BlockScore) => boolean, ok: (s: BlockScore) => boolean): Cefr {
  let best: Cefr = "Pre-A1";
  for (let i = 0; i < scores.length; i++) {
    if (!scores.slice(0, i).every(ok)) break;
    if (pass(scores[i])) best = scores[i].level;
  }
  return best;
}

export function levelFromPartOne(scores: BlockScore[]) {
  return {
    overall: secure(
      scores,
      (s) => s.total >= PASS,
      (s) => s.total >= WEAK,
    ),
    grammar: secure(
      scores,
      (s) => s.grammar >= 3,
      (s) => s.grammar >= 2,
    ),
    vocab: secure(
      scores,
      (s) => s.vocab >= 2,
      (s) => s.vocab >= 2,
    ),
  };
}

/** The level whose texts part 2 uses: the level the learner is secure at (A1 for a starter). */
export const partTwoLevel = (c: Cefr): Lv => (c === "Pre-A1" ? "A1" : c);

const step = (c: Cefr, d: number): Cefr => CEFR_ORDER[Math.max(0, Math.min(CEFR_ORDER.length - 1, CEFR_ORDER.indexOf(c) + d))];

/** Reading or listening at the part 2 level: 60% or more confirms that level, less is one level below. */
function textLevel(score: number, total: number, at: Lv, secureLevel: Cefr): Cefr {
  const r = total ? score / total : 0;
  if (secureLevel === "Pre-A1") return r >= 0.6 ? "A1" : "Pre-A1";
  return r >= 0.6 ? at : step(at, -1);
}

export type GeneralAnswers = {
  one: Answers;
  reading: Answers;
  listening: Answers;
};

/** Marks the whole check. The level of part 2 is worked out again from part 1, never taken from the browser. */
export function markGeneral(a: GeneralAnswers) {
  const scores = markPartOne(a.one);
  const lv = levelFromPartOne(scores);
  const at = partTwoLevel(lv.overall);
  const p2 = partTwo(at);
  const rm = markTest(asTest("r", p2.reading.sections), a.reading);
  const lm = markTest(asTest("l", p2.listening.sections), a.listening);
  const reading = textLevel(rm.score, rm.total, at, lv.overall);
  const listening = textLevel(lm.score, lm.total, at, lv.overall);
  // The pages the learner saw: up to where part 1 stopped (blank pages count as wrong, as on the page).
  let stopAt = scores.length - 1;
  for (let i = 0; i < scores.length; i++)
    if (stopAfter(scores, i)) {
      stopAt = i;
      break;
    }
  const lastAnswered = scores.reduce((n, s, i) => (s.answered ? i : n), -1);
  const reached = Math.max(stopAt, lastAnswered) + 1;
  const total1 = reached * BLOCK;
  return {
    scores,
    secure: lv.overall,
    grammarLevel: lv.grammar,
    vocabLevel: lv.vocab,
    at,
    reading: { level: reading, score: rm.score, total: rm.total },
    listening: { level: listening, score: lm.score, total: lm.total },
    grammar: {
      score: scores.slice(0, reached).reduce((n, s) => n + s.grammar, 0),
      total: reached * GRAMMAR_PER_LEVEL,
    },
    vocab: {
      score: scores.slice(0, reached).reduce((n, s) => n + s.vocab, 0),
      total: reached * VOCAB_PER_LEVEL,
    },
    partOneScore: scores.slice(0, reached).reduce((n, s) => n + s.total, 0),
    partOneTotal: total1,
  };
}

export type GeneralMark = ReturnType<typeof markGeneral>;

/** The course to start: the level after the one the learner is secure at, or the same level if both texts were hard. */
export function generalCourse(m: GeneralMark): {
  code: Lv | null;
  ielts: boolean;
} {
  if (m.secure === "Pre-A1") return { code: "A1", ielts: false };
  const below = (c: Cefr) => CEFR_ORDER.indexOf(c) < CEFR_ORDER.indexOf(m.secure);
  if (below(m.reading.level) && below(m.listening.level)) return { code: m.secure as Lv, ielts: false };
  if (m.secure === "C2") return { code: null, ielts: true };
  return {
    code: LEVELS[LEVELS.indexOf(m.secure as Lv) + 1],
    ielts: m.secure === "B2" || m.secure === "C1",
  };
}

const pct = (s: number, t: number) => (t ? Math.round((s / t) * 100) : 0);

function note(label: string, level: Cefr, s: number, t: number) {
  if (level === "Pre-A1") return `${label}: ${s} of ${t}. Start with the A1 basics; they come quickly with a teacher.`;
  return `${label}: ${s} of ${t} (${pct(s, t)}%). Secure at ${level}.`;
}

/** The result shown to the learner and saved. Course names and class picks are added by the caller. */
export function generalResult(m: GeneralMark): Omit<Placement, "course" | "courseCode" | "classes" | "summary" | "takenAt"> & { courseLevel: Lv | null; suggestIelts: boolean } {
  const c = generalCourse(m);
  const skills: Record<string, SkillResult> = {
    grammar: {
      label: "Grammar",
      score: m.grammar.score,
      total: m.grammar.total,
      level: m.grammarLevel,
      note: note("Grammar", m.grammarLevel, m.grammar.score, m.grammar.total),
    },
    vocabulary: {
      label: "Vocabulary",
      score: m.vocab.score,
      total: m.vocab.total,
      level: m.vocabLevel,
      note: note("Vocabulary", m.vocabLevel, m.vocab.score, m.vocab.total),
    },
    reading: {
      label: "Reading",
      score: m.reading.score,
      total: m.reading.total,
      level: m.reading.level,
      note: `The ${m.at} text: ${m.reading.score} of ${m.reading.total} (${pct(m.reading.score, m.reading.total)}%).`,
    },
    listening: {
      label: "Listening",
      score: m.listening.score,
      total: m.listening.total,
      level: m.listening.level,
      note: `The ${m.at} recording: ${m.listening.score} of ${m.listening.total} (${pct(m.listening.score, m.listening.total)}%).`,
    },
  };
  const order = (x: Cefr) => CEFR_ORDER.indexOf(x);
  const list = Object.values(skills);
  const top = Math.max(...list.map((s) => order(s.level!)));
  const low = Math.min(...list.map((s) => order(s.level!)));
  const assessment: string[] = [];
  if (m.secure === "Pre-A1") assessment.push("You are at the start of English. The A1 course begins from zero, so this is the right place.");
  else assessment.push(`You are secure at ${m.secure}: you answered most ${m.secure} questions correctly, and the questions above that level were harder for you.`);
  if (top !== low) {
    const strong = list.filter((s) => order(s.level!) === top).map((s) => s.label.toLowerCase());
    const weak = list.filter((s) => order(s.level!) === low).map((s) => s.label.toLowerCase());
    assessment.push(`Your strongest area is ${strong.join(" and ")}; spend extra time on ${weak.join(" and ")}.`);
  } else if (m.secure !== "Pre-A1") assessment.push("Your four skills are at about the same level, a good base for the next course.");
  if (m.reading.total && m.reading.score / m.reading.total < 0.6)
    assessment.push(`The ${m.at} reading was hard for you: read short texts every day and check new words in the dictionary.`);
  if (m.listening.total && m.listening.score / m.listening.total < 0.6)
    assessment.push(`The ${m.at} listening was hard for you: listen to each unit recording twice, the second time with the script.`);
  const next: string[] = [];
  if (c.code) next.push(`Start the Core English ${c.code} course.`);
  if (c.ielts)
    next.push(m.secure === "C2" ? "Your English is ready for Academic IELTS: take the IELTS level check to choose a course." : "Aiming at IELTS? Take the IELTS level check too.");
  // Grade 10 Entrance English (Vu, 24 Dec 2026): the course starts at about A2 and ends at B1.
  if (m.secure === "A2" || m.secure === "B1")
    next.push("In Grade 9 and sitting the Hà Nội Grade 10 entrance exam? The Grade 10 Entrance English course trains every question type of the paper, with six full mock exams.");
  else if (m.secure === "A1")
    next.push("In Grade 9 and sitting the Hà Nội Grade 10 entrance exam? Start with Core English A2 first, or join Grade 10 Entrance English with extra practice from your teacher.");
  next.push("Your teacher confirms your level with a short speaking chat in the first class.");
  return {
    kind: "general",
    level: m.secure,
    skills,
    assessment,
    next,
    limits: "This check marks grammar, vocabulary, reading and listening. Speaking and writing are checked by your teacher in the first class.",
    courseLevel: c.code,
    suggestIelts: c.ielts,
  };
}
