import Link from "next/link";
import { payTeacher } from "@/app/andsat/ops";
import VForm from "@/components/andsat/VForm";
import { dsatClasses, today } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";
import { billState, dmy, lastMonths, owed, received, receivedInMonth, teacherPay, vndVi, type ClassPay, type Payout } from "@/lib/fees";
import { loadFees, loadPaySplits } from "@/lib/fees-data";

export const metadata = { title: "Học phí, doanh thu" };
const th = "py-2 pr-4 font-semibold", td = "py-2.5 pr-4 whitespace-nowrap";

export default async function Fees() {
  const { supabase } = await requireAdsat("admin");
  const classes = await dsatClasses(supabase), ids = classes.map((c) => c.id);
  const [{ bills, payments }, splits, { data: raw }, { data: pays }, { data: people }] = await Promise.all([
    loadFees(supabase, { classIds: ids }),
    loadPaySplits(supabase, ids),
    ids.length ? supabase.from("classes").select("id, teacher_id, teacher_share, fee_amount, fee_cycle").in("id", ids) : Promise.resolve({ data: [] }),
    supabase.from("teacher_payouts").select("id, teacher_id, month, amount, paid_on, method, note"),
    supabase.from("profiles").select("id, full_name, role").in("role", ["teacher", "admin"]),
  ]);
  const who = new Map((people ?? []).map((p) => [p.id as string, p.full_name as string]));
  const sids = [...new Set(bills.map((b) => b.student_id))];
  const { data: st } = sids.length ? await supabase.from("profiles").select("id, full_name").in("id", sids) : { data: [] };
  const names = new Map((st ?? []).map((p) => [p.id as string, p.full_name as string])), cls = new Map(classes.map((c) => [c.id, c]));
  const info = new Map((raw ?? []).map((c) => [c.id as string, c]));
  const pay = new Map<string, ClassPay>((raw ?? []).map((c) => [c.id as string, { teacherId: c.teacher_id as string | null, share: c.teacher_share as number | null, split: splits.get(c.id as string) }]));
  const earned = teacherPay(bills, payments, pay, []).filter((r) => r.earned > 0);
  const paid = (pays ?? []) as Payout[];
  const months = lastMonths(6), rev = months.map((m) => receivedInMonth(bills, payments, m)), top = Math.max(1, ...rev);
  const late = bills.filter((b) => billState(b, payments) === "overdue").sort((a, b) => (a.due_date ?? "").localeCompare(b.due_date ?? ""));
  const total = (f: (b: (typeof bills)[number]) => number, L = bills) => L.reduce((a, b) => a + f(b), 0);
  const tiles: [string, number][] = [["Thu tháng này", rev.at(-1)!], ["Đã thu từ đầu", total((b) => received(b, payments))], ["Còn phải thu", total((b) => owed(b, payments))], ["Quá hạn", total((b) => owed(b, payments), late)]];
  return (
    <>
      <div><h1 className="h1">Học phí, doanh thu</h1><p className="mt-2 text-mute">Chỉ tính các lớp ADSAT. Đây là sổ ghi, tiền không đi qua trang.</p></div>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">{tiles.map(([l, v]) => <div key={l} className="card p-4"><dt className="text-sm text-mute">{l}</dt><dd className={`mt-1 font-display text-xl font-bold sm:text-2xl ${l === "Quá hạn" && v ? "text-rose-500" : ""}`}>{vndVi(v)}</dd></div>)}</dl>
      <section><h2 className="h2 text-2xl">Thu theo tháng</h2><ol className="card mt-4 space-y-2">{months.map((m, i) => <li key={m} className="grid grid-cols-[64px_1fr_110px] items-center gap-3 text-sm"><span>{Number(m.slice(5))}/{m.slice(0, 4)}</span><span className="h-3 rounded-full bg-paper-2"><span className="block h-full rounded-full bg-brand-500" style={{ width: `${(rev[i] / top) * 100}%` }} /></span><b className="text-right">{vndVi(rev[i])}</b></li>)}</ol></section>
      <section>
        <h2 className="h2 text-2xl">Từng lớp</h2>
        {classes.length ? <div className="card mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="text-mute"><th className={th}>Lớp</th><th className={th}>Học phí</th><th className={th}>Đã thu</th><th className={th}>Còn</th><th className={th}></th></tr></thead><tbody className="divide-y divide-line">{classes.map((c) => { const mine = bills.filter((b) => b.class_id === c.id), fee = info.get(c.id)?.fee_amount as number | null; return <tr key={c.id}><td className="py-2.5 pr-4 font-bold">{c.name}</td><td className={td}>{fee ? vndVi(fee) : "Chưa đặt"}</td><td className={td}>{vndVi(total((b) => received(b, payments), mine))}</td><td className={td}>{vndVi(total((b) => owed(b, payments), mine))}</td><td className={td}><Link href={`/andsat/teacher/classes/${c.id}/hoc-phi`} className="font-bold text-brand-700 underline">Mở sổ học phí</Link></td></tr>; })}</tbody></table></div> : <p className="mt-3">Chưa có lớp ADSAT nào.</p>}
      </section>
      {late.length > 0 && <section><h2 className="h2 text-2xl">Quá hạn</h2><ul className="card mt-4 divide-y divide-line">{late.slice(0, 50).map((b) => <li key={b.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5"><span><b>{names.get(b.student_id) ?? "Học sinh"}</b>, {cls.get(b.class_id ?? "")?.name}. {b.period}, hạn {dmy(b.due_date)}</span><span className="flex items-center gap-3"><b>{vndVi(owed(b, payments))}</b><Link href={`/andsat/teacher/classes/${b.class_id}/hoc-phi`} className="btn-soft">Nhắc hoặc ghi nhận</Link></span></li>)}</ul></section>}
      <section>
        <h2 className="h2 text-2xl">Trả giáo viên</h2>
        {earned.length ? (
          <div className="card mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="text-mute">{["Giáo viên", "Tháng", "Học phí thu được", "Phần giáo viên"].map((x) => <th key={x} className={th}>{x}</th>)}</tr></thead><tbody className="divide-y divide-line">{earned.map((r) => <tr key={r.teacherId + r.month}><td className={`${td} font-bold`}>{who.get(r.teacherId)}</td><td className={td}>{Number(r.month.slice(5))}/{r.month.slice(0, 4)}</td><td className={td}>{vndVi(r.received)}</td><td className={td}><b>{vndVi(r.earned)}</b></td></tr>)}</tbody></table></div>
        ) : <p className="mt-3">Chưa có phần nào. Đặt phần trăm trả giáo viên trong Cài đặt lớp, rồi phần này tự tính theo tiền đã thu.</p>}
        {paid.length > 0 && <><h3 className="mt-6 text-lg font-bold">Đã trả</h3><p className="text-sm text-mute">Sổ trả giáo viên dùng chung cho mọi lớp của trung tâm.</p><ul className="card mt-3 divide-y divide-line text-sm">{paid.sort((a, b) => b.paid_on.localeCompare(a.paid_on)).slice(0, 20).map((p) => <li key={p.id} className="flex flex-wrap justify-between gap-3 py-2"><span><b>{who.get(p.teacher_id)}</b>, tháng {Number(p.month.slice(5))}/{p.month.slice(0, 4)}{p.note ? `, ${p.note}` : ""}</span><span>{vndVi(p.amount)}, ngày {dmy(p.paid_on)}</span></li>)}</ul></>}
        <details className="card mt-4"><summary className="cursor-pointer font-bold">Ghi một lần trả giáo viên</summary>
          <VForm action={payTeacher} label="Ghi lại" className="mt-4 grid gap-4 sm:grid-cols-3">
            <label><span className="label">Giáo viên</span><select name="teacherId" className="input">{(people ?? []).map((p) => <option key={p.id} value={p.id}>{p.full_name}</option>)}</select></label>
            <label><span className="label">Cho tháng</span><input name="month" type="month" className="input" required defaultValue={today().slice(0, 7)} /></label>
            <label><span className="label">Số tiền</span><input name="amount" inputMode="numeric" className="input" required /></label>
            <label><span className="label">Ngày trả</span><input name="paidOn" type="date" className="input" required defaultValue={today()} /></label>
            <label><span className="label">Cách trả</span><select name="method" className="input"><option value="bank">Chuyển khoản</option><option value="cash">Tiền mặt</option><option value="other">Khác</option></select></label>
            <label><span className="label">Ghi chú</span><input name="note" className="input" maxLength={300} /></label>
          </VForm>
        </details>
      </section>
    </>
  );
}
