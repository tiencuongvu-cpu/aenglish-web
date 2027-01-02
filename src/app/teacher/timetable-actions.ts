"use server";

/**
 * The automatic timetable of a class: make it, change its days, push lessons back, move one lesson.
 * A lesson keeps its row (and so its notes, files and register) whenever its date changes; nothing is ever deleted
 * except by "Clear", which takes only coming lessons that nobody has used.
 * All writing goes through the teacher's own session: Row Level Security lets only lead teachers change a timetable.
 */
import { revalidatePath } from "next/cache";
import { canManage, classRole } from "@/lib/class-access";
import { courseOfLevel } from "@/lib/course/catalogue";
import { PLAN_MARK } from "@/lib/course/homework-plan";
import { homeworkFor, sheetTasks } from "@/lib/course/program";
import { classDates, cleanBreaks, cleanSlots, dayText, dayYear, lessonKey, numbered, pushBack, type Break, type Slot } from "@/lib/course/timetable";
import { courseLessonOf, planLessons } from "@/lib/course/timetable-data";
import { HOLIDAYS } from "@/lib/holidays";
import { fromVn, vnParts } from "@/lib/schedule";
import { teacherCtx, type TeacherCtx } from "@/lib/teacher-ctx";

type Result = { ok?: string; error?: string };
type Row = { id: string; class_id: string; starts_at: string; minutes: number; topic: string | null; place: string | null; created_by: string | null };

async function ctxFor(classId: string) {
  const ctx = await teacherCtx();
  if (!canManage(await classRole(ctx.supabase, classId))) throw new Error("Only a lead teacher of this class can change the timetable.");
  return ctx;
}

const s = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

async function sessionsOf(ctx: TeacherCtx, classId: string): Promise<Row[]> {
  const { data, error } = await ctx.supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic, place, created_by").eq("class_id", classId).order("starts_at");
  if (error) throw new Error(/class_sessions/.test(error.message) ? "The timetable is not switched on yet (database update 015)." : error.message);
  return (data ?? []) as Row[];
}

function refresh(classId: string) {
  for (const p of [`/teacher/classes/${classId}/schedule`, `/teacher/classes/${classId}`, `/teacher/classes/${classId}/dashboard`, "/teacher", "/teacher/timetable", "/student"]) revalidatePath(p);
}

/**
 * Give the course homework the dates of the timetable. `add` also sets the tasks that are not there yet.
 * Work whose deadline has passed is left alone, and so is anything the teacher set by hand.
 */
async function syncHomework(ctx: TeacherCtx, classId: string, courseLevel: string | null, rows: Pick<Row, "starts_at" | "topic">[], add: { course: boolean; sheets: boolean }): Promise<string> {
  const course = courseLevel ? courseOfLevel(courseLevel) : undefined;
  if (!course) return "";
  const on = new Map<string, string>();
  const lessonOf = courseLessonOf(courseLevel);
  for (const r of rows) {
    const k = lessonOf(r.topic);
    if (k && !on.has(k.topic)) on.set(k.topic, vnParts(r.starts_at).date);
  }
  const dateOf = (topic: string) => on.get(topic);
  const main = homeworkFor(course, dateOf);
  const sheets = sheetTasks(course, dateOf);
  const all = [...main, ...sheets];
  if (!all.length) return "";
  const { data, error } = await ctx.supabase.from("assignments").select("id, ielts_item, instructions, due_at").eq("class_id", classId).eq("ielts_kind", "lesson").in("ielts_item", all.map((t) => t.item));
  if (error) throw new Error(`The timetable is saved, but the homework could not be read: ${error.message}`);
  const have = new Map(((data ?? []) as { id: string; ielts_item: string; instructions: string | null; due_at: string | null }[]).map((a) => [a.ielts_item, a]));
  const now = Date.now();
  const moved = all.filter((t) => {
    const h = have.get(t.item);
    return h && String(h.instructions ?? "").startsWith(PLAN_MARK) && h.due_at && Date.parse(h.due_at) > now && (Date.parse(h.due_at) !== Date.parse(t.dueIso) || h.instructions !== t.instructions.slice(0, 4000));
  });
  const fresh = [...(add.course ? main : []), ...(add.sheets ? sheets : [])].filter((t) => !have.has(t.item) && Date.parse(t.dueIso) > now);
  const results = await Promise.all([
    ...moved.map((t) => ctx.supabase.from("assignments").update({ due_at: t.dueIso, instructions: t.instructions.slice(0, 4000) }).eq("id", have.get(t.item)!.id)),
    ...(fresh.length ? [ctx.supabase.from("assignments").insert(fresh.map((t) => ({ class_id: classId, title: t.title.slice(0, 200), instructions: t.instructions.slice(0, 4000), skill: "reading", max_score: 10, due_at: t.dueIso, ielts_kind: "lesson", ielts_item: t.item })))] : []),
  ]);
  const bad = results.find((r) => r.error);
  if (bad?.error) throw new Error(`The timetable is saved, but some homework could not be set: ${bad.error.message}`);
  return [fresh.length ? ` ${s(fresh.length, "homework task")} set.` : "", moved.length ? ` The dates of ${s(moved.length, "homework task")} now follow the timetable.` : ""].join("");
}

