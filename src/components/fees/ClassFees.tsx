"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { createBills, setClassPlan, setDiscount, setTeacherShare } from "@/app/fees/actions";
import BillList from "@/components/fees/BillList";
import ReminderBox from "@/components/fees/ReminderBox";
import { addToTotals, billState, CYCLE_LABEL, dmy, discountText, emptyTotals, nextPeriod, owed, STATE_LABEL, STATE_TONE, vnd, vnToday, type Bill, type BillState, type Discount, type FeeCycle, type Payment } from "@/lib/fees";
import { stateLabel, useBusy } from "@/lib/use-action";

type Student = { id: string; name: string; email: string | null };
type Plan = { amount: number | null; cycle: FeeCycle | null; dueDay: number | null; earlyPercent?: number | null; earlyUntil?: string | null; teacherShare?: number | null };
type Res = { ok?: string; error?: string };

/** One-tap fee amounts: the course prices from Admin > Prices and offers (passed in by the page). */
export type FeePreset = { label: string; amount: number; earlyPercent: number; earlyUntil: string };

const WORST: BillState[] = ["overdue", "partial", "due", "paid", "waived"];

/** The Fees part of a class page: fee plan, discounts, bills for each student, payments and AI reminder drafts. */
export default function ClassFees({ classId, plan, students, bills, payments, discounts, manage, isAdmin, presets = [] }: { classId: string; plan: Plan; students: Student[]; bills: Bill[]; payments: Payment[]; discounts: Discount[]; manage: boolean; isAdmin: boolean; presets?: FeePreset[] }) {
  const router = useRouter();
  const [pending, start, done] = useBusy();
  const [msg, setMsg] = useState<Res & { where?: string }>({});
  const [editPlan, setEditPlan] = useState(plan.amount == null);
  const [panel, setPanel] = useState<{ id: string; kind: "bills" | "remind" | "discount" } | null>(null);
  const today = vnToday();
  const suggestion = nextPeriod(plan.cycle, plan.dueDay, today);
  const [bill, setBill] = useState({ period: suggestion.period, due: suggestion.due < today ? today : suggestion.due, amount: "", note: "" });

  const totals = useMemo(() => bills.reduce((t, b) => addToTotals(t, b, payments, today), emptyTotals()), [bills, payments, today]);
  const disc = useMemo(() => new Map(discounts.map((d) => [d.student_id, d])), [discounts]);
  const names = useMemo(() => Object.fromEntries(students.map((s) => [s.id, s.name])), [students]);

  const act = (where: string, fn: () => Promise<Res>, after?: () => void) =>
    start(async () => {
      const r = await fn();
      setMsg({ ...r, where });
      if (r.ok) {
        after?.();
        router.refresh();
      }
      return r;
    });
  const Note = ({ where }: { where: string }) => (msg.where === where && (msg.ok || msg.error) ? <p className={`text-sm font-semibold ${msg.ok ? "text-lime-700" : "text-rose-500"}`} role="status">{msg.ok ?? msg.error}</p> : null);

  return (
    <div className="space-y-5" data-class-fees>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ["Billed", vnd(totals.billed), `${totals.bills} bill${totals.bills === 1 ? "" : "s"}`, "bg-sky-100"],
          ["Received", vnd(totals.received), totals.billed ? `${Math.round((totals.received / totals.billed) * 100)}% of billed` : "–", "bg-lime-100"],
          ["Still to pay", vnd(totals.owed), `${totals.owingStudents.size} student${totals.owingStudents.size === 1 ? "" : "s"}`, "bg-butter-100"],
          ["Overdue", vnd(totals.overdue), `${totals.overdueBills} bill${totals.overdueBills === 1 ? "" : "s"}`, totals.overdue ? "bg-rose-100" : "bg-paper-2"],
        ].map(([k, v, s, bg]) => (
          <div key={k} className={`rounded-2xl border border-line p-4 ${bg}`}>
            <p className="text-xs font-bold text-mute">{k}</p>
            <p className="font-display text-xl font-bold">{v}</p>
            <p className="text-xs text-mute">{s}</p>
          </div>
        ))}
      </div>

      {/* Fee plan */}
      <div className="rounded-2xl border border-line p-4">
        {!editPlan ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className="mr-auto">
              <b>Fee plan:</b> {plan.amount != null ? `${vnd(plan.amount)} ${CYCLE_LABEL[plan.cycle ?? "month"]}, due on day ${plan.dueDay ?? 5} of the month` : "not set"}
              {plan.amount != null && plan.earlyPercent ? <><br /><b>Early-bird:</b> {plan.earlyPercent}% off ({vnd(Math.round((plan.amount * plan.earlyPercent) / 100))}) for students who join by {dmy(plan.earlyUntil)}</> : null}
              {plan.teacherShare != null && (isAdmin || manage) ? <><br /><b>Teacher pay:</b> {plan.teacherShare}% of the fees received</> : null}
            </p>
            {manage && <button type="button" className="btn-soft text-sm" onClick={() => setEditPlan(true)}>Change plan</button>}
          </div>
        ) : manage ? (
          <form
            className="grid gap-3 sm:grid-cols-4"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              act("plan", () => setClassPlan(classId, { amount: String(f.get("amount") ?? ""), cycle: String(f.get("cycle") ?? "month"), dueDay: String(f.get("dueDay") ?? "5"), earlyPercent: String(f.get("earlyPercent") ?? ""), earlyUntil: String(f.get("earlyUntil") ?? "") }), () => setEditPlan(false));
            }}
          >
            <p className="font-bold sm:col-span-4">Fee plan for this class</p>
            <div className="flex flex-wrap gap-2 sm:col-span-4">
              {presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  className="btn-soft text-sm"
                  onClick={(e) => {
                    const form = e.currentTarget.form!;
                    (form.elements.namedItem("amount") as HTMLInputElement).value = String(p.amount);
                    (form.elements.namedItem("cycle") as HTMLSelectElement).value = "course";
                    (form.elements.namedItem("earlyPercent") as HTMLInputElement).value = p.earlyPercent ? String(p.earlyPercent) : "";
                    (form.elements.namedItem("earlyUntil") as HTMLInputElement).value = p.earlyPercent ? p.earlyUntil : "";
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <label><span className="label">Fee (đồng)</span><input name="amount" className="input" inputMode="numeric" defaultValue={plan.amount ?? ""} placeholder="e.g. 1200000" /></label>
            <label><span className="label">How often</span>
              <select name="cycle" className="input" defaultValue={plan.cycle ?? "month"}><option value="month">Every month</option><option value="term">Every term</option><option value="course">Once per course</option></select>
            </label>
            <label><span className="label">Due on day</span><input name="dueDay" type="number" min={1} max={28} className="input" defaultValue={plan.dueDay ?? 5} /></label>
            <div className="flex items-end gap-2">
              <button className="btn btn-accent" disabled={pending}>Save plan</button>
              {plan.amount != null && <button type="button" className="btn-ghost text-sm" onClick={() => setEditPlan(false)}>Cancel</button>}
            </div>
            <label><span className="label">Early-bird % off</span><input name="earlyPercent" type="number" min={0} max={100} className="input" defaultValue={plan.earlyPercent ?? ""} placeholder="e.g. 30" /></label>
            <label><span className="label">For students who join by</span><input name="earlyUntil" type="date" className="input" defaultValue={plan.earlyUntil ?? ""} /></label>
            <p className="text-xs text-mute sm:col-span-4">The early-bird discount is taken off new bills for students who joined the class on or before that day. Aenglish points can take up to 20% more off, worked out on the full price.</p>
            <p className="text-xs text-mute sm:col-span-4">The plan fills in new bills. Changing it does not change bills that already exist. Leave the fee empty to clear the plan.</p>
          </form>
        ) : (
          <p><b>Fee plan:</b> not set yet. The class&apos;s main teacher or the admin sets it.</p>
        )}
        <Note where="plan" />
        {isAdmin && (
          <form
            className="mt-3 flex flex-wrap items-end gap-2 border-t border-line pt-3"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              act("share", () => setTeacherShare(classId, String(f.get("share") ?? "")));
            }}
          >
            <label><span className="label">Teacher pay: % of fees received</span><input name="share" type="number" min={0} max={100} className="input w-28" defaultValue={plan.teacherShare ?? ""} placeholder="e.g. 40" /></label>
            <button className="btn-soft text-sm" disabled={pending}>Save teacher pay</button>
            <p className="basis-full text-xs text-mute">Only you (the admin) can change this. The class&apos;s main teacher sees what they have earned on their Fees page.</p>
            <Note where="share" />
          </form>
        )}
      </div>

      {/* Create bills */}
      {manage && (
        <form
          className="grid gap-3 rounded-2xl border border-line p-4 sm:grid-cols-5"
          onSubmit={(e) => {
            e.preventDefault();
            act("create", () => createBills(classId, { ...bill, studentIds: [] }));
          }}
        >
          <p className="font-bold sm:col-span-5">Create bills for the whole class</p>
          <label><span className="label">For</span><input className="input" maxLength={40} required value={bill.period} onChange={(e) => setBill({ ...bill, period: e.target.value })} /></label>
          <label><span className="label">Due date</span><input type="date" className="input" required value={bill.due} onChange={(e) => setBill({ ...bill, due: e.target.value })} /></label>
          <label><span className="label">Amount (đồng)</span><input className="input" inputMode="numeric" value={bill.amount} onChange={(e) => setBill({ ...bill, amount: e.target.value })} placeholder={plan.amount != null ? `plan: ${plan.amount}` : "e.g. 1200000"} /></label>
          <label><span className="label">Note</span><input className="input" maxLength={300} value={bill.note} onChange={(e) => setBill({ ...bill, note: e.target.value })} placeholder="optional" /></label>
          <div className="flex items-end"><button className="btn btn-accent w-full" disabled={pending || !students.length}>{stateLabel(pending, done, `Create for ${students.length} student${students.length === 1 ? "" : "s"}`, "Creating…", "Created")}</button></div>
          <p className="text-xs text-mute sm:col-span-5">Each student&apos;s discount is taken off. Students who already have a bill with the same name are skipped, so pressing twice is safe.</p>
          <div className="sm:col-span-5"><Note where="create" /></div>
        </form>
      )}

      {/* Students */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-mute"><th className="py-2 pr-3">Student</th><th className="pr-3">Discount</th><th className="pr-3">Still to pay</th><th className="pr-3">Next due</th><th className="pr-3">Status</th><th /></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {students.map((s) => {
              const mine = bills.filter((b) => b.student_id === s.id).sort((a, b) => (b.due_date ?? b.created_at).localeCompare(a.due_date ?? a.created_at));
              const states = mine.map((b) => billState(b, payments, today));
              const worst = WORST.find((w) => states.includes(w));
              const left = mine.reduce((a, b) => a + owed(b, payments), 0);
              const nextDue = mine.filter((b) => owed(b, payments) > 0 && b.due_date).map((b) => b.due_date!).sort()[0];
              const d = disc.get(s.id);
              const isOpen = panel?.id === s.id;
              return (
                <tr key={s.id} className="align-top">
                  <td className="py-2 pr-3 font-semibold" colSpan={isOpen ? 6 : 1}>
                    {s.name}
                    {isOpen && (
                      <div className="mt-2 font-normal">
                        {panel.kind === "bills" && <BillList bills={mine} payments={payments} names={names} showStudent={false} isAdmin={isAdmin} empty="No bills for this student yet." />}
                        {panel.kind === "remind" && <ReminderBox studentId={s.id} studentName={s.name} email={s.email} classId={classId} onClose={() => setPanel(null)} />}
                        {panel.kind === "discount" && (
                          <form
                            className="grid gap-2 rounded-2xl bg-paper-2 p-3 sm:grid-cols-4"
                            onSubmit={(e) => {
                              e.preventDefault();
                              const f = new FormData(e.currentTarget);
                              act(`disc-${s.id}`, () => setDiscount(classId, s.id, { kind: String(f.get("kind")), value: String(f.get("value") ?? ""), reason: String(f.get("reason") ?? "") }), () => setPanel(null));
                            }}
                          >
                            <label><span className="label">Type</span><select name="kind" className="input" defaultValue={d?.kind ?? "percent"}><option value="percent">Percent off</option><option value="amount">Amount off (đồng)</option></select></label>
                            <label><span className="label">Value</span><input name="value" className="input" inputMode="numeric" defaultValue={d?.value ?? ""} placeholder="0 = no discount" /></label>
                            <label><span className="label">Reason</span><input name="reason" className="input" maxLength={200} defaultValue={d?.reason ?? ""} placeholder="e.g. sibling" /></label>
                            <div className="flex items-end"><button className="btn w-full" disabled={pending}>Save discount</button></div>
                          </form>
                        )}
                        <Note where={`disc-${s.id}`} />
                        <button type="button" className="mt-2 text-sm font-bold text-mute hover:underline" onClick={() => setPanel(null)}>Close</button>
                      </div>
                    )}
                  </td>
                  {!isOpen && (
                    <>
                      <td className="pr-3 py-2">{discountText(d) || <span className="text-mute">–</span>}{d?.reason && <span className="block text-xs text-mute">{d.reason}</span>}</td>
                      <td className="pr-3 py-2 whitespace-nowrap font-semibold">{left ? vnd(left) : <span className="font-normal text-mute">–</span>}</td>
                      <td className="pr-3 py-2 whitespace-nowrap">{nextDue ? nextDue.split("-").reverse().join("/") : <span className="text-mute">–</span>}</td>
                      <td className="pr-3 py-2">{worst ? <span className={`badge ${STATE_TONE[worst]}`}>{STATE_LABEL[worst]}</span> : <span className="text-mute">no bills</span>}</td>
                      <td className="py-2">
                        <div className="flex flex-wrap justify-end gap-3 whitespace-nowrap font-bold">
                          <button type="button" className="text-brand-600 hover:underline" onClick={() => setPanel({ id: s.id, kind: "bills" })}>Bills ({mine.length})</button>
                          {manage && left > 0 && <button type="button" className="text-tang-600 hover:underline" onClick={() => setPanel({ id: s.id, kind: "remind" })}>Remind</button>}
                          {manage && <button type="button" className="text-ink-2 hover:underline" onClick={() => setPanel({ id: s.id, kind: "discount" })}>Discount</button>}
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              );
            })}
            {!students.length && <tr><td colSpan={6} className="py-3 text-mute">No students in this class yet.</td></tr>}
          </tbody>
        </table>
      </div>
      {!manage && <p className="text-xs text-mute">You can see the fees for this class. Recording payments and sending reminders are done by the class&apos;s main teacher or the admin.</p>}
    </div>
  );
}
