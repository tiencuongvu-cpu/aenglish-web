import { NextResponse } from "next/server";
import { daysAgo, latestScore, membersOf, progressOf, resultsOf, week } from "@/lib/andsat/data";
import { classDsat } from "@/lib/andsat/site";
import { getSessionProfile } from "@/lib/auth";
import { classRole } from "@/lib/class-access";
import { slugify } from "@/lib/posts";

export const dynamic = "force-dynamic";
/** Quoted; a value that a spreadsheet would run as a formula is kept as text. */
const q = (v: unknown) => { const s = String(v ?? ""); return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`; };

/** The class marks as a file for Excel or Google Sheets: the teachers of the class and the admin only. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { supabase, profile } = await getSessionProfile();
  const id = (await params).id;
  if (!profile || !["teacher", "admin"].includes(profile.role) || profile.status !== "active") return new NextResponse("Không được phép", { status: 403 });
  if (!/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(id)) return new NextResponse("Không tìm thấy lớp", { status: 404 });
  const { data: cls } = await supabase.from("classes").select("*").eq("id", id).maybeSingle();
  if (!cls || !classDsat(cls) || !(await classRole(supabase, id))) return new NextResponse("Không tìm thấy lớp", { status: 404 });
  const [students, { data: rows }] = await Promise.all([membersOf(supabase, [id]), supabase.from("assignments").select("id, title, max_score").eq("class_id", id).eq("ielts_kind", "dsat").order("created_at")]);
  const ids = students.map((s) => s.id), tasks = (rows ?? []) as { id: string; title: string; max_score: number }[];
  const [{ map }, results, { data: subs }] = await Promise.all([progressOf(supabase, ids), resultsOf(supabase, ids, 1000), tasks.length ? supabase.from("submissions").select("assignment_id, student_id, score").in("assignment_id", tasks.map((t) => t.id)) : Promise.resolve({ data: [] })]);
  const got = new Map((subs ?? []).map((s) => [`${s.assignment_id} ${s.student_id}`, s.score]));
  const from = daysAgo(29);
  const lines = [
    ["Học sinh", "Điểm gần nhất", "Reading and Writing", "Math", "Câu làm trong 7 ngày", "Số ngày học trong 30 ngày", "Câu trong sổ lỗi", "Bài đã nộp", ...tasks.map((t) => `${t.title} (trên ${t.max_score})`)],
    ...students.map((s) => {
      const st = map.get(s.id)?.stats, sc = latestScore(results.filter((r) => r.user_id === s.id));
      return [s.full_name, sc?.total, sc?.rw, sc?.math, week(st).n, Object.keys(st?.days ?? {}).filter((d) => d >= from).length, st?.err ?? 0, tasks.filter((t) => got.has(`${t.id} ${s.id}`)).length, ...tasks.map((t) => got.get(`${t.id} ${s.id}`))];
    }),
  ];
  return new NextResponse(`\uFEFF${lines.map((l) => l.map(q).join(",")).join("\r\n")}`, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${slugify(cls.name) || "lop"}-bang-diem.csv"`, "Cache-Control": "private, no-store" },
  });
}
