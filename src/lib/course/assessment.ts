/**
 * Session-by-session teaching plan and assessment for every course, built from the units, the schedule and
 * the teacher's guide, so the class page, the teacher's guide, the teacher's book and the forms always agree.
 *
 * - courseSessions(level): every class and test in course order (week, day, minutes), with its plan (stages,
 *   timing, steps, keys), its aims mapped to CEFR / Academic IELTS / Cambridge descriptors, the materials to
 *   open, the homework that follows it, and its ready-made session form.
 * - stageForms(level): the end-of-unit form for each unit, then Review 1 (mid-course), Review 2 and the final test.
 * - Every form is a list of criteria, each scored on the same 4-point scale (SCALE) with what "developing",
 *   "met" and "above" look like for this course at this point, plus the evidence to look at.
 * Ids are stable ("B1-03-c2", "B1-03-unit", "B1-R1", "B1-T") so the site can save scores against them.
 */
import { coreItemHref } from "@/lib/book/web";
import { courseOfLevel, schedule, type Day } from "./catalogue";
import { CAMBRIDGE, CEFR, IELTS_BANDS, IELTS_CRITERION_NAME, TARGET, aboveBand, belowBand, metBand, type Band, type Cefr, type CefrSkill, type IeltsCriterion } from "./descriptors";
import { coursePath } from "./online";
import { lastUnitOf, unitCountOf } from "./framework";
import { unitLabel } from "./types";
import { SHEET_NAME } from "./practice";
import { unitGuide, type ClassPlan } from "./teacher";
import { COURSE_CHECKS, COURSE_UNITS } from "./units";
import type { CourseCheck, CourseUnit, Level } from "./types";

export type Skill = "Reading" | "Listening" | "Speaking" | "Writing" | "Language" | "Pronunciation" | "Study";

/** The one scale used on every form. */
export const SCALE = [
  { score: 1, label: "Not yet", means: "Cannot do this yet, even with help." },
  { score: 2, label: "Developing", means: "Can do part of it, or with help; matches the 'developing' description." },
  { score: 3, label: "Met", means: "Does what the 'met' description says, on their own." },
  { score: 4, label: "Above", means: "Already does what the 'above' description says." },
] as const;

export type Criterion = {
  id: string; // stable within its form: "reading", "ielts-tr", "cam-organisation"…
  skill: Skill;
  label: string;
  ref: string; // the standard it is measured against: "CEFR B1 Reading", "Academic IELTS Writing, Band 7"
  developing: string;
  met: string;
  above: string;
  evidence: string; // where to look: a score on the site, a task, what you hear in class
};

export type SessionForm = {
  id: string;
  code: string;
  title: string;
  criteria: Criterion[];
  exit: string; // the 2-minute exit check at the end of the class
  record: string[]; // facts the site fills in (sheet done, homework handed in…)
  comment: string; // prompt for the teacher's one-line comment
};

export type MappedAim = { aim: string; skill: Skill; ref: string; descriptor: string };
export type Material = { label: string; href?: string; note?: string };

export type Session = {
  id: string; // "B1-03-c2", "B1-R1-c1", "B1-T-t2"
  no: number; // 1, 2, 3… across the whole course
  week: number;
  day: number; // 1 = Monday
  dayName: string;
  code: string; // unit or check code
  kind: "class" | "test";
  title: string;
  minutes: number;
  unit?: { no: number; title: string };
  plan?: ClassPlan; // stages, timing, steps, keys, support, stretch (units only)
  aims: MappedAim[];
  materials: Material[];
  homework: { title: string; tasks: string[]; minutes: number; day: string }[];
  form: SessionForm | null; // units: the session form; reviews and tests: null, use stageForm
  stageForm?: string; // id of the stage form this session feeds ("B1-03-unit", "B1-R1", "B1-T")
};

export type StageKind = "unit" | "mid" | "review" | "final";
export type StageSection = { skill: string; criteria: Criterion[]; score?: { source: string; target: string } };
export type StageForm = {
  id: string;
  stage: StageKind;
  code: string;
  title: string;
  week: number[];
  target: string; // what this stage expects, in one line
  sections: StageSection[];
  canDo: string[]; // tick Yes / Partly / Not yet
  overall: { label: string; options: string[] };
  next: string[]; // options for the next step
  rules?: string[]; // certificate rule etc.
  comment: string;
};

