import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Anonymous exports for Study 1 (admin only). Only scripts of students whose consent is active.
 *   ?file=scripts  code, task prompt, word count, essay: what raters receive (no names, no AI band)
 *   ?file=bands    code, AI band, rater 1, rater 2: for the analysis
 */
const csv = (rows: (string | number | null)[][]) =>
  "\uFEFF" + rows.map((r) => r.map((v) => (v === null ? "" : /[",\n\r]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v))).join(",")).join("\r\n");

export async function GET(req: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new NextResponse("Please sign in.", { status: 401 });
  const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (me?.role !== "admin") return new NextResponse("Only the admin can export research data.", { status: 403 });

  const file = new URL(req.url).searchParams.get("file") === "bands" ? "bands" : "scripts";
  const { data: cons } = await supabase.from("research_consents").select("student_id").is("withdrawn_on", null).in("study", ["all", "study1"]);
  const ok = new Set((cons ?? []).map((c) => c.student_id as string));
  const { data: smp, error } = await supabase.from("research_samples").select("code, student_id, source_id, ai_band, rater1_band, rater2_band").eq("study", "study1").order("code").limit(5000);
  if (error) return new NextResponse("Run update 034 first.", { status: 409 });
  const rows = (smp ?? []).filter((s) => ok.has(s.student_id as string));
  const stamp = new Date().toISOString().slice(0, 10);

  let body: string;
  if (file === "bands") {
    body = csv([["code", "ai_band", "rater1_band", "rater2_band"], ...rows.map((s) => [s.code as string, s.ai_band as number | null, s.rater1_band as number | null, s.rater2_band as number | null])]);
  } else {
    const ids = rows.map((s) => s.source_id as string).filter(Boolean);
    const essays = new Map<string, { prompt_id: string; word_count: number; essay: string }>();
    for (let i = 0; i < ids.length; i += 200) {
      const { data } = await supabase.from("writing_attempts").select("id, prompt_id, word_count, essay").in("id", ids.slice(i, i + 200));
      (data ?? []).forEach((w) => essays.set(w.id as string, w as { prompt_id: string; word_count: number; essay: string }));
    }
    body = csv([["code", "prompt", "words", "essay"], ...rows.map((s) => { const e = essays.get(s.source_id as string); return [s.code as string, e?.prompt_id ?? null, e?.word_count ?? null, e?.essay ?? null]; })]);
  }
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="study1-${file}-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
