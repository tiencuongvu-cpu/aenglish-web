/**
 * The course catalogue: every course Aenglish sells, with its price, entry level, what it includes and a
 * day-by-day schedule built from the course framework. Public intro pages (/courses, /courses/[slug]) read
 * this; the course content itself (/course/[level]/[code]) is for approved members only.
 * Prices and the spring offer are the owner's (Vu, 15 Dec 2026): Core English 3,000,000đ, Academic IELTS
 * 6,000,000đ, 30% off for registrations before 31 Mar 2027, up to 20% more off with Aenglish points.
 * Grade 10 Entrance English (24 Dec 2026) is priced as a Core English course; the admin can give it its own price.
 */
import { COURSE_FRAMEWORK, lastUnitOf, secondHalfOf, unitCountOf, type LevelPlan } from "./framework";
import { IELTS_FRAMEWORK } from "./framework-ielts";
import { EXAM10_FRAMEWORK, EXAM10_MOCKS, MOCK_WEEKS } from "./framework-exam10";
import { languageOf, shortRefs } from "./ielts-language";

/** Core English B2–C2 use the Cambridge English exam formats for all four skills. */
/** The Cambridge English exam whose formats each Core course follows (A1 practises A2 Key formats at A1 level). */
const CAMBRIDGE_EXAM: Record<string, string> = { A1: "A2 Key", A2: "A2 Key", B1: "B1 Preliminary", B2: "B2 First", C1: "C1 Advanced", C2: "C2 Proficiency" };
import type { Level } from "./types";
import { levelColor } from "@/lib/format";
import { SERIES, seriesInfo, type Series } from "./series";

export type { Series };

export type Course = {
  slug: string;
  level: Level;
  series: Series;
  name: string; // "Core English B1 Intermediate", "Academic IELTS Band 7–8"
  short: string; // "B1", "Band 7–8"
  price: number; // VND
  weeks: number;
  classes: number;
  classMinutes: number;
  onlineHours: string;
  entry: string[]; // who can join
  check: string; // how to check your level
  next?: string; // slug of the next course
  plan: LevelPlan;
};

const bySeries = <T,>(pick: (s: (typeof SERIES)[number]) => T) => Object.fromEntries(SERIES.map((s) => [s.id, pick(s)])) as Record<Series, T>;
/** Names and first prices come from the one list of series in series.ts. */
export const SERIES_NAME = bySeries<string>((s) => s.school);
export const PRICE = bySeries<number>((s) => s.price);

/** Spring offer: 30% off for registrations before the end of 31 Mar 2027 (Hà Nội time). */
export const OFFER = { pct: 30, ends: "2027-03-31T23:59:59+07:00", label: "31 March 2027", pointsMax: 20 } as const;
export const offerOpen = (now = new Date()) => now.getTime() <= new Date(OFFER.ends).getTime();
export const offerPrice = (price: number) => Math.round((price * (100 - OFFER.pct)) / 100 / 1000) * 1000;
export const vnd = (n: number) => `${n.toLocaleString("en-US")}đ`;

const CORE_ENTRY: Record<string, { entry: string[]; check: string }> = {
  A1: { entry: ["Complete beginners, or learners who know only a few words.", "Age 12 and up; adults welcome."], check: "No test needed. If you already know some English, take the free English level check: it recommends A1 when you are not yet secure at A1." },
  A2: { entry: ["You finished A1, or you can talk about yourself, your family and your day in simple sentences.", "English level check: secure at A1 (it then recommends A2)."], check: "Take the free English level check, or finish the A1 end-of-level test." },
  B1: { entry: ["You finished A2, or you can handle everyday situations and write a short email.", "English level check: secure at A2 (it then recommends B1), or IELTS 3.5 or below."], check: "Take the free English level check, or finish the A2 end-of-level test." },
  B2: { entry: ["You finished B1, or you can follow the main points of clear talks and write simple connected texts.", "English level check: secure at B1 (it then recommends B2), or IELTS around 4.0."], check: "Take the free English level check, or finish the B1 end-of-level test." },
  C1: { entry: ["You finished B2, or you can follow most talks and write clear, detailed texts.", "English level check: secure at B2 (it then recommends C1), or IELTS around 5.5–6.5."], check: "Take the free English level check, or finish the B2 end-of-level test." },
  C2: { entry: ["You finished C1, or you use English fluently for study or work.", "English level check: secure at C1 (it then recommends C2), or IELTS around 7.0–7.5, or a C1 certificate."], check: "Take the free English level check and a short speaking interview with the teacher." },
};

