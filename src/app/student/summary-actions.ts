"use server";

import { revalidatePath } from "next/cache";
import { refreshSummary } from "@/lib/progress/summary";
import { createAdminClient, createClient } from "@/lib/supabase/server";

/** A student asks for a fresh summary of their progress (at most once every 10 minutes). */
export async function refreshMySummary() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;
  const { data } = await createAdminClient().from("progress_summaries").select("updated_at").eq("student_id", user.id).maybeSingle();
  if (data && Date.now() - new Date(data.updated_at).getTime() < 10 * 60_000) return;
  await refreshSummary(user.id);
  revalidatePath("/student");
}
