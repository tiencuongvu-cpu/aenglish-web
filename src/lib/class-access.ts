/**
 * What the signed-in teacher may do in one class (migration 012). The database enforces the same
 * rules (owns_class / teaches_class in Row Level Security); this only decides what the page shows and
 * guards server actions that use the service role.
 *   "owner"   the class's first lead teacher (classes.teacher_id), or the admin: everything, including deleting the class
 *   "full"    another lead teacher the admin added: same teaching rights, but can't delete the class
 *   "marking" teaching assistant: sees the class, materials and students, takes attendance, writes lesson notes,
 *             marks and gives feedback; can't change the course, timetable, fees, tasks or students
 */
import { cache } from "react";
import type { createClient } from "@/lib/supabase/server";

type Supa = Awaited<ReturnType<typeof createClient>>;
export type ClassRole = "owner" | "full" | "marking";

/** Asked once per page, however many parts of the page need it. */
export const classRole = cache(async (supabase: Supa, classId: string): Promise<ClassRole | null> => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const [{ data: me }, { data: cls }, { data: co }] = await Promise.all([
    supabase.from("profiles").select("role, status").eq("id", user.id).maybeSingle(),
    supabase.from("classes").select("id, teacher_id").eq("id", classId).maybeSingle(),
    supabase.from("class_teachers").select("role").eq("class_id", classId).eq("teacher_id", user.id).maybeSingle(),
  ]);
  if (!cls || !me || me.status !== "active") return null;
  if (me.role === "admin" || cls.teacher_id === user.id) return "owner";
  if (me.role !== "teacher") return null;
  if (co?.role === "full") return "full";
  if (co?.role === "marking") return "marking";
  return null;
});

export const canManage = (r: ClassRole | null) => r === "owner" || r === "full";

export const ROLE_LABEL: Record<ClassRole | "main", string> = {
  owner: "Lead teacher",
  main: "Lead teacher",
  full: "Lead teacher",
  marking: "Teaching assistant",
};
