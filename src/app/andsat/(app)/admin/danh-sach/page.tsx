import Form from "next/form";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { attVi, COURSE_OPTIONS, courseVi, pickPeople, seenVi, STATUS, tabOf, TABS, type DirQuery, type Tab } from "@/lib/andsat/directory";
import { classDsat, requireAdsat } from "@/lib/andsat/site";
import { loadDirectory } from "@/lib/directory";
import { vndVi } from "@/lib/fees";
import { showPhone } from "@/lib/parent-details";

export const metadata = { title: "Danh sách" };
const th = "py-2 pr-4 font-semibold", td = "py-2.5 pr-4 align-top";
const MAX = 200;

export default async function People({ searchParams }: { searchParams: Promise<DirQuery> }) {
  const { supabase } = await requireAdsat("admin");
  const f = await searchParams, tab = tabOf(f.muc);
  const d = await loadDirectory(supabase, classDsat), p = pickPeople(d, f);
  const real = d.students.filter((s) => !s.isTest), inClass = real.filter((s) => s.status === "active" && s.classes.length);
  const n: Record<Tab, number> = { "hoc-sinh": p.students.length, "phu-huynh": p.parents.length, "giao-vien": p.teachers.length };
  const noParent = inClass.filter((s) => (s.age === null || s.age < 18) && !(s.parentName && s.parentPhone)).length;
  const tiles: [string, string | number, string][] = [["Đang học trong lớp", inClass.length, ""], ["Tự học", real.filter((s) => s.status === "active" && !s.classes.length).length, "?tt=tu-hoc"], ["Chưa đủ thông tin phụ huynh", noParent, ""], ["Còn phải thu", vndVi(real.reduce((a, s) => a + s.fees.owed, 0)), "?tt=no-phi"]];
  const qs = (x: DirQuery) => new URLSearchParams(Object.entries({ ...f, muc: tab, ...x }).filter(([, v]) => v) as [string, string][]).toString();
  const shown = n[tab];
  const table = (head: string[], rows: React.ReactNode) => <table className="w-full text-left text-sm"><thead><tr className="text-mute">{head.map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead><tbody className="divide-y divide-line">{rows}</tbody></table>;
  return (
    <>
      <style>{`@media print { [data-adsat-header], nav, form, [data-print-button], .no-print { display: none !important } body { background: #fff } .card { border: 0; box-shadow: none; padding: 0 } }`}</style>
      <div><h1 className="h1">Danh sách</h1><p className="mt-2 max-w-2xl">Mọi học sinh, phụ huynh và giáo viên của ADSAT: liên hệ, lớp, đi học, bài tập và học phí. Lọc rồi tải về Excel hoặc in.</p></div>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">{tiles.map(([l, v, h]) => { const x = <><dt className="text-sm text-mute">{l}</dt><dd className="mt-1 font-display text-2xl font-bold">{v}</dd></>; return h ? <Link key={l} href={h} className="card p-4 hover:border-ink">{x}</Link> : <div key={l} className="card p-4">{x}</div>; })}</dl>
      <nav aria-label="Nhóm người" className="flex flex-wrap gap-2">{(Object.keys(TABS) as Tab[]).map((k) => <Link key={k} href={`?${qs({ muc: k })}`} aria-current={tab === k ? "page" : undefined} className={`chip ${tab === k ? "bg-ink text-paper" : ""}`}>{TABS[k]} ({n[k]})</Link>)}</nav>
      <Form action="/andsat/admin/danh-sach" className="grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr_auto]">
        <input type="hidden" name="muc" value={tab} />
        <label><span className="label">Tên, email, số điện thoại, lớp</span><input name="q" className="input" defaultValue={f.q ?? ""} /></label>
        <label><span className="label">Khóa</span><select name="khoa" className="input" defaultValue={f.khoa ?? ""}><option value="">Mọi khóa</option>{COURSE_OPTIONS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>
        <label><span className="label">Lớp</span><select name="lop" className="input" defaultValue={f.lop ?? ""}><option value="">Mọi lớp</option>{d.classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        {tab !== "giao-vien" ? <label><span className="label">Tình trạng</span><select name="tt" className="input" defaultValue={f.tt ?? ""}><option value="">Tất cả</option>{Object.entries(STATUS).map(([k, t]) => <option key={k} value={k}>{t}</option>)}<option value="tu-hoc">Tự học, chưa vào lớp</option><option value="no-phi">Còn nợ học phí</option></select></label> : <span className="hidden xl:block" />}
        <button className="btn">Lọc</button>
      </Form>
      <p className="no-print flex flex-wrap gap-2"><a href={`/andsat/admin/danh-sach/tai-ve?${qs({})}`} className="btn-soft">Tải về Excel</a><PrintButton className="btn-soft">In danh sách</PrintButton>{(f.q || f.khoa || f.lop || f.tt) && <Link href={`?muc=${tab}`} className="btn-soft">Bỏ lọc</Link>}</p>
      {!shown ? <p className="card">Không có ai khớp.</p> : (
        <div className="card overflow-x-auto">
          {tab === "hoc-sinh" && table(["Học sinh", "Lớp", "Phụ huynh", "Đi học", "Bài tập", "Học phí", "Đăng nhập"], p.students.slice(0, MAX).map((s) => (
            <tr key={s.id}>
              <td className={td}><Link href={`/andsat/teacher/students/${s.id}`} className="font-bold whitespace-nowrap underline">{s.name}</Link><span className="block text-mute">{s.username ?? s.email}{s.age !== null ? `, ${s.age} tuổi` : ""}</span>{s.status !== "active" && <span className="chip mt-1">{STATUS[s.status]}</span>}</td>
              <td className={td}>{s.classes.length ? s.classes.map((c) => <span key={c.id} className="block">{c.name}<span className="text-mute"> {courseVi(c.course)}</span></span>) : <span className="text-mute">Tự học</span>}</td>
              <td className={td}>{s.parentName || s.parentPhone || s.parentEmail ? <>{s.parentName}<span className="block text-mute">{s.parentPhone ? showPhone(s.parentPhone) : s.parentEmail}</span></> : <span className="text-mute">Chưa có</span>}</td>
              <td className={`${td} whitespace-nowrap`}>{attVi(s.attendance)}</td>
              <td className={`${td} whitespace-nowrap`}>{s.homework.set ? `${s.homework.done}/${s.homework.set} bài` : "Chưa giao"}{s.homework.avg !== null && <span className="block text-mute">đúng {s.homework.avg}%</span>}</td>
              <td className={`${td} whitespace-nowrap ${s.fees.overdue ? "font-bold text-rose-500" : ""}`}>{s.fees.owed ? `Còn ${vndVi(s.fees.owed)}` : s.fees.paid ? "Đã đóng" : "Chưa có"}</td>
              <td className={`${td} whitespace-nowrap`}>{seenVi(s.lastActive)}</td>
            </tr>)))}
          {tab === "phu-huynh" && table(["Phụ huynh", "Liên hệ", "Con", "Lớp"], p.parents.slice(0, MAX).map((x) => <tr key={x.name + x.email + x.phone}><td className={`${td} font-bold`}>{x.name || "Chưa có tên"}</td><td className={td}>{x.phone && <a href={`tel:${x.phone}`} className="block font-bold whitespace-nowrap underline">{showPhone(x.phone)}</a>}{x.email && <a href={`mailto:${x.email}`} className="underline">{x.email}</a>}</td><td className={td}>{x.children.map((c) => c.name).join(", ")}</td><td className={td}>{x.children.map((c) => (c.classes === "No class" ? "Tự học" : c.classes)).join(", ")}</td></tr>))}
          {tab === "giao-vien" && table(["Giáo viên", "Lớp", "Học sinh", "Buổi đã dạy", "Còn phải trả", "Đăng nhập"], p.teachers.slice(0, MAX).map((t) => <tr key={t.id}><td className={td}><b>{t.name}</b><span className="block text-mute">{t.email}</span></td><td className={td}>{t.classes.map((c) => c.name).join(", ") || <span className="text-mute">Chưa có lớp</span>}</td><td className={td}>{t.students}</td><td className={td}>{t.sessionsTaught}</td><td className={`${td} whitespace-nowrap`}>{vndVi(t.payDue)}</td><td className={`${td} whitespace-nowrap`}>{seenVi(t.lastActive)}</td></tr>))}
          {shown > MAX && <p className="pt-3 text-sm text-mute">Đang hiện {MAX} trong {shown} người. Tải về Excel để có đủ.</p>}
        </div>
      )}
    </>
  );
}
