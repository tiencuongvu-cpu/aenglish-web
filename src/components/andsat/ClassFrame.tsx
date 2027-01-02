import Link from "next/link";
import { notFound } from "next/navigation";
import { classDsat, requireAdsat } from "@/lib/andsat/site";
import { canManage, classRole } from "@/lib/class-access";
import { DSAT_COURSES, type DsatCourse } from "@/lib/class-course";
import AdsatHeader from "./AdsatHeader";

const UUID = /^[0-9a-f]{8}-[0-9a-f-]{27}$/i;
export type ClassRow = { id: string; name: string; description: string | null; join_code: string; teacher_id: string | null; course: string | null; fee_amount?: number | null; fee_cycle?: string | null; fee_due_day?: number | null; fee_early_percent?: number | null; fee_early_until?: string | null; teacher_share?: number | null };

/** The class, if it is an ADSAT class this person teaches (or the admin). */
export async function loadClass(id: string) {
  const { supabase, user, profile } = await requireAdsat("teacher");
  if (!UUID.test(id)) notFound();
  const { data } = await supabase.from("classes").select("*").eq("id", id).maybeSingle();
  const course = data ? (classDsat(data) as DsatCourse | null) : null;
  if (!data || !course) notFound();
  const role = await classRole(supabase, id);
  if (!role) notFound();
  return { supabase, user, profile, cls: data as ClassRow, course, role, manage: canManage(role), admin: profile.role === "admin" };
}
type Loaded = Awaited<ReturnType<typeof loadClass>>;

/** Header, class name and the same tabs on every page of a class. */
export default function ClassFrame({ c, tab, children }: { c: Loaded; tab: "" | "lich" | "hoc-phi" | "cai-dat"; children: React.ReactNode }) {
  const tabs: [typeof tab, string][] = [["", "Tổng quan"], ["lich", "Lịch và điểm danh"], ...(c.manage ? ([["hoc-phi", "Học phí"], ["cai-dat", "Cài đặt lớp"]] as [typeof tab, string][]) : [])];
  const base = `/andsat/teacher/classes/${c.cls.id}`;
  return (
    <>
      <AdsatHeader name={c.profile.full_name} role={c.profile.role} />
      <main className="container-x space-y-10 py-8 sm:py-10">
        <div>
          <Link href="/andsat/teacher" className="text-sm font-bold text-brand-700 hover:underline">Tất cả lớp</Link>
          <div className="mt-3 flex flex-wrap items-start justify-between gap-5">
            <div>
              <p className="flex flex-wrap gap-2"><span className={`badge ${c.course === "S16" ? "bg-ink text-white" : "bg-butter-300"}`}>{DSAT_COURSES[c.course]}</span><span className="badge bg-sky-100">{c.role === "marking" ? "Bạn là trợ giảng" : c.admin && c.cls.teacher_id !== c.user.id ? "Bạn là quản trị" : "Bạn là giáo viên chính"}</span></p>
              <h1 className="h1 mt-2">{c.cls.name}</h1>
              {c.cls.description && <p className="mt-1 text-mute">{c.cls.description}</p>}
              <p className="mt-2 text-sm"><Link href={`/andsat/bat-dau/${c.cls.id}`} className="font-bold text-brand-700 underline">Trang giới thiệu khóa học cho học sinh</Link></p>
              {c.cls.course !== c.course && <p className="mt-2 rounded-2xl bg-butter-100 px-3 py-2 text-sm">Đang chờ quản trị xác nhận khóa. Bạn vẫn giao bài được bình thường.</p>}
            </div>
            <div className="rounded-2xl border-2 border-ink bg-butter-100 px-5 py-3"><p className="text-sm">Mã vào lớp</p><p className="font-mono text-2xl font-bold tracking-widest">{c.cls.join_code}</p></div>
          </div>
          <nav className="mt-6 flex gap-1 overflow-x-auto border-b-2 border-line text-sm font-bold" aria-label="Các mục của lớp">
            {tabs.map(([t, l]) => <Link key={t} href={t ? `${base}/${t}` : base} aria-current={t === tab ? "page" : undefined} className={`-mb-0.5 border-b-4 px-3 py-2.5 whitespace-nowrap ${t === tab ? "border-ink" : "border-transparent text-mute hover:text-ink"}`}>{l}</Link>)}
          </nav>
        </div>
        {children}
      </main>
    </>
  );
}
