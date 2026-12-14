"use server";

/**
 * Private progress link for parents (migration 013). One link per student; the teacher makes it,
 * copies it, and can turn it off (the old link stops working at once). Nothing is emailed.
 */
import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/server";
import { myStudent, teacherCtx } from "@/lib/teacher-ctx";

const MIGRATION = "This needs the database update first: run supabase/migrations/013-small-tools.sql in Supabase.";

export async function makeParentLink(studentId: string): Promise<{ token?: string; error?: string }> {
  const ctx = await teacherCtx();
  if (!(await myStudent(ctx, studentId))) return { error: "This student is not in your classes." };
  const token = randomBytes(24).toString("base64url");
  const { error } = await createAdminClient().from("parent_links").upsert({ student_id: studentId, token, created_by: ctx.userId, created_at: new Date().toISOString() }, { onConflict: "student_id" });
  if (error) return { error: /parent_links/.test(error.message) ? MIGRATION : error.message };
  revalidatePath(`/teacher/students/${studentId}`);
  return { token };
}

export async function removeParentLink(studentId: string): Promise<{ ok?: boolean; error?: string }> {
  const ctx = await teacherCtx();
  if (!(await myStudent(ctx, studentId))) return { error: "This student is not in your classes." };
  const { error } = await createAdminClient().from("parent_links").delete().eq("student_id", studentId);
  if (error) return { error: error.message };
  revalidatePath(`/teacher/students/${studentId}`);
  return { ok: true };
}
