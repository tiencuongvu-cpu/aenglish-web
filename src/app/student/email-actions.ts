"use server";

import { revalidatePath } from "next/cache";
import { contactEmailFor } from "@/lib/contact-email";
import { createAdminClient, createClient } from "@/lib/supabase/server";

/**
 * Turn the weekly story email on or off. Only an ACTIVE student can do it, and only for themselves.
 * email_prefs is written by the server (service role) after this check; students can't write it.
 */
export async function setWeeklyEmail(on: boolean): Promise<{ ok?: string; error?: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Please sign in again." };
  const { data: p } = await supabase.from("profiles").select("role, status").eq("id", user.id).maybeSingle();
  if (!p || p.role !== "student" || p.status !== "active") return { error: "Only approved students can get the weekly email." };
  if (on && !(await contactEmailFor(user.id))) return { error: "You have no email address yet. Add one in My account first." };
  const { error } = await createAdminClient().from("email_prefs").upsert({ student_id: user.id, weekly: !!on, updated_at: new Date().toISOString() }, { onConflict: "student_id" });
  if (error) return { error: "Could not save. Please try again later." };
  revalidatePath("/student");
  return { ok: on ? "Done! You'll get one short email with each week's story." : "Done. You won't get the weekly email any more." };
}

/** Turn the automatic notices (late homework, fees) on or off for yourself. Any student can do it. */
export async function setNotices(on: boolean): Promise<{ ok?: string; error?: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Please sign in again." };
  const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (p?.role !== "student") return { error: "Only students have these notices." };
  const { error } = await createAdminClient().from("email_prefs").upsert({ student_id: user.id, notices: !!on, updated_at: new Date().toISOString() }, { onConflict: "student_id" });
  if (error) return { error: /notices/.test(error.message) ? "This switch is not ready yet. Please try again tomorrow." : "Could not save. Please try again later." };
  revalidatePath("/student");
  return { ok: on ? "Done. We'll email you if homework is late or a fee is due." : "Done. No more notice emails." };
}
