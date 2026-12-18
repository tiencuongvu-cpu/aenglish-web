"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { seedScholarshipRows, seedTaskRows } from "@/lib/growth/research-plan";
import { normChecklist } from "@/lib/growth/types";
import { createClient } from "@/lib/supabase/server";

/** Admin > Research & Scholarship: load the plan, scholarships, research consents and the rated samples (update 034). */
type Result = { ok?: string; error?: string } | undefined;

async function admin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  return me?.role === "admin" ? { supabase } : null;
}

const done = () => revalidatePath("/admin/research", "layout");
const friendly = (m: string) => (/relation|does not exist|schema cache/i.test(m) ? "Run update 034 in Supabase first (it adds these tables)." : "Could not save. Please try again.");
const uuid = z.string().uuid();

/** Put the 2027–2028 plan's tasks and scholarships in. Rows already there (same ref_key) stay as they are. */
export async function loadPlan(): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can do this." };
  const a = await ctx.supabase.from("admin_tasks").upsert(seedTaskRows(), { onConflict: "ref_key", ignoreDuplicates: true });
  if (a.error) return { error: friendly(a.error.message) };
  const b = await ctx.supabase.from("scholarships").upsert(seedScholarshipRows(), { onConflict: "ref_key", ignoreDuplicates: true });
  if (b.error) return { error: friendly(b.error.message) };
  done();
  revalidatePath("/admin", "layout");
  return { ok: "The plan is loaded." };
}

const day = z
  .string()
  .regex(/^(\d{4}-\d\d-\d\d)?$/, "Please pick a date.")
  .transform((s) => s || null)
  .nullable()
  .optional();
const text = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((s) => s || null)
    .nullable()
    .optional();

const ScholarshipSchema = z.object({
  id: uuid.optional().or(z.literal("").transform(() => undefined)),
  name: z.string().trim().min(1, "Please give the scholarship a name.").max(120),
  country: text(80),
  degree: z.enum(["master", "phd", "either"]).default("master"),
  intake: text(80),
  opens_on: day,
  closes_on: day,
  requirements: text(2000),
  link: z
    .string()
    .trim()
    .max(500)
    .refine((s) => !s || /^https?:\/\//i.test(s), "Links start with https://")
    .transform((s) => s || null)
    .nullable()
    .optional(),
  notes: text(2000),
  checklist: z.string().max(6000).optional(),
});

export async function saveScholarship(_prev: Result, fd: FormData): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can do this." };
  const p = ScholarshipSchema.safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0]?.message ?? "Please check the form." };
  const { id, checklist, ...rest } = p.data;
  const items = (checklist ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 30)
    .map((l) => ({ text: l.replace(/^\[( |x)?\]\s*/i, "").slice(0, 300), done: /^\[x\]/i.test(l) }))
    .filter((i) => i.text);
  const row = { ...rest, checklist: items, updated_at: new Date().toISOString() };
  const { error } = id ? await ctx.supabase.from("scholarships").update(row).eq("id", id) : await ctx.supabase.from("scholarships").insert({ ...row, status: "watching" });
  if (error) return { error: friendly(error.message) };
  done();
  return { ok: id ? "Saved." : "Scholarship added." };
}

const SCH_STATUS = ["watching", "preparing", "submitted", "interview", "offer", "accepted", "declined", "skipped"] as const;

export async function setScholarshipStatus(id: string, status: (typeof SCH_STATUS)[number]): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can do this." };
  if (!uuid.safeParse(id).success || !SCH_STATUS.includes(status)) return { error: "Unknown scholarship." };
  const { error } = await ctx.supabase.from("scholarships").update({ status, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) return { error: friendly(error.message) };
  done();
  return { ok: "Saved." };
}

export async function toggleScholarshipDoc(id: string, index: number): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can do this." };
  if (!uuid.safeParse(id).success) return { error: "Unknown scholarship." };
  const { data, error } = await ctx.supabase.from("scholarships").select("checklist").eq("id", id).single();
  if (error || !data) return { error: friendly(error?.message ?? "") };
  const list = normChecklist(data.checklist);
  if (!list[index]) return { error: "That document is gone. Refresh the page." };
  list[index] = { ...list[index], done: !list[index].done };
  const { error: e2 } = await ctx.supabase.from("scholarships").update({ checklist: list, updated_at: new Date().toISOString() }).eq("id", id);
  if (e2) return { error: friendly(e2.message) };
  done();
  return { ok: "Saved." };
}

export async function deleteScholarship(id: string): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can do this." };
  if (!uuid.safeParse(id).success) return { error: "Unknown scholarship." };
  const { error } = await ctx.supabase.from("scholarships").delete().eq("id", id);
  if (error) return { error: friendly(error.message) };
  done();
  return { ok: "Deleted." };
}