const IELTS_ENTRY: Record<string, { entry: string[]; check: string; next?: string }> = {
  I5: { entry: ["IELTS around 4.5–5.5 (or a B1 to B2 level), aiming at 6.5–7.0.", "You can read a short article and write a paragraph without much help."], check: "Take the free IELTS level check (Listening, Reading, grammar and vocabulary; marked at once), or send us a recent IELTS result.", next: "ielts-band-7-8" },
  I7: { entry: ["IELTS 6.5 overall (or about 6.0 with no skill below 5.5), aiming at 7.5–8.0.", "Or you finished the Band 5–7 course."], check: "Take the free IELTS level check and one Writing Task 2 marked on the site, or send us a recent IELTS result.", next: "ielts-band-8-plus" },
  I8: { entry: ["IELTS 7.5 overall, or 7.0 with two skills at 7.5 or more, aiming at 8.5–9.0.", "Or you finished the Band 7–8 course."], check: "Take the free IELTS level check, or send us a recent IELTS result; the teacher reviews one Writing task and a short speaking interview." },
};

const CORE_SLUGS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
/** Class length grows with the level, to match the framework's class hours (54 classes a level). */
const CORE_MINUTES: Record<string, number> = { A1: 90, A2: 90, B1: 90, B2: 100, C1: 100, C2: 110 };

function core(plan: LevelPlan, i: number): Course {
  const e = CORE_ENTRY[plan.code];
  return {
    slug: plan.code.toLowerCase(),
    level: plan.code,
    series: "core",
    name: `Core English ${plan.code} ${plan.name}`,
    short: plan.code,
    price: PRICE.core,
    // Two weeks (four classes) a unit, then two review weeks and a test week of two classes each: 27 weeks for 12 units, 31 for C2's 14.
    weeks: unitCountOf(plan.code) * 2 + 3,
    classes: unitCountOf(plan.code) * 4 + 6,
    classMinutes: CORE_MINUTES[plan.code],
    onlineHours: "about 2 hours a week",
    entry: e.entry,
    check: e.check,
    next: CORE_SLUGS[i + 1]?.toLowerCase() ?? "ielts-band-7-8",
    plan,
  };
}

const IELTS_SLUG: Record<string, string> = { I5: "ielts-band-5-7", I7: "ielts-band-7-8", I8: "ielts-band-8-plus" };

function ielts(plan: LevelPlan): Course {
  const e = IELTS_ENTRY[plan.code];
  return {
    slug: IELTS_SLUG[plan.code],
    level: plan.code,
    series: "ielts",
    name: `Academic IELTS ${plan.name}`,
    short: plan.name,
    price: PRICE.ielts,
    weeks: 16,
    classes: 32,
    classMinutes: 120,
    onlineHours: "about 4 hours a week",
    entry: e.entry,
    check: e.check,
    next: e.next,
    plan,
  };
}

/** Grade 10 Entrance English: Grade 9 students who sit the Hà Nội Grade 10 entrance exam (framework-exam10.ts). */
function exam10(plan: LevelPlan): Course {
  return {
    slug: "grade-10-entrance",
    level: plan.code,
    series: "exam10",
    name: "Grade 10 Entrance English",
    short: "Grade 10",
    price: PRICE.exam10,
    weeks: 16,
    classes: 32,
    classMinutes: 90,
    onlineHours: "about 3 hours a week",
    entry: [
      "Grade 9 students who sit the Hà Nội Grade 10 entrance exam in English (Grade 8 students who want to start early are welcome).",
      "An A2 level or more: you can read a short school text and write simple sentences. English level check: secure at A2 or B1.",
    ],
    check: "Take the free English level check. If it recommends A1 or A2, start with Core English A2 or join with extra support from the teacher; from A2+ up, this course fits.",
    next: "b2",
    plan,
  };
}

