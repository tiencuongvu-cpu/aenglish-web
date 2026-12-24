/**
 * Teacher's guide for every course unit, built from the unit and its schedule, so it always matches the
 * student's book and lessons: for each class of the unit, its aims and stages with timing, what to use,
 * the steps, the answer keys, what to watch for, how to help weaker students and stretch stronger ones;
 * then the homework to set, what to send before class, and how to mark the writing and speaking.
 * Used by /course/<level>/<code>/teacher (teachers and the admin) and the teacher's book PDF.
 */
import { task1Drawing } from "./task1-visuals";
import { courseOfLevel, schedule, type Day } from "./catalogue";
import { planOf, unitPlanOf } from "./framework";
import { SHEET_NAME } from "./practice";
import { isExamLevel, numberedThrough, startsOf } from "./numbering";
import { isCambridge, unitLabel, type CourseCheck, type CourseUnit, type Exercise } from "./types";
import { languageOf, refList } from "./ielts-language";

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
      answers = ex.items.map((it, i) => `${n(i)} ${L[it.answer]} (${one(it.options[it.answer].replace(/\^\^/g, ""))})${it.why ? `: ${one(it.why)}` : ""}`);
      break;
    case "tfng":
      answers = ex.items.map((it, i) => `${n(i)} ${it.answer}`);
      break;
    case "headings":
      answers = ex.items.map((it, i) => `${n(i)} ${it.para.replace(/^paragraph /i, "")}: ${["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"][it.answer] ?? it.answer + 1}`);
      break;
    case "match":
      answers = ex.items.map((it, i) => `${n(i)} ${L[it.answer]} (${one(ex.options[it.answer])})`);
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
  const plan = unitPlanOf(u.level, u.no);
  if (!course || !plan) return null;
  const weeks = schedule(course).filter((w) => w.code === u.code);
  const days = weeks.flatMap((w) => w.days.map((d) => ({ d, week: w.no })));
  const classDays = days.filter((x) => x.d.kind === "class");
  const ielts = course.series === "ielts";
  const s = u.speaking;
  const cam = isCambridge(s);
  const w = u.writing.tasks;
  const firstWords = u.vocab.items.slice(0, 6).map((v) => v[0]).join(", ");
  const lang = ielts ? languageOf(u.level, u.no) : undefined;
  const g4w: Stage | null = lang
    ? {
        name: "Grammar for Writing",
        minutes: 15,
        steps: [
          `This week's language target for the Writing task: ${lang.writing}.`,
          `Teach it from the Grammar and Vocabulary books: ${[...refList(lang.grammar, "grammar"), ...refList(lang.vocab, "vocab")].join("; ")}.`,
          "Show two sentences from the unit's model answer that do this; students write two of their own on the unit topic and read them to a partner.",
          "Tell students the target is checked when their Writing is marked, by the AI and by you, and that the book units are their self-study for day 7.",
        ],
      }
    : null;

  const exam = isExamLevel(u.level);
  const classes: ClassPlan[] = classDays.map(({ d }) => {
    const t = d.title.toLowerCase();
    const m = d.minutes;
    // Grade 10 Entrance English: two 90-minute classes a unit (catalogue exam10UnitWeek).
    if (exam && !cam && /^class 1/.test(t)) {
      const [a, b, c, dd, e, f] = split(m, [8, 10, 20, 15, 30, 7]);
      return {
        title: d.title,
        minutes: m,
        aims: [`Read “${one(u.reading.title)}” and answer exam-style questions`, "Learn the unit's key words in context", `Understand and use ${one(u.grammar.title)}`],
        stages: [
          { name: "Lead-in", minutes: a, steps: ["Show the unit goals and the question types of the paper this unit trains.", `Pairs discuss the warm-up questions: ${u.warmup.questions.map(one).join(" ")}`] },
          { name: "Read for the main idea", minutes: b, steps: [`Students read “${one(u.reading.title)}” quickly to answer: ${one(u.reading.lead)}`, "Pairs compare. Do not explain new words yet: in the exam they must guess from context."] },
          { name: "Exam-style questions", minutes: c, steps: [`Students answer the questions alone, against the clock (${titles(u.reading.tasks)}).`, "Check: for each answer, students show the line that proves it and say why the other options are wrong."], keys: keys(u.reading.tasks, true) },
          { name: "Words from the text", minutes: dd, steps: ["Students find the unit words in the text and guess their meaning, word class and collocations.", "Drill the stressed syllable of any word students say wrongly.", `Do the first vocabulary exercise together (${one(u.vocab.practice[0]?.title ?? "Vocabulary")}).`], keys: u.vocab.practice.length ? [keyOf(u.vocab.practice[0])] : undefined },
          { name: "Grammar", minutes: e, steps: [one(u.grammar.notice), ...u.grammar.rules.map(([form, ex, use]) => `${one(form)}: “${one(ex)}” (${one(use)})`), ...u.grammar.trap.map((x) => `✗ ${one(x.wrong)} → ✓ ${one(x.right)}`), `Students do ${titles(u.grammar.practice)} alone, then check in pairs.`], keys: keys(u.grammar.practice) },
          { name: "Wrap-up and homework", minutes: f, steps: ["Students say which grammar point or word was hardest.", "Set the homework below and show where it is on the site."] },
        ],
        support: "Let weaker students read the text once with a partner, and keep the rule table open for the grammar practice.",
        stretch: `Fast finishers write two exam-style questions about the text for a partner, or start ${SHEET_NAME.extra}.`,
      };
    }
    if (exam && !cam && /^class 2/.test(t)) {
      const [a, b, c, dd, e] = split(m, [15, 20, 30, 20, 5]);
      return {
        title: d.title,
        minutes: m,
        aims: [`Pronunciation: ${one(u.pron.title)}`, "Speaking: answer with reasons and give a one-minute talk", `Exam practice: ${one(plan.ielts ?? u.ielts)}`, ...w.map((x) => `Write: ${one(x.label)} (${one(x.target)})`)],
        stages: [
          { name: "Pronunciation", minutes: a, steps: [...u.pron.explain.map(one), `Drill: ${u.pron.drill.map(one).join(" / ")}`], keys: keys(u.pron.practice) },
          { name: "Speaking", minutes: b, steps: [`Questions in pairs: ${s.part1.slice(0, 3).map(one).join(" ")}`, `One-minute talk: ${one(s.card.cue)} One minute to make notes, then about one minute each.`, `Read the model (${s.model.band}) and pick out three phrases to reuse.`] },
          { name: "Exam practice", minutes: c, steps: ["Students do the unit's Exam practice alone, timed (about one minute a question), as in the paper.", "Go through the answers with the explanations below: for every wrong answer, name the question type and the clue students missed.", "Students write the question type they found hardest in their notebook."], keys: keys(u.review, true) },
          { name: "Writing", minutes: dd, steps: [...w.map((x) => `${one(x.label)}: ${one(x.prompt).slice(0, 240)}`), "Show the model and plan together; students start in class and finish at home, handed in online."] },
          { name: "Wrap-up", minutes: e, steps: ["Set the homework below; say which day the unit's exam practice is due."] },
        ],
        support: "Give weaker students the first word of each answer option to check against the text, and let them do half of the exam practice in pairs.",
        stretch: "Stronger students explain to a partner why each wrong option is wrong, without looking at the key.",
      };
    }
    if (u.no === 0 && /grammar map/.test(t)) {
      const [a, b, c, dd, e, f] = split(m, [8, 40, 17, 30, 15, 10]);
      return {
        title: d.title,
        minutes: m,
        aims: ["See the whole grammar of the course as one map: word classes, phrases, clauses, the four sentence types and punctuation", "Find each part of the map in the Grammar book, so students can study it on their own", `Read “${one(u.reading.title)}” as in the exam`],
        stages: [
          { name: "Lead-in", minutes: a, steps: ["Show the course: 16 weeks, this Starter week, then 12 units, two reviews and the final test.", `Pairs discuss: ${u.warmup.questions.map(one).join(" ")}`, "Explain the plan: one Grammar book unit and one Vocabulary book unit every week, tied to the Writing task."] },
          { name: "The grammar map", minutes: b, steps: [one(u.grammar.notice), ...u.grammar.rules.map(([form, ex, use]) => `${one(form)}: “${one(ex)}” (${one(use)})`), ...(u.grammar.signals ? [`Where each part is in the Grammar book: ${u.grammar.signals.rows.map((r) => r.map(one).join(" – ")).join("; ")}`] : []), "Students open the Grammar book contents and find the chapter for each line of the map."] },
          { name: "Practice A and B", minutes: c, steps: [`Students do ${titles(u.grammar.practice.slice(0, 2))} alone, then compare in pairs.`, "Check together: for each answer, ask which line of the map it belongs to."], keys: keys(u.grammar.practice.slice(0, 2)) },
          { name: "The passage, timed", minutes: dd, steps: [`Students read “${one(u.reading.title)}” and answer the questions against the clock, alone, as in the exam.`, "Stop on time, then pairs find the line that proves each answer."], keys: keys(u.reading.tasks, numberedThrough(u.level)) },
          { name: "Check and map one sentence", minutes: e, steps: ["Go through the answers and show the paraphrase behind each one.", "Choose one long sentence from the passage: the class marks its subject, main verb, clauses and punctuation on the board."] },
          { name: "Wrap-up and homework", minutes: f, steps: ["Students say which part of the map they find hardest.", "Set Practice C and D, the Starter check and the Grammar book reading below."] },
        ],
        support: "Give weaker students the map as a printed page to keep open, and let them do Practice A in pairs.",
        stretch: "Stronger students write one sentence of each type (simple, compound, complex, compound-complex) on the unit topic.",
      };
    }
    if (u.no === 0 && /vocabulary book/.test(t)) {
      const [a, b, c, dd, e, f] = split(m, [20, 25, 25, 10, 30, 10]);
      const speakingSteps = cam ? [] : [`Part 2: ${one(s.card.cue)} One minute to make notes, then up to two minutes each.`, "Partners listen, time and note one strength and one sentence to fix.", `Read the model (${s.model.band}) and pick out three phrases to reuse.`];
      return {
        title: d.title,
        minutes: m,
        aims: ["Find and fix the sentence errors that cost the most marks, and punctuate long sentences correctly", "Learn how to use the Vocabulary book: word families, collocation, register and a word notebook", `Listen to ${one(u.listening.title)} as in the test`],
        stages: [
          { name: "Accuracy and cohesion", minutes: a, steps: ["Grammar book chapters 19 to 21: punctuation, sentence errors and cohesion.", ...u.grammar.trap.map((x) => `✗ ${one(x.wrong)} → ✓ ${one(x.right)} (${one(x.why)})`), "Pairs correct three sentences from their own earlier writing, if they have some."] },
          { name: "The Vocabulary book", minutes: b, steps: ["Show the four ways to know a word: its family, its collocations, its register and its grammar (V-01 to V-07).", "Show a word notebook page: the word, its family, two collocations, an example sentence from the book.", ...u.vocab.practice.map((e) => `Exercise: ${one(e.title)}.`)], keys: keys(u.vocab.practice) },
          { name: ielts ? "Listen, as in the test" : "Listen", minutes: c, steps: [one(u.listening.context), "Play the recording once only, as in the real test.", "Students check in the script and underline the words that gave each answer."], keys: keys(u.listening.tasks, numberedThrough(u.level)) },
          { name: "Pronunciation", minutes: dd, steps: [...u.pron.explain.map(one), `Drill: ${u.pron.drill.map(one).join(" / ")}`], keys: keys(u.pron.practice) },
          { name: "Speaking Part 2", minutes: e, steps: speakingSteps },
          { name: "Wrap-up and homework", minutes: f, steps: ["Students write the three errors they will look for in every piece of writing.", "Set the Writing task with its language target and the book reading below."] },
        ],
        support: "Let weaker students listen a second time with the script, and give them a notebook page to copy.",
        stretch: "Stronger students find three collocations in the reading passage and check them in the Vocabulary book.",
      };
    }
    if (/reading/.test(t)) {
      const [a, b, c, dd, e, f] = split(g4w ? m - g4w.minutes : m, ielts ? [8, 12, 35, 15, 20, 10] : [10, 10, 10, 35, 25, 10]);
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
          ...(g4w ? [g4w] : []),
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
            s.exam === "C2 Proficiency" || !s.longTurn ? `${s.exam === "A2 Key" ? "Part 2 discussion" : "Collaborative task"}: ${one(s.collab.task)} ${one(s.collab.question)}` : `Long turn: ${one(s.longTurn.task)}`,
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
    ...(lang ? [`Language target in the Writing: ${lang.writing}. Note in your feedback whether it is there and correct (Grammatical Range and Accuracy, Lexical Resource).`, `Speaking target: ${lang.speaking}.`] : []),
    exam && !cam ? `Speaking is not in the entrance exam: use it to check that students use the unit's words and grammar correctly. The model talk is ${s.model.band}.` : cam ? `Speaking: use the ${s.exam} assessment areas (${s.exam === "A2 Key" ? "grammar and vocabulary, pronunciation, interactive communication" : "grammar and vocabulary, discourse management, pronunciation, interactive communication"}). The ${s.exam === "A2 Key" ? "model discussion" : "model long turn"} is in the unit.` : `Speaking: listen for fluency, range of words, grammar and pronunciation (the IELTS criteria). The model answer is ${s.model.band}.`,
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
      [cam || exam ? "Exam focus" : "IELTS focus", one(plan.ielts ?? u.ielts)],
      ...(lang ? ([["Grammar book", refList(lang.grammar, "grammar").join("; ")], ["Vocabulary book", refList(lang.vocab, "vocab").join("; ")]] as [string, string][]) : []),
    ],
    goals: u.goals.map(one),
    before: [
      `Send ${SHEET_NAME.prep} (${unitLabel(u.no)}) to the class two or three days before the first class: the goals, the key words, the grammar rules and the reading text, with a short self-marking word check.`,
      "On your class page, choose Set work → Course → “" + unitLabel(u.no) + " · " + SHEET_NAME.prep + "”. You will see who has done it before the class.",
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
    keys: [...(c.reading ? keys(c.reading.tasks) : []), ...keys(c.exercises, isExamLevel(c.level))],
    speaking: c.speaking.map(one),
    writing: { prompt: one(c.writing.prompt), target: one(c.writing.target) },
  };
}

export const dayName = (d: Day) => DAY[(d.day - 1) % 7];
