import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { agreement, type Agreement } from "./agreement";
import { missingTable, normChecklist, normTask, TASK_COLS, FILE_COLS, type CheckItem, type FileRow, type Task } from "./types";

/**
 * Everything the Research & Scholarship pages show, read in one go (admin only, RLS).
 * Platform numbers are counts only; no student's work leaves this page.
 */
export type Scholarship = {
  id: string;
  ref_key: string | null;
  name: string;
  country: string | null;
  degree: "master" | "phd" | "either";
  intake: string | null;
  opens_on: string | null;
  closes_on: string | null;
  status: "watching" | "preparing" | "submitted" | "interview" | "offer" | "accepted" | "declined" | "skipped";
  requirements: string | null;
  checklist: CheckItem[];
  link: string | null;
  notes: string | null;
};

export type Consent = { id: string; student_id: string; study: string; given_by: string; given_on: string; withdrawn_on: string | null; notes: string | null; name: string };
export type Sample = { id: string; code: string; study: string; student_id: string; ai_band: number | null; rater1_band: number | null; rater2_band: number | null; notes: string | null; created_at: string; active: boolean };

export const SCH_STATUS_LABEL: Record<Scholarship["status"], string> = {
  watching: "Watching",
  preparing: "Preparing",
  submitted: "Submitted",
  interview: "Interview",
  offer: "Offer",
  accepted: "Accepted",
  declined: "Not this time",
  skipped: "Skipped",
};
export const SCH_STATUS_STYLE: Record<Scholarship["status"], string> = {
  watching: "bg-white",
  preparing: "bg-butter-300",
  submitted: "bg-sky-100",
  interview: "bg-lilac-100",
  offer: "bg-lime-300",
  accepted: "bg-lime-500 text-white",
  declined: "bg-rose-100",
  skipped: "bg-paper-2 text-mute",
};

export type ResearchData = {
  ready: boolean;
  tasks: Task[];
  files: FileRow[];
  scholarships: Scholarship[];
  consents: Consent[];
  samples: Sample[];
  platform: { students: number; task2Ai: number; levelChecks: number; consentedTask2: number };
  study1: { inStudy: number; rated1: number; rated2: number; doubleRated: number; aiVsR1: Agreement | null; aiVsR2: Agreement | null; aiVsMean: Agreement | null; r1VsR2: Agreement | null };
};

const num = (v: unknown) => (v === null || v === undefined ? null : Number(v));

/** Read once per request: the layout and the page share it. */
export const loadResearch = cache(async (): Promise<ResearchData> => {
  const supabase = await createClient();
  const [t, f, s, c, smp, students, task2, checks] = await Promise.all([
    supabase.from("admin_tasks").select(TASK_COLS).eq("module", "research").order("due_on", { ascending: true, nullsFirst: false }).order("sort").limit(500),
    supabase.from("admin_files").select(FILE_COLS).eq("module", "research").order("updated_at", { ascending: false }).limit(300),
    supabase.from("scholarships").select("id, ref_key, name, country, degree, intake, opens_on, closes_on, status, requirements, checklist, link, notes").order("closes_on", { ascending: true, nullsFirst: false }).order("sort").limit(100),
    supabase.from("research_consents").select("id, student_id, study, given_by, given_on, withdrawn_on, notes, profiles(full_name)").order("given_on", { ascending: false }).limit(2000),
    supabase.from("research_samples").select("id, code, study, student_id, ai_band, rater1_band, rater2_band, notes, created_at").order("code").limit(3000),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "student"),
    supabase.from("writing_attempts").select("id", { count: "exact", head: true }).eq("task", 2).eq("engine", "ai"),
    supabase.from("level_checks").select("id", { count: "exact", head: true }),
  ]);
  const ready = !missingTable(t.error) && !missingTable(s.error) && !missingTable(c.error);
  const tasks = ((t.data ?? []) as Record<string, unknown>[]).map(normTask);
  const files = (f.data ?? []) as FileRow[];
  const scholarships = ((s.data ?? []) as Record<string, unknown>[]).map((r) => ({ ...(r as unknown as Scholarship), checklist: normChecklist(r.checklist) }));
  const consents = ((c.data ?? []) as Record<string, unknown>[]).map((r) => {
    const p = r.profiles as { full_name?: string } | { full_name?: string }[] | null;
    const name = (Array.isArray(p) ? p[0]?.full_name : p?.full_name) ?? "Student";
    return { ...(r as unknown as Consent), name };
  });
  const activeStudy1 = new Set(consents.filter((x) => !x.withdrawn_on && (x.study === "all" || x.study === "study1")).map((x) => x.student_id));
  const samples = ((smp.data ?? []) as Record<string, unknown>[]).map((r) => {
    const x = r as unknown as Sample;
    return { ...x, ai_band: num(r.ai_band), rater1_band: num(r.rater1_band), rater2_band: num(r.rater2_band), active: x.study !== "study1" || activeStudy1.has(x.student_id) };
  });

  let consentedTask2 = 0;
  if (activeStudy1.size) {
    const r = await supabase.from("writing_attempts").select("id", { count: "exact", head: true }).eq("task", 2).eq("engine", "ai").in("user_id", [...activeStudy1]);
    consentedTask2 = r.count ?? 0;
  }

  const s1 = samples.filter((x) => x.study === "study1" && x.active);
  const pairs = (fa: (x: Sample) => number | null, fb: (x: Sample) => number | null) =>
    s1.filter((x) => fa(x) !== null && fb(x) !== null).map((x) => [fa(x)!, fb(x)!] as [number, number]);
  const mean = (x: Sample) => (x.rater1_band !== null && x.rater2_band !== null ? Math.round(((x.rater1_band + x.rater2_band) / 2) * 2) / 2 : null);

  return {
    ready,
    tasks,
    files,
    scholarships,
    consents,
    samples,
    platform: { students: students.count ?? 0, task2Ai: task2.count ?? 0, levelChecks: checks.count ?? 0, consentedTask2 },
    study1: {
      inStudy: s1.length,
      rated1: s1.filter((x) => x.rater1_band !== null).length,
      rated2: s1.filter((x) => x.rater2_band !== null).length,
      doubleRated: s1.filter((x) => x.rater1_band !== null && x.rater2_band !== null).length,
      aiVsR1: agreement(pairs((x) => x.ai_band, (x) => x.rater1_band)),
      aiVsR2: agreement(pairs((x) => x.ai_band, (x) => x.rater2_band)),
      aiVsMean: agreement(pairs((x) => x.ai_band, mean)),
      r1VsR2: agreement(pairs((x) => x.rater1_band, (x) => x.rater2_band)),
    },
  };
});
