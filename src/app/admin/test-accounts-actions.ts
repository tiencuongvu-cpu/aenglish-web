"use server";

/**
 * Test accounts (Vu, 14 Dec 2026): one test teacher and one test student in a "Test class", to try the
 * site as they see it. Marked is_test: kept off the public boards, the admin's counts, the learning
 * stats and the weekly email. The admin types the password; it is never shown or stored by the site.
 */
import { revalidatePath } from "next/cache";
import { loginToEmail } from "@/lib/auth";
import { DEMO } from "@/lib/demo/mode";
import { createAdminClient, createClient } from "@/lib/supabase/server";

const TEST_TEACHER = "test-teacher";
const TEST_STUDENT = "test-student";
type Result = { ok?: string; error?: string } | undefined;

async function adminOnly() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (p?.role !== "admin") throw new Error("Only the admin can do this.");
}

/** Make (or refresh) one test account; returns its id. Existing test accounts get the new password. */
async function upsertAccount(username: string, fullName: string, role: "teacher" | "student", password: string): Promise<{ id?: string; error?: string }> {
  const admin = createAdminClient();
  const { data: existing } = await admin.from("profiles").select("id, role, is_test").eq("username", username).maybeSingle();
  let id = existing?.id as string | undefined;
  if (existing && !existing.is_test) return { error: `The username "${username}" already belongs to a real account, so it was left alone.` };
  if (id) {
    const { error } = await admin.auth.admin.updateUserById(id, { password });
    if (error) return { error: `Could not set the password for ${username}: ${error.message}` };
  } else {
    const { data, error } = await admin.auth.admin.createUser({
      email: loginToEmail(username),
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName, username, role },
    });
    if (error || !data.user) return { error: `Could not create ${username}: ${error?.message ?? "unknown error"}` };
    id = data.user.id;
  }
  const { error } = await admin.from("profiles").update({ full_name: fullName, role, status: "active", is_test: true, contact_email: null }).eq("id", id);
  if (error) return { error: /is_test/.test(error.message) ? "Run supabase/migrations/011-five-improvements.sql in Supabase first." : error.message };
  return { id };
}

export async function createTestAccounts(_prev: unknown, formData: FormData): Promise<Result> {
  await adminOnly();
  const password = String(formData.get("password") ?? "");
  if (password !== String(formData.get("confirm") ?? "")) return { error: "The two passwords are not the same." };
  if (password.length < 8) return { error: "Use a password of at least 8 characters." };
  if (DEMO) return { ok: "Demo mode: the test accounts would be made now." };

  const t = await upsertAccount(TEST_TEACHER, "Test Teacher", "teacher", password);
  if (t.error) return { error: t.error };
  const s = await upsertAccount(TEST_STUDENT, "Test Student", "student", password);
  if (s.error) return { error: s.error };

  const admin = createAdminClient();
  let { data: cls } = await admin.from("classes").select("id").eq("teacher_id", t.id!).eq("name", "Test class").maybeSingle();
  if (!cls) {
    const made = await admin.from("classes").insert({ teacher_id: t.id!, name: "Test class", level: "B1", description: "For trying the website. Not a real class." }).select("id").single();
    if (made.error) return { error: made.error.message };
    cls = made.data;
  }
  await admin.from("class_members").upsert({ class_id: cls!.id, student_id: s.id! }, { onConflict: "class_id,student_id", ignoreDuplicates: true });
  revalidatePath("/admin/people");
  return { ok: `Ready. Sign in with the username ${TEST_TEACHER} or ${TEST_STUDENT} and the password you typed. They share a "Test class".` };
}