/** Lessons of the same teacher's other classes at the same time as these. */
async function clashes(ctx: TeacherCtx, classId: string, rows: { starts_at: string; minutes: number }[]): Promise<string> {
  if (!rows.length) return "";
  const { data: cls } = await ctx.supabase.from("classes").select("teacher_id").eq("id", classId).maybeSingle();
  if (!cls?.teacher_id) return "";
  const { data: others } = await ctx.supabase.from("classes").select("id, name").eq("teacher_id", cls.teacher_id).neq("id", classId);
  const names = new Map(((others ?? []) as { id: string; name: string }[]).map((c) => [c.id, c.name]));
  if (!names.size) return "";
  const times = rows.map((r) => Date.parse(r.starts_at));
  const { data } = await ctx.supabase.from("class_sessions").select("class_id, starts_at, minutes").in("class_id", [...names.keys()]).gte("starts_at", new Date(Math.min(...times) - 5 * 3600_000).toISOString()).lte("starts_at", new Date(Math.max(...times) + 5 * 3600_000).toISOString()).limit(2000);
  const hit = ((data ?? []) as { class_id: string; starts_at: string; minutes: number }[]).filter((o) => {
    const a = Date.parse(o.starts_at);
    return rows.some((r) => Date.parse(r.starts_at) < a + o.minutes * 60_000 && a < Date.parse(r.starts_at) + r.minutes * 60_000);
  });
  if (!hit.length) return "";
  const first = vnParts(hit[0].starts_at);
  return ` Careful: ${s(hit.length, "lesson")} at the same time as ${[...new Set(hit.map((h) => names.get(h.class_id)))].join(", ")} (first on ${dayText(first.date)} at ${first.hh}).`;
}

async function save(ctx: TeacherCtx, changed: Row[], added: Omit<Row, "id">[]) {
  if (changed.length) {
    const { error } = await ctx.supabase.from("class_sessions").upsert(changed, { onConflict: "id" });
    if (error) throw new Error(error.message);
  }
  if (added.length) {
    const { error } = await ctx.supabase.from("class_sessions").insert(added);
    if (error) throw new Error(error.message);
  }
}

export type TimetableForm = {
  start: string;
  slots: Slot[];
  breaks: Break[];
  minutes: number;
  /** The first lesson to place (1 = from the beginning). */
  from: number;
  /** How many lessons, for a class without a course. */
  count: number;
  place: string;
  homework: boolean;
  sheets: boolean;
};

