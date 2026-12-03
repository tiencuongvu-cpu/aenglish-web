import Link from "next/link";
import Header from "@/components/Header";
import { requireRole } from "@/lib/auth";
import { LEVELS } from "@/lib/format";
import { createClass } from "./actions";

export default async function TeacherHome() {
  const { supabase, profile } = await requireRole("teacher");
  const { data: classes } = await supabase
    .from("classes")
    .select("id, name, level, description, class_members(count), assignments(count)")
    .order("created_at", { ascending: false });

  return (
    <>
      <Header name={profile.full_name} role="teacher" />
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
        <h1 className="h1">Lớp của tôi</h1>
        <div className="grid gap-4 sm:grid-cols-2">
          {(classes ?? []).map((c) => (
            <Link key={c.id} href={`/teacher/classes/${c.id}`} className="card block hover:border-blue-400">
              <div className="flex items-center justify-between">
                <h2 className="h2">{c.name}</h2>
                <span className="badge bg-blue-100 text-blue-800">{c.level}</span>
              </div>
              {c.description && <p className="mt-1 text-sm text-slate-600">{c.description}</p>}
              <p className="mt-3 text-sm text-slate-500">
                {c.class_members?.[0]?.count ?? 0} học viên · {c.assignments?.[0]?.count ?? 0} bài tập
              </p>
            </Link>
          ))}
          {!classes?.length && <p className="text-slate-600">Chưa có lớp nào. Tạo lớp đầu tiên ở dưới.</p>}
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
