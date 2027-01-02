/**
 * What to do on every day of the course, self-study days too (Vu, 2 Jan 2027: "ví dụ 16 tuần là hàng ngày việc gì có luôn").
 * Worked out from the class timetable, so it follows when a lesson moves: the class, its homework, the "Before class" page
 * on the eve of a new unit, and the lesson's reading and extra practice shared out over the days until the next class.
 * A day left with nothing (a holiday, a long gap) gets something short, so no day is empty.
 * Plain data in, plain data out: the browser and the server both use it.
 */
import { holidaysBetween } from "@/lib/holidays";
import { addDays } from "@/lib/schedule";
import type { TimetableLesson } from "./timetable-data";

export type DayItem = {
  kind: "class" | "homework" | "before" | "read" | "practice" | "light";
  text: string;
  /** Self-study minutes; a class has its own length here too. */
  minutes: number;
  href?: string;
  /** The steps of a homework. */
  tasks?: string[];
  time?: string;
};
export type DayPlan = { date: string; items: DayItem[]; /** Self-study minutes, without the class. */ study: number; holiday?: string };

export const KIND_LABEL: Record<DayItem["kind"], string> = { class: "Class", homework: "Homework", before: "Get ready", read: "Read", practice: "Practise", light: "Keep going" };
export const KIND_ICON: Record<DayItem["kind"], string> = { class: "🏫", homework: "📝", before: "🔎", read: "📖", practice: "🎯", light: "🌱" };

/** About how long a page takes. A full mock test is done one section at a time. */
function minutesOf(href: string): number {
  if (href === "/student/words") return 10;
  if (href === "/play") return 5;
  if (href.startsWith("/tests") || /-m\d+$/i.test(href)) return 60;
  if (href.startsWith("/writing")) return 45;
  if (/-(prep|extra)$/i.test(href)) return 30;
  if (href.startsWith("/ielts/practice")) return 20;
  return 15;
}

/** Something short for a day with nothing else. */
const LIGHT: DayItem[] = [
  { kind: "light", text: "My words: review the words that are due", minutes: 10, href: "/student/words" },
  { kind: "light", text: "One News Lesson at your level", minutes: 15, href: "/library" },
  { kind: "light", text: "Pig Talk: speak for 5 minutes about the news", minutes: 5, href: "/play" },
  { kind: "light", text: "One study tip: read it and try it", minutes: 10, href: "/tips" },
];

/** The most minutes of self-study the plan asks for by adding reading and practice. */
const MOST = 120;

const study = (items: DayItem[]) => items.reduce((n, i) => n + (i.kind === "class" ? 0 : i.minutes), 0);

/** The plan of one class: every date from the eve of the first lesson to three days after the last. */
export function dayPlans(all: TimetableLesson[]): DayPlan[] {
  const lessons = [...all].sort((a, b) => Date.parse(a.starts) - Date.parse(b.starts));
  if (!lessons.length) return [];
  const first = addDays(lessons[0].date, -1);
  const end = addDays(lessons[lessons.length - 1].date, 3);
  const days = new Map<string, DayItem[]>();
  for (let d = first; d <= end; d = addDays(d, 1)) days.set(d, []);
  const put = (date: string, item: DayItem) => {
    const list = days.get(date);
    if (list && !(item.href && item.kind !== "homework" && list.some((x) => x.href === item.href))) list.push(item);
  };

  for (const l of lessons) put(l.date, { kind: "class", text: l.unit ? `${l.unit}: ${l.title}` : (l.topic ?? "Class lesson"), minutes: l.minutes, href: `/lesson/${l.id}`, time: l.time });
  for (const l of lessons) for (const h of l.homework ?? []) if (h.date) put(h.date, { kind: "homework", text: h.title, minutes: h.minutes, tasks: h.tasks, href: l.unitHref });

  // The lessons of the course, in the order of the calendar: each one's reading fills the days until the next.
  const own = lessons.filter((l) => l.work);
  own.forEach((l, i) => {
    const prev = own[i - 1];
    const eve = addDays(l.date, -1);
    for (const b of l.work!.before) put(!prev || eve > prev.date ? eve : l.date, { kind: "before", text: b.label, minutes: minutesOf(b.href), href: b.href });
  });
  const inClass = new Set(lessons.map((l) => l.date));
  own.forEach((l, i) => {
    // A long gap (Tết, one class a week) is not one pile on its first days: a week is enough for one lesson's extras.
    const freeTo = (next?: TimetableLesson) => {
      const list: string[] = [];
      for (let d = addDays(l.date, 1); d <= end && (!next || d < next.date) && list.length < 7; d = addDays(d, 1)) if (!inClass.has(d)) list.push(d);
      return list;
    };
    let free = freeTo(own[i + 1]);
    // Classes on days next to each other (Saturday and Sunday) share the free days after them.
    if (free.length < 2) free = freeTo(own[i + 2]);
    const jobs: DayItem[] = [
      ...l.work!.read.map((r) => ({ kind: "read" as const, text: r.label, minutes: minutesOf(r.href), href: r.href })),
      ...l.work!.more.map((r) => ({ kind: "practice" as const, text: r.label, minutes: minutesOf(r.href), href: r.href })),
    ];
    // Classes every day: the evening of the class is all there is, so only the first page to read.
    if (!free.length) return void (jobs[0] && put(l.date, jobs[0]));
    const calm = free.filter((d) => !holidaysBetween(d, d).some((h) => h.usual));
    const where = calm.length ? calm : free;
    // Each goes to the day with the least to do; the earlier day when two are equal. What would make a day too long
    // is left out here: it is still on the lesson itself under "Do more".
    for (const j of jobs) {
      const day = where.reduce((best, d) => (study(days.get(d)!) < study(days.get(best)!) ? d : best), where[0]);
      if (!study(days.get(day)!) || study(days.get(day)!) + j.minutes <= MOST) put(day, j);
    }
  });

  let turn = 0;
  const order = ["class", "before", "homework", "read", "practice", "light"];
  return [...days].map(([date, items]) => {
    const hol = holidaysBetween(date, date).find((h) => h.usual)?.name;
    if (!items.some((i) => i.kind !== "class")) items.push(items.length ? { ...LIGHT[0], text: "My words: save today's new words while you remember them" } : LIGHT[turn++ % LIGHT.length]);
    items.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
    return { date, items, study: study(items), ...(hol ? { holiday: hol } : {}) };
  });
}

/** The plans of several classes, each with its name. */
export function plansByClass(lessons: TimetableLesson[]): { id: string; name: string; days: DayPlan[] }[] {
  return [...new Map(lessons.map((l) => [l.classId, l.className]))].map(([id, name]) => ({ id, name, days: dayPlans(lessons.filter((l) => l.classId === id)) }));
}