/** Every course on sale. A new series: one entry in series.ts, then its courses here; every introduction follows by itself. */
export const COURSES: Course[] = [...COURSE_FRAMEWORK.map(core), ...IELTS_FRAMEWORK.map(ielts), ...EXAM10_FRAMEWORK.map(exam10)];
export const courseBySlug = (slug: string) => COURSES.find((c) => c.slug === slug);
export const coursesIn = (series: Series) => COURSES.filter((c) => c.series === series);
export const courseOfLevel = (level: string) => COURSES.find((c) => c.level === level.toUpperCase());
export const learnHref = (c: Course) => `/course/${c.level.toLowerCase()}`;
export const introHref = (c: Course) => `/courses/${c.slug}`;

/** What every course includes. */
export function included(c: Course): string[] {
  const hours = (c.classes * c.classMinutes) / 60;
  if (c.series === "exam10")
    return [
      `${c.classes} live classes of ${c.classMinutes} minutes (${hours} hours) in a small group, over ${c.weeks} weeks`,
      "A Starter unit on how the paper works, then 12 units on the 12 Grade 9 topics and grammar points, in the order of Tiếng Anh 9 Global Success (the book most Hà Nội schools use), each ending with exam practice in the exact question types of the paper",
      "Every unit online: reading, vocabulary, grammar, listening, pronunciation, speaking and writing, marked at once, with your progress saved",
      `${EXAM10_MOCKS} full mock exams in the format of the Hà Nội Grade 10 entrance paper (40 questions, 60 minutes, with a clock), each with every answer explained: six in the course weeks, the rest for extra practice up to exam day`,
      "Two reviews and an end-of-course test in the same 40-question format, with a written report",
      "Listening recordings in a natural voice, and short writing tasks marked by your teacher with AI help",
      "The course book to read online and as a PDF to download, the homework book, and a homework plan for every day",
      "An Aenglish certificate of completion, issued online as soon as you finish the 12 units and score 60% or more in the end-of-course test",
    ];
  const common = [
    `${c.classes} live classes of ${c.classMinutes} minutes (${hours} hours) in a small group, over ${c.weeks} weeks`,
    `Every unit online: ${c.series === "ielts" ? "Reading, Listening, Writing and Speaking with IELTS-style questions" : "the nine parts of each unit, set in the UK"}, marked at once, with your progress saved`,
    c.series === "ielts"
      ? "Writing marked by your teacher with AI help, plus IELTS band scores from the Writing practice, marked by AI against the band descriptors"
      : CAMBRIDGE_EXAM[c.level]
        ? c.level === "A1"
          ? "Reading, Listening, Writing and Speaking in the style of Cambridge A2 Key, at A1 level, with Writing marked by your teacher with AI help"
          : `Reading, Listening, Writing and Speaking in the Cambridge ${CAMBRIDGE_EXAM[c.level]} exam formats, with Writing marked by your teacher with AI help`
        : "Writing marked by your teacher with AI help",
    "Listening recordings in natural voices, and Speaking practice with feedback",
    `The ${c.series === "ielts" ? "course book" : "level book"} to read online and as a PDF to download`,
    "A homework plan for every day, two reviews and an end-of-course test with a written report",
  ];
  if (c.series === "ielts") {
    common.push("Week 1, the Starter unit: the whole grammar map (word classes, phrases, clauses, sentence types and punctuation) and how to use the Academic IELTS Grammar and Vocabulary books");
    common.push("Every week after that, a few units of the Grammar and Vocabulary books to study at home, with a language target in your Writing that your teacher and the AI check");
    common.push("Linked practice: the six Academic IELTS books and the full Reading, Listening, Writing and Speaking practice tests");
  }
  else {
    common.push("From B1 up, each unit links to the Academic IELTS Grammar and Vocabulary books to go further toward Band 9");
    common.push("The Core English Grammar and Vocabulary books A1–C2, for every grammar point and key word in the course");
  }
  common.push(`An Aenglish certificate of completion, issued online as soon as you finish all ${unitCountOf(c.level)} units and score 60% or more in the end-of-course test`);
  return common;
}

// ---------- the schedule ----------

