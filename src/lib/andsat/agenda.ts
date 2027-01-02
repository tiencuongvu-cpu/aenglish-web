/** Lessons, deadlines and daily study of some classes as one calendar, for students and teachers. */
import type { Ev } from "@/components/andsat/Month";
import { dayPlan, type PlanDay } from "@/lib/andsat/day-plan";
import { A } from "@/lib/andsat/links";
import { addDay, holidays, partsOf } from "@/lib/andsat/timetable";
import type { DsatCourse } from "@/lib/class-course";

type Cls = { id: string; name: string; course: DsatCourse };
type Session = { id: string; class_id: string; starts_at: string; minutes: number; topic: string | null };
type Task = { id: string; class_id: string; title: string; due_at: string | null; ielts_item: string };

export function agenda(classes: Cls[], sessions: Session[], tasks: Task[], who: { student: true; done: Set<string>; steps(c: DsatCourse): string[] } | { student: false }) {
  const name = new Map(classes.map((c) => [c.id, c.name])), many = classes.length > 1;
  const href = (t: Task) => (who.student ? (t.ielts_item === "own" ? `/andsat/bai-nop/${t.id}` : A(`giao-${t.id}`)) : `/andsat/teacher/classes/${t.class_id}#giao-bai`), did = (t: Task) => who.student && who.done.has(t.id);
  const events: Ev[] = [
    ...sessions.map((s): Ev => ({ id: s.id, ...partsOf(s.starts_at), kind: "hoc", t: s.topic || name.get(s.class_id) || "Buổi học", sub: [(many || !who.student) && s.topic ? name.get(s.class_id) : "", `${s.minutes} phút`].filter(Boolean).join(", "), href: `/andsat/buoi-hoc/${s.id}` })),
    ...tasks.filter((t) => t.due_at).map((t): Ev => ({ id: t.id, ...partsOf(t.due_at!), kind: "han", t: t.title, sub: many || !who.student ? name.get(t.class_id) : undefined, href: href(t), done: did(t) })),
  ];
  // One student in two classes gets both plans on the same day; teachers see the plan only when they look at one class.
  const days: PlanDay[] = who.student || !many ? classes.flatMap((c) => dayPlan(c.course, sessions.filter((s) => s.class_id === c.id), tasks.filter((t) => t.class_id === c.id).map((t) => ({ ...t, href: href(t), done: did(t) })), who.student ? who.steps(c.course) : [])) : [];
  const dates = events.map((e) => e.date).sort(), off = dates.length ? holidays(addDay(dates[0], -31), addDay(dates.at(-1)!, 31)) : [];
  return { events, days, off };
}
