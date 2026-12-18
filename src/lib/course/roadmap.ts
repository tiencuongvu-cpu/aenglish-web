/**
 * Data for the interactive course roadmap (components/course/CourseRoadmap.tsx): one stop for each unit,
 * review and test of a course, in the order of the schedule, with what the stop teaches, how much practice
 * it holds in each skill, and the links a student needs (lesson, book page, audio, homework book).
 * Built on the server from the unit data, so the roadmap always matches the books and the lessons.
 */
import { courseOfLevel, schedule, type Day } from "./catalogue";
import { planOf } from "./framework";
import { isCambridge, type Exercise } from "./types";
import { audioSrc, coursePath, findCheck, findUnit, isIeltsLevel, unitSlug } from "./online";
import { coreItemHref } from "@/lib/book/web";

export const SKILLS = ["Reading", "Listening", "Vocabulary", "Grammar", "Pronunciation", "Speaking", "Writing"] as const;
export type Skill = (typeof SKILLS)[number];

export type RoadStop = {
  code: string; // "B1-03", "B1-R1", "B1-T"
  slug: string; // lesson_results slug
  kind: "unit" | "review" | "test";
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

export type Roadmap = { level: string; ielts: boolean; stops: RoadStop[]; totals: Record<Skill, number>; homework: string; certificate: string };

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
  const weeksOf = (code: string) => weeks.filter((w) => w.code?.toUpperCase() === code).map((w) => w.no);
  const daysOf = (code: string) => weeks.filter((w) => w.code?.toUpperCase() === code).map((w) => w.days);

  for (let n = plan.starter ? 0 : 1; n <= 12; n++) {
    const code = `${lv}-${String(n).padStart(2, "0")}`;
    const u = findUnit(code);
    const p = n === 0 ? plan.starter : plan.units[n - 1];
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
      focusLabel: cam || /^Mock test: /.test(u.ielts) ? "Exam" : "IELTS",
      goals: u.goals,
      tasks: {
        Reading: uniq(u.reading.tasks.map(type)),
        Listening: uniq(u.listening.tasks.map(type)),
        Speaking: cam ? ["Interview", "Long turn", "Collaborative task", "Discussion"] : ["Part 1 questions", "Part 2 long turn", "Part 3 discussion"],
        Writing: uniq(u.writing.tasks.map((t) => (/\((.*?)[,)]/.exec(t.label)?.[1] ?? t.label.replace(/^Writing( mock)? (\d · )?/, "")).replace(/^./, (c) => c.toUpperCase()))),
      },
      count,
      days: daysOf(code),
      lesson: coursePath(code),
      book: coreItemHref(code),
      audio: audioSrc(code),
    });
    if (n === 6 || n === 12) pushCheck(n === 6 ? "R1" : "R2");
  }
  pushCheck("T");

  function pushCheck(k: "R1" | "R2" | "T") {
    const code = `${lv}-${k}`;
    const c = findCheck(code);
    if (!c) return;
    const count: Partial<Record<Skill, number>> = {
      Reading: c.reading ? qs(c.reading.tasks) : 0,
      Grammar: qs(c.exercises),
      Speaking: c.speaking.length ? 1 : 0,
      Writing: 1,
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
    stops,
    totals,
    homework: `/course/${lv.toLowerCase()}/book?part=homework`,
    certificate: `/course/${lv.toLowerCase()}/certificate`,
  };
}
