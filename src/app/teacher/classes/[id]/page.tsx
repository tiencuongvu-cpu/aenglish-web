import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import ConfirmButton from "@/components/ConfirmButton";
import MaterialUpload from "@/components/MaterialUpload";
import { AddStudentForm, ImportStudentsForm } from "@/components/StudentForms";
import { requireRole } from "@/lib/auth";
import { fmtDate, SKILL_LABEL } from "@/lib/format";
import {
  addLinkMaterial,
  addStudent,
  createAssignment,
  deleteClass,
  deleteMaterial,
  deleteStudent,
  importStudents,
  removeFromClass,
  resetPassword,
  updateStudentName,
} from "../../actions";

export default async function ClassPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireRole("teacher");

  const { data: cls } = await supabase.from("classes").select("*").eq("id", id).single();
  if (!cls) notFound();

  const [{ data: members }, { data: materials }, { data: assignments }, { data: subs }] = await Promise.all([
    supabase
      .from("class_members")
      .select("student_id, profiles(id, full_name, username)")
      .eq("class_id", id),
    supabase.from("materials").select("*").eq("class_id", id).order("created_at", { ascending: false }),
    supabase
      .from("assignments")
      .select("id, title, skill, due_at, submissions(count)")
      .eq("class_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("submissions")
      .select("student_id, score, assignments!inner(class_id, max_score)")
      .eq("assignments.class_id", id),
  ]);

  const students = (members ?? [])
    .map((m) => m.profiles as unknown as { id: string; full_name: string; username: string } | null)
    .filter((p): p is { id: string; full_name: string; username: string } => !!p)
    .sort((a, b) => a.full_name.localeCompare(b.full_name, "vi"));

  // Class ranking: submissions handed in and average % on graded work
  const totalAssignments = assignments?.length ?? 0;
  const ranking = students
    .map((st) => {
      const mine = (subs ?? []).filter((x) => x.student_id === st.id);
      const graded = mine.filter((x) => x.score != null);
      const pct = graded.length
        ? Math.round(
            (graded.reduce((t, x) => t + Number(x.score) / Number((x.assignments as unknown as { max_score: number }).max_score), 0) /
              graded.length) *
              100,
          )
        : null;
      return { ...st, done: mine.length, pct };
    })
    .sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1) || b.done - a.done);

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-8 py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/teacher" className="text-sm text-brand-600 hover:text-brand-700">← Tất cả lớp</Link>
            <h1 className="h1">
              {cls.name} <span className="badge bg-brand-100 align-middle text-brand-700">{cls.level}</span>
            </h1>
            {cls.description && <p className="text-mute">{cls.description}</p>}
          </div>
          <form action={deleteClass.bind(null, id)}>
            <ConfirmButton message="Xóa lớp này cùng toàn bộ bài tập và bài nộp? Không thể hoàn tác.">Xóa lớp</ConfirmButton>
          </form>
        </div>

        <section className="flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-brand-100">Mã vào lớp</p>
            <p className="font-mono text-4xl font-bold tracking-[0.2em]">{cls.join_code}</p>
          </div>
          <p className="max-w-md text-sm text-brand-100">
            Học viên tự đăng ký ở cổng Học viên, rồi nhập mã này để vào lớp. Bạn cũng có thể tạo tài khoản cho học viên ở phần Học viên bên dưới.
          </p>
        </section>

        {/* Ranking */}
        {ranking.length > 0 && (
          <section className="card space-y-4">
            <div>
              <h2 className="h2">Bảng xếp hạng lớp</h2>
              <p className="text-sm text-mute">Theo điểm trung bình các bài đã chấm. Số bài đã nộp cho thấy mức chăm chỉ.</p>
            </div>
            <ol className="space-y-2">
              {ranking.map((st, i) => (
                <li key={st.id} className="grid grid-cols-[2rem_minmax(0,1fr)_5rem_3rem] items-center gap-3 text-sm sm:grid-cols-[2rem_12rem_minmax(0,1fr)_5rem_3rem]">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${i < 3 && st.pct != null ? "bg-coral-500 text-white" : "bg-paper text-mute"}`}>{i + 1}</span>
                  <span className="truncate font-medium">{st.full_name}</span>
                  <div className="hidden h-2.5 rounded-full bg-paper sm:block">
                    <div className="h-2.5 rounded-full bg-brand-500" style={{ width: `${st.pct ?? 0}%` }} />
                  </div>
                  <span className="text-mute">{st.done}/{totalAssignments} bài</span>
                  <span className="text-right font-semibold">{st.pct == null ? "–" : `${st.pct}%`}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Assignments */}
        <section className="card space-y-4">
          <h2 className="h2">Bài tập ({assignments?.length ?? 0})</h2>
          <ul className="divide-y divide-line">
            {(assignments ?? []).map((a) => (
              <li key={a.id} className="flex items-center justify-between py-2">
                <Link href={`/teacher/assignments/${a.id}`} className="font-medium text-brand-600 hover:text-brand-700">{a.title}</Link>
                <span className="text-sm text-mute">
                  {SKILL_LABEL[a.skill]} · Hạn {fmtDate(a.due_at)} · {a.submissions?.[0]?.count ?? 0}/{students.length} đã nộp
                </span>
              </li>
            ))}
          </ul>
          <form action={createAssignment.bind(null, id)} className="grid gap-3 border-t border-line pt-4 sm:grid-cols-4">
            <div className="sm:col-span-2">
              <label className="label">Tên bài tập</label>
              <input className="input" name="title" required placeholder="VD: Writing Task 2 – Remote learning" />
            </div>
            <div>
              <label className="label">Kỹ năng</label>
              <select className="input" name="skill" defaultValue="writing">
                {Object.entries(SKILL_LABEL).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Điểm tối đa</label>
              <input className="input" name="max_score" type="number" min={1} defaultValue={10} />
            </div>
            <div className="sm:col-span-3">
              <label className="label">Hướng dẫn</label>
              <textarea className="input h-24" name="instructions" placeholder="Đề bài, yêu cầu, tài liệu cần xem..." />
            </div>
            <div>
              <label className="label">Hạn nộp (giờ Việt Nam)</label>
              <input className="input" name="due_at" type="datetime-local" />
              <button className="btn mt-3 w-full">Giao bài</button>
            </div>
          </form>
        </section>

        {/* Students */}
        <section className="card space-y-4">
          <h2 className="h2">Học viên ({students.length})</h2>
          <ul className="divide-y divide-line">
            {students.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center gap-2 py-2">
                <form action={updateStudentName.bind(null, id, s.id)} className="flex flex-1 items-center gap-2">
                  <input className="input max-w-xs" name="full_name" defaultValue={s.full_name} />
                  <span className="text-sm text-mute">@{s.username}</span>
                  <button className="btn-ghost">Lưu tên</button>
                </form>
                <form action={resetPassword.bind(null, id, s.id)} className="flex items-center gap-2">
                  <input className="input w-36" name="password" placeholder="Mật khẩu mới" minLength={6} required />
                  <button className="btn-ghost">Đặt lại</button>
                </form>
                <form action={removeFromClass.bind(null, id, s.id)}>
                  <ConfirmButton className="btn-ghost" message="Đưa học viên ra khỏi lớp này? Tài khoản vẫn giữ.">Rời lớp</ConfirmButton>
                </form>
                <form action={deleteStudent.bind(null, id, s.id)}>
                  <ConfirmButton message="Xóa hẳn tài khoản này và mọi bài nộp? Không thể hoàn tác.">Xóa</ConfirmButton>
                </form>
              </li>
            ))}
          </ul>
          <div className="space-y-4 border-t border-line pt-4">
            <AddStudentForm action={addStudent.bind(null, id)} />
            <ImportStudentsForm action={importStudents.bind(null, id)} />
          </div>
        </section>

        {/* Materials */}
        <section className="card space-y-4">
          <h2 className="h2">Tài liệu ({materials?.length ?? 0})</h2>
          <ul className="divide-y divide-line">
            {(materials ?? []).map((m) => (
              <li key={m.id} className="flex items-center justify-between py-2">
                <span>
                  <span className="badge mr-2 bg-paper text-ink">
                    {m.kind === "file" ? "File" : m.kind === "video" ? "Video" : "Link"}
                  </span>
                  {m.url ? (
                    <a href={m.url} target="_blank" rel="noreferrer" className="text-brand-600 hover:text-brand-700">{m.title}</a>
                  ) : (
                    m.title
                  )}
                </span>
                <form action={deleteMaterial.bind(null, id, m.id)}>
                  <ConfirmButton className="btn-ghost" message="Xóa tài liệu này?">Xóa</ConfirmButton>
                </form>
              </li>
            ))}
          </ul>
          <div className="space-y-4 border-t border-line pt-4">
            <MaterialUpload classId={id} />
            <form action={addLinkMaterial.bind(null, id)} className="grid gap-3 sm:grid-cols-3 sm:items-end">
              <div>
                <label className="label">Tên video / link</label>
                <input className="input" name="title" required />
              </div>
              <div>
                <label className="label">Link YouTube hoặc trang web</label>
                <input className="input" name="url" type="url" required />
              </div>
              <button className="btn">Thêm link</button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}
