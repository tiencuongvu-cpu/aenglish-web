/**
 * Teacher's guide for every course unit, built from the unit and its schedule, so it always matches the
 * student's book and lessons: for each class of the unit, its aims and stages with timing, what to use,
 * the steps, the answer keys, what to watch for, how to help weaker students and stretch stronger ones;
 * then the homework to set, what to send before class, and how to mark the writing and speaking.
 * Used by /course/<level>/<code>/teacher (teachers and the admin) and the teacher's book PDF.
 */
import { task1Drawing } from "./task1-visuals";
import { courseOfLevel, schedule, type Day } from "./catalogue";
import { planOf } from "./framework";
import { SHEET_NAME } from "./practice";
import { numberedThrough, startsOf } from "./numbering";
import { isCambridge, type CourseCheck, type CourseUnit, type Exercise } from "./types";

export type Key = { title: string; answers: string[] };
export type Stage = { name: string; minutes: number; steps: string[]; keys?: Key[] };
export type ClassPlan = { title: string; minutes: number; aims: string[]; stages: Stage[]; support: string; stretch: string };
export type UnitGuide = {
  code: string;
  no: number;
  title: string;
  theme: string;
  weeks: number[];
  overview: [string, string][];
  goals: string[];
  before: string[];
  classes: ClassPlan[];
  homework: { day: string; tasks: string[]; minutes: number }[];
  watch: { wrong: string; right: string; why: string }[];
  vn: string[];
  marking: string[];
  extra: string;
};

const L = "ABCDEFGHIJ";
const one = (s: string) => s.replace(/\s+/g, " ").trim();
const DAY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** The answers of an exercise, numbered ("1 b", "2 TRUE", "3 traffic"). */
export function keyOf(ex: Exercise, start = 1): Key {
  const n = (i: number) => start + i;
  let answers: string[] = [];
  switch (ex.kind) {
    case "choice":
      answers = ex.items.map((it, i) => `${n(i)} ${L[it.answer]} (${one(it.options[it.answer])})`);
      break;
    case "tfng":
      answers = ex.items.map((it, i) => `${n(i)} ${it.answer}`);
      break;
    case "headings":
      answers = ex.items.map((it, i) => `${n(i)} ${it.para.replace(/^paragraph /i, "")}: ${["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"][it.answer] ?? it.answer + 1}`);
      break;
    case "gaps":
      answers = ex.items.map((s, i) => `${n(i)} ${[...s.matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1].split("|").join(" / ")).join("; ")}`);
      break;
    case "open":
      answers = ex.items.map((it, i) => `${n(i)} ${one(it.answer)}`);
      break;
  }
  return { title: one(ex.title), answers };
}
const keys = (list: Exercise[], through = false) => {
  const st = startsOf(list);
  return list.map((e, i) => keyOf(e, through ? st[i] : 1));
};
const split = (total: number, parts: number[]) => {
  const sum = parts.reduce((a, b) => a + b, 0);
  const out = parts.map((p) => Math.max(5, Math.round(((total * p) / sum) / 5) * 5));
  out[out.length - 1] += total - out.reduce((a, b) => a + b, 0);
  return out;
};
const titles = (list: Exercise[]) => list.map((e) => one(e.title)).join("; ");

