import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import { requireRole } from "@/lib/auth";
import { LEVELS } from "@/lib/format";
import { createClass } from "./actions";

export default async function TeacherHome() {
  const { supabase, profile } = await requireRole("teacher");
  const { data: classes } = await supabase
    .from("classes")
    .select("id, name, level, description, join_code, class_members(count), assignments(count)")
    .order("created_at", { ascending: false });

  const { count: toGrade } = await supabase
    .from("submissions")
    .select("id", { count: "exact", head: true })
    .is("graded_at", null);
  const students = (classes ?? []).reduce((t, c) => t + (c.class_members?.[0]?.count ?? 0), 0);

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Khu vực giáo viên</p>
            <h1 className="h1">Lớp của tôi</h1>
          </div>
          <Link href="/teacher/bai-viet" className="btn-ghost">Viết bài / vinh danh học viên</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="card"><p className="text-sm text-mute">Lớp</p><p className="mt-1 text-3xl font-bold">{classes?.length ?? 0}</p></div>
          <div className="card"><p className="text-sm text-mute">Học viên</p><p className="mt-1 text-3xl font-bold">{students}</p></div>
          <div className="card"><p className="text-sm text-mute">Bài chờ chấm</p><p className={`mt-1 text-3xl font-bold ${toGrade ? "text-coral-600" : ""}`}>{toGrade ?? 0}</p></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {(classes ?? []).map((c) => (
            <Link key={c.id} href={`/teacher/classes/${c.id}`} className="card block hover:border-brand-500 hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <h2 className="h2">{c.name}</h2>
                <span className="badge bg-brand-100 text-brand-700">{c.level}</span>
              </div>
              {c.description && <p className="mt-1 text-sm text-mute">{c.description}</p>}
              <p className="mt-3 text-sm text-mute">
                {c.class_members?.[0]?.count ?? 0} học viên · {c.assignments?.[0]?.count ?? 0} bài tập
              </p>
              <p className="mt-3 text-xs text-mute">Mã vào lớp <span className="font-mono font-semibold tracking-widest text-ink">{c.join_code}</span></p>
            </Link>
          ))}
          {!classes?.length && <p className="text-mute">Chưa có lớp nào. Tạo lớp đầu tiên ở dưới.</p>}
        </div>

        <form action={createClass} className="card grid gap-3 sm:grid-cols-4 sm:items-end">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="name">Tên lớp mới</label>
            <input className="input" id="name" name="name" placeholder="VD: IELTS B2 – Khóa 1" required />
          </div>
          <div>
            <label className="label" htmlFor="level">Trình độ CEFR</label>
            <select className="input" id="level" name="level" defaultValue="B1">
              {LEVELS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
          <button className="btn">Tạo lớp</button>
          <div className="sm:col-span-4">
            <label className="label" htmlFor="description">Mô tả (không bắt buộc)</label>
            <input className="input" id="description" name="description" placeholder="Lịch học, mục tiêu khóa..." />
          </div>
        </form>
      </main>
    </>
  );
}
