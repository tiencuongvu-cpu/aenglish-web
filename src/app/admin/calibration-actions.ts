"use server";

/** Start the AI marker calibration check by hand (admin only, at most 4 manual checks a day). */
import { revalidatePath } from "next/cache";
import { startCalibration } from "@/lib/calibration/run";
import { createAdminClient, createClient } from "@/lib/supabase/server";

export async function runCalibration(): Promise<{ ok?: string; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: "You are not signed in." };
    const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
    if (p?.role !== "admin") return { error: "Only the admin can do this." };
    const since = new Date(Date.now() - 24 * 3600_000).toISOString();
    const { count } = await createAdminClient().from("calibration_runs").select("id", { count: "exact", head: true }).like("version", "manual-%").gte("started_at", since);
    if ((count ?? 0) >= 4) return { error: "The check has already been run 4 times today. The free AI allowance is shared with students, so please try again tomorrow." };
    const r = await startCalibration(`manual-${new Date().toISOString().slice(0, 16)}`);
    revalidatePath("/admin/calibration");
    return r.started ? { ok: "Started. It marks 26 answers one by one and takes about 15–30 minutes. Refresh this page to see the results come in." } : { error: r.reason ?? "Could not start." };
  } catch (e) {
    return { error: (e as Error).message.includes("calibration_runs") ? "The check is not switched on yet (database update 016)." : (e as Error).message };
  }
}
