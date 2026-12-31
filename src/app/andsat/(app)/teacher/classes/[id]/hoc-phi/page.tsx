import Link from "next/link";
import { notFound } from "next/navigation";
import { makeBills, payBill, reminded, saveDiscount, savePlan, undoPayment, waiveBill } from "@/app/andsat/ops";
import Act from "@/components/andsat/Act";
import ClassFrame, { loadClass } from "@/components/andsat/ClassFrame";
import Copy from "@/components/andsat/Copy";
import VForm from "@/components/andsat/VForm";
import { membersOf, today } from "@/lib/andsat/data";
import { billState, dmy, owed, received, templateReminder, vndVi, type Bill } from "@/lib/fees";
import { loadFees } from "@/lib/fees-data";
import { FEE_VI, TONE } from "@/lib/andsat/fees";

export const metadata = { title: "Học phí của lớp" };

export default async function ClassFees({ params }: { params: Promise<{ id: string }> }) {
  const c = await loadClass((await params).id);
  if (!c.manage) notFound();
  const { supabase, cls, admin } = c;
  const [students, fee] = await Promise.all([membersOf(supabase, [cls.id]), loadFees(supabase, { classIds: [cls.id] })]);
  const { bills, payments, discounts } = fee;
  const day = today(), [y, m] = day.split("-").map(Number);
  const names = new Map(students.map((s) => [s.id, s.full_name]));
  const gone = [...new Set(bills.map((b) => b.student_id))].filter((x) => !names.has(x));
  const people = [...students, ...gone.map((id) => ({ id, full_name: "Học sinh đã rời lớp" }))];
  const sum = (f: (b: Bill) => number) => vndVi(bills.reduce((a, b) => a + f(b), 0));
  const plan = cls.fee_amount ?? null;
  return (
    <ClassFrame c={c} tab="hoc-phi">
      <dl className="grid gap-3 sm:grid-cols-3">
        {[["Đã thu", sum((b) => received(b, payments))], ["Còn phải thu", sum((b) => owed(b, payments))], ["Trong đó quá hạn", sum((b) => (billState(b, payments) === "overdue" ? owed(b, payments) : 0))]].map(([l, v]) => <div key={l} className="card p-4"><dt className="text-sm text-mute">{l}</dt><dd className="mt-1 font-display text-2xl font-bold">{v}</dd></div>)}
      </dl>
      <section className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="h2 text-2xl">Học phí của lớp</h2>
          <VForm action={savePlan.bind(null, cls.id)} label="Lưu học phí" className="card mt-4 grid grid-cols-2 gap-4" reset={false}>
            <label><span className="label">Số tiền (đồng)</span><input name="amount" inputMode="numeric" className="input" defaultValue={plan ?? ""} placeholder="3000000" /></label>
            <label><span className="label">Thu theo</span><select name="cycle" className="input" defaultValue={cls.fee_cycle ?? "course"}><option value="course">Cả khóa</option><option value="term">Học kỳ</option><option value="month">Tháng</option></select></label>
            <label><span className="label">Hạn đóng, ngày</span><input name="dueDay" type="number" min={1} max={28} className="input" defaultValue={cls.fee_due_day ?? 5} /></label>
            <label><span className="label">Giảm đăng ký sớm (%)</span><input name="earlyPercent" type="number" min={0} max={100} className="input" defaultValue={cls.fee_early_percent ?? 0} /></label>
            <label className="col-span-2"><span className="label">Ngày cuối được giảm</span><input name="earlyUntil" type="date" className="input" defaultValue={cls.fee_early_until ?? ""} /></label>
          </VForm>
        </div>
        <div>
          <h2 className="h2 text-2xl">Tạo khoản thu cho cả lớp</h2>
          <VForm action={makeBills.bind(null, cls.id)} label="Tạo khoản thu" busyLabel="Đang tạo…" className="card mt-4 grid grid-cols-2 gap-4" reset={false}>
            <label className="col-span-2"><span className="label">Tên khoản thu</span><input name="period" className="input" maxLength={40} required defaultValue={cls.fee_cycle === "month" ? `Tháng ${m}/${y}` : cls.fee_cycle === "term" ? `Học kỳ từ tháng ${m}/${y}` : "Học phí cả khóa"} /></label>
            <label><span className="label">Hạn đóng</span><input name="due" type="date" className="input" required defaultValue={day} /></label>
            <label><span className="label">Số tiền khác (nếu có)</span><input name="amount" inputMode="numeric" className="input" placeholder={plan ? vndVi(plan) : ""} /></label>
          </VForm>
          <p className="mt-3 text-sm text-mute">Mức giảm riêng của từng em và giảm đăng ký sớm được trừ sẵn. ADSAT chỉ ghi sổ, không giữ tiền.</p>
        </div>
      </section>
      <section>
        <h2 className="h2 text-2xl">Từng học sinh</h2>
        {people.length ? (
          <ul className="mt-4 space-y-4">
            {people.map((s) => {
              const mine = bills.filter((b) => b.student_id === s.id), open = mine.filter((b) => owed(b, payments) > 0), d = discounts.find((x) => x.student_id === s.id);
              const text = open.length ? templateReminder({ lang: "both", student: s.full_name, school: "ADSAT", items: open.map((b) => ({ period: b.period, owed: owed(b, payments), due: b.due_date ?? null })), overdue: open.some((b) => billState(b, payments) === "overdue") }) : "";
              return (
                <li key={s.id} className="card">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-bold"><Link href={`/andsat/teacher/students/${s.id}`} className="hover:underline">{s.full_name}</Link></h3>
                    <p className="text-sm">{d ? <span className="badge mr-2 bg-lilac-100">Giảm {d.kind === "percent" ? `${d.value}%` : vndVi(d.value)}</span> : null}{open.length ? <>Còn <b>{vndVi(open.reduce((a, b) => a + owed(b, payments), 0))}</b></> : mine.length ? "Đã đóng đủ" : "Chưa có khoản thu"}</p>
                  </div>
                  {mine.length > 0 && (
                    <ul className="mt-3 divide-y divide-line border-t border-line">
                      {mine.map((b) => {
                        const st = billState(b, payments), left = owed(b, payments), pays = payments.filter((p) => p.fee_id === b.id);
                        return (
                          <li key={b.id} className="py-3 text-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2"><span><b>{b.period}</b>: {vndVi(b.amount)}{b.discount ? <span className="text-mute"> (đã giảm {vndVi(b.discount)})</span> : null}{b.due_date ? <span className="text-mute">, hạn {dmy(b.due_date)}</span> : null}{b.reminded_at ? <span className="text-mute">, nhắc ngày {dmy(b.reminded_at)}</span> : null}</span><span className={`badge ${TONE[st]}`}>{FEE_VI[st]}</span></div>
                            {pays.map((p) => <p key={p.id} className="mt-1 text-mute">Đã đóng {vndVi(p.amount)} ngày {dmy(p.paid_on)}{p.note ? `, ${p.note}` : ""} {admin && <Act action={undoPayment.bind(null, p.id)} label="Xóa" ask="Xóa lần đóng tiền này?" yes="Xóa" className="font-semibold underline" />}</p>)}
                            {left > 0 && (
                              <details className="mt-2"><summary className="cursor-pointer font-bold">Ghi nhận đóng tiền</summary>
                                <VForm action={payBill.bind(null, b.id)} label="Ghi nhận" className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                                  <label><span className="label">Số tiền</span><input name="amount" inputMode="numeric" className="input" placeholder={String(left)} /></label>
                                  <label><span className="label">Ngày</span><input name="paidOn" type="date" className="input" defaultValue={day} /></label>
                                  <label><span className="label">Cách đóng</span><select name="method" className="input" defaultValue="bank"><option value="bank">Chuyển khoản</option><option value="cash">Tiền mặt</option><option value="other">Khác</option></select></label>
                                  <label><span className="label">Ghi chú</span><input name="note" className="input" maxLength={300} /></label>
                                </VForm>
                                <p className="mt-2"><Act action={waiveBill.bind(null, b.id, "waived")} label="Miễn khoản này" ask="Miễn, không thu khoản này?" yes="Miễn" className="font-semibold underline" /></p>
                              </details>
                            )}
                            {b.status === "waived" && b.amount > 0 && <p className="mt-1"><Act action={waiveBill.bind(null, b.id, "due")} label="Mở lại khoản này" className="font-semibold underline" /></p>}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                    {text && <details><summary className="cursor-pointer font-bold">Lời nhắc học phí</summary><p className="mt-3 max-w-2xl rounded-2xl bg-paper-2 p-4 whitespace-pre-line">{text}</p><p className="mt-2 flex flex-wrap gap-2"><Copy text={text} label="Chép để gửi Zalo" /><Act action={reminded.bind(null, open.map((b) => b.id))} label="Đã gửi, ghi ngày nhắc" /></p></details>}
                    {names.has(s.id) && <details><summary className="cursor-pointer font-bold">Giảm học phí riêng</summary>
                      <VForm action={saveDiscount.bind(null, cls.id, s.id)} label="Lưu mức giảm" className="mt-3 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3" reset={false}>
                        <label><span className="label">Mức giảm</span><input name="value" inputMode="numeric" className="input" defaultValue={d?.value ?? ""} placeholder="0 là bỏ giảm" /></label>
                        <label><span className="label">Tính theo</span><select name="kind" className="input" defaultValue={d?.kind ?? "percent"}><option value="percent">Phần trăm</option><option value="amount">Số tiền</option></select></label>
                        <label className="col-span-2 sm:col-span-1"><span className="label">Lý do</span><input name="reason" className="input" maxLength={200} defaultValue={d?.reason ?? ""} /></label>
                      </VForm></details>}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : <p className="mt-3">Lớp chưa có học sinh.</p>}
      </section>
    </ClassFrame>
  );
}
