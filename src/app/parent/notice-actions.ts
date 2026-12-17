"use server";

import { createAdminClient } from "@/lib/supabase/server";

/**
 * A parent turns the automatic notices for one student on or off from the private parent page.
 * No sign-in: the long random token in the link is the key (the same as for reading the page).
 */
export async function setParentNotices(token: string, on: boolean): Promise<{ ok?: string; error?: string }> {
  if (!/^[A-Za-z0-9_-]{24,64}$/.test(token)) return { error: "This link is not valid." };
  const db = createAdminClient();
  const { data: link } = await db.from("parent_links").select("student_id").eq("token", token).maybeSingle();
  const sid = (link as { student_id?: string } | null)?.student_id;
  if (!sid) return { error: "This link is not valid any more. Please ask the teacher for a new one." };
  const { error } = await db.from("email_prefs").upsert({ student_id: sid, parent_notices: !!on, updated_at: new Date().toISOString() }, { onConflict: "student_id" });
  if (error) return { error: "Could not save. Please try again later." };
  return { ok: on ? "Done. You'll get the short notices again." : "Done. We won't send you these notices any more." };
}
