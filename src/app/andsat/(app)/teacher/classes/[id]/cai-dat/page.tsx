import { notFound } from "next/navigation";
import { addTeam, deleteDsatClass, editClass, removeStudent, removeTeam, saveShare } from "@/app/andsat/ops";
import Act from "@/components/andsat/Act";
import ClassFrame, { loadClass } from "@/components/andsat/ClassFrame";
import VForm from "@/components/andsat/VForm";
import { membersOf } from "@/lib/andsat/data";
import { DSAT_COURSES } from "@/lib/class-course";

export const metadata = { title: "Cài đặt lớp" };

export default async function ClassSettings({ params }: { params: Promise<{ id: string }> }) {
  const c = await loadClass((await params).id);
  if (!c.manage) notFound();
  const { supabase, cls, admin } = c;
  const [students, { data: team }, { data: teachers }] = await Promise.all([
    membersOf(supabase, [cls.id]),
    supabase.from("class_teachers").select("teacher_id, role").eq("class_id", cls.id),
    admin ? supabase.from("profiles").select("id, full_name").in("role", ["teacher", "admin"]).eq("status", "active").order("full_name") : Promise.resolve({ data: [] }),
  ]);
  const all = (teachers ?? []) as { id: string; full_name: string }[], who = new Map(all.map((t) => [t.id, t.full_name]));
  const added = (team ?? []) as { teacher_id: string; role: string }[];
  const free = all.filter((t) => t.id !== cls.teacher_id && !added.some((x) => x.teacher_id === t.id));
  return (
    <ClassFrame c={c} tab="cai-dat">
      <section>
        <h2 className="h2 text-2xl">Thông tin lớp</h2>
        <VForm action={editClass.bind(null, cls.id)} label="Lưu" className="card mt-4 grid max-w-3xl gap-4 sm:grid-cols-2" reset={false}>
          <label className="sm:col-span-2"><span className="label">Tên lớp</span><input name="name" className="input" maxLength={120} required defaultValue={cls.name} /></label>
          <label className="sm:col-span-2"><span className="label">Ghi chú cho học sinh</span><input name="description" className="input" maxLength={500} defaultValue={cls.description ?? ""} /></label>
          {admin && <label><span className="label">Khóa</span><select name="course" className="input" defaultValue={c.course}>{Object.entries(DSAT_COURSES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>}
          {admin && <label><span className="label">Giáo viên chính</span><select name="teacher_id" className="input" defaultValue={cls.teacher_id ?? ""}>{all.map((t) => <option key={t.id} value={t.id}>{t.full_name}</option>)}</select></label>}
        </VForm>
      </section>
      {admin && (
        <section className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="h2 text-2xl">Giáo viên khác trong lớp</h2>
            <div className="card mt-4 space-y-4">
              {added.length > 0 && <ul className="divide-y divide-line">{added.map((t) => <li key={t.teacher_id} className="flex flex-wrap items-center justify-between gap-3 py-2.5"><span><b>{who.get(t.teacher_id) ?? "Giáo viên"}</b>, {t.role === "marking" ? "trợ giảng" : "giáo viên chính"}</span><Act action={removeTeam.bind(null, cls.id, t.teacher_id)} label="Bỏ khỏi lớp" /></li>)}</ul>}
              {free.length ? (
                <VForm action={addTeam.bind(null, cls.id)} label="Thêm vào lớp" className="grid gap-4 sm:grid-cols-2">
                  <label><span className="label">Giáo viên</span><select name="teacher_id" className="input">{free.map((t) => <option key={t.id} value={t.id}>{t.full_name}</option>)}</select></label>
                  <label><span className="label">Vai trò</span><select name="role" className="input" defaultValue="marking"><option value="marking">Trợ giảng</option><option value="full">Giáo viên chính</option></select></label>
                </VForm>
              ) : <p className="text-sm">Mọi giáo viên đã có trong lớp. Thêm giáo viên mới ở mục Con người.</p>}
              <p className="text-sm text-mute">Trợ giảng xem lớp, điểm danh và nhận xét. Giáo viên chính làm được thêm: giao bài, lịch, học phí, thêm học sinh.</p>
            </div>
          </div>
          <div>
            <h2 className="h2 text-2xl">Trả giáo viên</h2>
            <VForm action={saveShare.bind(null, cls.id)} label="Lưu" className="card mt-4 space-y-4" reset={false}><label className="block"><span className="label">Phần trăm học phí thu được trả cho giáo viên</span><input name="share" type="number" min={0} max={100} className="input" defaultValue={cls.teacher_share ?? ""} placeholder="Để trống nếu chưa tính" /></label></VForm>
          </div>
        </section>
      )}
      {students.length > 0 && <section><h2 className="h2 text-2xl">Học sinh trong lớp</h2><ul className="card mt-4 max-w-3xl divide-y divide-line">{students.map((s) => <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5"><span><b>{s.full_name}</b> <span className="text-mute">{s.username}</span></span><Act action={removeStudent.bind(null, cls.id, s.id)} label="Đưa ra khỏi lớp" ask={`Đưa ${s.full_name} ra khỏi lớp?`} /></li>)}</ul></section>}
      {(admin || cls.teacher_id === c.user.id) && <section><h2 className="h2 text-2xl">Xóa lớp</h2><p className="mt-2 mb-3 max-w-2xl">Lịch, điểm danh, bài đã giao và điểm của lớp mất theo và không lấy lại được. Tài khoản, sổ lỗi và kết quả của học sinh vẫn còn.</p><Act action={deleteDsatClass.bind(null, cls.id)} label="Xóa lớp này" ask={`Xóa hẳn lớp ${cls.name}?`} yes="Xóa hẳn" /></section>}
    </ClassFrame>
  );
}
