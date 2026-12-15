"use server";

/** Admin > Backups: make a backup now, or test that the newest backup restores (admin only). */
import { revalidatePath } from "next/cache";
import { restoreCheck, runBackup } from "@/lib/ops/backup";
import { createAdminClient, createClient } from "@/lib/supabase/server";

type Result = { ok?: string; error?: string };

async function isAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  return p?.role === "admin";
}

export async function backupNow(): Promise<Result> {
  if (!(await isAdmin())) return { error: "Only the admin can do this." };
  const since = new Date(Date.now() - 24 * 3600_000).toISOString();
  const { count } = await createAdminClient().from("backup_runs").select("id", { count: "exact", head: true }).eq("trigger", "manual").gte("started_at", since);
  if ((count ?? 0) >= 6) return { error: "That's 6 backups today already. The daily backup still runs by itself." };
  const r = await runBackup("manual");
  revalidatePath("/admin/backups");
  if (r.skipped) return { error: r.skipped };
  if (!r.ok) return { error: `The backup did not work: ${r.error}` };
  const rows = Object.values(r.counts ?? {}).reduce((a, b) => a + b, 0);
  return { ok: `Done: ${r.file} (${Math.round((r.size ?? 0) / 1024)} KB, ${rows} rows and files).` };
}

export async function testRestore(): Promise<Result> {
  if (!(await isAdmin())) return { error: "Only the admin can do this." };
  const r = await restoreCheck();
  revalidatePath("/admin/backups");
  return r.ok ? { ok: `The newest backup restores: ${r.tables} tables, ${r.rows} rows loaded into a test copy.` } : { error: `Problem: ${r.problems.slice(0, 3).join("; ")}` };
}