/** Make the timetable of the whole course, or lay the lessons still to come out again on new days. */
export async function makeTimetable(classId: string, form: TimetableForm): Promise<Result> {
  try {
    const ctx = await ctxFor(classId);
    const slots = cleanSlots(form.slots ?? []);
    if (!slots) return { error: "Choose at least one class day, each with a start time." };
    const breaks = cleanBreaks(form.breaks ?? []);
    if (!breaks) return { error: "Check the dates of the breaks: the last day can't be before the first." };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.start) || !fromVn(form.start, "00:00")) return { error: "Choose the first day." };
    const ahead = (Date.parse(form.start) - Date.now()) / 86_400_000;
    if (ahead < -120 || ahead > 366) return { error: "The first day should be within the last four months or the next year." };
    const minutes = Math.round(Number(form.minutes));
    if (!(minutes >= 15 && minutes <= 300)) return { error: "A lesson is between 15 and 300 minutes." };

    const [{ data: cls }, rows] = await Promise.all([ctx.supabase.from("classes").select("course, course_request").eq("id", classId).maybeSingle(), sessionsOf(ctx, classId)]);
    if (!cls) return { error: "This class could not be found." };
    const level = (cls.course as string | null) ?? null;
    const lessons = planLessons(level, form.count);
    if (!lessons.length) return { error: "This course has no lesson plan yet." };

    const now = Date.now();
    // Lessons that have been taught stay where they are; the others keep their row and get a new date.
    const byKey = new Map<string, Row>();
    for (const r of rows) if (r.topic && !byKey.has(lessonKey(r.topic))) byKey.set(lessonKey(r.topic), r);
    const from = Math.max(1, Math.min(lessons.length, Math.round(Number(form.from) || 1)));
    // A class that was numbered ("Lesson 5") before its course was set keeps those rows for the same lessons.
    const rowOf = new Map(lessons.flatMap((l, i) => { const r = byKey.get(l.topic) ?? (level ? byKey.get(numbered(i + 1)) : undefined); return r ? [[l.topic, r] as const] : []; }));
    const place = lessons.slice(from - 1).filter((l) => {
      const r = rowOf.get(l.topic);
      return !r || Date.parse(r.starts_at) > now;
    });
    if (!place.length) return { error: "Every lesson of this plan has been taught already." };
    const { dates } = classDates(place.length, form.start, slots, breaks);
    if (dates.length < place.length) return { error: "The breaks leave no room for the lessons. Check their dates." };

    const where = form.place?.trim().slice(0, 300) || null;
    const changed: Row[] = [];
    const added: Omit<Row, "id">[] = [];
    place.forEach((l, i) => {
      const r = rowOf.get(l.topic);
      if (r) changed.push({ ...r, starts_at: dates[i].startsIso, minutes, topic: level ? l.topic : r.topic, place: where ?? r.place });
      else added.push({ class_id: classId, starts_at: dates[i].startsIso, minutes, topic: l.topic, place: where, created_by: ctx.userId });
    });
    // A teacher's own lesson on the same minute (added by hand) would be a double: say so, never remove it.
    await save(ctx, changed, added);
    const mine = new Set(changed.map((r) => r.id));
    const after = [...rows.filter((r) => !mine.has(r.id)), ...changed, ...added];
    const doubles = rows.filter((r) => !mine.has(r.id) && dates.some((d) => Date.parse(d.startsIso) === Date.parse(r.starts_at))).length;
    const [hw, clash] = await Promise.all([syncHomework(ctx, classId, level, after, { course: !!form.homework, sheets: !!form.homework && !!form.sheets }), clashes(ctx, classId, [...changed, ...added])]);
    refresh(classId);
    return {
      ok: `${s(place.length, "lesson")} on the timetable, from ${dayYear(dates[0].date)} to ${dayYear(dates[dates.length - 1].date)}.${hw}${clash}${doubles ? ` ${s(doubles, "lesson")} you added before ${doubles === 1 ? "is" : "are"} at the same time as a course lesson: remove ${doubles === 1 ? "it" : "them"} if not needed.` : ""}`,
    };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** No class that day: this lesson and every later one move to the next class date. */
