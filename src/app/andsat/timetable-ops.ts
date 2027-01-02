"use server";

/** The timetable of an ADSAT class: the whole course at once, one lesson moved, a lesson put off with all that follow. */
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import type { VState } from "@/app/andsat/actions";
import { giveCourse } from "@/lib/andsat/course-homework";
import { classDsat } from "@/lib/andsat/site";
import { addDay, change, holidays, isDay, isoOf, isTime, keyIn, lessonList, offOn, partsOf, postpone, slotsOf, type Break, type Have, type Slot } from "@/lib/andsat/timetable";
import { courseKit } from "@/lib/andsat/weeks";
import { canManage, classRole } from "@/lib/class-access";
import type { DsatCourse } from "@/lib/class-course";
import { vnToday } from "@/lib/schedule";
import { teacherCtx, type TeacherCtx } from "@/lib/teacher-ctx";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const refresh = () => revalidatePath("/andsat", "layout");
const NO = { error: "Chỉ giáo viên chính của lớp hoặc quản trị xếp được lịch." };
const FAIL = { error: "Chưa lưu được lịch. Hãy thử lại." };

async function classFor(classId: string) {
  const ctx = await teacherCtx();
  if (!canManage(await classRole(ctx.supabase, classId))) return null;
  const { data } = await ctx.supabase.from("classes").select("*").eq("id", classId).maybeSingle();
  const course = data ? (classDsat(data) as DsatCourse | null) : null;
  return course ? { ctx, course } : null;
}
type Row = { id: string; class_id: string; starts_at: string; minutes: number; topic: string | null; place: string | null; created_by: string | null };
async function lessonsFor(ctx: TeacherCtx, classId: string) {
  const { data, error } = await ctx.supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic, place, created_by").eq("class_id", classId).order("starts_at");
  return error ? null : ((data ?? []) as Row[]);
}
/** Lessons with a register, notes or files: deleting one would delete those too, so they are never removed here. */
async function usedOf(ctx: TeacherCtx, ids: string[]) {
  if (!ids.length) return new Set<string>();
  const all = await Promise.all(["attendance", "lesson_notes", "session_files"].map((t) => ctx.supabase.from(t).select("session_id").in("session_id", ids)));
  return all.some((r) => r.error) ? null : new Set(all.flatMap((r) => (r.data ?? []).map((x) => x.session_id as string)));
}
/** Deadlines of homework already set follow the lessons; nothing new is set. */
const moveDue = async (ctx: TeacherCtx, classId: string, course: DsatCourse) => { const r = await giveCourse(ctx, classId, course, "", { onlyMove: true }); return r.error ? " Hạn nộp bài về nhà chưa dời được, hãy bấm Lưu lịch lần nữa." : r.ok ? ` ${r.ok}` : ""; };

export async function setTimetable(classId: string, _p: VState, f: FormData): Promise<VState> {
  const c = await classFor(classId);
  if (!c) return NO;
  const { ctx, course } = c, start = str(f, "start"), minutes = Number(str(f, "minutes")), place = str(f, "place").slice(0, 300) || null;
  const slots: Slot[] = [0, 1, 2, 3, 4, 5, 6].flatMap((day) => (f.get(`day${day}`) ? [{ day, time: str(f, `time${day}`) }] : []));
  if (!isDay(start) || Math.abs(Date.parse(start) - Date.now()) > 400 * 86_400_000) return { error: "Hãy chọn ngày bắt đầu của khóa." };
  if (!slots.length) return { error: "Hãy chọn ít nhất một ngày học trong tuần." };
  if (slots.some((s) => !isTime(s.time))) return { error: "Hãy điền giờ học của từng ngày." };
  if (!(Number.isInteger(minutes) && minutes >= 15 && minutes <= 300)) return { error: "Mỗi buổi từ 15 tới 300 phút." };
  const breaks: Break[] = f.get("holidays") ? holidays(start, addDay(start, 800)) : [], from = str(f, "off_from"), to = str(f, "off_to") || from;
  if (from) {
    if (!isDay(from) || !isDay(to) || to < from || Date.parse(to) - Date.parse(from) > 200 * 86_400_000) return { error: "Hãy kiểm tra lại đợt nghỉ riêng của lớp." };
    breaks.push({ from, to, name: "Lớp nghỉ" });
  }
  const have = await lessonsFor(ctx, classId), used = have && (await usedOf(ctx, have.map((h) => h.id)));
  if (!have || !used) return FAIL;
  const list = lessonList(courseKit(course, false).map((w) => w.lessons.map((l) => l.title)), f.get("extra") ? slots.length : 2);
  const x = change(have.map((h): Have => ({ ...h, used: used.has(h.id) })), list, start, slots, breaks);
  if (!x.save.length) return { error: "Các buổi của khóa này đã dạy xong rồi." };
  const by = new Map(have.map((h) => [h.id, h]));
  const rows: Row[] = x.save.map((s) => ({ id: s.id ?? randomUUID(), class_id: classId, starts_at: s.starts_at, minutes, topic: s.topic, place: place ?? s.place, created_by: s.id ? by.get(s.id)!.created_by : ctx.userId }));
  const { error } = await ctx.supabase.from("class_sessions").upsert(rows, { onConflict: "id" });
  if (error) return FAIL;
  const gone = x.drop.length ? (await ctx.supabase.from("class_sessions").delete().in("id", x.drop).eq("class_id", classId)).error : null;
  const work = f.get("homework") ? await giveCourse(ctx, classId, course) : null;
  const due = work ? (work.error ? ` Lịch đã lưu, nhưng bài về nhà chưa giao được: ${work.error}` : ` ${work.ok}`) : await moveDue(ctx, classId, course);
  refresh();
  const last = rows.reduce((a, r) => (r.starts_at > a ? r.starts_at : a), "");
  return { ok: `Đã xếp ${rows.length} buổi, buổi cuối ngày ${new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date(last))}.${gone ? " Một số buổi của lịch cũ chưa xóa được, hãy bấm Lưu lịch lần nữa." : ""}${due}` };
}

