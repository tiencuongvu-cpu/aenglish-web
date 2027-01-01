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

export const metadata = { title: "Chờ duyệt" };
const th = "py-2 pr-4 font-semibold", td = "py-2.5 pr-4 align-top";
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();

export default async function People({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { supabase } = await requireAdsat("admin");
  const { q = "" } = await searchParams;
  const [dir, classes, { map }, { data: can }] = await Promise.all([loadDirectory(supabase, classDsat), dsatClasses(supabase), progressOf(supabase), supabase.from("profiles").select("id, can_create_classes").eq("role", "teacher")]);
  const mine = new Set(classes.map((c) => c.id)), may = new Map((can ?? []).map((x) => [x.id as string, x.can_create_classes !== false]));
  const wait = [...dir.students, ...dir.teachers].filter((p) => p.status === "pending").sort((a, b) => b.joined.localeCompare(a.joined));
  const key = fold(q.trim());
  const students = dir.students.filter((s) => s.status === "active" && (!key || fold([s.name, s.username, s.email, s.parentName, s.parentEmail, s.parentPhone, ...s.classes.map((c) => c.name)].join(" ")).includes(key)));
  const teachers = dir.teachers.filter((t) => t.status === "active");
  return (
    <>
      <h1 className="h1">Chờ duyệt</h1>
      <section>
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
      <p>Đã duyệt rồi thì tìm ở <Link href="/andsat/admin/danh-sach" className="font-bold text-brand-700 underline">Danh sách</Link>, hoặc mở trang <Link href="/andsat/admin/giao-vien" className="font-bold text-brand-700 underline">Giáo viên</Link>.</p>
    </>
  );
}
