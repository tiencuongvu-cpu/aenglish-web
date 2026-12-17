"use server";

/** Class timetable and attendance (Vu, 14 Dec 2026). Row Level Security lets only the class's teachers and the admin write. */
import { revalidatePath } from "next/cache";
import { canManage, classRole } from "@/lib/class-access";
import { teacherCtx } from "@/lib/teacher-ctx";

type Result = { ok?: string; error?: string };
const STATUS = ["present", "late", "absent", "excused"] as const;
type Status = (typeof STATUS)[number];

async function ctxFor(classId: string, manage = false) {
  const ctx = await teacherCtx();
  const role = await classRole(ctx.supabase, classId);
  if (!role) throw new Error("This is not one of your classes.");
  // Teaching assistants take attendance; only lead teachers change the timetable.
  if (manage && !canManage(role)) throw new Error("Only a lead teacher of this class can change the timetable.");
  return ctx;
}

/** Add one lesson, or the same lesson every week for a few weeks. Times are Vietnam time. */
export async function addSessions(classId: string, form: { date: string; time: string; minutes: number; topic: string; place: string; weeks: number }): Promise<Result> {
  try {
    const ctx = await ctxFor(classId, true);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date) || !/^\d{2}:\d{2}$/.test(form.time)) return { error: "Pick a date and a time." };
    const minutes = Math.max(15, Math.min(300, Math.round(Number(form.minutes) || 90)));
    const weeks = Math.max(1, Math.min(26, Math.round(Number(form.weeks) || 1)));
    const first = new Date(`${form.date}T${form.time}:00+07:00`).getTime();
    if (Number.isNaN(first)) return { error: "That date or time is not valid." };
    const rows = Array.from({ length: weeks }, (_, i) => ({
      class_id: classId,
      starts_at: new Date(first + i * 7 * 86_400_000).toISOString(),
      minutes,
      topic: form.topic.trim().slice(0, 200) || null,
      place: form.place.trim().slice(0, 300) || null,
      created_by: ctx.userId,
    }));
    const { error } = await ctx.supabase.from("class_sessions").insert(rows);
    if (error) return { error: error.message.includes("class_sessions") ? "The timetable is not switched on yet (database update 015)." : error.message };
    revalidatePath(`/teacher/classes/${classId}/schedule`);
    return { ok: weeks === 1 ? "Lesson added." : `${weeks} lessons added, one a week.` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

export async function updateSession(classId: string, id: string, form: { topic: string; place: string }): Promise<Result> {
  try {
    const ctx = await ctxFor(classId, true);
    const { error } = await ctx.supabase.from("class_sessions").update({ topic: form.topic.trim().slice(0, 200) || null, place: form.place.trim().slice(0, 300) || null }).eq("id", id).eq("class_id", classId);
    if (error) return { error: error.message };
    revalidatePath(`/teacher/classes/${classId}/schedule`);
    return { ok: "Saved." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

export async function deleteSession(classId: string, id: string): Promise<Result> {
  try {
    const ctx = await ctxFor(classId, true);
    const { error } = await ctx.supabase.from("class_sessions").delete().eq("id", id).eq("class_id", classId);
    if (error) return { error: error.message };
    revalidatePath(`/teacher/classes/${classId}/schedule`);
    return { ok: "Lesson removed." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** Save the register for one lesson. Only students in the class are accepted. */
export async function saveAttendance(classId: string, sessionId: string, marks: { student_id: string; status: string; note?: string }[]): Promise<Result> {
  try {
    const ctx = await ctxFor(classId);
    const [{ data: s }, { data: members }] = await Promise.all([
      ctx.supabase.from("class_sessions").select("id").eq("id", sessionId).eq("class_id", classId).maybeSingle(),
      ctx.supabase.from("class_members").select("student_id").eq("class_id", classId),
    ]);
    if (!s) return { error: "That lesson is not in this class." };
    const inClass = new Set((members ?? []).map((m) => String(m.student_id)));
    const rows = marks
      .filter((m) => inClass.has(m.student_id) && (STATUS as readonly string[]).includes(m.status))
      .map((m) => ({ session_id: sessionId, student_id: m.student_id, status: m.status as Status, note: m.note?.trim().slice(0, 300) || null, marked_by: ctx.userId, marked_at: new Date().toISOString() }));
    if (!rows.length) return { error: "Mark at least one student." };
    const { error } = await ctx.supabase.from("attendance").upsert(rows, { onConflict: "session_id,student_id" });
    if (error) return { error: error.message };
    revalidatePath(`/teacher/classes/${classId}/schedule`);
    return { ok: `Register saved for ${rows.length} student${rows.length === 1 ? "" : "s"}.` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}
