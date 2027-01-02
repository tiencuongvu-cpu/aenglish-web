/**
 * The reminder at the top of the dashboards: today's and tomorrow's lessons with what to do before them, today's plan
 * from the timetable, and for teachers the registers still to take. Shows nothing for classes without a timetable.
 */
import Link from "next/link";
import { KIND_ICON, plansByClass } from "@/lib/course/day-plan";
import { dayText } from "@/lib/course/timetable";
import type { TimetableLesson } from "@/lib/course/timetable-data";
import { addDays, vnToday } from "@/lib/schedule";

export default function LessonReminder({ lessons, teacher = false, registers = [], plan = false, href }: {
  lessons: TimetableLesson[];
  teacher?: boolean;
  /** Lessons that are over without a register. */
  registers?: TimetableLesson[];
  /** Also today's plan: what a student does today, class or not. */
  plan?: boolean;
  /** The whole timetable. */
  href: string;
}) {
  const now = Date.now();
  const today = vnToday(now);
  const tomorrow = addDays(today, 1);
  const coming = lessons.filter((l) => Date.parse(l.starts) + l.minutes * 60_000 > now);
  const soon = coming.filter((l) => l.date <= tomorrow).slice(0, 4);
  const next = coming[0];
  const work = plan ? plansByClass(lessons).flatMap((c) => { const d = c.days.find((x) => x.date === today); return d ? [{ name: c.name, study: d.study, items: d.items.filter((i) => i.kind !== "class") }] : []; }) : [];
  // A student's next lesson has its own card lower down: the strip is for what needs doing now.
  if (!soon.length && !work.length && !registers.length && !(teacher && next)) return null;
  const many = new Set(lessons.map((l) => l.classId)).size > 1 || teacher;
  return (
    <section className={`rounded-2xl border p-3 text-sm ${soon.length ? "border-ink bg-butter-100" : "border-line bg-white"}`} aria-label="Class reminder" data-lesson-reminder>
      <ul className={soon.length + work.length + registers.length ? "space-y-1.5" : "flex flex-wrap gap-x-4"}>
        {soon.map((l) => (
          <li key={l.id} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className={`badge ${l.date === today ? "bg-tang-500" : "bg-white"}`}>{l.date === today ? "Today" : "Tomorrow"} {l.time}</span>
            <Link href={`/lesson/${l.id}`} className="font-bold hover:underline">{many ? `${l.className}: ` : ""}{l.unit ? `${l.unit.replace(/: .*/, "")}, ${l.title}` : (l.topic ?? "class lesson")}</Link>
            {!teacher && !!l.work?.before.length && <Link href={l.work.before[0].href} className="font-semibold text-brand-700 underline">Read the “Before class” page first</Link>}
            {teacher && l.no && <span className="text-mute">lesson {l.no} of {l.total}</span>}
          </li>
        ))}
        {teacher && !soon.length && next && <li><span aria-hidden="true">📅</span> Next lesson: <Link href={`/lesson/${next.id}`} className="font-bold hover:underline">{dayText(next.date)}, {next.time}{many ? ` · ${next.className}` : ""}</Link></li>}
        {work.map((w) => (
          <li key={w.name} className="leading-6" data-today-plan>
            <span aria-hidden="true">📝</span> <b>Today&apos;s plan{many ? ` for ${w.name}` : ""}, {w.study} min:</b>{" "}
            {w.items.slice(0, 4).map((i, n) => (
              <span key={n}>{n ? " · " : ""}<span aria-hidden="true">{KIND_ICON[i.kind]}</span> {i.href ? <Link href={i.href} prefetch={false} className="font-semibold text-brand-700 hover:underline">{i.text}</Link> : i.text}</span>
            ))}
            {w.items.length > 4 ? ` and ${w.items.length - 4} more` : ""}
          </li>
        ))}
        {registers.length > 0 && (
          <li><span aria-hidden="true">✅</span> <b>{registers.length} register{registers.length === 1 ? "" : "s"} to take:</b> {registers.slice(0, 3).map((l, i) => <span key={l.id}>{i ? ", " : ""}<Link href={`/teacher/classes/${l.classId}/schedule#registers`} className="font-semibold text-brand-700 underline">{l.className}, {dayText(l.date)}</Link></span>)}{registers.length > 3 ? ` and ${registers.length - 3} more` : ""}</li>
        )}
        <li><Link href={href} className="font-bold text-brand-700 hover:underline">See the whole timetable ›</Link></li>
      </ul>
    </section>
  );
}