const ConsentSchema = z.object({
  student_id: uuid,
  study: z.enum(["all", "study1", "study2", "study3"]).default("all"),
  given_by: z.enum(["student", "student_and_parent"]).default("student"),
  given_on: z.string().regex(/^\d{4}-\d\d-\d\d$/, "Please pick the date the form was signed."),
  notes: text(1000),
});

/** Record a signed consent form. Under-18s need the parent's agreement too (checked against the date of birth). */
export async function saveConsent(_prev: Result, fd: FormData): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can do this." };
  const p = ConsentSchema.safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0]?.message ?? "Please choose the student." };
  const { data: st } = await ctx.supabase.from("profiles").select("role, birth_date").eq("id", p.data.student_id).single();
  if (!st || st.role !== "student") return { error: "Please choose a student." };
  if (st.birth_date && p.data.given_by === "student") {
    const age18 = new Date(st.birth_date as string);
    age18.setFullYear(age18.getFullYear() + 18);
    if (age18.toISOString().slice(0, 10) > p.data.given_on) return { error: "This student is under 18: the parent must agree too. Choose \"Student and parent\" once both have signed." };
  }
  const { error } = await ctx.supabase.from("research_consents").upsert({ ...p.data, withdrawn_on: null }, { onConflict: "student_id,study" });
  if (error) return { error: friendly(error.message) };
  done();
  return { ok: "Consent recorded." };
}

/** Withdraw: their samples leave the research data and the export at once (rows are kept for the record). */
export async function withdrawConsent(id: string): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can do this." };
  if (!uuid.safeParse(id).success) return { error: "Unknown consent." };
  const { error } = await ctx.supabase.from("research_consents").update({ withdrawn_on: new Date().toISOString().slice(0, 10) }).eq("id", id);
  if (error) return { error: friendly(error.message) };
  done();
  return { ok: "Withdrawn." };
}

/**
 * Add every AI-marked Writing Task 2 by consented students that is not in the study yet, each with an
 * anonymous code (S1-001, S1-002 …) and its AI band. Raters later add their bands without seeing the AI band.
 */
export async function addConsentedSamples(): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can do this." };
  const { data: cons, error } = await ctx.supabase.from("research_consents").select("student_id, study").is("withdrawn_on", null).in("study", ["all", "study1"]);
  if (error) return { error: friendly(error.message) };
  const ids = [...new Set((cons ?? []).map((c) => c.student_id as string))];
  if (!ids.length) return { error: "No student has agreed to Study 1 yet. Record a consent form first." };
  const { data: atts, error: e2 } = await ctx.supabase
    .from("writing_attempts")
    .select("id, user_id, overall, engine, task, created_at")
    .in("user_id", ids)
    .eq("task", 2)
    .eq("engine", "ai")
    .not("overall", "is", null)
    .order("created_at")
    .limit(1000);
  if (e2) return { error: "Could not read Writing attempts." };
  const { data: have } = await ctx.supabase.from("research_samples").select("source_id, code").eq("study", "study1");
  const known = new Set((have ?? []).map((h) => h.source_id as string));
  let next = (have ?? []).reduce((m, h) => Math.max(m, Number(String(h.code).replace(/^\D+/, "")) || 0), 0);
  const rows = (atts ?? [])
    .filter((a) => !known.has(a.id as string))
    .map((a) => ({ code: `S1-${String(++next).padStart(3, "0")}`, study: "study1", student_id: a.user_id, source_id: a.id, skill: "writing", ai_band: a.overall }));
  if (!rows.length) return { ok: "No new scripts: every consented Task 2 is already in the study." };
  const { error: e3 } = await ctx.supabase.from("research_samples").insert(rows);
  if (e3) return { error: friendly(e3.message) };
  done();
  return { ok: `${rows.length} script${rows.length === 1 ? "" : "s"} added to Study 1.` };
}

const band = z
  .string()
  .trim()
  .transform((s) => (s === "" ? null : Number(s)))
  .refine((n) => n === null || (Number.isFinite(n) && n >= 0 && n <= 9 && Math.round(n * 2) === n * 2), "Bands go from 0 to 9 in half bands.")
  .nullable()
  .optional();

/** One rater's band for one script (rater 1 or rater 2). */
export async function saveRating(_prev: Result, fd: FormData): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can do this." };
  const p = z.object({ id: uuid, rater1_band: band, rater2_band: band, notes: text(1000) }).safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0]?.message ?? "Please check the bands." };
  const { id, ...row } = p.data;
  const { error } = await ctx.supabase.from("research_samples").update(row).eq("id", id);
  if (error) return { error: friendly(error.message) };
  done();
  return { ok: "Saved." };
}
