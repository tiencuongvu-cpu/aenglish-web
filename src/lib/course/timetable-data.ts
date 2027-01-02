/**
 * A class timetable ready to show: each lesson with its place in the course, its homework with real dates, the book
 * pages to read and the extra practice. Read on the server; the page gets plain data.
 */
import { isCourseCode } from "@/lib/class-course";
import { vnParts } from "@/lib/schedule";
import { courseOfLevel } from "./catalogue";
import { courseClasses, courseDates, lessonWork, type CourseClass, type LessonWork } from "./program";
import { coursePath } from "./online";
import { lessonKey, numbered, type PlanLesson } from "./timetable";

/** The lessons a timetable places: the whole course, or "Lesson 1" to "Lesson n" for a class without one. */
export function planLessons(level: string | null | undefined, count: number): PlanLesson[] {
  const course = isCourseCode(level) ? courseOfLevel(level) : undefined;
  if (course) return courseClasses(course).map((k) => ({ topic: k.topic, minutes: k.day.minutes }));
  if (level) return [];
  return Array.from({ length: Math.max(0, Math.min(120, Math.round(Number(count) || 0))) }, (_, i) => ({ topic: numbered(i + 1), minutes: 90 }));
}

/** The course lesson a topic stands for: its own topic, or "Lesson 5" from a timetable made before the class had its course. */
export function courseLessonOf(level: string | null | undefined): (topic: string | null | undefined) => CourseClass | undefined {
  const course = isCourseCode(level) ? courseOfLevel(level) : undefined;
  if (!course) return () => undefined;
  const plan = courseClasses(course);
  const by = new Map(plan.flatMap((k) => [[k.topic, k], [numbered(k.no), k]] as [string, CourseClass][]));
  return (topic) => (topic ? by.get(lessonKey(topic)) : undefined);
}

type Sess = { id: string; starts_at: string; topic: string | null };

/**
 * Which course lesson each class lesson is. A class whose lessons carry the course's topics is matched by topic, so an
 * extra or a moved lesson changes nothing for the others. A class whose lessons were all typed by hand is matched by order, as before.
 * `partOnly`: the list is only some weeks of the timetable, so its order says nothing.
 */
export function matchLessons<T extends Sess>(level: string | null | undefined, sessions: T[], partOnly = false): Map<string, CourseClass> {
  const course = isCourseCode(level) ? courseOfLevel(level) : undefined;
  const out = new Map<string, CourseClass>();
  if (!course) return out;
  const plan = courseClasses(course);
  const lessonOf = courseLessonOf(level);
  const list = [...sessions].sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at));
  if (list.some((x) => lessonOf(x.topic))) {
    const taken = new Set<CourseClass>();
    for (const x of list) {
      const k = lessonOf(x.topic);
      if (k && !taken.has(k)) {
        out.set(x.id, k);
        taken.add(k);
      }
    }
  } else if (!partOnly) list.forEach((x, i) => plan[i] && out.set(x.id, plan[i]));
  return out;
}

export type HomeworkLine = { date: string | null; title: string; minutes: number; tasks: string[] };
export type TimetableLesson = {
  id: string;
  classId: string;
  className: string;
  starts: string;
  date: string;
  time: string;
  minutes: number;
  topic: string | null;
  place: string | null;
  /** The lesson's number in the course, when it is one of the course's. */
  no?: number;
  total?: number;
  unit?: string;
  title?: string;
  /** The unit (or review) online, where its homework is done. */
  unitHref?: string;
  inClass?: string[];
  homework?: HomeworkLine[];
  work?: LessonWork;
};

export type SessionRow = Sess & { class_id: string; minutes: number; place: string | null };

/** The lessons of these classes for the calendar. `light` leaves out the homework and reading (a teacher's page with every class). */
export function timetableLessons(classes: { id: string; name: string; course?: string | null }[], rows: SessionRow[], { light = false, partOnly = false } = {}): TimetableLesson[] {
  const out: TimetableLesson[] = [];
  for (const c of classes) {
    const mine = rows.filter((r) => r.class_id === c.id);
    const match = matchLessons(c.course, mine, partOnly);
    const course = isCourseCode(c.course) ? courseOfLevel(c.course) : undefined;
    const on = new Map(mine.flatMap((r) => (match.has(r.id) ? [[match.get(r.id)!.topic, vnParts(r.starts_at).date] as const] : [])));
    const dates = course ? courseDates(course, (t) => on.get(t)) : new Map<string, string>();
    for (const r of mine) {
      const p = vnParts(r.starts_at);
      const k = match.get(r.id);
      out.push({
        id: r.id, classId: c.id, className: c.name, starts: r.starts_at, date: p.date, time: p.hh, minutes: r.minutes, topic: r.topic, place: r.place,
        ...(k && course
          ? {
              no: k.no,
              total: courseClasses(course).length,
              unit: k.week.title.replace(/ \(part \d\)$/, ""),
              title: k.day.title,
              ...(light ? {} : {
              ...(k.code ? { unitHref: coursePath(k.code) } : {}),
              inClass: k.day.tasks,
              homework: k.homework.map((h) => ({ date: dates.get(`${k.week.no}-${h.day}`) ?? null, title: h.title, minutes: h.minutes, tasks: h.tasks })),
              work: lessonWork(course.level, k),
              }),
            }
          : {}),
      });
    }
  }
  return out.sort((a, b) => Date.parse(a.starts) - Date.parse(b.starts));
}