/** Another day or time for one lesson. The others stay. */
export async function moveLesson(classId: string, id: string, _p: VState, f: FormData): Promise<VState> {
  const c = await classFor(classId);
  if (!c) return NO;
  const date = str(f, "date"), time = str(f, "time"), minutes = Number(str(f, "minutes"));
  if (!isDay(date) || !isTime(time) || !(Number.isInteger(minutes) && minutes >= 15 && minutes <= 300)) return { error: "Hãy kiểm tra lại ngày, giờ và số phút." };
  const { data, error } = await c.ctx.supabase.from("class_sessions").update({ starts_at: isoOf(date, time), minutes, topic: str(f, "topic").slice(0, 200) || null, place: str(f, "place").slice(0, 300) || null }).eq("id", id).eq("class_id", classId).select("id");
  if (error || !data?.length) return FAIL;
  const due = await moveDue(c.ctx, classId, c.course);
  refresh();
  return { ok: `Đã lưu.${due}` };
}

/** This lesson does not take place: its content and every later lesson move to the next time the class meets. */
export async function putOff(classId: string, id: string): Promise<VState> {
  const c = await classFor(classId);
  if (!c) return NO;
  const all = await lessonsFor(c.ctx, classId);
  if (!all) return FAIL;
  const one = all.find((l) => l.id === id);
  if (!one || Date.parse(one.starts_at) + one.minutes * 60_000 < Date.now()) return { error: "Chỉ dời được buổi chưa học." };
  // Lessons of the course move together; a lesson the teacher added alone stays on its day.
  const plan = all.filter((l) => !!keyIn(l.topic) === !!keyIn(one.topic)), today = vnToday(), breaks = holidays(today, addDay(today, 800)).filter((b) => !plan.some((l) => offOn(partsOf(l.starts_at).date, [b])));
  const to = postpone(plan, id, slotsOf(plan.map((l) => l.starts_at)), breaks);
  if (!to) return FAIL;
  const by = new Map(all.map((l) => [l.id, l]));
  const { error } = await c.ctx.supabase.from("class_sessions").upsert(to.map((t) => ({ ...by.get(t.id)!, starts_at: t.starts_at })), { onConflict: "id" });
  if (error) return FAIL;
  const due = await moveDue(c.ctx, classId, c.course);
  refresh();
  return { ok: `Đã dời ${to.length} buổi.${due}` };
}

/** Takes the lessons of the course that are still to come off the timetable; those with notes or files stay. */
export async function clearTimetable(classId: string): Promise<VState> {
  const c = await classFor(classId);
  if (!c) return NO;
  const all = await lessonsFor(c.ctx, classId), used = all && (await usedOf(c.ctx, all.map((l) => l.id)));
  if (!all || !used) return FAIL;
  const ids = all.filter((l) => keyIn(l.topic) && !used.has(l.id) && Date.parse(l.starts_at) > Date.now()).map((l) => l.id);
  if (!ids.length) return { error: "Không còn buổi nào xóa được. Buổi đã có bài giảng, tài liệu hoặc điểm danh thì giữ lại." };
  const { error } = await c.ctx.supabase.from("class_sessions").delete().in("id", ids).eq("class_id", classId);
  refresh();
  return error ? FAIL : { ok: `Đã xóa ${ids.length} buổi sắp tới.` };
}