export type DayKind = "class" | "homework" | "test" | "rest";
/** A day can carry its own course item (code), such as a mock exam set as homework in a unit week: it becomes its own homework task. */
export type Day = { day: number; kind: DayKind; title: string; tasks: string[]; minutes: number; code?: string };
export type Week = { no: number; title: string; code?: string; kind: "unit" | "review" | "test"; days: Day[] };

const cls = (title: string, tasks: string[], minutes: number): Omit<Day, "day"> => ({ kind: "class", title, tasks, minutes });
const hw = (title: string, tasks: string[], minutes = 30): Omit<Day, "day"> => ({ kind: "homework", title, tasks, minutes });
const rest = (tasks: string[] = ["Rest, or catch up on anything you missed this week."]): Omit<Day, "day"> => ({ kind: "rest", title: "Rest day", tasks, minutes: 0 });
const days = (list: Omit<Day, "day">[]): Day[] => list.map((d, i) => ({ ...d, day: i + 1 }));

function coreUnitWeeks(level: Level, no: number, startWeek: number): Week[] {
  const m = CORE_MINUTES[level];
  const p = COURSE_FRAMEWORK.find((l) => l.code === level)!.units.find((u) => u.no === no)!;
  const code = `${level}-${String(no).padStart(2, "0")}`;
  const t = `Unit ${no}: ${p.title}`;
  const cam = CAMBRIDGE_EXAM[level];
  const c2 = level === "C2";
  const key = cam === "A2 Key";
  const pet = cam === "B1 Preliminary";
  return [
    {
      no: startWeek,
      title: `${t} (part 1)`,
      code,
      kind: "unit",
      days: days([
        cls("Class 1: warm-up and reading", [`Warm-up and goals: ${p.theme}`, "Read the text and answer the questions together", "Find the new words in the text"], m),
        hw("Learn the words", ["Vocabulary: learn the unit's words with their examples", "Vocabulary practice online (marks itself)"]),
        hw("Read again", ["Read the text again, out loud for 5 minutes", "Reading questions online: check every wrong answer in the text"]),
        cls("Class 2: vocabulary and grammar", ["Quick word check", `Grammar: ${p.grammar}`, "Notice the grammar in the text, the rules and the common traps"], m),
        hw("Grammar practice", ["Grammar practice online (marks itself)", "Write 5 true sentences about yourself with the new grammar"]),
        hw("Pronunciation", [`Pronunciation: ${p.pron}`, "Say the drill lines aloud; record yourself once and listen back"], 20),
        rest(),
      ]),
    },
    {
      no: startWeek + 1,
      title: `${t} (part 2)`,
      code,
      kind: "unit",
      days: days([
        cls("Class 3: listening and speaking", ["Listening: answer the questions, then listen with the script", "Pronunciation check", key ? "Speaking Part 1 and the Part 2 discussion with pictures, in pairs" : pet ? "Speaking Part 1 and the Part 2 photo, in pairs" : c2 ? "Speaking Part 1 and the collaborative task with pictures, in pairs" : "Speaking Part 1 and the long turn with pictures, in pairs"], m),
        hw("Listen again", ["Listen to the recording twice more, once with the script", "Listening questions online"]),
        hw("Speaking", [key ? "Record your answers to the Part 1 questions and what you think of each picture in Part 2" : `Record your long turn (${c2 ? "about 2 minutes" : "about 1 minute"})`, "Compare it with the model answer and note 3 phrases to use"]),
        cls("Class 4: writing", [level === "A1" ? `Writing: ${p.skills}` : key ? "Writing: the A2 Key Part 6 message and Part 7 story" : pet ? "Writing: the B1 Preliminary Part 1 email and Part 2 article or story" : `Writing: the ${cam} Part 1 essay and Part 2 task`, "Plan the task together and look at the model", key ? "Speaking: the examiner's questions (Part 2), then the whole test in pairs" : c2 ? "Speaking: the long turn and discussion (Part 3)" : "Speaking: the collaborative task and discussion (Parts 3 and 4)"], m),
        hw("Write and hand in", ["Write the unit's writing task", "Hand it in online: your teacher marks it, with AI help"], 45),
        hw("Language to remember", ["Learn the 'Language to remember' sentences by heart", "Unit review quiz online (marks itself)"], 25),
        rest(["Rest. Read your teacher's feedback before the next class."]),
      ]),
    },
  ];
}

