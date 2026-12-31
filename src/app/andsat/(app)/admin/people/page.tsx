import Form from "next/form";
import Link from "next/link";
import { allowClasses, approve, approveTeacher, decline, inviteTeacher } from "@/app/andsat/ops";
import Act from "@/components/andsat/Act";
import VForm from "@/components/andsat/VForm";
import { dayVi, dsatClasses, lastVi, progressOf, week } from "@/lib/andsat/data";
import { classDsat, requireAdsat } from "@/lib/andsat/site";
import { loadDirectory } from "@/lib/directory";
import { vndVi } from "@/lib/fees";
import { showPhone } from "@/lib/parent-details";

export const metadata = { title: "Con người" };
const th = "py-2 pr-4 font-semibold", td = "py-2.5 pr-4 align-top";
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();

export default async function People({ searchParams }: { searchParams: Promise<{ q?: string; tim?: string }> }) {
  const { supabase } = await requireAdsat("admin");
  const { q = "", tim } = await searchParams;
  const [dir, classes, { map }, { data: can }] = await Promise.all([loadDirectory(supabase, classDsat), dsatClasses(supabase), progressOf(supabase), supabase.from("profiles").select("id, can_create_classes").eq("role", "teacher")]);
  const mine = new Set(classes.map((c) => c.id)), may = new Map((can ?? []).map((x) => [x.id as string, x.can_create_classes !== false]));
  const wait = [...dir.students, ...dir.teachers].filter((p) => p.status === "pending").sort((a, b) => b.joined.localeCompare(a.joined));
  const inDsat = (p: { id: string; classes: { id: string }[] }) => map.has(p.id) || p.classes.some((c) => mine.has(c.id));
  const all = tim === "tat-ca", key = fold(q.trim());
  const students = dir.students.filter((s) => s.status === "active" && (all || inDsat(s)) && (!key || fold([s.name, s.username, s.email, s.parentName, s.parentEmail, s.parentPhone, ...s.classes.map((c) => c.name)].join(" ")).includes(key)));
  const teachers = dir.teachers.filter((t) => t.status === "active");
  return (
    <>
      <h1 className="h1">Con người</h1>
      <section>
        <h2 className="h2 text-2xl">Chờ duyệt</h2>
        {wait.length ? (
          <ul className="card mt-4 divide-y divide-line">
            {wait.map((p) => "parentName" in p ? (
              <li key={p.id} className="py-4"><p><b>{p.name}</b> <span className="text-mute">{p.email ? `${p.email}, ` : ""}đăng ký ngày {dayVi(p.joined)}{map.has(p.id) ? ", đã luyện trên ADSAT" : ""}</span></p>
                <div className="mt-2 flex flex-wrap items-end gap-3">
                  <VForm action={approve.bind(null, p.id)} label="Duyệt" className="flex flex-wrap items-end gap-3"><label><span className="label">Cho vào</span><select name="class_id" className="input"><option value="free">Tự học, chưa vào lớp</option>{classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label></VForm>
                  <Act action={decline.bind(null, p.id, "student")} label="Từ chối" ask="Từ chối tài khoản này? Người đăng ký sẽ nhận email báo." yes="Từ chối" />
                </div></li>
            ) : (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-4"><p><b>{p.name}</b> xin làm giáo viên <span className="block text-mute">{p.email ? `${p.email}, ` : ""}đăng ký ngày {dayVi(p.joined)}</span></p><span className="flex gap-2"><Act action={approveTeacher.bind(null, p.id)} label="Duyệt" className="btn" /><Act action={decline.bind(null, p.id, "teacher")} label="Từ chối" ask="Từ chối người này?" yes="Từ chối" /></span></li>
            ))}
          </ul>
        ) : <p className="mt-3">Không có ai đang chờ.</p>}
      </section>
      <section id="hoc-sinh" className="scroll-mt-24">
        <h2 className="h2 text-2xl">Học sinh và phụ huynh</h2>
        <Form action="/andsat/admin/people" className="mt-4 flex flex-wrap items-end gap-3">
          <label className="min-w-56 flex-1"><span className="label">Tìm theo tên, số điện thoại, email, lớp</span><input name="q" className="input" defaultValue={q} /></label>
          <label className="flex min-h-11 items-center gap-2 text-sm font-semibold"><input type="checkbox" name="tim" value="tat-ca" defaultChecked={all} className="h-5 w-5" />Cả học sinh Aenglish</label>
          <button className="btn">Tìm</button>
        </Form>
        {students.length ? (
          <div className="card mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="text-mute"><th className={th}>Học sinh</th><th className={th}>Lớp</th><th className={th}>Phụ huynh</th><th className={th}>Đi học</th><th className={th}>Học phí</th><th className={th}>Học lần cuối</th></tr></thead>
            <tbody className="divide-y divide-line">{students.slice(0, 200).map((s) => <tr key={s.id}><td className={td}><Link href={`/andsat/teacher/students/${s.id}`} className="font-bold whitespace-nowrap underline">{s.name}</Link><span className="block text-mute">{s.username ?? s.email}</span></td><td className={td}>{s.classes.filter((c) => all || mine.has(c.id)).map((c) => c.name).join(", ") || "Tự học"}</td><td className={td}>{s.parentName || s.parentPhone || s.parentEmail ? <>{s.parentName}<span className="block whitespace-nowrap text-mute">{showPhone(s.parentPhone) || s.parentEmail}</span></> : "Chưa có"}</td><td className={`${td} whitespace-nowrap`}>{s.attendance.marked ? `${s.attendance.present + s.attendance.late}/${s.attendance.marked}` : "Chưa có"}</td><td className={`${td} whitespace-nowrap`}>{s.fees.owed ? <span className={s.fees.overdue ? "font-bold text-rose-500" : ""}>Còn {vndVi(s.fees.owed)}</span> : s.fees.paid ? "Đủ" : "Chưa có"}</td><td className={`${td} whitespace-nowrap`}>{lastVi(week(map.get(s.id)?.stats).last)}</td></tr>)}</tbody></table>
            {students.length > 200 && <p className="pt-3 text-sm text-mute">Đang hiện 200 trong {students.length} em. Gõ tên để tìm.</p>}</div>
        ) : <p className="mt-3">{q ? "Không tìm thấy ai." : "Chưa có học sinh ADSAT nào."}</p>}
      </section>
      <section id="giao-vien" className="scroll-mt-24">
        <h2 className="h2 text-2xl">Giáo viên</h2>
        <ul className="card mt-4 divide-y divide-line">{teachers.map((t) => { const L = t.classes.filter((c) => mine.has(c.id)); return <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><b>{t.name}</b> <span className="text-mute">{t.role === "admin" ? "Quản trị" : "Giáo viên"}{t.email ? `, ${t.email}` : ""}</span><p className="text-sm">{L.length ? L.map((c) => `${c.name} (${c.role === "Teaching assistant" ? "trợ giảng" : "giáo viên chính"})`).join(", ") : "Chưa dạy lớp ADSAT"}</p></div>{t.role === "teacher" && <Act action={allowClasses.bind(null, t.id, !may.get(t.id))} label={may.get(t.id) ? "Khóa quyền tự mở lớp" : "Cho tự mở lớp"} />}</li>; })}</ul>
        <details className="card mt-4"><summary className="cursor-pointer font-bold">Thêm giáo viên</summary>
          <VForm action={inviteTeacher} label="Tạo tài khoản và gửi email mời" className="mt-4 grid gap-4 sm:grid-cols-2"><label><span className="label">Họ và tên</span><input name="full_name" className="input" required maxLength={120} /></label><label><span className="label">Email</span><input name="email" type="email" className="input" required /></label></VForm>
        </details>
      </section>
    </>
  );
}