export function unitGuide(u: CourseUnit): UnitGuide | null {
  const course = courseOfLevel(u.level);
  const plan = planOf(u.level)?.units.find((p) => p.no === u.no);
  if (!course || !plan) return null;
  const weeks = schedule(course).filter((w) => w.code === u.code);
  const days = weeks.flatMap((w) => w.days.map((d) => ({ d, week: w.no })));
  const classDays = days.filter((x) => x.d.kind === "class");
  const ielts = course.series === "ielts";
  const s = u.speaking;
  const cam = isCambridge(s);
  const w = u.writing.tasks;
  const firstWords = u.vocab.items.slice(0, 6).map((v) => v[0]).join(", ");

  const classes: ClassPlan[] = classDays.map(({ d }) => {
    const t = d.title.toLowerCase();
    const m = d.minutes;
    if (/reading/.test(t)) {
      const [a, b, c, dd, e, f] = split(m, ielts ? [8, 12, 35, 15, 20, 10] : [10, 10, 10, 35, 25, 10]);
      return {
        title: d.title,
        minutes: m,
        aims: [`Read “${one(u.reading.title)}” for the main idea and for detail`, `Learn the unit's key words in context`, ielts ? `Practise ${(plan.ielts ?? u.ielts).split("·").map((x) => x.trim()).find((x) => /^Reading/i.test(x)) ?? "the IELTS Reading tasks"}` : `Talk about ${one(u.theme).toLowerCase()}`],
        stages: [
          { name: "Lead-in", minutes: a, steps: ["Show the unit goals and say what students will be able to do by the end.", `Pairs discuss the warm-up questions: ${u.warmup.questions.map(one).join(" ")}`, "Take two or three answers from the class and write useful words on the board."] },
          { name: ielts ? "The strategy" : "Key words", minutes: b, steps: ielts ? [`Explain the strategy for today's question types (${titles(u.reading.tasks)}).`, "Show one example item and think aloud: where you look, what you underline, why the other options are wrong.", `Check the key words students met in ${SHEET_NAME.prep}: ${firstWords}.`] : [`Check the words from ${SHEET_NAME.prep}: say a meaning, students say the word (${firstWords}).`, "Drill the stress of any word students say wrongly."] },
          { name: ielts ? "The passage, timed" : "Read for the main idea", minutes: c, steps: ielts ? [`Students read “${one(u.reading.title)}” and answer the questions against the clock, alone, as in the exam.`, "Stop on time, even if some have not finished: they need to feel the real time limit."] : [`Students read “${one(u.reading.title)}” quickly (about 3 minutes) to answer: ${one(u.reading.lead)}`, "Pairs compare, then check as a class. Do not explain new words yet."], keys: ielts ? keys(u.reading.tasks, numberedThrough(u.level)) : undefined },
          { name: ielts ? "Check and explain" : "Read for detail", minutes: dd, steps: ielts ? ["Pairs compare answers and find the line in the text that proves each one.", "Go through the answers: for each wrong answer, show the paraphrase or the trap that caused it.", "Students note one strategy they will use next time."] : [`Students do the reading questions (${titles(u.reading.tasks)}) alone, then compare in pairs.`, "Check answers. For each one, ask: which paragraph, which words tell you?"], keys: ielts ? undefined : keys(u.reading.tasks, numberedThrough(u.level)) },
          { name: "Words from the text", minutes: e, steps: ["Students find the unit words in the text and guess their meaning from the context.", "Go through meaning, form and pronunciation; drill the stressed syllable.", `Do the first vocabulary exercise together (${one(u.vocab.practice[0]?.title ?? "Vocabulary")}).`], keys: u.vocab.practice.length ? [keyOf(u.vocab.practice[0])] : undefined },
          { name: "Wrap-up and homework", minutes: f, steps: ["Ask three students to say one new thing they learnt, using a new word.", "Set the homework below and show where it is on the site."] },
        ],
        support: "Pair weaker readers with stronger ones for the first reading; let them answer the first two questions together before working alone.",
        stretch: `Fast finishers write two more questions about the text for a partner, or start ${SHEET_NAME.extra}.`,
      };
    }
    if (/grammar/.test(t)) {
      const [a, b, c, dd, e, f] = split(m, [10, 10, 20, 10, 30, 20]);
      return {
        title: d.title,
        minutes: m,
        aims: [`Understand and use ${one(u.grammar.title)}`, "Avoid the common mistakes with it", "Use the unit's words accurately"],
        stages: [
          { name: "Word check", minutes: a, steps: ["Quick quiz on the unit words: say the meaning, students write the word.", ...u.vocab.practice.slice(1).map((e) => `Exercise: ${one(e.title)}.`)], keys: keys(u.vocab.practice.slice(1)) },
          { name: "Notice", minutes: b, steps: [one(u.grammar.notice), "Students underline the examples in the text, then compare in pairs."] },
          { name: "The rules", minutes: c, steps: ["Build the rule from the examples students found: form first, then use.", ...u.grammar.rules.map(([form, ex, use]) => `${one(form)}: “${one(ex)}” (${one(use)})`)] },
          { name: "Common mistakes", minutes: dd, steps: ["Write the wrong sentences on the board; students correct them in pairs before you show the right ones.", ...u.grammar.trap.map((x) => `✗ ${one(x.wrong)} → ✓ ${one(x.right)}`)] },
          { name: "Practice", minutes: e, steps: [`Students do the grammar exercises alone (${titles(u.grammar.practice)}), then check in pairs.`, "Go through the answers; ask students to explain each one with the rule."], keys: keys(u.grammar.practice) },
          { name: "Use it", minutes: f, steps: ["Each student writes five true sentences about their life with the new grammar.", "Pairs read them aloud and ask one follow-up question each.", "Collect common errors and correct them together at the end."] },
        ],
        support: "Give weaker students the rule table to keep open, and let them do the first exercise in pairs.",
        stretch: "Stronger students write a short paragraph on the unit topic using the grammar at least four times.",
      };
    }
    if (/listening/.test(t)) {
      const speakingSteps = cam
        ? [
            `Part 1 in pairs: ${s.part1.slice(0, 3).map(one).join(" ")}`,
            `${s.exam === "C2 Proficiency" ? "Collaborative task" : "Long turn"}: ${one(s.exam === "C2 Proficiency" ? s.collab.task : s.longTurn.task)}`,
            "One student speaks while the partner listens and times it; then they swap and give one piece of feedback.",
            "Play or read the model and pick out three phrases to reuse.",
          ]
        : [`Part 1 in pairs: ${s.part1.slice(0, 3).map(one).join(" ")}`, `Part 2: ${one(s.card.cue)} One minute to make notes, then up to two minutes each.`, "Partners listen, time and note one strength and one thing to fix.", `Read the model (${s.model.band}) and pick out three phrases to reuse.`];
      const [a, b, c, dd, e, f] = split(m, ielts ? [8, 25, 12, 15, 32, 8] : [10, 15, 15, 15, 35, 10]);
      return {
        title: d.title,
        minutes: m,
        aims: [`Listen to ${one(u.listening.title)} for specific information`, `Pronunciation: ${one(u.pron.title)}`, cam ? `${s.exam} Speaking practice` : "Speaking: answer with reasons, examples and a long turn"],
        stages: [
          { name: "Before listening", minutes: a, steps: [one(u.listening.context), "Students read the questions and predict the kind of answer (a number, a name, a place…)."] },
          { name: ielts ? "Listen, as in the test" : "Listen", minutes: b, steps: ielts ? ["Play the recording once only, as in the real test, with the reading pauses it contains.", "Students write their answers as they listen and check spelling at the end."] : ["Play the recording once for the first task; pairs compare.", "Play it again for the remaining questions."], keys: keys(u.listening.tasks, numberedThrough(u.level)) },
          { name: "Check with the script", minutes: c, steps: ["Students check their answers in the script and underline the words that gave each answer.", "Point out distractors: where the speaker changed their mind or corrected a detail."] },
          { name: "Pronunciation", minutes: dd, steps: [...u.pron.explain.map(one), `Drill: ${u.pron.drill.map(one).join(" / ")}`], keys: keys(u.pron.practice) },
          { name: "Speaking", minutes: e, steps: speakingSteps },
          { name: "Feedback and homework", minutes: f, steps: ["Give feedback on two good phrases and two common errors you heard.", "Set the homework below."] },
        ],
        support: "Let weaker students listen a third time with the script before checking answers.",
        stretch: "Stronger students retell the recording in 60 seconds, or answer the discussion questions with a counter-argument.",
      };
    }
    // Writing class (Core class 4)
    const [a, b, c, dd, e] = split(m, [15, 15, 15, 35, 20]);
    const part3 = cam ? s.part4 : s.part3;
    return {
      title: d.title,
      minutes: m,
      aims: w.map((x) => `Write: ${one(x.label)} (${one(x.target)})`).concat(cam ? `${s.exam} Speaking: the discussion` : "Speaking Part 3: discuss with reasons and examples"),
      stages: [
        { name: "The task", minutes: a, steps: w.map((x, xi) => `${one(x.label)}: ${one(task1Drawing(u.code, xi, x)?.prompt ?? x.prompt).slice(0, 280)}`).concat("Students underline what the task asks them to do, for whom, and how long.", ...(w.some((x, xi) => task1Drawing(u.code, xi, x)) ? ["Task 1: give students 1 minute with the drawing first. They say what it shows, the units, the time and the biggest feature, then the main change or stages, before they read the plan."] : [])) },
        { name: "The model", minutes: b, steps: ["Students read the model and find: the purpose of each paragraph, the linking words, the language from this unit.", ...(w[0]?.trap ? [one(w[0].trap)] : [])] },
        { name: "Plan together", minutes: c, steps: w[0]?.plan.map((p) => `${p.role}: ${one(p.idea)}${p.develop.length ? ` (${p.develop.map(one).join("; ")})` : ""}`) ?? [] },
        { name: "Write", minutes: dd, steps: ["Students start writing in class with the plan; you go round and help.", "They finish at home and hand it in online, where it is marked with AI help and then by you."] },
        { name: cam ? "Discussion" : "Speaking Part 3", minutes: e, steps: [`Small groups discuss: ${part3.slice(0, 3).map(one).join(" ")}`, "Each group reports the strongest argument they heard."] },
      ],
      support: "Give weaker writers the model's first sentence of each paragraph as a frame.",
      stretch: "Stronger writers add a counter-argument and answer it, staying within the word limit.",
    };
  });

  const homework = days
    .filter((x) => x.d.kind === "homework")
    .map(({ d, week }) => ({ day: `Week ${week}, ${DAY[(d.day - 1) % 7]}: ${d.title}`, tasks: d.tasks, minutes: d.minutes }));

  const vn = [u.vocab.vn, u.grammar.vn, u.pron.vn, u.vnTip].filter((x): x is string => !!x).map(one);
  const marking = [
    ...w.map((x) => `${one(x.label)}: ${one(x.target)}. Mark it on the site; the model answer is in the book.`),
    cam ? `Speaking: use the ${s.exam} assessment areas (grammar and vocabulary, discourse management, pronunciation, interactive communication). The model long turn is in the unit.` : `Speaking: listen for fluency, range of words, grammar and pronunciation (the IELTS criteria). The model answer is ${s.model.band}.`,
  ];

  return {
    code: u.code,
    no: u.no,
    title: u.title,
    theme: u.theme,
    weeks: weeks.map((x) => x.no),
    overview: [
      ["Topic", one(u.theme)],
      ["Grammar", one(plan.grammar ?? u.grammar.title)],
      ["Vocabulary", one(plan.vocab ?? `${u.vocab.items.length} words`)],
      ["Pronunciation", one(u.pron.title)],
      [cam ? "Exam focus" : "IELTS focus", one(plan.ielts ?? u.ielts)],
    ],
    goals: u.goals.map(one),
    before: [
      `Send ${SHEET_NAME.prep} (Unit ${u.no}) to the class two or three days before the first class: the goals, the key words, the grammar rules and the reading text, with a short self-marking word check.`,
      "On your class page, choose Set work → Course → “Unit " + u.no + " · " + SHEET_NAME.prep + "”. You will see who has done it before the class.",
    ],
    classes,
    homework,
    watch: u.grammar.trap.map((x) => ({ wrong: one(x.wrong), right: one(x.right), why: one(x.why) })),
    vn,
    marking,
    extra: `${SHEET_NAME.extra} has more self-marking questions on this unit's words, grammar, text and recording. Set it as homework for students who need more practice, or for fast finishers.`,
  };
}

/** A short guide for a review or the final test: what it covers, how to run it, and the answer keys. */
export function checkGuide(c: CourseCheck) {
  return {
    code: c.code,
    title: c.title,
    covers: c.covers,
    intro: one(c.intro),
    keys: [...(c.reading ? keys(c.reading.tasks) : []), ...keys(c.exercises)],
    speaking: c.speaking.map(one),
    writing: { prompt: one(c.writing.prompt), target: one(c.writing.target) },
  };
}

export const dayName = (d: Day) => DAY[(d.day - 1) % 7];