function coreCheckWeek(level: Level, kind: "R1" | "R2" | "T", week: number): Week {
  const m = CORE_MINUTES[level];
  const code = `${level}-${kind}`;
  if (kind === "T")
    return {
      no: week,
      title: "End-of-level test",
      code,
      kind: "test",
      days: days([
        { kind: "test", title: "Test, part 1", tasks: ["Reading test", "Grammar and vocabulary test"], minutes: m },
        hw("Look back", ["Read your marked test and correct your mistakes", "Re-read the 'Language to remember' pages of the units you found hard"]),
        hw("Get ready to speak", ["Practise the speaking questions with a friend or record yourself"]),
        { kind: "test", title: "Test, part 2", tasks: ["Writing task, timed", CAMBRIDGE_EXAM[level] ? `Speaking test in pairs, in the ${CAMBRIDGE_EXAM[level]} format` : "Short speaking test with the teacher"], minutes: m },
        hw("Your report", ["Read your end-of-level report: scores, strengths and what to work on next"], 20),
        hw("Next step", ["Talk to the teacher about your next course"], 15),
        rest(["Rest. Well done on finishing the level."]),
      ]),
    };
  const covers = kind === "R1" ? "Units 1–6" : `Units 7–${lastUnitOf(level)}`;
  return {
    no: week,
    title: `Review ${kind === "R1" ? 1 : 2}: ${covers}`,
    code,
    kind: "review",
    days: days([
      cls("Review class 1", [`Reading and language review: ${covers}`, "Look again at the mistakes you made most often"], m),
      hw("Review online", ["Review exercises online (marks itself)", "Learn again any words you forgot"]),
      hw("Fix your writing", ["Re-read your marked writing from these units and rewrite one paragraph"]),
      cls("Review class 2", ["Speaking review in pairs", "Writing task in class, timed"], m),
      hw("Self-check", ["Fill in the self-check: what you can do now and what to practise"], 20),
      hw("Catch up", ["Finish any unit you did not complete online"], 30),
      rest(),
    ]),
  };
}

function ieltsStarterWeek(level: Level, week: number): Week {
  const p = IELTS_FRAMEWORK.find((l) => l.code === level)!.starter!;
  const L = languageOf(level, 0)!;
  const parts = ieltsParts(p.ielts);
  return {
    no: week,
    title: `Starter unit: ${p.title}`,
    code: `${level}-00`,
    kind: "unit",
    days: days([
      cls("Class 1: the grammar map", ["Warm-up: how you learn grammar and words, and how this course works", "The grammar map from the Grammar book: word classes, phrases, clauses, the four sentence types and punctuation (Parts A to F)", "Grammar map practice A and B together", `${parts.r ?? "Reading"}: the strategy, then the passage against the clock`], 120),
      hw("Words and grammar", ["Grammar map practice C and D online (marks itself)", "Grammar book: read chapter 1 and the contents; find the chapter for each part of the map", "The unit's words, practice online"], 45),
      hw("Reading practice", ["Read the unit's passage again and mark every main verb and every clause", "Starter check A and B online (marks itself): your teacher sees which chapters you need most"], 40),
      cls("Class 2: accuracy, cohesion and the Vocabulary book", ["Sentence errors, punctuation and cohesion (Grammar book chapters 19 to 21)", "How to use the Vocabulary book: word families, collocation, register and a word notebook", `${parts.l ?? "Listening"}: predict, listen, check with the script`, `Pronunciation: ${p.pron}`, `${parts.s ?? "Speaking"} in pairs`], 120),
      hw("Writing", [`${parts.w ?? "Writing"}: write it in the exam time`, `Language target: ${L.writing}`, "Hand in online: the AI marks it to the band descriptors, then your teacher checks it"], 60),
      hw("Listening and speaking practice", ["Listen again with the script", "Record your Part 2 long turn and compare it with the model", `Speaking target: ${L.speaking}`], 40),
      hw("Grammar, vocabulary and unit review", [`${shortRefs(L.grammar, "grammar")}: read and do the practice (key at the end of each chapter)`, `${shortRefs(L.vocab, "vocab")}: read, then start your word notebook with 15 items`, "Unit review quiz online (15 minutes)"], 50),
    ]),
  };
}