const DAY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const one = (s: string) => s.replace(/\s+/g, " ").trim();
const CEFR_ORDER: Cefr[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
const ielts = (lv: Level) => lv.startsWith("I");
const examLv = (lv: Level) => lv === "G9";
const prevCefr = (c: Cefr) => CEFR_ORDER[Math.max(0, CEFR_ORDER.indexOf(c) - 1)];
const nextCefr = (c: Cefr) => CEFR_ORDER[Math.min(5, CEFR_ORDER.indexOf(c) + 1)];
/** Score that counts as met: Core 70%; IELTS by the band aimed at (about 60% for Band 6, 75% for 7, 88% for 8 in the real test). */
export const pctFor = (lv: Level, stageNo = 13) => (ielts(lv) ? ({ 5: 50, 6: 60, 7: 75, 8: 88, 9: 97 } as Record<Band, number>)[metBand(lv, stageNo)] : TARGET[lv].pct);
const rawFor = (lv: Level, stageNo = 13) => ({ 5: 16, 6: 23, 7: 30, 8: 35, 9: 39 } as Record<Band, number>)[metBand(lv, stageNo)];

/** A CEFR-based criterion: developing = the level below, met = this level, above = the level above. */
function cefrCrit(lv: Level, id: string, skill: Skill, label: string, cs: CefrSkill, evidence: string): Criterion {
  const c = TARGET[lv].cefr;
  return {
    id,
    skill,
    label,
    ref: `CEFR ${c} ${cs === "Language" ? "grammar and vocabulary" : cs}`,
    developing: c === "A1" ? "Understands or uses only single words and set phrases, with a lot of help." : CEFR[prevCefr(c)][cs],
    met: CEFR[c][cs],
    above: c === "C2" ? "Does this with the ease and precision of a highly educated speaker." : CEFR[nextCefr(c)][cs],
    evidence,
  };
}

/** An Academic IELTS criterion at the band this point of the course aims at. */
function ieltsCrit(lv: Level, stageNo: number, k: IeltsCriterion, skill: Skill, evidence: string): Criterion {
  const m = metBand(lv, stageNo);
  return {
    id: `ielts-${k.toLowerCase()}`,
    skill,
    label: IELTS_CRITERION_NAME[k],
    ref: `Academic IELTS ${skill === "Writing" ? "Writing" : "Speaking"}, Band ${m}`,
    developing: `Band ${belowBand(lv, stageNo)}: ${IELTS_BANDS[k][belowBand(lv, stageNo)]}`,
    met: `Band ${m}: ${IELTS_BANDS[k][m]}`,
    above: m === 9 ? `Band 9: ${IELTS_BANDS[k][9]}` : `Band ${aboveBand(lv, stageNo)}: ${IELTS_BANDS[k][aboveBand(lv, stageNo)]}`,
    evidence,
  };
}

/** IELTS Reading or Listening: scored by correct answers, with the CEFR description of the target. */
function ieltsScoreCrit(lv: Level, stageNo: number, skill: "Reading" | "Listening", evidence: string): Criterion {
  const m = metBand(lv, stageNo);
  const raw = rawFor(lv, stageNo);
  const c = TARGET[lv].cefr;
  return {
    id: skill.toLowerCase(),
    skill,
    label: `${skill}: right answers, and why`,
    ref: `Academic IELTS ${skill}, Band ${m} (about ${raw}/40 in the real test)`,
    developing: `Below ${pctFor(lv, stageNo)}% correct, or right answers found by guessing rather than by the line in the ${skill === "Reading" ? "text" : "script"}.`,
    met: `About ${pctFor(lv, stageNo)}% correct or more, and shows the words that prove each answer. ${CEFR[c][skill]}`,
    above: `Clearly above ${pctFor(lv, stageNo)}% (Band ${Math.min(9, m + 1)} level) and explains why each wrong option is wrong.`,
    evidence,
  };
}

/** Writing criteria for this course: IELTS (Task 1 / Task 2), Cambridge B2–C2, or CEFR for A1–B1. */
export function writingCriteria(lv: Level, stageNo: number, labels: string[], evidence: string): Criterion[] {
  if (ielts(lv)) {
    const t1 = labels.some((l) => /Task 1/i.test(l));
    const t2 = labels.some((l) => /Task 2/i.test(l)) || !t1;
    return [
      ...(t1 ? [ieltsCrit(lv, stageNo, "TA", "Writing", evidence)] : []),
      ...(t2 ? [ieltsCrit(lv, stageNo, "TR", "Writing", evidence)] : []),
      ieltsCrit(lv, stageNo, "CC", "Writing", evidence),
      ieltsCrit(lv, stageNo, "LR", "Writing", evidence),
      ieltsCrit(lv, stageNo, "GRA", "Writing", evidence),
    ];
  }
  const exam = TARGET[lv].exam;
  if (exam) {
    const pass = CAMBRIDGE[exam].writing;
    return pass.map(([name, met]) => ({
      id: `cam-${name.toLowerCase().replace(/\s+/g, "-")}`,
      skill: "Writing" as Skill,
      label: name,
      ref: `Cambridge ${exam} Writing, ${name}`,
      developing: `Partly: ${met.charAt(0).toLowerCase()}${met.slice(1)} Some points missing or not yet controlled.`,
      met,
      above: `Already at the next level: ${CEFR[nextCefr(TARGET[lv].cefr)].Writing}`,
      evidence,
    }));
  }
  return [
    cefrCrit(lv, "w-task", "Writing", "Task: says everything the task asks for", "Writing", evidence),
    {
      id: "w-organisation",
      skill: "Writing",
      label: "Organisation: order and linking",
      ref: `CEFR ${TARGET[lv].cefr} Writing`,
      developing: "Ideas are listed with few or no linking words; the order is hard to follow.",
      met: lv === "A1" ? "Sentences in a sensible order, joined with and, but or then." : lv === "A2" ? "A clear order, with and, but, because, then and so." : "Clear paragraphs, each with one main idea, linked with a range of words (however, for example, as a result).",
      above: "Linking is varied and natural; each paragraph leads into the next.",
      evidence,
    },
    cefrCrit(lv, "w-language", "Writing", "Language: words and grammar", "Language", evidence),
  ];
}

/** Speaking criteria for this course: IELTS, Cambridge A2–C2, or CEFR for A1. */
export function speakingCriteria(lv: Level, stageNo: number, evidence: string, pron?: string): Criterion[] {
  if (ielts(lv)) return (["FC", "SLR", "SGRA", "P"] as IeltsCriterion[]).map((k) => ieltsCrit(lv, stageNo, k, "Speaking", evidence));
  const exam = TARGET[lv].exam;
  if (exam)
    return CAMBRIDGE[exam].speaking.map(([name, met]) => ({
      id: `cam-${name.toLowerCase().replace(/\s+/g, "-")}`,
      skill: (name === "Pronunciation" ? "Pronunciation" : "Speaking") as Skill,
      label: name,
      ref: `Cambridge ${exam} Speaking, ${name}`,
      developing: `Partly: ${met.charAt(0).toLowerCase()}${met.slice(1)} With hesitation, help or frequent errors.`,
      met,
      above: `Already at the next level: ${CEFR[nextCefr(TARGET[lv].cefr)].Speaking}`,
      evidence,
    }));
  return [
    cefrCrit(lv, "s-fluency", "Speaking", "Fluency and interaction", "Speaking", evidence),
    cefrCrit(lv, "s-language", "Speaking", "Range and accuracy", "Language", evidence),
    {
      id: "s-pron",
      skill: "Pronunciation",
      label: "Pronunciation",
      ref: `CEFR ${TARGET[lv].cefr} phonological control`,
      developing: "Often hard to understand; the listener has to ask again.",
      met: `Clear enough to be understood without effort${pron ? `, and uses this unit's feature (${pron})` : ""}.`,
      above: "Clear and natural: stress and intonation help the meaning.",
      evidence,
    },
  ];
}

const studyCrits = (code: string): Criterion[] => [
  {
    id: "prep",
    skill: "Study",
    label: `${SHEET_NAME.prep} done`,
    ref: "Course habit",
    developing: "Started but not finished, or done after the class.",
    met: "Done before the class, with the word check marked.",
    above: "Done early, with questions or notes brought to class.",
    evidence: `The site shows who finished the ${SHEET_NAME.prep} for ${code}.`,
  },
  {
    id: "homework",
    skill: "Study",
    label: "Homework on time",
    ref: "Course habit",
    developing: "Some homework missing or late.",
    met: "All homework handed in on time.",
    above: `All homework on time, plus ${SHEET_NAME.extra}.`,
    evidence: "The homework list on the class page (late work is flagged).",
  },
];

/** Which kind of class a schedule day is, the same way the teacher's guide decides it. */
const classKind = (title: string): "reading" | "grammar" | "listening" | "writing" => {
  const t = title.toLowerCase();
  return /reading/.test(t) ? "reading" : /grammar/.test(t) ? "grammar" : /listening/.test(t) ? "listening" : "writing";
};

function sessionForm(u: CourseUnit, n: number, title: string): SessionForm {
  const lv = u.level;
  const k = classKind(title);
  const id = `${u.code}-c${n}`;
  const I = ielts(lv);
  const pct = pctFor(lv, u.no);
  const words = u.vocab.items.slice(0, 5).map((v) => v[0]).join(", ");
  const record = ["Present / late / absent", `${SHEET_NAME.prep} done (from the site)`, "Homework from the last class handed in (from the site)"];
  const vocabCrit: Criterion = {
    id: "words",
    skill: "Language",
    label: "The unit's words",
    ref: `CEFR ${TARGET[lv].cefr} vocabulary`,
    developing: "Recognises the words but cannot use them yet.",
    met: `Uses at least five of the unit's words correctly (${words}…) when speaking or writing.`,
    above: "Uses the words with the right collocations and forms (noun, verb, adjective) without prompting.",
    evidence: "The word check and vocabulary exercise in class; what you hear in pairs.",
  };
  if (k === "reading")
    return {
      id,
      code: u.code,
      title,
      record,
      criteria: [
        I
          ? ieltsScoreCrit(lv, u.no, "Reading", `The timed passage in class: “${one(u.reading.title)}”.`)
          : cefrCrit(lv, "reading", "Reading", "Reading for the main idea and detail", "Reading", `“${one(u.reading.title)}”: the gist question and the reading questions (aim for ${pct}% or more).`),
        ...(I
          ? [
              {
                id: "strategy",
                skill: "Reading" as Skill,
                label: "Uses the strategy",
                ref: "Academic IELTS Reading question types",
                developing: "Reads everything slowly or answers from memory of the text.",
                met: "Skims first, finds the answer area from key words, and checks the paraphrase before answering.",
                above: "Uses the strategy fast enough to finish with time to check, and explains it to a partner.",
                evidence: "Watch how students work during the timed passage; the 'Check and explain' stage.",
              },
            ]
          : [cefrCrit(lv, "warmup", "Speaking", "Talks about the topic", "Speaking", "The warm-up questions in pairs.")]),
        vocabCrit,
      ],
      exit: I ? "On a slip: write the paraphrase that gave you one answer today, and one question type you will practise." : `On a slip: the main idea of “${one(u.reading.title)}” in one sentence, using two new words.`,
      comment: "One strength and one next step for this student's reading.",
    };
  if (k === "grammar") {
    const trap = u.grammar.trap[0];
    return {
      id,
      code: u.code,
      title,
      record,
      criteria: [
        {
          id: "grammar-form",
          skill: "Language",
          label: `${one(u.grammar.title)}: form and use`,
          ref: `CEFR ${TARGET[lv].cefr} grammatical accuracy`,
          developing: "Knows the rule but makes mistakes with the form in the exercises.",
          met: `About ${pct}% or more in the grammar exercises, and can say why each answer is right.`,
          above: "All or nearly all right, and uses the form naturally in new sentences.",
          evidence: "The grammar exercises in class; the 'Practice' stage.",
        },
        {
          id: "grammar-use",
          skill: "Language",
          label: "Uses it in their own sentences",
          ref: `CEFR ${TARGET[lv].cefr} grammar and vocabulary`,
          developing: "Own sentences are mostly wrong or copy the examples.",
          met: "Writes five true sentences with the grammar, most of them correct.",
          above: "Sentences are correct and varied, including questions or negatives.",
          evidence: "The 'Use it' stage: the five sentences read to a partner.",
        },
        {
          id: "grammar-trap",
          skill: "Language",
          label: "Avoids the common mistakes",
          ref: "This unit's traps",
          developing: "Still makes the unit's typical mistakes.",
          met: trap ? `Corrects the typical mistakes, e.g. ✗ ${one(trap.wrong)} → ✓ ${one(trap.right)}.` : "Corrects the typical mistakes on the board.",
          above: "Spots and explains the mistakes in a partner's sentences.",
          evidence: "The 'Common mistakes' stage.",
        },
        vocabCrit,
      ],
      exit: trap ? `On a slip: correct “${one(trap.wrong)}” and write one new sentence with ${one(u.grammar.title).toLowerCase()}.` : `On a slip: one new sentence with ${one(u.grammar.title).toLowerCase()}.`,
      comment: "One strength and one next step for this student's grammar.",
    };
  }
  if (k === "listening")
    return {
      id,
      code: u.code,
      title,
      record,
      criteria: [
        I ? ieltsScoreCrit(lv, u.no, "Listening", `The recording played once, as in the test: ${one(u.listening.title)}.`) : cefrCrit(lv, "listening", "Listening", "Listening for specific information", "Listening", `${one(u.listening.title)}: the listening questions (aim for ${pct}% or more).`),
        ...speakingCriteria(lv, u.no, "The speaking stage in pairs: listen to each student for at least one long answer.", one(u.pron.title)),
      ],
      exit: I ? "Say one Part 3 answer: opinion, reason, example, in 30 seconds. Partner names the linker you used." : `Say the drill line from ${one(u.pron.title)} and one answer from the recording, with the words that gave it.`,
      comment: "One strength and one next step for this student's listening and speaking.",
    };
  const tasks = u.writing.tasks.map((t) => one(t.label));
  return {
    id,
    code: u.code,
    title,
    record,
    criteria: [
      {
        id: "plan",
        skill: "Writing",
        label: "Plans before writing",
        ref: I ? "Academic IELTS Writing, planning" : TARGET[lv].exam ? `Cambridge ${TARGET[lv].exam} Writing` : `CEFR ${TARGET[lv].cefr} Writing`,
        developing: "Starts writing without a plan, or the plan has no clear main idea per paragraph.",
        met: "A plan with the purpose of each paragraph and the main idea of each body paragraph.",
        above: "A plan with ideas developed (reason, example, result) and a counter-argument where the task allows.",
        evidence: "The 'Plan together' stage: check each plan before they write.",
      },
      ...writingCriteria(lv, u.no, tasks, "The draft started in class; the final mark comes from the writing handed in on the site."),
      ...speakingCriteria(lv, u.no, "The discussion in small groups.").filter((c) => !/pron/i.test(c.id)).slice(0, 2),
    ],
    exit: "Tell your partner your plan in 30 seconds: what each paragraph does and its main idea.",
    comment: "One strength and one next step for this student's writing.",
  };
}

/** Each aim of a class, with the standard it is measured against. */
function mapAims(lv: Level, stageNo: number, aims: string[]): MappedAim[] {
  const c = TARGET[lv].cefr;
  const exam = TARGET[lv].exam;
  return aims.map((aim) => {
    const a = aim.toLowerCase();
    if (/pronunciation/.test(a)) return { aim, skill: "Pronunciation" as Skill, ref: ielts(lv) ? `Academic IELTS Speaking, Pronunciation, Band ${metBand(lv, stageNo)}` : `CEFR ${c} phonological control`, descriptor: ielts(lv) ? IELTS_BANDS.P[metBand(lv, stageNo)] : "Clear enough to be understood without effort, using the unit's feature." };
    if (/listen/.test(a)) return { aim, skill: "Listening" as Skill, ref: ielts(lv) ? `Academic IELTS Listening, Band ${metBand(lv, stageNo)} (about ${rawFor(lv, stageNo)}/40)` : `CEFR ${c} Listening`, descriptor: CEFR[c].Listening };
    if (/^read|reading/.test(a)) return { aim, skill: "Reading" as Skill, ref: ielts(lv) ? `Academic IELTS Reading, Band ${metBand(lv, stageNo)} (about ${rawFor(lv, stageNo)}/40)` : `CEFR ${c} Reading`, descriptor: CEFR[c].Reading };
    if (/^write/.test(a)) return { aim, skill: "Writing" as Skill, ref: ielts(lv) ? `Academic IELTS Writing, Band ${metBand(lv, stageNo)}` : exam ? `Cambridge ${exam} Writing` : `CEFR ${c} Writing`, descriptor: ielts(lv) ? IELTS_BANDS[/task 1/.test(a) ? "TA" : "TR"][metBand(lv, stageNo)] : CEFR[c].Writing };
    if (/speak|talk|discuss|part 3/.test(a)) return { aim, skill: "Speaking" as Skill, ref: ielts(lv) ? `Academic IELTS Speaking, Band ${metBand(lv, stageNo)}` : exam ? `Cambridge ${exam} Speaking` : `CEFR ${c} Speaking`, descriptor: ielts(lv) ? IELTS_BANDS.FC[metBand(lv, stageNo)] : CEFR[c].Speaking };
    return { aim, skill: "Language" as Skill, ref: ielts(lv) ? `Academic IELTS Lexical Resource and Grammar, Band ${metBand(lv, stageNo)}` : `CEFR ${c} grammar and vocabulary`, descriptor: ielts(lv) ? IELTS_BANDS.GRA[metBand(lv, stageNo)] : CEFR[c].Language };
  });
}

function materials(u: CourseUnit, title: string): Material[] {
  const k = classKind(title);
  const unit = coursePath(u.code);
  const book = { label: "Book page (to project or print)", href: coreItemHref(u.code) };
  const I = ielts(u.level);
  if (k === "reading")
    return [
      { label: "Student unit: goals, warm-up and reading", href: unit },
      { label: SHEET_NAME.prep, href: coursePath(`${u.code}-prep`), note: "set it 2–3 days before; check who has done it" },
      book,
      { label: "Answer keys", note: "in each stage of this plan" },
      ...(I ? [{ label: "A timer on the board", note: "the passage is timed as in the test" }] : []),
    ];
  if (k === "grammar")
    return [
      { label: "Student unit: vocabulary and grammar", href: unit },
      book,
      { label: "Board: the rule table and the wrong sentences", note: "from the 'Common mistakes' stage" },
      { label: SHEET_NAME.extra, href: coursePath(`${u.code}-extra`), note: "for fast finishers" },
    ];
  if (k === "listening")
    return [
      { label: "The unit recording", href: `/course-audio/${u.code.toLowerCase()}.mp3`, note: I ? "play once, as in the test" : "play twice" },
      { label: "Student unit: listening, pronunciation and speaking", href: unit },
      book,
      { label: "Speaking cards and a timer", note: I ? "Part 2: 1 minute to prepare, up to 2 minutes to speak" : "for the long turn in pairs" },
    ];
  return [
    { label: "Student unit: the writing task, model and plan", href: unit },
    book,
    ...(I ? [{ label: "Writing & Speaking book: developing and linking ideas", href: "/books/academic-ielts-writing", note: "for the 'Plan together' stage" }] : []),
    { label: "Writing hand-in on the class page", note: "students finish and hand in at home" },
  ];
}

const DAY_OF = (d: Day) => DAY[(d.day - 1) % 7];

/** Every class and test of a course, in order, with plan, aims, materials, homework and form. */
export function courseSessions(level: string): Session[] {
  const lv = level.toUpperCase() as Level;
  const course = courseOfLevel(lv);
  if (!course) return [];
  const units = new Map(COURSE_UNITS.filter((u) => u.level === lv).map((u) => [u.code, u]));
  const guides = new Map<string, ReturnType<typeof unitGuide>>();
  const counter = new Map<string, number>();
  const out: Session[] = [];
  for (const w of schedule(course)) {
    const code = w.code ?? "";
    const u = units.get(code);
    if (u && !guides.has(code)) guides.set(code, unitGuide(u));
    const g = u ? guides.get(code) : null;
    w.days.forEach((d, i) => {
      if (d.kind !== "class" && d.kind !== "test") return;
      const n = (counter.get(code) ?? 0) + 1;
      counter.set(code, n);
      const homework: Session["homework"] = [];
      for (const h of w.days.slice(i + 1)) {
        if (h.kind === "class" || h.kind === "test") break;
        if (h.kind === "homework") homework.push({ title: h.title, tasks: h.tasks, minutes: h.minutes, day: `Week ${w.no}, ${DAY_OF(h)}` });
      }
      const plan = g?.classes[n - 1];
      const stageNo = u ? u.no : code.endsWith("R1") ? 6.5 : code.endsWith("R2") ? 12.5 : 13;
      const check = !u ? COURSE_CHECKS.find((c) => c.code === code) : undefined;
      out.push({
        id: `${code}-${d.kind === "test" ? "t" : "c"}${n}`,
        no: out.length + 1,
        week: w.no,
        day: d.day,
        dayName: DAY_OF(d),
        code,
        kind: d.kind,
        title: d.title,
        minutes: d.minutes,
        unit: u ? { no: u.no, title: u.title } : undefined,
        plan,
        aims: plan ? mapAims(lv, stageNo, plan.aims) : mapAims(lv, stageNo, d.tasks),
        materials: u
          ? materials(u, d.title)
          : [
              { label: check?.title ?? w.title, href: coursePath(code) },
              { label: "Answer key and how to run it", note: "in the teacher's book and on the review page" },
              { label: "The stage form", note: "fill it in after the second class" },
            ],
        homework,
        form: u ? sessionForm(u, n, d.title) : null,
        stageForm: u ? `${code}-unit` : code,
      });
    });
  }
  return out;
}

function unitForm(u: CourseUnit): StageForm {
  const lv = u.level;
  const I = ielts(lv);
  const pct = pctFor(lv, u.no);
  const course = courseOfLevel(lv)!;
  const weeks = schedule(course).filter((w) => w.code === u.code).map((w) => w.no);
  const tasks = u.writing.tasks.map((t) => one(t.label));
  return {
    id: `${u.code}-unit`,
    stage: "unit",
    code: u.code,
    title: `${unitLabel(u.no)}: ${u.title}`,
    week: weeks,
    target: I ? `Academic IELTS Band ${metBand(lv, u.no)} in each skill at this point of the course (${TARGET[lv].bandLabel} by the end).` : `CEFR ${TARGET[lv].cefr}${TARGET[lv].exam ? `, ${TARGET[lv].exam} standard` : ""}: the unit goals below.`,
    sections: [
      { skill: "Reading", criteria: [I ? ieltsScoreCrit(lv, u.no, "Reading", "Class passage and the linked practice passage.") : cefrCrit(lv, "reading", "Reading", "Reading", "Reading", "Reading questions in class and online.")], score: { source: "Reading questions (class and online)", target: `${pct}%` } },
      { skill: "Listening", criteria: [I ? ieltsScoreCrit(lv, u.no, "Listening", "The unit recording and the linked practice part.") : cefrCrit(lv, "listening", "Listening", "Listening", "Listening", "Listening questions in class and online.")], score: { source: "Listening questions online", target: `${pct}%` } },
      { skill: "Grammar and vocabulary", criteria: [cefrCrit(lv, "language", "Language", `${one(u.grammar.title)} and the unit's words`, "Language", "Grammar and vocabulary practice, the unit review quiz.")], score: { source: "Unit review quiz (online)", target: `${pct}%` } },
      { skill: "Writing", criteria: writingCriteria(lv, u.no, tasks, `${tasks.join(" and ")} handed in on the site.`), score: { source: "Writing mark on the site", target: I ? `Band ${metBand(lv, u.no)}` : "Met in every criterion" } },
      { skill: "Speaking", criteria: speakingCriteria(lv, u.no, "Class 3 and 4 speaking, and the recorded long turn.", one(u.pron.title)) },
      { skill: "Study habits", criteria: studyCrits(u.code) },
    ],
    canDo: u.goals.map(one),
    overall: { label: "Overall for this unit", options: SCALE.map((s) => s.label) },
    next: ["Ready for the next unit", `Next unit, plus ${SHEET_NAME.extra} for this one`, "Go over the weak parts before the review (agree a plan with the student)"],
    comment: "Two lines for the student and parents: what went well, and the one thing to practise next.",
  };
}

function checkForm(c: CourseCheck): StageForm {
  const lv = c.level;
  const I = ielts(lv);
  const kind: StageKind = c.code.endsWith("R1") ? "mid" : c.code.endsWith("R2") ? "review" : "final";
  const stageNo = kind === "mid" ? 6.5 : kind === "review" ? 12.5 : 13;
  const course = courseOfLevel(lv)!;
  const week = schedule(course).filter((w) => w.code === c.code).map((w) => w.no);
  const pct = pctFor(lv, stageNo);
  const t = TARGET[lv];
  if (examLv(lv)) return examCheckForm(c, kind, week, pct);
  const options = I ? (t.bandOptions ?? []).map((b) => `Band ${b}`) : [`Below ${t.cefr}`, `${t.cefr}, working towards it`, `${t.cefr} reached`, `Above ${t.cefr}`];
  const sections: StageSection[] = [
    { skill: "Reading", criteria: [I ? ieltsScoreCrit(lv, stageNo, "Reading", c.reading ? `“${one(c.reading.title)}”` : "The reading section.") : cefrCrit(lv, "reading", "Reading", "Reading", "Reading", c.reading ? `“${one(c.reading.title)}”` : "The reading section.")], score: { source: "Reading section (online)", target: `${pct}%` } },
    ...(I && kind === "final" ? [{ skill: "Listening", criteria: [ieltsScoreCrit(lv, stageNo, "Listening", "The full Listening mock (40 questions).")], score: { source: "Full Listening mock (online)", target: `${rawFor(lv, stageNo)}/40` } }] : []),
    { skill: "Grammar and vocabulary", criteria: [cefrCrit(lv, "language", "Language", `Grammar and words of ${c.covers}`, "Language", "The language section.")], score: { source: "Grammar and vocabulary section (online)", target: `${pct}%` } },
    { skill: "Writing (timed)", criteria: writingCriteria(lv, stageNo, [/task 1/i.test(c.writing.prompt) ? "Task 1" : "Task 2"], `The timed task: ${one(c.writing.target)}.`), score: { source: "Writing mark", target: I ? `Band ${metBand(lv, stageNo)}` : "Met in every criterion" } },
    { skill: "Speaking", criteria: speakingCriteria(lv, stageNo, kind === "final" ? (I ? "The full Speaking test, Parts 1 to 3." : t.exam ? `The ${t.exam} format test in pairs.` : "The speaking test with the teacher.") : "The speaking review in pairs.") },
    {
      skill: "Study habits",
      criteria: [
        {
          id: "units-done",
          skill: "Study",
          label: kind === "final" ? `All ${unitCountOf(lv)} units done online` : `Units of ${c.covers} done online`,
          ref: "Course record",
          developing: "One or two units not finished.",
          met: "Every unit finished online.",
          above: `Every unit finished, plus ${SHEET_NAME.extra} for most units.`,
          evidence: "Course progress on the class page.",
        },
        studyCrits(c.code)[1],
      ],
    },
  ];
  return {
    id: c.code,
    stage: kind,
    code: c.code,
    title: c.title,
    week,
    target: kind === "final" ? `Exit level: ${t.exit}.` : I ? `Academic IELTS Band ${metBand(lv, stageNo)} in each skill at this point (${t.bandLabel} by the end).` : `CEFR ${t.cefr}${t.exam ? `, ${t.exam} standard` : ""} on ${c.covers}.`,
    sections,
    canDo: [`Entry level: ${t.entry}`, `Now: choose the level the evidence shows (${options.join(" · ")})`],
    overall: { label: I ? "Estimated band (overall and per skill)" : "Level now", options },
    next:
      kind === "final"
        ? I
          ? ["Ready to book the exam", "Book the exam after 4–6 more weeks of practice on the weak skill", "Take the next course"]
          : ["Ready for the next level", "Next level, with extra practice on the weak skill", "Repeat key units before moving on"]
        : ["On track: carry on", "On track, with extra practice on one skill", "Not yet on track: agree a catch-up plan with the student and parents"],
    rules: kind === "final" ? [`Certificate: all ${unitCountOf(lv)} units done online and 60% or more in the final test.`, I ? "The report gives a band for each skill and the overall band, with the evidence." : "The report gives the CEFR level reached, with the evidence."] : undefined,
    comment: kind === "final" ? "Three lines for the report: progress since the start, strengths, and the plan for next steps." : "Two lines for the student and parents: progress so far and the plan for the next six units.",
  };
}

/** Grade 10 Entrance English: a review or the end-of-course test, scored like the Hà Nội paper (40 questions, 0.25 points each). */
function examCheckForm(c: CourseCheck, kind: StageKind, week: number[], pct: number): StageForm {
  const lv = c.level;
  const t = TARGET[lv];
  const final = kind === "final";
  const options = ["Below 6 points", "6 to 7.75 points", "8 to 8.75 points", "9 points or more"];
  const sections: StageSection[] = [
    {
      skill: final ? "The paper (40 questions, 60 minutes)" : "Language and exam section",
      criteria: [
        cefrCrit(lv, "reading", "Reading", "Reading in the paper: paragraph completion, sentence order, the passage, signs, notices and the advertisement", "Reading", "The reading questions of the paper."),
        cefrCrit(lv, "language", "Language", `Grammar, vocabulary and pronunciation of ${c.covers}`, "Language", "The language questions of the paper (cloze, word forms, sentence transformation, pronunciation and stress)."),
      ],
      score: { source: final ? "End-of-course test (online, timed)" : "Review section (online)", target: final ? "8 points or more (32/40), aiming at 9+" : `${pct}%` },
    },
    ...(c.writing.prompt.trim()
      ? [{ skill: "Writing", criteria: writingCriteria(lv, kind === "mid" ? 6.5 : 12.5, ["the review writing task"], `The writing task: ${one(c.writing.target)}.`), score: { source: "Writing mark", target: "Met in every criterion" } }]
      : []),
    {
      skill: "Study habits",
      criteria: [
        {
          id: "units-done",
          skill: "Study",
          label: final ? "All 12 units and mock exams 1 to 6 done online" : `Units of ${c.covers} done online`,
          ref: "Course record",
          developing: final ? "One or two units or mock exams not finished." : "One or two units not finished.",
          met: final ? "Every unit and mock exams 1 to 6 finished, each mock in one 60-minute sitting." : "Every unit finished online.",
          above: `Every unit finished, plus ${SHEET_NAME.extra} for most units.`,
          evidence: "Course progress and mock exam scores on the class page.",
        },
        studyCrits(c.code)[1],
      ],
    },
  ];
  return {
    id: c.code,
    stage: kind,
    code: c.code,
    title: c.title,
    week,
    target: final ? `Exit level: ${t.exit}.` : `CEFR ${t.cefr} on ${c.covers}, and every question type of the paper so far answered with ${pct}% or more.`,
    sections,
    canDo: [`Entry level: ${t.entry}`, `Now: choose what the evidence shows (${options.join(" · ")})`],
    overall: { label: "Exam score now (out of 10)", options },
    next: final
      ? ["Ready for the exam: one or two mock exams a week (7 to 20) until exam day", "Practise the two weakest question types for four more weeks", "Go over the units of the weakest question types with the teacher"]
      : ["On track: carry on", "On track, with extra practice on one question type", "Not yet on track: agree a catch-up plan with the student and parents"],
    rules: final ? ["Certificate: all 12 units done online and 60% or more in the final test.", "The report gives the exam score out of 10 and the score in each question type, with the mock exam scores."] : undefined,
    comment: final ? "Three lines for the report: progress since the starter check, strengths, and the question types to practise before exam day." : "Two lines for the student and parents: progress so far and the plan for the next six units.",
  };
}

/** The end-of-unit forms (12, or 14 for C2), Review 1 (mid-course), Review 2 and the final test, in course order. */
export function stageForms(level: string): StageForm[] {
  const lv = level.toUpperCase() as Level;
  const units = COURSE_UNITS.filter((u) => u.level === lv).sort((a, b) => a.no - b.no);
  const checks = COURSE_CHECKS.filter((c) => c.level === lv);
  const out: StageForm[] = [];
  for (const u of units) {
    out.push(unitForm(u));
    if (u.no === 6) checks.filter((c) => c.code.endsWith("R1")).forEach((c) => out.push(checkForm(c)));
    if (u.no === lastUnitOf(u.level)) checks.filter((c) => c.code.endsWith("R2")).forEach((c) => out.push(checkForm(c)));
  }
  checks.filter((c) => c.kind === "test").forEach((c) => out.push(checkForm(c)));
  return out;
}

/** One form by id: a session form ("B1-03-c2") or a stage form ("B1-03-unit", "B1-R1", "B1-T"). */
export function formById(id: string): SessionForm | StageForm | null {
  const lv = id.slice(0, 2);
  return stageForms(lv).find((f) => f.id === id) ?? courseSessions(lv).find((s) => s.form?.id === id)?.form ?? null;
}

/** Everything for one course: target, scale, sessions and stage forms. */
export function assessmentPlan(level: string) {
  const lv = level.toUpperCase() as Level;
  return { level: lv, course: courseOfLevel(lv)?.name ?? lv, target: TARGET[lv], scale: SCALE, sessions: courseSessions(lv), stages: stageForms(lv) };
}
