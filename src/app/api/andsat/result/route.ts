/**
 * One finished ADSAT set or test. POST: the server marks it again, saves it and hands it in when it answers a
 * class task. GET ?id=: the marked result, for the student, their teachers and the admin (Row Level Security decides).
 */
import { NextResponse } from "next/server";
import { markResult, readItem } from "@/lib/andsat/engine";
import { getSessionProfile } from "@/lib/auth";
import { belongs } from "@/lib/school";
import { handIn } from "@/lib/ielts-tasks";
import { logStudy } from "@/lib/progress/study";
import { createAdminClient, createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
const no = (error: string, status: number) => NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
const UUID = /^[0-9a-f]{8}-[0-9a-f-]{27}$/i;

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return no("Please sign in.", 401);
  const raw = await req.text();
  if (raw.length > 200_000) return no("Too much data.", 400);
  let body: { task?: unknown } | null = null;
  try { body = JSON.parse(raw); } catch { /* answered below */ }
  const r = body && markResult(body);
  if (!r) return no("This set can't be marked.", 400);
  const admin = createAdminClient();
  const { data: me } = await admin.from("profiles").select("*").eq("id", user.id).maybeSingle();
  if (!me || me.status === "rejected") return no("This account is closed.", 403);
  if (!belongs(me, "adsat")) return no("Please sign in.", 401);

  // The class task it answers: the student must be in that class and the set must be the one the teacher chose.
  let task: { id: string; max: number } | null = null;
  const taskId = typeof body!.task === "string" && UUID.test(body!.task) ? body!.task : null;
  if (taskId) {
    const { data: a } = await admin.from("assignments").select("id, class_id, ielts_kind, ielts_item, max_score").eq("id", taskId).maybeSingle();
    const item = a?.ielts_kind === "dsat" ? readItem(String(a.ielts_item)) : null;
    if (a && item && item.kind === r.kind && item.key === r.key) {
      const { data: m } = await admin.from("class_members").select("student_id").eq("class_id", a.class_id).eq("student_id", user.id).maybeSingle();
      if (m) task = { id: a.id as string, max: Number(a.max_score) };
    }
  }
  const { data: twin } = await admin.from("andsat_results").select("id").eq("user_id", user.id).eq("client_id", r.clientId).maybeSingle();
  let id = twin?.id as string | undefined;
  if (!id) {
    const { data, error } = await admin.from("andsat_results").insert({ user_id: user.id, client_id: r.clientId, kind: r.kind, key: r.key, name: r.name, rw: r.rw, math: r.math, total: r.total, correct: r.correct, questions: r.questions, seconds: r.seconds, skills: r.skills, detail: r.detail, assignment_id: task?.id ?? null, created_at: new Date(r.date).toISOString() }).select("id").single();
    if (error || !data) { console.error("ADSAT result:", error?.message); return no("The result can't be saved just now.", 503); }
    id = data.id as string;
    if (me.role === "student") await logStudy(admin, user.id, "dsat", r.name || r.kind);
  }
  let score: number | null = null;
  if (task) {
    score = r.total ?? r.rw ?? r.math ?? Math.round((r.correct / r.questions) * task.max * 10) / 10;
    const lines = [r.name, r.total ? `Điểm ước lượng: ${r.total}/1600 (Reading and Writing ${r.rw}, Math ${r.math})` : r.rw || r.math ? `Điểm ước lượng: ${r.rw ?? r.math}/800` : "", `Đúng ${r.correct}/${r.questions} câu, ${Math.max(1, Math.round(r.seconds / 60))} phút`];
    await handIn(admin, { assignmentId: task.id, userId: user.id, path: `/andsat/index.html#kq-${id}`, overall: score, text: lines.filter(Boolean).join("\n") });
  }
  return NextResponse.json({ ok: true, id, handedIn: !!task, score }, { headers: { "Cache-Control": "no-store" } });
}

export async function GET(req: Request) {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile) return no("Please sign in.", 401);
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!UUID.test(id)) return no("Not found.", 404);
  const { data } = await supabase.from("andsat_results").select("id, user_id, detail, profiles(full_name)").eq("id", id).maybeSingle();
  if (!data) return no("Not found.", 404);
  const own = data.user_id === user.id;
  const who = (data.profiles as unknown as { full_name: string } | null)?.full_name ?? "Học sinh";
  return NextResponse.json({ result: data.detail, who: own ? "Trang của tôi" : who, back: own ? "/andsat/student" : `/andsat/teacher/students/${data.user_id}` }, { headers: { "Cache-Control": "no-store" } });
}
