/**
 * Admin clean-up (server only, service role): classes with nothing in them, and student accounts
 * that were never used. Only lists; deleting is a separate admin action that checks again first.
 */
import { classDsat } from "@/lib/class-course";
import { belongs, type School } from "@/lib/school";
import { createAdminClient } from "@/lib/supabase/server";

export const UNUSED_DAYS = 14;
const ACTIVITY: [string, string][] = [
  ["class_members", "student_id"],
  ["study_log", "student_id"],
  ["submissions", "student_id"],
  ["lesson_results", "student_id"],
  ["level_checks", "student_id"],
  ["word_bank", "student_id"],
  ["writing_attempts", "user_id"],
  ["speaking_attempts", "user_id"],
];
const ADSAT_ACTIVITY: [string, string][] = [
  ["andsat_progress", "user_id"],
  ["andsat_results", "user_id"],
  ["andsat_comments", "student_id"],
];

export type EmptyClass = { id: string; name: string; level: string; join_code: string; created_at: string; teacher: string; sameName: number };
export type UnusedStudent = { id: string; full_name: string; username: string | null; status: string; created_at: string };

async function idsIn(table: string, col: string, ids: string[]) {
  if (!ids.length) return new Set<string>();
  const { data } = await createAdminClient().from(table).select(col).in(col, ids);
  return new Set(((data ?? []) as unknown as Record<string, string>[]).map((r) => r[col]));
}

export async function emptyClasses(only?: string, school: School = "aenglish"): Promise<EmptyClass[]> {
  const db = createAdminClient();
  let q = db.from("classes").select("*, profiles!classes_teacher_id_fkey(full_name)").order("created_at");
  if (only) q = q.eq("id", only);
  const { data } = await q;
  const all = ((data ?? []) as unknown as { id: string; name: string; level: string; join_code: string; created_at: string; course?: string | null; course_request?: string | null; profiles: { full_name: string } | null }[]).filter((c) => !!classDsat(c) === (school === "adsat"));
  const ids = all.map((c) => c.id);
  const [m, a, mat] = await Promise.all([idsIn("class_members", "class_id", ids), idsIn("assignments", "class_id", ids), idsIn("materials", "class_id", ids)]);
  const names = new Map<string, number>();
  if (!only) for (const c of all) names.set(c.name.trim().toLowerCase(), (names.get(c.name.trim().toLowerCase()) ?? 0) + 1);
  return all
    .filter((c) => !m.has(c.id) && !a.has(c.id) && !mat.has(c.id))
    .map((c) => ({ id: c.id, name: c.name, level: c.level, join_code: c.join_code, created_at: c.created_at, teacher: c.profiles?.full_name ?? "", sameName: (names.get(c.name.trim().toLowerCase()) ?? 1) - 1 }));
}

export async function unusedStudents(only?: string, school: School = "aenglish"): Promise<UnusedStudent[]> {
  const db = createAdminClient();
  const before = new Date(Date.now() - UNUSED_DAYS * 864e5).toISOString();
  let q = db.from("profiles").select("*").eq("role", "student").neq("status", "pending").lt("created_at", before).order("created_at");
  if (only) q = q.eq("id", only);
  const { data } = await q;
  const rows = ((data ?? []) as (UnusedStudent & { is_test?: boolean; school?: School })[]).filter((p) => !p.is_test && (school === "adsat" ? p.school === "adsat" : belongs({ role: "student", school: p.school }, school)));
  const ids = rows.map((p) => p.id);
  const used = await Promise.all([...ACTIVITY, ...(school === "adsat" ? ADSAT_ACTIVITY : [])].map(([t, c]) => idsIn(t, c, ids)));
  return rows.filter((p) => !used.some((s) => s.has(p.id))).map(({ id, full_name, username, status, created_at }) => ({ id, full_name, username, status, created_at }));
}
