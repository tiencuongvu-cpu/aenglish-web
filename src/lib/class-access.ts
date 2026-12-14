/**
 * What the signed-in teacher may do in one class (migration 012). The database enforces the same
 * rules (owns_class / teaches_class in Row Level Security); this only decides what the page shows and
 * guards server actions that use the service role.
 *   "owner"   main teacher of the class, or the admin: everything, including deleting the class
 *   "full"    a teacher the admin added with full rights: same as the main teacher, but can't delete the class
 *   "marking" sees the class and its students, marks and gives feedback; changes nothing else
 */
import type { createClient } from "@/lib/supabase/server";

type Supa = Awaited<ReturnType<typeof createClient>>;
export type ClassRole = "owner" | "full" | "marking";

export async function classRole(supabase: Supa, classId: string): Promise<ClassRole | null> {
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
}

export const canManage = (r: ClassRole | null) => r === "owner" || r === "full";

export const ROLE_LABEL: Record<ClassRole | "main", string> = {
  owner: "Main teacher",
  main: "Main teacher",
  full: "Teacher (full rights)",
  marking: "Marking only",
};