function ieltsParts(line?: string): Record<string, string> {
  return Object.fromEntries(
    (line ?? "").split("·").map((s) => {
      const t = s.trim().replace(/^Full practice( at Band 9)?:\s*/i, "");
      const k = /^Reading/i.test(t) ? "r" : /^Listening/i.test(t) ? "l" : /^(Task|Writing)/i.test(t) ? "w" : /^Speaking/i.test(t) ? "s" : /Grammar and Vocabulary books/.test(t) ? "b" : "x";
      return [k, t];
    }),
  ) as Record<string, string>;
}

function ieltsUnitWeek(level: Level, no: number, week: number): Week {
  const p = IELTS_FRAMEWORK.find((l) => l.code === level)!.units.find((u) => u.no === no)!;
  const L = languageOf(level, no)!;
  const code = `${level}-${String(no).padStart(2, "0")}`;
  const parts = ieltsParts(p.ielts);
  return {
    no: week,
    title: `Unit ${no}: ${p.title}`,
    code,
    kind: "unit",
    days: days([
      cls("Class 1: reading and vocabulary", [`Warm-up: ${p.theme}`, `${parts.r ?? "Reading"}: the strategy, then the passage against the clock`, `Vocabulary: ${p.vocab}`, `Grammar for Writing (15 minutes): ${L.writing}`], 120),
      hw("Words and grammar", ["Vocabulary practice online", `Grammar: ${p.grammar}, practice online`], 40),
      hw("Reading practice", ["The linked passage from the practice tests, timed (20 minutes)", "Read the linked chapter of the Academic IELTS Reading book"], 45),
      cls("Class 2: listening and speaking", [`${parts.l ?? "Listening"}: predict, listen, check with the script`, `Pronunciation: ${p.pron}`, `${parts.s ?? "Speaking"} in pairs, then a short run through Parts 1 to 3`, `Speaking language: ${L.speaking}`], 120),
      hw("Writing", [`${parts.w ?? "Writing"}: write it in the exam time`, `Language target: ${L.writing}`, "Hand in online: the AI marks it to the band descriptors and the language target, then your teacher checks it"], 60),
      hw("Listening and speaking practice", ["The linked Listening part from the practice tests", "Record your Part 2 long turn and compare it with the model", `Speaking target: ${L.speaking}`], 40),
      hw("Grammar, vocabulary and unit review", [`${shortRefs(L.grammar, "grammar")}: read and do the practice (key at the end of each chapter)`, `${shortRefs(L.vocab, "vocab")}: read and add 10 items to your word notebook`, "Unit review quiz online (15 minutes)"], 50),
    ]),
  };
}

function ieltsCheckWeek(level: Level, kind: "R1" | "R2" | "T", week: number): Week {
  const code = `${level}-${kind}`;
  if (kind === "T")
    return {
      no: week,
      title: "End-of-course test and full mock test",
      code,
      kind: "test",
      days: days([
        { kind: "test", title: "Course test", tasks: ["Reading passage and questions", "Grammar and vocabulary from the Starter unit and the Grammar and Vocabulary book units of the course", "Writing Task 2, timed"], minutes: 120 },
        hw("Full mock: Listening and Reading", ["A full Listening test (30 minutes) and a full Reading test (60 minutes) online, timed"], 90),
        hw("Full mock: Writing", ["Task 1 (20 minutes) and Task 2 (40 minutes), handed in for marking"], 60),
        { kind: "test", title: "Speaking test", tasks: ["A full Speaking test with the teacher, Parts 1 to 3"], minutes: 120 },
        hw("Your report", ["Read your band report for each skill and the teacher's plan for your exam"], 30),
        hw("Exam plan", ["Book your exam date, or plan the next course with the teacher"], 15),
        rest(["Rest. Well done on finishing the course."]),
      ]),
    };
  const covers = kind === "R1" ? "Units 1–6" : "Units 7–12";
  const R = languageOf(level, kind)!;
  return {
    no: week,
    title: `Review ${kind === "R1" ? 1 : 2}: ${covers}`,
    code,
    kind: "review",
    days: days([
      cls("Review class 1", [`Reading passage, timed, with the question types of ${covers}`, `Grammar and vocabulary review: the language targets of ${covers}`, `Grammar for Writing (15 minutes): ${R.writing}`], 120),
      hw("Review online", ["Review exercises online, with the grammar and vocabulary section (marks itself)", `${shortRefs(R.grammar, "grammar")} and ${shortRefs(R.vocab, "vocab")}: read and do the practice`], 50),
      hw("Mini mock: Listening", ["Two Listening parts from the practice tests, timed"], 40),
      cls("Review class 2", ["Speaking: a full test in pairs, with feedback", "Writing Task 2, timed"], 120),
      hw("Rewrite", ["Rewrite your Task 2 using the teacher's feedback", `Language target: ${R.writing}`], 45),
      hw("Self-check", ["Fill in the self-check: your band in each skill and your next targets"], 20),
      rest(),
    ]),
  };
}

