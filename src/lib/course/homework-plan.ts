/**
 * The course homework plan for a class: the course's day-by-day schedule turned into dated class tasks.
 *
 * One task per unit (a Core unit runs over two weeks, an IELTS unit over one), plus the two reviews and the
 * end-of-course test (Grade 10 Entrance English: also the six mock exams set in class weeks, each its own task). Each task is the online unit itself, so it marks itself and is handed in automatically
 * when the student checks the exercises (see handInLesson). Its instructions list every day with its date,
 * so students see what to do each day and the dashboard can show "today's homework".
 */
import { schedule, type Course, type Day } from "./catalogue";
/** Same as unitSlug in ./online (not imported: online.ts reads files and this module is also used in the browser demo). */
export const unitSlug = (code: string) => `course-${code.toLowerCase()}`;

export const PLAN_MARK = "Course homework plan";
const TZ = "Asia/Ho_Chi_Minh";
const DAY_MS = 86_400_000;

export type PlanTask = { item: string; code: string; title: string; dueIso: string; firstIso: string; instructions: string };
export type PlanClass = { startsIso: string; minutes: number; topic: string };

/** "2027-01-04" -> that day at hh:mm in Hà Nội (UTC+7, no daylight saving), as an ISO string. */
export function hanoiIso(date: string, hm = "00:00") {
  return new Date(`${date}T${hm}:00+07:00`).toISOString();
}
/** The date (YYYY-MM-DD) n days after the start date. */
function addDays(start: string, n: number) {
  return new Date(Date.parse(`${start}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);
}
/** "Mon 5 Jan" for a YYYY-MM-DD date. */
export function dayLabel(date: string) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }).format(new Date(`${date}T00:00:00Z`));
}
/** Today in Hà Nội as YYYY-MM-DD. */
export function hanoiToday(now = Date.now()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(now));
}

const dayLine = (date: string, d: Day) => {
  const what = d.kind === "class" ? `In class (${d.title.replace(/^Class \d+: /, "").toLowerCase()})` : d.kind === "test" ? `Test in class (${d.title.toLowerCase()})` : `${d.title} (${d.minutes} min)`;
  return `${dayLabel(date)} · ${what}: ${d.tasks.join("; ")}`;
};

/** For a class with a timetable: the real date of each course day (a unit with a day left out gets no task), and the book pages to name. */
export type PlanOptions = { dateOf?: (week: number, day: number) => string | undefined; read?: (code: string) => string[] };

/** Every task of the plan, in course order, for a course that starts on `start` (YYYY-MM-DD, day 1 of week 1). */
export function buildHomeworkPlan(c: Course, start: string, opts: PlanOptions = {}): PlanTask[] {
  const weeks = schedule(c);
  // A day with its own code (a mock exam) is its own task; every other day belongs to its week's item.
  const byCode = new Map<string, { w: (typeof weeks)[number]; d: Day }[]>();
  for (const w of weeks)
    for (const d of w.days) {
      const code = d.code ?? w.code;
      if (code && d.kind !== "rest") byCode.set(code, [...(byCode.get(code) ?? []), { w, d }]);
    }
  const out: PlanTask[] = [];
  for (const [code, entries] of byCode) {
    const ws = [...new Set(entries.map((e) => e.w))];
    const days = entries.flatMap(({ w, d }) => {
      const date = opts.dateOf ? opts.dateOf(w.no, d.day) : addDays(start, (w.no - 1) * 7 + d.day - 1);
      return date ? [{ d, date }] : [];
    });
    if (!days.length || days.length < entries.length) continue;
    if (opts.dateOf) days.sort((a, b) => a.date.localeCompare(b.date)); // a moved lesson may change the order
    const last = [...days].reverse().find((x) => x.d.kind === "homework") ?? days[days.length - 1];
    const weekText = ws.length > 1 ? `Weeks ${ws[0].no}–${ws[ws.length - 1].no}` : `Week ${ws[0].no}`;
    const mock = !!entries[0].d.code;
    const name = mock ? entries[0].d.title : ws[0].title.replace(/ \(part \d\)$/, "");
    const kind = ws[0].kind;
    const how = mock
      ? "Do the mock exam online in one sitting: start the 60-minute clock, answer all 40 questions, then press Check on each part. It marks itself, and your score is sent to your teacher."
      : kind === "test"
        ? "Do the end-of-course test online in your test class. It marks itself, and your score is sent to your teacher."
        : "Open the unit and do its exercises on the days below. Press Check after each one: it marks itself, and your best score is handed in to your teacher automatically.";
    out.push({
      item: unitSlug(code),
      code,
      title: `${weekText} · ${name}`,
      firstIso: hanoiIso(days[0].date),
      dueIso: hanoiIso(last.date, "21:00"),
      instructions: [
        `${PLAN_MARK}: ${c.name}, ${weekText.toLowerCase()}.`,
        how,
        `Deadline: ${dayLabel(last.date)} at 9 pm.`,
        "",
        ...days.map((x) => dayLine(x.date, x.d)),
        ...(!mock && opts.read?.(code).length ? ["", "Read in the books:", ...opts.read(code).map((r) => `- ${r}`)] : []),
      ].join("\n"),
    });
  }
  return out;
}

/** The class days of the plan, for the timetable. */
export function planClasses(c: Course, start: string, time: string): PlanClass[] {
  return schedule(c).flatMap((w) =>
    w.days
      .filter((d) => d.kind === "class" || d.kind === "test")
      .filter((d) => d.minutes >= 15)
      .map((d) => ({ startsIso: hanoiIso(addDays(start, (w.no - 1) * 7 + d.day - 1), time), minutes: Math.min(300, d.minutes), topic: `${w.title}: ${d.title}`.slice(0, 200) })),
  );
}

/** Today's line from a plan task's instructions ("Learn the words (30 min): …"), if it has one. */
export function todayLine(instructions: string | null | undefined, now = Date.now()): string | null {
  if (!instructions?.startsWith(PLAN_MARK)) return null;
  const today = dayLabel(hanoiToday(now));
  // Two lines when classes are close together: both are today's work.
  const lines = instructions.split("\n").filter((l) => l.startsWith(`${today} · `));
  return lines.length ? lines.map((l) => l.slice(today.length + 3)).join(" Then: ") : null;
}

/** Is this task part of a course homework plan? */
export const isPlanTask = (instructions: string | null | undefined) => !!instructions?.startsWith(PLAN_MARK);

/** The Monday on or after a date, as YYYY-MM-DD (the default start date). */
export function nextMonday(now = Date.now()) {
  const today = hanoiToday(now);
  const dow = new Date(`${today}T00:00:00Z`).getUTCDay(); // 0 Sunday
  return addDays(today, dow === 1 ? 0 : (8 - dow) % 7);
}
