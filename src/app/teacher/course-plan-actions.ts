"use server";

/**
 * "Course homework" on a class page: set a whole course's homework as dated class tasks in one go,
 * optionally put its classes on the timetable, or take back the plan's tasks that nobody has started.
 * Uses the teacher's own session, so Row Level Security applies as for any task the teacher sets.
 */
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { canManage, classRole } from "@/lib/class-access";
import { COURSES, courseBySlug } from "@/lib/course/catalogue";
import { buildHomeworkPlan, dayLabel, PLAN_MARK, planClasses } from "@/lib/course/homework-plan";

type Result = { ok?: string; error?: string } | undefined;
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

async function ctx(classId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "You are not signed in." } as const;
  const { data: p } = await supabase.from("profiles").select("role, status").eq("id", user.id).single();
  if (!p || !["teacher", "admin"].includes(p.role) || p.status !== "active") return { error: "Only approved teachers can do this." } as const;
  if (!canManage(await classRole(supabase, classId))) return { error: "Only the class's main teacher (or a full-rights teacher) can set the course homework." } as const;
  return { supabase, userId: user.id } as const;
}

export async function courseHomework(classId: string, formData: FormData): Promise<Result> {
  const c = await ctx(classId);
  if ("error" in c) return { error: c.error };
  const course = courseBySlug(str(formData, "course"));
  if (!course) return { error: `Please choose a course (${COURSES.map((x) => x.short).join(", ")}).` };

  if (str(formData, "mode") === "remove") {
    const { data: rows } = await c.supabase
      .from("assignments")
      .select("id, instructions, submissions(count)")
      .eq("class_id", classId)
      .eq("ielts_kind", "lesson")
      .in("ielts_item", buildHomeworkPlan(course, "2027-01-04").map((p) => p.item));
    const free = (rows ?? []).filter((r) => String(r.instructions ?? "").startsWith(PLAN_MARK) && !((r.submissions as { count: number }[] | null)?.[0]?.count ?? 0));
    if (!free.length) return { ok: `There is no ${course.name} homework here that could be taken back (tasks that a student has already handed in stay).` };
    const { error } = await c.supabase.from("assignments").delete().in("id", free.map((r) => r.id));
    if (error) return { error: `Could not remove the tasks: ${error.message}` };
    revalidatePath(`/teacher/classes/${classId}`);
    return { ok: `Removed ${free.length} ${course.name} homework task${free.length === 1 ? "" : "s"} that nobody had handed in.` };
  }

  const start = str(formData, "start");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start) || Number.isNaN(Date.parse(start))) return { error: "Please choose the first day of the course." };
  const days = (Date.parse(start) - Date.now()) / 86_400_000;
  if (days < -120 || days > 366) return { error: "The first day should be within the last four months or the next year." };
  const plan = buildHomeworkPlan(course, start);
  const withClasses = formData.get("classes") === "on";
  const time = str(formData, "time");
  if (withClasses && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return { error: "Please give the class time (for example 18:00)." };

  // Units already set in this class (by the plan or by hand) are not set twice.
  const { data: have } = await c.supabase.from("assignments").select("ielts_item").eq("class_id", classId).eq("ielts_kind", "lesson").in("ielts_item", plan.map((p) => p.item));
  const taken = new Set((have ?? []).map((r) => r.ielts_item as string));
  const rows = plan
    .filter((p) => !taken.has(p.item))
    .map((p) => ({ class_id: classId, title: p.title.slice(0, 200), instructions: p.instructions.slice(0, 4000), skill: "reading", max_score: 10, due_at: p.dueIso, ielts_kind: "lesson", ielts_item: p.item }));
  if (rows.length) {
    const { error } = await c.supabase.from("assignments").insert(rows);
    if (error) return { error: `Could not set the homework: ${error.message}` };
  }

  let timetable = "";
  if (withClasses) {
    const want = planClasses(course, start, time);
    const { data: sess, error: se } = await c.supabase.from("class_sessions").select("starts_at").eq("class_id", classId);
    if (se) timetable = " The timetable is not switched on yet (database update 015), so no classes were added.";
    else {
      const there = new Set((sess ?? []).map((s) => new Date(s.starts_at as string).toISOString()));
      const add = want.filter((w) => !there.has(w.startsIso)).map((w) => ({ class_id: classId, starts_at: w.startsIso, minutes: w.minutes, topic: w.topic, created_by: c.userId }));
      if (add.length) {
        const { error } = await c.supabase.from("class_sessions").insert(add);
        if (error) return { error: `The homework is set, but the classes could not be added to the timetable: ${error.message}` };
      }
      timetable = add.length
        ? ` Added ${add.length} class${add.length === 1 ? "" : "es"} to the timetable${add.length < want.length ? ` (${want.length - add.length} were already there)` : ""}.`
        : ` All ${want.length} classes were already on the timetable.`;
    }
  }

  revalidatePath(`/teacher/classes/${classId}`);
  revalidatePath(`/teacher/classes/${classId}/dashboard`);
  revalidatePath(`/teacher/classes/${classId}/schedule`);
  revalidatePath("/student");
  const lastDue = plan[plan.length - 1]?.dueIso.slice(0, 10);
  const skipped = plan.length - rows.length;
  return {
    ok: `${rows.length ? `Set ${rows.length} homework task${rows.length === 1 ? "" : "s"} for ${course.name}, from ${dayLabel(start)} to the last deadline on ${lastDue ? dayLabel(lastDue) : "?"}.` : `Nothing new to set for ${course.name}.`}${skipped ? ` ${skipped} unit${skipped === 1 ? " was" : "s were"} already set in this class and stay as they are.` : ""} Students see each task with its daily plan; it marks itself and is handed in automatically.${timetable}`,
  };
}