// ---------- Grade 10 Entrance English: 16 weeks, two 90-minute classes a week ----------

const G9_MIN = 90;
const mockDay = (code: string): Omit<Day, "day"> => ({ kind: "homework", title: `Mock exam ${code.slice(-1)}`, tasks: ["A full 40-question paper online in one sitting: start the 60-minute clock, then press Check", "Read the explanation for every wrong answer and note the question type"], minutes: 70, code });
const mockIn = (week: number) => MOCK_WEEKS.find((m) => m.week === week)?.code;

function exam10UnitWeek(level: Level, no: number, week: number): Week {
  const plan = EXAM10_FRAMEWORK.find((l) => l.code === level)!;
  const p = no === 0 ? plan.starter! : plan.units.find((u) => u.no === no)!;
  const code = `${level}-${String(no).padStart(2, "0")}`;
  const mock = mockIn(week);
  return {
    no: week,
    title: no === 0 ? `Starter unit: ${p.title}` : `Unit ${no}: ${p.title}`,
    code,
    kind: "unit",
    days: days([
      cls("Class 1: reading, vocabulary and grammar", [`Warm-up: ${p.theme}`, "Read the text and answer the exam-style questions", `Vocabulary: ${p.vocab}`, `Grammar: ${p.grammar}`], G9_MIN),
      hw("Words and grammar", ["Vocabulary and grammar practice online (marks itself)", "Write 5 true sentences with the new grammar"], 40),
      hw("Read and listen", ["Read the text again and check every wrong answer in it", "Listening online, then listen again with the script", "Pronunciation practice (marks itself)"], 40),
      cls("Class 2: pronunciation, speaking, writing and exam practice", [`Pronunciation: ${p.pron}`, "Speaking: answer the questions and give a one-minute talk", `Exam practice: ${p.ielts}`, "Writing: build and rewrite sentences in the exam's formats"], G9_MIN),
      hw("Speaking and writing", ["Make notes and practise the one-minute talk out loud", "Write the unit's writing task and hand it in online: your teacher marks it, with AI help"], 40),
      hw("Exam practice", ["Unit exam practice online: read why each answer is right", "Learn the 'Language to remember' sentences"], 30),
      // A mock week has the full paper on the weekend, like the real exam's Saturday morning practice.
      mock ? mockDay(mock) : rest(),
    ]),
  };
}

