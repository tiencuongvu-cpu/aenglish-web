/**
 * The class timetable made by itself (Vu, 2 Jan 2027): the teacher picks the first day and the class days, and every
 * lesson of the course gets a date, in course order, jumping over holidays and breaks.
 *
 * Nothing new is stored: each lesson is a row of class_sessions, and its topic says which course lesson it is
 * ("Unit 3: … (part 1): Class 1: …"), so a lesson keeps its place in the course when it is moved.
 * This file is plain date work, used by the browser (the preview) and the server (the real thing).
 */
import { addDays, fromVn, weekdayMon0 } from "@/lib/schedule";

/** 0 = Monday … 6 = Sunday. */
export type Slot = { day: number; time: string };
export type Break = { from: string; to: string; name: string };
export type Dated = { date: string; time: string; startsIso: string };
export type PlanLesson = { topic: string; minutes: number };

export const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const isDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
export const isTime = (s: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);

/** Lessons of a class without a course are numbered: "Lesson 3", or "Lesson 3: Food" once the teacher names it. */
export const numbered = (n: number) => `Lesson ${n}`;
/** What makes two topics the same lesson of the plan. */
export const lessonKey = (topic: string | null | undefined) => {
  const t = (topic ?? "").trim();
  return /^Lesson \d+(?=$|:)/.exec(t)?.[0] ?? t;
};

/** Weekday and time slots in week order, without repeats; null if one is not valid. At most 7. */
export function cleanSlots(slots: Slot[]): Slot[] | null {
  const ok = slots.filter((s) => Number.isInteger(s.day) && s.day >= 0 && s.day <= 6 && isTime(s.time));
  if (!ok.length || ok.length !== slots.length || ok.length > 7) return null;
  if (new Set(ok.map((s) => s.day)).size !== ok.length) return null;
  return [...ok].sort((a, b) => a.day - b.day);
}
export function cleanBreaks(breaks: Break[]): Break[] | null {
  if (breaks.length > 30 || breaks.some((b) => !isDate(b.from) || !isDate(b.to) || b.to < b.from)) return null;
  return breaks.map((b) => ({ ...b, name: b.name.slice(0, 80) }));
}

/** The first `count` class dates from `start`, on the class days, leaving out the breaks. */
export function classDates(count: number, start: string, slots: Slot[], breaks: Break[]): { dates: Dated[]; skipped: { date: string; name: string }[] } {
  const dates: Dated[] = [];
  const skipped: { date: string; name: string }[] = [];
  const at = new Map(slots.map((s) => [s.day, s.time]));
  // Three years is far more than any course: a stop for a break that never ends.
  for (let i = 0, d = start; dates.length < count && i < 1100; i++, d = addDays(d, 1)) {
    const time = at.get(weekdayMon0(d));
    if (!time) continue;
    const off = breaks.find((b) => b.from <= d && d <= b.to);
    if (off) skipped.push({ date: d, name: off.name });
    else dates.push({ date: d, time, startsIso: fromVn(d, time)! });
  }
  return { dates, skipped };
}

/** The class days a timetable already follows, read from its latest lessons (used when lessons are pushed back). */
export function slotsOf(lessons: { date: string; time: string }[]): Slot[] {
  const last = lessons.slice(-8);
  const seen = new Map<number, string>();
  for (const l of last) seen.set(weekdayMon0(l.date), l.time);
  const all = [...seen].map(([day, time]) => ({ day, time })).sort((a, b) => a.day - b.day);
  // A lesson moved once to an unusual day does not change the class days.
  const times = (d: number) => last.filter((l) => weekdayMon0(l.date) === d).length;
  const usual = all.filter((s) => times(s.day) > 1);
  return usual.length ? usual : all;
}

/** The dates after a class is called off: each lesson takes the next one's time, and the last gets a new one. */
export function pushBack(lessons: { date: string; time: string }[], breaks: Break[]): Dated[] {
  if (!lessons.length) return [];
  const last = lessons[lessons.length - 1];
  const extra = classDates(1, addDays(last.date, 1), slotsOf(lessons), breaks).dates;
  return [...lessons.slice(1).map((l) => ({ ...l, startsIso: fromVn(l.date, l.time)! })), ...extra];
}

/** "Mon 4 Jan" */
export const dayText = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }).format(new Date(`${date}T00:00:00Z`));
/** "Mon 4 Jan 2027" */
export const dayYear = (date: string) => `${dayText(date)} ${date.slice(0, 4)}`;
