/**
 * The homework of an ADSAT course as class tasks: one week, or the whole course with deadlines taken from the timetable.
 * Call only after checking that the person manages the class (managed() in actions.ts, or canManage). Server only.
 */
import { Eng, readItem, skillName } from "@/lib/andsat/engine";
import { planOf } from "@/lib/andsat/lesson";
import { lessonsByWeek } from "@/lib/andsat/weeks";
import type { DsatCourse } from "@/lib/class-course";
import { addDays, fromVn, vnToday, weekdayMon0 } from "@/lib/schedule";
import type { TeacherCtx } from "@/lib/teacher-ctx";

export type NewTask = { title: string; item: string; note: string; due?: string };
export async function addTasks(ctx: TeacherCtx, classId: string, list: NewTask[], due: string | null): Promise<{ ok?: string; error?: string; ids?: string[] }> {
  const { data: have } = await ctx.supabase.from("assignments").select("title").eq("class_id", classId).eq("ielts_kind", "dsat");
  const titles = new Set((have ?? []).map((a) => a.title as string));
  const rows = list.filter((t) => !titles.has(t.title)).map((t) => {
    const x = readItem(t.item)!;
    return { class_id: classId, title: t.title.slice(0, 200), instructions: t.note.slice(0, 4000), skill: "reading", max_score: x.max, due_at: t.due ?? due, ielts_kind: "dsat", ielts_item: t.item };
  });
  if (!rows.length) return { error: "Các bài này đã giao cho lớp rồi." };
  const { data: made, error } = await ctx.supabase.from("assignments").insert(rows).select("id");
  if (error) return { error: /check constraint/.test(error.message) ? "Cơ sở dữ liệu cần bản cập nhật 039 trước khi giao bài ADSAT." : "Chưa giao được bài. Hãy thử lại." };
  return { ok: `Đã giao ${rows.length} bài. Học sinh thấy ngay ở mục Bài thầy cô giao.`, ids: (made ?? []).map((x) => x.id as string) };
}
export const setItem = (skills: string[], diff: string, n: number) => {
  const o = { skills, diff, n, seed: 100 + Math.floor(Math.random() * 899_000) };
  const got = Eng.pick(o).length;
  return got ? `set:${Eng.codeOf({ ...o, n: got })}` : null;
};

/** The homework of one week of a course: two sets, a review set and the test of the week, as in the course itself. */
export function weekTasks(course: DsatCourse, i: number): (Omit<NewTask, "note"> & { lesson: 1 | 2 })[] {
  const w = planOf(course)[i], hard = course === "S16", tag = w.t.split(":")[0], out: (Omit<NewTask, "note"> & { lesson: 1 | 2 })[] = [];
  const rw = setItem(w.rw, w.lv, hard ? 10 : 15), m = setItem(w.m, hard ? "X" : w.lv, hard ? 10 : 15), rev = w.rev ? setItem(w.rev, w.lv, 10) : null;
  if (rw) out.push({ title: `${tag} · Reading and Writing: ${w.rw.map(skillName).join(", ")}`, item: rw, lesson: 1 });
  if (m) out.push({ title: `${tag} · Math: ${w.m.map(skillName).join(", ")}`, item: m, lesson: 2 });
  if (rev) out.push({ title: `${tag} · Ôn Math: ${w.rev!.map(skillName).join(", ")}`, item: rev, lesson: 2 });
  if (w.mock) out.push({ title: `${tag} · ${w.mock.startsWith("full") ? "Mock test" : w.mock.startsWith("rw") ? "Reading and Writing" : "Đề Toán"} ${w.mock.split(":")[1]}`, item: w.mock, lesson: 2 });
  return out;
}

const DAY = 86_400_000;
/** A title that weekTasks writes; a teacher's own "Tuần 3 · …" task is never touched. */
const OURS = /^Tuần (\d+) · (Reading and Writing: |Math: |Ôn Math: |Mock test \d|Reading and Writing \d|Đề Toán \d)/;
type Lesson = { id: string; starts_at: string; topic: string | null };

/** When the two parts of a week's homework are due: [reading and writing, the rest]. */
function dueOf(course: DsatCourse, sessions: Lesson[], start: string) {
  const by = lessonsByWeek(course, sessions), iso = (t: number) => new Date(t).toISOString();
  return (i: number): [string, string] => {
    const mine = by[i], next = by.slice(i + 1).find((l) => l.length)?.[0];
    if (!mine.length) { const d = (n: number) => fromVn(addDays(start, i * 7 + n), "21:00")!; return [d(3), d(6)]; }
    const first = Date.parse(mine[0].starts_at), second = mine[1] ? Date.parse(mine[1].starts_at) : 0;
    const end = next ? Date.parse(next.starts_at) : first + 7 * DAY;
    return [iso(second - first > DAY ? second : end), iso(end)];
  };
}