function exam10CheckWeek(level: Level, kind: "R1" | "R2" | "T", week: number): Week {
  const code = `${level}-${kind}`;
  const mock = mockIn(week);
  if (kind === "T")
    return {
      no: week,
      title: "End-of-course test",
      code,
      kind: "test",
      days: days([
        cls("Exam class", ["Strategy for each of the 12 parts", "The questions you found hardest in the mock exams"], G9_MIN),
        hw("Last review", ["Re-read the 'Language to remember' pages of Units 1–12", "Grammar checklist from Unit 12"], 40),
        ...(mock ? [mockDay(mock)] : []),
        { kind: "test", title: "End-of-course test", tasks: ["The full 40-question paper in 60 minutes, as in the real exam"], minutes: G9_MIN },
        hw("Your report", ["Read your report: your score in each question type and what to practise before the exam"], 20),
        rest(["Rest. Well done on finishing the course."]),
      ]),
    };
  const covers = kind === "R1" ? "Units 1–6" : "Units 7–12";
  return {
    no: week,
    title: `Review ${kind === "R1" ? 1 : 2}: ${covers}`,
    code,
    kind: "review",
    days: days([
      cls("Review class 1", [`Grammar and vocabulary review: ${covers}`, "The mistakes you made most often"], G9_MIN),
      hw("Review online", ["Review exercises online (marks itself)", "Learn again any words you forgot"], 40),
      hw("Fix your writing", ["Re-read your marked writing from these units and rewrite one paragraph"], 30),
      cls("Review class 2", ["Speaking review in pairs", "Exam strategy: timing and the parts you find hard"], G9_MIN),
      mock ? mockDay(mock) : hw("Self-check", ["Fill in the self-check: what you can do now and what to practise"], 20),
      hw("Catch up", ["Finish any unit you did not complete online"], 30),
      rest(),
    ]),
  };
}

const scheduleCache = new Map<string, Week[]>();

/** The whole course, week by week and day by day. A new series needs its own weeks here; until then the list is empty. */
export function schedule(c: Course): Week[] {
  if (scheduleCache.has(c.slug)) return scheduleCache.get(c.slug)!;
  const out: Week[] = [];
  if (c.series === "core") {
    let w = 1;
    for (let n = 1; n <= 6; n++) { out.push(...coreUnitWeeks(c.level, n, w)); w += 2; }
    out.push(coreCheckWeek(c.level, "R1", w++));
    for (const n of secondHalfOf(c.level)) { out.push(...coreUnitWeeks(c.level, n, w)); w += 2; }
    out.push(coreCheckWeek(c.level, "R2", w++));
    out.push(coreCheckWeek(c.level, "T", w++));
  } else if (c.series === "exam10") {
    let w = 1;
    out.push(exam10UnitWeek(c.level, 0, w++));
    for (let n = 1; n <= 6; n++) out.push(exam10UnitWeek(c.level, n, w++));
    out.push(exam10CheckWeek(c.level, "R1", w++));
    for (let n = 7; n <= 12; n++) out.push(exam10UnitWeek(c.level, n, w++));
    out.push(exam10CheckWeek(c.level, "R2", w++));
    out.push(exam10CheckWeek(c.level, "T", w++));
  } else if (c.series === "ielts") {
    let w = 1;
    out.push(ieltsStarterWeek(c.level, w++));
    for (let n = 1; n <= 6; n++) out.push(ieltsUnitWeek(c.level, n, w++));
    out.push(ieltsCheckWeek(c.level, "R1", w++));
    for (let n = 7; n <= 12; n++) out.push(ieltsUnitWeek(c.level, n, w++));
    out.push(ieltsCheckWeek(c.level, "R2", w++));
    out.push(ieltsCheckWeek(c.level, "T", w++));
  }
  scheduleCache.set(c.slug, out);
  return out;
}

/** Minutes of homework a week, on average, from the schedule. */
export function homeworkPerWeek(c: Course): number {
  const s = schedule(c);
  if (!s.length) return 0;
  const total = s.reduce((n, w) => n + w.days.filter((d) => d.kind === "homework").reduce((m, d) => m + d.minutes, 0), 0);
  return Math.round(total / s.length / 5) * 5;
}

/** Card colours: Core English uses the level colours; the IELTS courses have their own. */
export function courseColor(c: Course): { solid: string; soft: string; text: string } {
  const own = seriesInfo(c.series).page?.colour;
  if (own) return own;
  if (c.series === "ielts")
    return ({ I5: { solid: "bg-brand-600", soft: "bg-brand-50", text: "text-brand-700" }, I7: { solid: "bg-lv-c1", soft: "bg-rose-100", text: "text-rose-500" }, I8: { solid: "bg-ink", soft: "bg-paper-2", text: "text-ink" } } as Record<string, { solid: string; soft: string; text: string }>)[c.level];
  return levelColor(c.level);
}
