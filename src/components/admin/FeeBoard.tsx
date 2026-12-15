"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { addFees, deleteFee, setFeeStatus } from "@/app/admin/fee-actions";
import { stateLabel, useBusy } from "@/lib/use-action";

export type Fee = { id: string; student_id: string; class_id: string | null; period: string; amount: number; status: "due" | "paid" | "waived"; paid_on: string | null; note: string | null; created_at: string };
type Person = { id: string; full_name: string; classIds: string[] };
type Cls = { id: string; name: string };

const vnd = (n: number) => `${n.toLocaleString("vi-VN")} đ`;
const TONE = { due: "bg-tang-400", paid: "bg-lime-300", waived: "bg-paper-2" } as const;

export default function FeeBoard({ fees, students, classes }: { fees: Fee[]; students: Person[]; classes: Cls[] }) {
  const router = useRouter();
  const [pending, start, done] = useBusy();
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const [form, setForm] = useState({ classId: "", studentIds: [] as string[], period: "", amount: "", status: "due", note: "" });
  const [show, setShow] = useState<"due" | "all">("due");
  const [q, setQ] = useState("");
  const name = useMemo(() => new Map(students.map((s) => [s.id, s.full_name])), [students]);
  const className = useMemo(() => new Map(classes.map((c) => [c.id, c.name])), [classes]);
  const pickable = form.classId ? students.filter((s) => s.classIds.includes(form.classId)) : students;

  const due = fees.filter((f) => f.status === "due");
  const month = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 7);
  const paidMonth = fees.filter((f) => f.status === "paid" && f.paid_on?.startsWith(month));
  const list = fees
    .filter((f) => (show === "due" ? f.status === "due" : true))
    .filter((f) => !q || `${name.get(f.student_id) ?? ""} ${f.period} ${f.note ?? ""}`.toLowerCase().includes(q.toLowerCase()));

  const act = (fn: () => Promise<{ ok?: string; error?: string }>) =>
    start(async () => {
      const r = await fn();
      setMsg(r);
      if (r.ok) router.refresh();
      return r;
    });

  return (
    <div className="space-y-6">
      <section className="grid gap-3 sm:grid-cols-3">
        <div className="card"><p className="text-xs font-bold text-mute">Still to pay</p><p className="font-display text-2xl font-bold">{vnd(due.reduce((a, f) => a + f.amount, 0))}</p><p className="text-sm text-mute">{due.length} record{due.length === 1 ? "" : "s"}</p></div>
        <div className="card"><p className="text-xs font-bold text-mute">Paid this month</p><p className="font-display text-2xl font-bold">{vnd(paidMonth.reduce((a, f) => a + f.amount, 0))}</p><p className="text-sm text-mute">{paidMonth.length} record{paidMonth.length === 1 ? "" : "s"}</p></div>
        <div className="card"><p className="text-xs font-bold text-mute">Students owing</p><p className="font-display text-2xl font-bold">{new Set(due.map((f) => f.student_id)).size}</p><p className="text-sm text-mute">of {students.length} active students</p></div>
      </section>

      <form
        className="card grid gap-3 sm:grid-cols-6"
        onSubmit={(e) => {
          e.preventDefault();
          act(async () => {
            const r = await addFees({ ...form, amount: Number(form.amount.replace(/[^\d]/g, "")) });
            if (r.ok) setForm({ ...form, studentIds: [], note: "" });
            return r;
          });
        }}
      >
        <h2 className="h2 text-2xl sm:col-span-6">Add a fee</h2>
        <label className="sm:col-span-2"><span className="label">Class (optional)</span>
          <select className="input" value={form.classId} onChange={(e) => setForm({ ...form, classId: e.target.value, studentIds: [] })}>
            <option value="">Any student</option>
            {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label className="sm:col-span-2"><span className="label">For (period)</span><input className="input" maxLength={40} required value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })} placeholder="e.g. January 2027" /></label>
        <label className="sm:col-span-2"><span className="label">Amount (đồng)</span><input className="input" inputMode="numeric" required value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="e.g. 1200000" /></label>
        <fieldset className="sm:col-span-6">
          <legend className="label">Students</legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {pickable.length > 1 && (
              <button type="button" className="btn-soft text-sm" onClick={() => setForm({ ...form, studentIds: form.studentIds.length === pickable.length ? [] : pickable.map((s) => s.id) })}>
                {form.studentIds.length === pickable.length ? "Clear" : `Pick all ${pickable.length}`}
              </button>
            )}
            {pickable.map((s) => {
              const on = form.studentIds.includes(s.id);
              return (
                <button key={s.id} type="button" aria-pressed={on} onClick={() => setForm({ ...form, studentIds: on ? form.studentIds.filter((x) => x !== s.id) : [...form.studentIds, s.id] })} className={`rounded-full border px-3 py-1 text-sm font-semibold ${on ? "border-ink bg-lime-300" : "border-line bg-white"}`}>
                  {s.full_name}
                </button>
              );
            })}
            {!pickable.length && <span className="text-sm text-mute">No active students{form.classId ? " in this class" : ""}.</span>}
          </div>
        </fieldset>
        <label className="sm:col-span-2"><span className="label">Status</span>
          <select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="due">Due</option><option value="paid">Paid today</option><option value="waived">Waived</option>
          </select>
        </label>
        <label className="sm:col-span-4"><span className="label">Note (optional)</span><input className="input" maxLength={300} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="e.g. paid in cash, sibling discount" /></label>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-6">
          <button className="btn btn-accent" disabled={pending}>{stateLabel(pending, done, "Add fee", "Saving…", "Saved")}</button>
          {msg.ok && <span className="text-sm font-semibold text-lime-700">{msg.ok}</span>}
          {msg.error && <span className="text-sm font-semibold text-rose-500">{msg.error}</span>}
        </div>
      </form>

      <section className="card space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="h2 mr-auto text-2xl">Records</h2>
          <input className="input max-w-56 py-1.5 text-sm" placeholder="Search name or period" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search fee records" />
          <div className="flex gap-1">
            {(["due", "all"] as const).map((k) => (
              <button key={k} type="button" aria-pressed={show === k} onClick={() => setShow(k)} className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${show === k ? "bg-ink text-paper" : "bg-paper"}`}>{k === "due" ? "Still to pay" : "All"}</button>
            ))}
          </div>
        </div>
        {!list.length ? (
          <p className="text-mute">{fees.length ? "Nothing here." : "No fee records yet. Add one above."}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-mute"><th className="py-2 pr-3">Student</th><th className="pr-3">For</th><th className="pr-3">Amount</th><th className="pr-3">Status</th><th className="pr-3">Note</th><th /></tr></thead>
              <tbody className="divide-y divide-line">
                {list.map((f) => (
                  <tr key={f.id}>
                    <td className="py-2 pr-3 font-semibold">{name.get(f.student_id) ?? "Former student"}{f.class_id && className.get(f.class_id) && <span className="block text-xs font-normal text-mute">{className.get(f.class_id)}</span>}</td>
                    <td className="pr-3">{f.period}</td>
                    <td className="pr-3 whitespace-nowrap">{vnd(f.amount)}</td>
                    <td className="pr-3"><span className={`badge ${TONE[f.status]}`}>{f.status}{f.paid_on ? ` ${f.paid_on.split("-").reverse().join("/")}` : ""}</span></td>
                    <td className="pr-3 text-mute">{f.note}</td>
                    <td className="py-2">
                      <div className="flex flex-wrap justify-end gap-2 whitespace-nowrap">
                        {f.status !== "paid" && <button type="button" className="font-bold text-lime-700 hover:underline" disabled={pending} onClick={() => act(() => setFeeStatus(f.id, "paid"))}>Mark paid</button>}
                        {f.status === "due" && <button type="button" className="font-bold text-ink-2 hover:underline" disabled={pending} onClick={() => act(() => setFeeStatus(f.id, "waived"))}>Waive</button>}
                        {f.status !== "due" && <button type="button" className="font-bold text-ink-2 hover:underline" disabled={pending} onClick={() => act(() => setFeeStatus(f.id, "due"))}>Back to due</button>}
                        <button type="button" className="font-bold text-rose-500 hover:underline" disabled={pending} onClick={() => confirm(`Remove this record (${name.get(f.student_id) ?? "student"}, ${f.period})?`) && act(() => deleteFee(f.id))}>Remove</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
