/**
 * Data for the interactive course roadmap (components/course/CourseRoadmap.tsx): one stop for each unit,
 * review and test of a course, in the order of the schedule, with what the stop teaches, how much practice
 * it holds in each skill, and the links a student needs (lesson, book page, audio, homework book).
 * Built on the server from the unit data, so the roadmap always matches the books and the lessons.
 */
import { courseOfLevel, schedule, type Day } from "./catalogue";
import { lastUnitOf, planOf, unitNosOf } from "./framework";
import { isCambridge, type Exercise } from "./types";
import { audioSrc, coursePath, findCheck, findUnit, isExamLevel, isIeltsLevel, unitSlug } from "./online";
import { coreItemHref } from "@/lib/book/web";

export const SKILLS = ["Reading", "Listening", "Vocabulary", "Grammar", "Pronunciation", "Speaking", "Writing"] as const;
export type Skill = (typeof SKILLS)[number];

export type RoadStop = {
  code: string; // "B1-03", "B1-R1", "B1-T", "G9-M1"
  slug: string; // lesson_results slug
  kind: "unit" | "review" | "test" | "mock";
  no?: number;
  weeks: number[];
  title: string;
  theme: string;
  grammar?: string;
  vocab?: string;
  skills?: string;
  pron?: string;
  focus?: string;
  focusLabel: "IELTS" | "Exam";
  goals: string[];
  /** Exercise types, by skill, in the order they appear ("Matching headings", "Essay", "Long turn"). */
  tasks: Partial<Record<Skill, string[]>>;
  /** Questions (or tasks, for speaking and writing) in each skill. */
  count: Partial<Record<Skill, number>>;
  days: Day[][];
  lesson: string;
  book: string;
  audio: string | null;
};

export type Roadmap = { level: string; ielts: boolean; exam?: boolean; stops: RoadStop[]; totals: Record<Skill, number>; homework: string; certificate: string };

const qs = (list: Exercise[]) => list.reduce((n, e) => n + e.items.length, 0);
const type = (e: Exercise) => e.title.replace(/^[A-Z]\.\s+/, "").replace(/^IELTS (Reading|Listening)( Part \d)?:\s*/, "").replace(/\s*\(.*?\)\s*$/, "");
const uniq = (xs: string[]) => [...new Set(xs.filter(Boolean))];

export function courseRoadmap(level: string): Roadmap | null {
  const lv = level.toUpperCase();
  const course = courseOfLevel(lv);
  const plan = planOf(lv);
  if (!course || !plan) return null;
  const weeks = schedule(course);
  const stops: RoadStop[] = [];
  const totals = Object.fromEntries(SKILLS.map((s) => [s, 0])) as Record<Skill, number>;
  const add = (count: Partial<Record<Skill, number>>) => {
    for (const [k, v] of Object.entries(count)) totals[k as Skill] += v ?? 0;
  };
  // A mock exam is a day with its own code inside another week (Grade 10 Entrance English).
  const weeksOf = (code: string) => weeks.filter((w) => w.code?.toUpperCase() === code || w.days.some((d) => d.code === code)).map((w) => w.no);
  const daysOf = (code: string) => weeks.filter((w) => w.code?.toUpperCase() === code).map((w) => w.days.filter((d) => !d.code)).concat(weeks.flatMap((w) => w.days.filter((d) => d.code === code).map((d) => [d])));
  const exam = isExamLevel(lv);

  for (const n of [...(plan.starter ? [0] : []), ...unitNosOf(lv)]) {
    const code = `${lv}-${String(n).padStart(2, "0")}`;
    const u = findUnit(code);
    const p = n === 0 ? plan.starter : plan.units.find((x) => x.no === n);
    if (!u || !p) continue;
    const cam = isCambridge(u.speaking);
    const count: Partial<Record<Skill, number>> = {
      Reading: qs(u.reading.tasks),
      Listening: qs(u.listening.tasks),
      Vocabulary: qs(u.vocab.practice),
      Grammar: qs(u.grammar.practice) + qs(u.review),
      Pronunciation: qs(u.pron.practice),
      Speaking: cam ? 4 : 3,
      Writing: u.writing.tasks.length,
    };
    add(count);
    stops.push({
      code,
      slug: unitSlug(code),
      kind: "unit",
      no: n,
      weeks: weeksOf(code),
      title: u.title,
      theme: u.theme,
      grammar: p.grammar,
      vocab: p.vocab,
      skills: p.skills,
      pron: p.pron,
      focus: p.ielts || u.ielts,
      focusLabel: cam || exam || /^Mock test: /.test(u.ielts) ? "Exam" : "IELTS",
      goals: u.goals,
      tasks: {
        Reading: uniq(u.reading.tasks.map(type)),
        Listening: uniq(u.listening.tasks.map(type)),
        Speaking: cam ? ["Interview", "Long turn", "Collaborative task", "Discussion"] : exam ? ["Questions", "One-minute talk", "Discussion"] : ["Part 1 questions", "Part 2 long turn", "Part 3 discussion"],
        Writing: uniq(u.writing.tasks.map((t) => (/\((.*?)[,)]/.exec(t.label)?.[1] ?? t.label.replace(/^Writing( mock)? (\d · )?/, "")).replace(/^./, (c) => c.toUpperCase()))),
      },
      count,
      days: daysOf(code),
      lesson: coursePath(code),
      book: coreItemHref(code),
      audio: audioSrc(code),
    });
    if (n === 6 || n === lastUnitOf(lv)) pushCheck(n === 6 ? "R1" : "R2");
  }
  pushCheck("T");
  // Mock exams go right after the stop of the week they are set in (1–6; the other mocks are extra practice, listed under the units).
  if (exam)
    for (let m = 6; m >= 1; m--) {
      const before = stops.length;
      pushCheck(`M${m}`);
      if (stops.length === before) continue;
      const mock = stops.pop()!;
      const wk = mock.weeks[0] ?? 0;
      let at = -1;
      stops.forEach((s, i) => { if (s.kind !== "mock" && (s.weeks[0] ?? 0) <= wk) at = i; });
      stops.splice(at + 1, 0, mock);
    }

  function pushCheck(k: string) {
    const code = `${lv}-${k}`;
    const c = findCheck(code);
    if (!c) return;
    // In an exam paper (Grade 10 Entrance), questions on a text count as Reading, the rest as Grammar (and vocabulary).
    const onText = c.exercises.filter((e) => (e.kind === "choice" && e.passage) || /Reading/i.test(e.title));
    const count: Partial<Record<Skill, number>> = {
      Reading: (c.reading ? qs(c.reading.tasks) : 0) + (exam ? qs(onText) : 0),
      Grammar: qs(c.exercises) - (exam ? qs(onText) : 0),
      Speaking: c.speaking.length ? 1 : 0,
      Writing: c.writing.prompt.trim() ? 1 : 0,
    };
    add(count);
    stops.push({
      code,
      slug: unitSlug(code),
      kind: c.kind,
      weeks: weeksOf(code),
      title: c.title,
      theme: c.covers,
      focusLabel: "Exam",
      goals: [],
      tasks: { Reading: c.reading ? uniq(c.reading.tasks.map(type)) : [] },
      count,
      days: daysOf(code),
      lesson: coursePath(code),
      book: coreItemHref(code),
      audio: audioSrc(code),
    });
  }

  return {
    level: lv,
    ielts: isIeltsLevel(lv),
    exam,
    stops,
    totals,
    homework: `/course/${lv.toLowerCase()}/book?part=homework`,
    certificate: `/course/${lv.toLowerCase()}/certificate`,
  };
}