/**
 * Sets every week's homework that the class does not have yet, and moves the deadlines of what it has when the timetable changed.
 * Reading and writing is due at the second lesson of the week, the rest at the first lesson of the week after.
 * Homework whose deadline has passed is not set.
 * onlyMove: only the deadlines follow the timetable, nothing is set (a teacher may have taken a task away).
 * start = first day, used only for weeks without a lesson on the timetable (default: next Monday).
 */
export async function giveCourse(ctx: TeacherCtx, classId: string, course: DsatCourse, start = "", { onlyMove = false } = {}): Promise<{ ok?: string; error?: string; ids?: string[] }> {
  const now = vnToday(), day = start || addDays(now, 7 - weekdayMon0(now));
  if (!fromVn(day) || Math.abs(Date.parse(day) - Date.now()) > 200 * DAY) return { error: "Hãy kiểm tra lại ngày bắt đầu." };
  const [{ data: sessions }, { data: have, error }] = await Promise.all([
    ctx.supabase.from("class_sessions").select("id, starts_at, topic").eq("class_id", classId),
    ctx.supabase.from("assignments").select("id, title, due_at").eq("class_id", classId).eq("ielts_kind", "dsat"),
  ]);
  if (error) return { error: "Chưa đọc được bài của lớp. Hãy thử lại." };
  const plan = planOf(course), se = (sessions ?? []) as Lesson[], due = dueOf(course, se, day), old = new Map((have ?? []).map((t) => [t.title as string, t as { id: string; due_at: string | null }]));
  const all = plan.flatMap((_, i) => weekTasks(course, i).map((t) => ({ title: t.title, item: t.item, note: "", due: due(i)[t.lesson === 1 ? 0 : 1] })));
  // Deadlines follow the timetable only; dates a teacher typed stay when there is none.
  const move = se.length ? all.filter((t) => old.has(t.title) && Date.parse(old.get(t.title)!.due_at ?? "") !== Date.parse(t.due)) : [];
  const moved = await Promise.all(move.map((t) => ctx.supabase.from("assignments").update({ due_at: t.due }).eq("id", old.get(t.title)!.id)));
  if (moved.some((m) => m.error)) return { error: "Chưa dời được hạn nộp. Hãy thử lại." };
  // A class that started earlier is not given homework that is already late; its students still find those sets in the programme.
  const fresh = onlyMove ? [] : all.filter((t) => !old.has(t.title) && Date.parse(t.due) > Date.now()), tail = move.length ? ` Đã dời hạn ${move.length} bài theo lịch học.` : "";
  if (!fresh.length) return { ok: onlyMove ? tail.trim() : `Bài của cả khóa đã giao đủ.${tail}`, ids: [] };
  const r = await addTasks(ctx, classId, fresh, null);
  return r.error ? r : { ok: `Đã giao ${fresh.length} bài, mỗi bài có hạn nộp.${tail}`, ids: r.ids };
}

export async function dropCourse(ctx: TeacherCtx, classId: string): Promise<{ ok?: string; error?: string }> {
  const { data, error } = await ctx.supabase.from("assignments").select("id, title").eq("class_id", classId).eq("ielts_kind", "dsat");
  const ids = (data ?? []).filter((t) => OURS.test(t.title)).map((t) => t.id as string);
  const subs = ids.length ? await ctx.supabase.from("submissions").select("assignment_id").in("assignment_id", ids) : { data: [], error: null };
  if (error || subs.error) return { error: "Chưa kiểm tra được bài đã nộp nên chưa xóa gì. Hãy thử lại." };
  const used = new Set((subs.data ?? []).map((x) => x.assignment_id as string)), free = ids.filter((id) => !used.has(id));
  if (!free.length) return { ok: "Không còn bài nào rút lại được: bài đã có em nộp thì giữ nguyên." };
  const del = await ctx.supabase.from("assignments").delete().in("id", free).eq("class_id", classId);
  return del.error ? { error: "Chưa rút được bài. Hãy thử lại." } : { ok: `Đã rút ${free.length} bài chưa ai nộp.` };
}
