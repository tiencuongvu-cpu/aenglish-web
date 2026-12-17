"use server";

/**
 * Teacher management (Vu, 14 Dec 2026): the admin opens classes for any teacher, adds more teachers
 * to a class with "full" or "marking only" rights, and decides who may open classes of their own.
 * Every action checks that the caller is the admin; the database checks it again (migration 012).
 */
import { revalidatePath } from "next/cache";
import { readCourseChoice } from "@/lib/class-course";
import { courseOfLevel } from "@/lib/course/catalogue";
import { createClient } from "@/lib/supabase/server";

type Result = { ok?: string; error?: string } | undefined;
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

async function adminCtx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (p?.role !== "admin") throw new Error("Only the admin can do this.");
  return { supabase, userId: user.id };
}

/** An approved teacher (or the admin) by id, or null. */
async function activeTeacher(supabase: Awaited<ReturnType<typeof createClient>>, id: string) {
  if (!UUID.test(id)) return null;
  const { data } = await supabase.from("profiles").select("id, full_name, role, status").eq("id", id).maybeSingle();
  return data && ["teacher", "admin"].includes(data.role as string) && data.status === "active" ? (data as { id: string; full_name: string; role: string }) : null;
}

function refresh() {
  revalidatePath("/admin", "layout");
  revalidatePath("/teacher", "layout");
}

export async function createClassFor(_prev: unknown, formData: FormData): Promise<Result> {
  const { supabase } = await adminCtx();
  const name = str(formData, "name");
  if (!name) return { error: "The class needs a name." };
  const pick = readCourseChoice(formData, LEVELS);
  if (!pick.course && !pick.other) return { error: "Choose the course this class teaches, or Other class." };
  const t = await activeTeacher(supabase, str(formData, "teacher_id"));
  if (!t) return { error: "Choose an approved teacher." };
  // A second press of Create (or the same form sent twice) must not make a second class.
  const { data: twin } = await supabase.from("classes").select("id").eq("teacher_id", t.id).eq("name", name).gte("created_at", new Date(Date.now() - 10 * 60_000).toISOString()).limit(1);
  if (twin?.length) return { ok: `Class "${name}" was already created a moment ago for ${t.full_name}, so no second copy was made.` };
  const { error } = await supabase
    .from("classes")
    .insert({ name, level: pick.level, teacher_id: t.id, description: str(formData, "description"), ...(pick.course ? { course: pick.course } : { course_request: "NONE" }) });
  if (error) return { error: `Could not create the class: ${error.message}` };
  refresh();
  const what = pick.course ? (courseOfLevel(pick.course)?.name ?? pick.course) : "extra practice, no course";
  return { ok: `Class "${name}" (${what}) created for ${t.full_name}. Students you add open this course straight away.` };
}

export async function addClassTeacher(classId: string, _prev: unknown, formData: FormData): Promise<Result> {
  const { supabase, userId } = await adminCtx();
  const role = str(formData, "role") === "marking" ? "marking" : "full";
  const t = await activeTeacher(supabase, str(formData, "teacher_id"));
  if (!t) return { error: "Choose an approved teacher." };
  const { data: cls } = await supabase.from("classes").select("teacher_id, name").eq("id", classId).maybeSingle();
  if (!cls) return { error: "Class not found." };
  if (cls.teacher_id === t.id) return { error: `${t.full_name} is already the first lead teacher of this class.` };
  const { error } = await supabase.from("class_teachers").upsert({ class_id: classId, teacher_id: t.id, role, added_by: userId });
  if (error) return { error: `Could not add the teacher: ${error.message}` };
  refresh();
  return { ok: `${t.full_name} is now ${role === "full" ? "a lead teacher" : "a teaching assistant"} in ${cls.name}.` };
}

/** Change an added teacher's role and, after update 031, their % of the class's teacher share. */
export async function setClassTeacherRole(classId: string, teacherId: string, formData: FormData): Promise<{ error?: string } | void> {
  const { supabase } = await adminCtx();
  const role = str(formData, "role") === "marking" ? "marking" : "full";
  const raw = formData.get("share_pct");
  if (raw === null) {
    await supabase.from("class_teachers").update({ role }).eq("class_id", classId).eq("teacher_id", teacherId);
    refresh();
    return;
  }
  const pct = Math.round(Number(raw));
  if (!Number.isFinite(pct) || pct < 0 || pct > 100) return { error: "Give a share from 0 to 100%." };
  const { data: others } = await supabase.from("class_teachers").select("teacher_id, share_pct").eq("class_id", classId).neq("teacher_id", teacherId);
  const taken = ((others ?? []) as { share_pct: number | null }[]).reduce((t, r) => t + (r.share_pct ?? 0), 0);
  if (taken + pct > 100) return { error: `The other teachers already have ${taken}%. This teacher can have at most ${100 - taken}%.` };
  const { error } = await supabase.from("class_teachers").update({ role, share_pct: pct }).eq("class_id", classId).eq("teacher_id", teacherId);
  if (error) return { error: error.message.includes("share_pct") ? "Pay shares need database update 031 first." : error.message };
  refresh();
}

export async function removeClassTeacher(classId: string, teacherId: string) {
  const { supabase } = await adminCtx();
  await supabase.from("class_teachers").delete().eq("class_id", classId).eq("teacher_id", teacherId);
  refresh();
}

export async function setCanCreateClasses(teacherId: string, on: boolean) {
  const { supabase } = await adminCtx();
  if (!UUID.test(teacherId)) return;
  await supabase.from("profiles").update({ can_create_classes: on }).eq("id", teacherId).eq("role", "teacher");
  refresh();
}
