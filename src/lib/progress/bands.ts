/** Recent IELTS bands per skill for the advice on the student's dashboard (oldest first, last 8). */
import type { SupabaseClient } from "@supabase/supabase-js";

export type SkillSeries = { skill: "listening" | "reading" | "writing" | "speaking"; bands: number[]; href: string };

const last8 = (xs: number[]) => xs.slice(0, 8).reverse();

export async function loadBandSeries(supabase: SupabaseClient, userId: string): Promise<SkillSeries[]> {
  const [{ data: tests }, { data: writing }, { data: speaking }] = await Promise.all([
    supabase.from("test_attempts").select("skill, band, created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(40),
    supabase.from("writing_attempts").select("task, overall, created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(16),
    supabase.from("speaking_attempts").select("overall, created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(8),
  ]);
  const t = tests ?? [];
  const num = (v: unknown) => (v == null ? null : Number(v));
  const bands = (rows: { overall?: unknown; band?: unknown }[]) => rows.map((r) => num(r.overall ?? r.band)).filter((b): b is number => b != null && Number.isFinite(b));
  return [
    { skill: "listening", bands: last8(bands(t.filter((r) => r.skill === "listening"))), href: "/tests/progress" },
    { skill: "reading", bands: last8(bands(t.filter((r) => r.skill === "reading"))), href: "/tests/progress" },
    // Task 2 counts twice in the real test, so the tracker follows Task 2 when there is one.
    { skill: "writing", bands: last8(bands((writing ?? []).filter((r) => r.task === 2).length ? (writing ?? []).filter((r) => r.task === 2) : (writing ?? []))), href: "/writing/progress" },
    { skill: "speaking", bands: last8(bands(speaking ?? [])), href: "/speaking/progress" },
  ];
}
