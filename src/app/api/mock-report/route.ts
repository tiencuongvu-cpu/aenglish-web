/**
 * Details for the Aenglish Predicted Score Report: the student's own saved attempts for one mock test
 * (criteria bands, question types, the examiner's main point). Read as the student, so RLS only returns their rows.
 */
import { NextResponse } from "next/server";
import { S_LABEL, W_LABEL, type CriterionRow, type ReportData } from "@/lib/ielts-tests/report";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const id = (v: unknown) => (typeof v === "string" && UUID.test(v) ? v : null);
const rows = (labels: Record<string, string>, r: Record<string, unknown>): CriterionRow[] =>
  Object.keys(labels).flatMap((k) => (typeof r[k] === "number" ? [{ key: k, label: labels[k], band: r[k] as number }] : []));

function firstSentence(s: unknown) {
  if (typeof s !== "string" || !s.trim()) return undefined;
  const t = s.trim().replace(/\s+/g, " ");
  const m = t.match(/^.{20,260}?[.!?](\s|$)/);
  return (m ? m[0] : t.slice(0, 240)).trim();
}

export async function POST(req: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });

  let body: Record<string, unknown> = {};
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {}
  const ids = { listening: id(body.listening), reading: id(body.reading), writing1: id(body.writing1), writing2: id(body.writing2), speaking: id(body.speaking) };

  const out: ReportData = {};
  const { data: me } = await supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle();
  out.name = (me as { full_name?: string | null } | null)?.full_name ?? null;

  const testIds = [ids.listening, ids.reading].filter(Boolean) as string[];
  if (testIds.length) {
    const { data } = await supabase.from("test_attempts").select("id, skill, score, total, band, by_type").in("id", testIds).eq("user_id", user.id);
    for (const t of data ?? []) {
      const skill = t.skill as "listening" | "reading";
      out[skill] = { band: Number(t.band), score: { right: t.score, total: t.total }, byType: (t.by_type as Record<string, { right: number; total: number }>) ?? undefined };
    }
  }

  const wIds = [ids.writing1, ids.writing2].filter(Boolean) as string[];
  if (wIds.length) {
    const { data } = await supabase.from("writing_attempts").select("id, task, ta, cc, lr, gra, overall, feedback").in("id", wIds).eq("user_id", user.id);
    const t1 = data?.find((r) => r.id === ids.writing1);
    const t2 = data?.find((r) => r.id === ids.writing2);
    const main = t2 ?? t1;
    if (main) {
      const fb = (main.feedback ?? {}) as { band9_gap?: { how?: string }[]; action_plan?: string[] };
      out.writing = {
        band: Number(main.overall),
        criteria: rows(W_LABEL, main),
        task1: t1 && t2 ? rows(W_LABEL, t1) : undefined,
        examinerNote: firstSentence(fb.band9_gap?.[0]?.how ?? fb.action_plan?.[0]),
        href: `/writing/attempts/${main.id}`,
      };
    }
  }

  if (ids.speaking) {
    const { data: s } = await supabase.from("speaking_attempts").select("id, fc, lr, gra, pr, overall, feedback").eq("id", ids.speaking).eq("user_id", user.id).maybeSingle();
    if (s) {
      const fb = (s.feedback ?? {}) as { band9_gap?: { how?: string }[]; action_plan?: string[] };
      out.speaking = { band: Number(s.overall), criteria: rows(S_LABEL, s), examinerNote: firstSentence(fb.band9_gap?.[0]?.how ?? fb.action_plan?.[0]), href: `/speaking/attempts/${s.id}` };
    }
  }

  return NextResponse.json(out);
}
