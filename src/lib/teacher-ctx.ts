/**
 * Server-only helpers shared by teacher actions: who is calling, and the daily email limit and log
 * (the same class_emails log and limit as the task and feedback emails).
 */
import { contactEmailFor } from "@/lib/contact-email";
import { createAdminClient, createClient } from "@/lib/supabase/server";

/** Active teacher or admin. */
export async function teacherCtx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role, status, full_name").eq("id", user.id).single();
  if (!p || !["teacher", "admin"].includes(p.role) || p.status !== "active") throw new Error("Only approved teachers can do this.");
  return { supabase, userId: user.id, name: String(p.full_name ?? ""), isAdmin: p.role === "admin" };
}
export type TeacherCtx = Awaited<ReturnType<typeof teacherCtx>>;

/**
 * The student, if the caller teaches them (or is the admin). Row Level Security on profiles shows a
 * teacher only their own students, so a row back means "yours".
 */
export async function myStudent(ctx: TeacherCtx, studentId: string) {
  if (studentId === ctx.userId) return null;
  const { data } = await ctx.supabase.from("profiles").select("id, full_name, role, is_test, parent_email").eq("id", studentId).maybeSingle();
  const s = data as { id: string; full_name: string; role: string; is_test?: boolean; parent_email?: string | null } | null;
  return s && s.role === "student" ? s : null;
}

export async function replyToOf(ctx: TeacherCtx) {
  return (await contactEmailFor(ctx.userId)) ?? undefined;
}

export async function emailsSentToday(senderId: string) {
  const since = new Date(Date.now() - 24 * 3600_000).toISOString();
  const { count } = await createAdminClient().from("class_emails").select("id", { count: "exact", head: true }).eq("sender_id", senderId).gte("created_at", since);
  return count ?? 0;
}

export async function logEmail(row: { sender_id: string; student_id: string; kind: "feedback"; subject: string }) {
  const { error } = await createAdminClient().from("class_emails").insert({ ...row, subject: row.subject.slice(0, 300) });
  if (error) console.error("class_emails:", error.message);
}