export async function pushLessons(classId: string, id: string, breaks: Break[]): Promise<Result> {
  try {
    const ctx = await ctxFor(classId);
    const off = cleanBreaks(breaks ?? []) ?? HOLIDAYS.filter((h) => h.usual);
    const [{ data: cls }, rows] = await Promise.all([ctx.supabase.from("classes").select("course").eq("id", classId).maybeSingle(), sessionsOf(ctx, classId)]);
    const at = rows.findIndex((r) => r.id === id);
    if (at < 0) return { error: "That lesson is not in this class." };
    if (Date.parse(rows[at].starts_at) + rows[at].minutes * 60_000 < Date.now() - 2 * 86_400_000) return { error: "That lesson was more than two days ago. Move it to a new date instead." };
    const list = rows.slice(at);
    const { count } = await ctx.supabase.from("attendance").select("session_id", { count: "exact", head: true }).eq("session_id", id);
    if (count) return { error: "The register of this lesson has been taken, so it can't be pushed back." };
    const to = pushBack(list.map((r) => { const p = vnParts(r.starts_at); return { date: p.date, time: p.hh }; }), off);
    if (to.length < list.length) return { error: "No free class day was found after the last lesson." };
    const changed = list.map((r, i) => ({ ...r, starts_at: to[i].startsIso }));
    await save(ctx, changed, []);
    const hw = await syncHomework(ctx, classId, (cls?.course as string | null) ?? null, [...rows.slice(0, at), ...changed], { course: false, sheets: false });
    refresh(classId);
    return { ok: `Done: ${list.length === 1 ? "this lesson moves" : `this lesson and the ${list.length - 1} after it move`} one class later. This one is now on ${dayText(to[0].date)}, and the last one on ${dayYear(to[to.length - 1].date)}.${hw}` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** Move one lesson to another day or time, or change its length, room and (for a lesson outside the course plan) its topic. */
export async function editLesson(classId: string, id: string, form: { date: string; time: string; minutes: number; place: string; topic: string }): Promise<Result> {
  try {
    const ctx = await ctxFor(classId);
    const startsIso = form.date && /^\d{2}:\d{2}$/.test(form.time) ? fromVn(form.date, form.time) : null;
    if (!startsIso) return { error: "Pick a date and a time." };
    const minutes = Math.round(Number(form.minutes));
    if (!(minutes >= 15 && minutes <= 300)) return { error: "A lesson is between 15 and 300 minutes." };
    const [{ data: cls }, rows] = await Promise.all([ctx.supabase.from("classes").select("course").eq("id", classId).maybeSingle(), sessionsOf(ctx, classId)]);
    const row = rows.find((r) => r.id === id);
    if (!row) return { error: "That lesson is not in this class." };
    const level = (cls?.course as string | null) ?? null;
    // The topic is what ties a lesson to the course plan, so a course lesson keeps it; "Lesson 3" can become "Lesson 3: Food".
    let topic = row.topic;
    if (!level || !planLessons(level, 0).some((l) => l.topic === row.topic)) {
      const typed = form.topic.trim();
      const key = /^Lesson \d+$/.test(lessonKey(row.topic)) ? lessonKey(row.topic) : null;
      topic = (key && lessonKey(typed) !== key ? `${key}${typed ? `: ${typed}` : ""}` : typed).slice(0, 200) || null;
    }
    const next = { ...row, starts_at: startsIso, minutes, place: form.place.trim().slice(0, 300) || null, topic };
    const { error } = await ctx.supabase.from("class_sessions").update({ starts_at: next.starts_at, minutes, place: next.place, topic }).eq("id", id).eq("class_id", classId);
    if (error) return { error: error.message };
    const moved = Date.parse(row.starts_at) !== Date.parse(startsIso);
    const [hw, clash] = moved ? await Promise.all([syncHomework(ctx, classId, level, rows.map((r) => (r.id === id ? next : r)), { course: false, sheets: false }), clashes(ctx, classId, [next])]) : ["", ""];
    refresh(classId);
    return { ok: `Saved.${hw}${clash}` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** Take the coming lessons off the timetable. Lessons with a register, notes or files stay, and so does the homework. */
export async function clearTimetable(classId: string): Promise<Result> {
  try {
    const ctx = await ctxFor(classId);
    const coming = (await sessionsOf(ctx, classId)).filter((r) => Date.parse(r.starts_at) > Date.now());
    if (!coming.length) return { ok: "There are no coming lessons to take off." };
    const ids = coming.map((r) => r.id);
    const used = new Set<string>();
    for (const table of ["attendance", "lesson_notes", "session_files"]) {
      const { data, error } = await ctx.supabase.from(table).select("session_id").in("session_id", ids);
      // Without this answer a lesson with notes could be lost, so nothing is removed.
      if (error) return { error: `Nothing was removed: ${error.message}` };
      for (const r of (data ?? []) as { session_id: string }[]) used.add(r.session_id);
    }
    const free = ids.filter((x) => !used.has(x));
    if (free.length) {
      const { error } = await ctx.supabase.from("class_sessions").delete().eq("class_id", classId).in("id", free);
      if (error) return { error: error.message };
    }
    refresh(classId);
    return { ok: `${s(free.length, "coming lesson")} taken off the timetable.${used.size ? ` ${s(used.size, "lesson")} with notes or files stay.` : ""} Homework that is already set stays: take it back on the class page under Set work.` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}
