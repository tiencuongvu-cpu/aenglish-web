/**
 * ADSAT progress (update 039). GET: who is signed in, their saved progress and their class tasks.
 * PUT: joins this device's progress with the saved copy and stores it, with a small summary for dashboards.
 */
import { taskStep } from "@/lib/andsat/lesson";
import { classDsat } from "@/lib/class-course";
import { NextResponse } from "next/server";
import { cleanProgress, Eng, readItem, type Progress } from "@/lib/andsat/engine";
import { getSessionProfile } from "@/lib/auth";
import { belongs } from "@/lib/school";
import { logStudy } from "@/lib/progress/study";
import { createAdminClient, createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
const MAX = 4_000_000;
const no = (error: string, status: number) => NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

export async function GET() {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile || profile.status === "rejected") return NextResponse.json({ user: null }, { headers: { "Cache-Control": "no-store" } });
  const [saved, members, comments] = await Promise.all([
    supabase.from("andsat_progress").select("data").eq("user_id", user.id).maybeSingle(),
    profile.role === "student" ? supabase.from("class_members").select("class_id, classes(name, course, course_request)").eq("student_id", user.id) : Promise.resolve({ data: [] }),
    supabase.from("andsat_comments").select("id, qid, author_id, author_name, body, created_at").eq("student_id", user.id).order("created_at", { ascending: false }).limit(200),
  ]);
  if (saved.error) return no("Progress can't be read just now.", 503);
  const cls = new Map(((members.data ?? []) as unknown as { class_id: string; classes: { name: string; course: string | null; course_request?: string | null } | null }[]).map((m) => [m.class_id, { name: m.classes?.name ?? "", course: m.classes && classDsat(m.classes) }]));
  // A week's set done as class work is that step of the course too: "a0:r" = week 1 of Basic, reading and writing set.
  const step = (a: { class_id: string; title: string; ielts_item: string }) => { const c = cls.get(a.class_id)?.course, s = c && a.ielts_item.startsWith("set:") ? taskStep(a.title) : null; return s ? { wk: `${c === "S16" ? "" : "a"}${s.week}:${s.step}` } : {}; };
  type A = { id: string; class_id: string; title: string; instructions: string | null; due_at: string | null; ielts_item: string };
  const { data: rows } = cls.size ? await supabase.from("assignments").select("id, class_id, title, instructions, due_at, ielts_item").in("class_id", [...cls.keys()]).eq("ielts_kind", "dsat").order("due_at", { ascending: true, nullsFirst: false }).limit(200) : { data: [] };
  const list = ((rows ?? []) as A[]).filter((a) => readItem(a.ielts_item));
  const { data: subs } = list.length ? await supabase.from("submissions").select("assignment_id, score, feedback, graded_at").eq("student_id", user.id).in("assignment_id", list.map((a) => a.id)) : { data: [] };
  const by = new Map(((subs ?? []) as { assignment_id: string; score: number | null; feedback: string | null }[]).map((s) => [s.assignment_id, s]));
  const tasks = list.map((a) => ({ id: a.id, title: a.title, note: a.instructions ?? "", due: a.due_at, item: a.ielts_item, cls: cls.get(a.class_id)?.name ?? "", ...step(a), done: by.has(a.id) ? (by.get(a.id)!.score ?? 0) : null, fb: by.get(a.id)?.feedback ?? "" }));
  return NextResponse.json({ user: { id: user.id, name: profile.full_name, role: profile.role, status: profile.status }, data: saved.data?.data ?? null, tasks, comments: (comments.data ?? []).map(({ author_id, ...c }) => (author_id === user.id ? { ...c, mine: 1 } : c)) }, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return no("Please sign in.", 401);
  const raw = await req.text();
  if (raw.length > MAX) return no("Too much data.", 413);
  let mine: Progress | null = null;
  try { mine = cleanProgress(JSON.parse(raw).data); } catch { /* answered below */ }
  if (!mine) return no("Bad data.", 400);
  const admin = createAdminClient();
  const [{ data: me }, old] = await Promise.all([admin.from("profiles").select("*").eq("id", user.id).maybeSingle(), admin.from("andsat_progress").select("data").eq("user_id", user.id).maybeSingle()]);
  if (!me || me.status === "rejected") return no("This account is closed.", 403);
  if (!belongs(me, "adsat")) return no("Please sign in.", 401);
  if (old.error) return no("Progress can't be saved just now.", 503);
  let data: Progress, stats: ReturnType<typeof Eng.summary>;
  try {
    data = old.data?.data ? Eng.merge(old.data.data as Progress, mine) : mine;
    stats = Eng.summary(data);
  } catch { return no("Bad data.", 400); }
  const { error } = await admin.from("andsat_progress").upsert({ user_id: user.id, data, stats, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
  if (error) { console.error("ADSAT progress:", error.message); return no("Progress can't be saved just now.", 503); }
  const today = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
  const before = (old.data?.data as Progress | undefined)?.days?.[today];
  if (me.role === "student" && data.days?.[today] && !before) await logStudy(admin, user.id, "dsat", "practice");
  return NextResponse.json({ ok: true, data }, { headers: { "Cache-Control": "no-store" } });
}
