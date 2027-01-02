/** Puts a class's tasks and lessons into the weeks of its course, for the teacher's and the student's view of the programme. */
import type { WeekData, WeekTask } from "@/components/andsat/CourseWeeks";
import { timeVi } from "@/lib/andsat/data";
import { PLANNED, planOf, taskStep } from "@/lib/andsat/lesson";
import { lessonsByWeek } from "@/lib/andsat/weeks";
import type { DsatCourse } from "@/lib/class-course";

type Task = { id: string; title: string; ielts_item: string; due_at: string | null };
type Lesson = { id: string; starts_at: string; minutes: number; topic: string | null };
export const weekOfTask = (title: string) => { const m = /^Tuần (\d+) ·/.exec(title); return m ? +m[1] - 1 : -1; };

export function weekData(course: DsatCourse, tasks: Task[], sessions: Lesson[], view: (t: Task) => Pick<WeekTask, "href" | "done" | "handed" | "total">, ticks?: string[] | null): WeekData[] {
  const by = lessonsByWeek(course, sessions);
  return planOf(course).map((w, i) => ({
    ticks: ticks?.[i],
    lessons: by[i].map((s, k) => ({ id: s.id, slot: Number(PLANNED.exec(s.topic ?? "")?.[2]) || k + 1, when: timeVi(s.starts_at), over: Date.parse(s.starts_at) + s.minutes * 60_000 < Date.now() })),
    tasks: tasks.filter((t) => weekOfTask(t.title) === i).map((t) => ({ id: t.id, title: t.title, step: t.ielts_item === w.mock ? "t" : t.ielts_item === "own" ? null : (taskStep(t.title)?.step ?? null), due: t.due_at ? timeVi(t.due_at) : null, late: !!t.due_at && Date.parse(t.due_at) < Date.now(), ...view(t) })),
  }));
}
/** Work of later weeks stays out of "to do" lists: only what is due within a week, or has no date. */
export const isNear = (due: string | null) => !due || Date.parse(due) < Date.now() + 8 * 86_400_000;

type Sub = { score: number | null; graded_at: string | null; attempt_path: string | null };
/** Where a student opens a task, and the mark once it is handed in. */
export const studentView = (done: Map<string, Sub>) => (t: Task): Pick<WeekTask, "href" | "done"> => {
  const d = done.get(t.id), own = t.ielts_item === "own";
  const mark = !d ? null : own && !d.graded_at ? "Đã nộp" : d.score === null ? "Đã xem" : t.ielts_item.startsWith("full:") ? `${d.score}/1600` : /^(rw|math):/.test(t.ielts_item) ? `${d.score}/800` : `${d.score}/10`;
  return { done: mark, href: own ? `/andsat/bai-nop/${t.id}` : (d?.attempt_path ?? `/andsat/index.html#giao-${t.id}`) };
};
