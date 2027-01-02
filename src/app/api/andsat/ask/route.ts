/**
 * A student asks the teacher about one question. Saved beside the teachers' comments (andsat_comments) with the student as
 * the author, so the answer shows on that question. Teachers see the open ones at /andsat/teacher/hoi-dap.
 */
import { NextResponse } from "next/server";
import { Eng } from "@/lib/andsat/engine";
import { getSessionProfile, isMember } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
const DAILY = 20;
const no = (error: string, status: number) => NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  const { user, profile } = await getSessionProfile();
  if (!user || !profile) return no("Hãy đăng nhập lại rồi gửi.", 401);
  if (!isMember(profile) || profile.role !== "student") return no("Nút này dành cho học sinh đã được duyệt.", 403);
  const raw = await req.text();
  let v: { qid?: unknown; body?: unknown } | null = null;
  try { if (raw.length < 20_000) v = JSON.parse(raw); } catch { /* answered below */ }
  const qid = typeof v?.qid === "string" ? v.qid.slice(0, 80) : "", body = typeof v?.body === "string" ? v.body.trim().slice(0, 1000) : "";
  if (!qid || !Eng.get(qid) || body.length < 5) return no("Câu hỏi chưa gửi được. Hãy viết rõ hơn.", 400);
  const admin = createAdminClient();
  const { count } = await admin.from("andsat_comments").select("id", { count: "exact", head: true }).eq("author_id", user.id).eq("student_id", user.id).gte("created_at", new Date(Date.now() - 24 * 3600_000).toISOString());
  if ((count ?? 0) >= DAILY) return no(`Mỗi ngày hỏi tối đa ${DAILY} câu. Hãy gửi tiếp vào ngày mai.`, 429);
  const { data, error } = await admin.from("andsat_comments").insert({ student_id: user.id, qid, author_id: user.id, author_name: (profile.full_name ?? "").slice(0, 120), body }).select("id, qid, author_name, body, created_at").single();
  if (error || !data) { console.error("ADSAT ask:", error?.message); return no("Chưa gửi được. Hãy thử lại.", 503); }
  return NextResponse.json({ comment: { ...data, mine: 1 } }, { headers: { "Cache-Control": "no-store" } });
}
