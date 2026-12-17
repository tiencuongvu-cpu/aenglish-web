"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { deletePayout, recordPayout } from "@/app/fees/actions";
import { dmy, periodLabel, teacherPay, vnd, vnToday, type Bill, type ClassPay, type Payment, type Payout } from "@/lib/fees";
import { useBusy } from "@/lib/use-action";

/**
 * Teacher pay: what each teacher has earned (their share of the fees received in their classes),
 * what the school has paid them, and what is still to pay. The admin records payments here; a teacher sees their own.
 */
export default function TeacherPayPanel({ bills, payments, classes, payouts, teachers, isAdmin }: { bills: Bill[]; payments: Payment[]; classes: Map<string, ClassPay>; payouts: Payout[]; teachers: Record<string, string>; isAdmin: boolean }) {
  const router = useRouter();
  const [busy, start] = useBusy();
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const rows = useMemo(() => teacherPay(bills, payments, classes, payouts).filter((r) => isAdmin || r.teacherId in teachers), [bills, payments, classes, payouts, isAdmin, teachers]);
  const owedAll = rows.reduce((a, r) => a + r.owed, 0);
  const noShare = [...classes.values()].every((c) => c.share == null);
  const today = vnToday();
  const run = (fn: () => Promise<{ ok?: string; error?: string }>) =>
    start(async () => {
      const r = await fn();
      setMsg(r);
      if (r.ok) router.refresh();
      return r;
    });

  return (
    <section className="card space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="h2 text-2xl">Teacher pay</h2>
        <p className="text-sm font-bold">Still to pay: {vnd(owedAll)}</p>
      </div>
      {noShare && <p className="rounded-xl bg-butter-100 p-3 text-sm">{isAdmin ? "No class has a teacher share yet. Set it in each class's Fees part (Teacher pay: % of fees received)." : "The admin has not set your share of the fees yet."}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-mute">
              {isAdmin && <th className="py-2 pr-3">Teacher</th>}
              <th className="py-2 pr-3">Month</th>
              <th className="pr-3">Fees received</th>
              <th className="pr-3">Earned</th>
              <th className="pr-3">Paid</th>
              <th className="pr-3">Still to pay</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={`${r.teacherId}${r.month}`}>
                {isAdmin && <td className="py-2 pr-3 font-semibold">{teachers[r.teacherId] ?? "Former teacher"}</td>}
                <td className="py-2 pr-3 whitespace-nowrap">{periodLabel(r.month)}</td>
                <td className="pr-3 whitespace-nowrap">{vnd(r.received)}</td>
                <td className="pr-3 whitespace-nowrap">{vnd(r.earned)}</td>
                <td className="pr-3 whitespace-nowrap text-lime-700">{r.paid ? vnd(r.paid) : "–"}</td>
                <td className={`pr-3 whitespace-nowrap ${r.owed ? "font-bold" : "text-mute"}`}>{r.owed ? vnd(r.owed) : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="py-3 text-mute">Nothing yet. Pay is worked out from fees received in classes with a teacher share.</p>}
      </div>

      {isAdmin && (
        <form
          className="grid gap-3 rounded-2xl border border-line p-4 sm:grid-cols-6"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const get = (k: string) => String(f.get(k) ?? "");
            run(() => recordPayout({ teacherId: get("teacher"), month: get("month"), amount: get("amount"), paidOn: get("paidOn"), method: get("method"), note: get("note") }));
          }}
        >
          <p className="font-bold sm:col-span-6">Record pay given to a teacher</p>
          <label className="sm:col-span-2"><span className="label">Teacher</span>
            <select name="teacher" className="input" required>{Object.entries(teachers).map(([id, n]) => <option key={id} value={id}>{n}</option>)}</select>
          </label>
          <label><span className="label">For month</span><input name="month" type="month" className="input" required defaultValue={today.slice(0, 7)} /></label>
          <label><span className="label">Amount (đồng)</span><input name="amount" inputMode="numeric" className="input" required placeholder="e.g. 3000000" /></label>
          <label><span className="label">Paid on</span><input name="paidOn" type="date" className="input" required defaultValue={today} /></label>
          <label><span className="label">How</span>
            <select name="method" className="input" defaultValue="bank"><option value="bank">Bank transfer</option><option value="cash">Cash</option><option value="other">Other</option></select>
          </label>
          <label className="sm:col-span-5"><span className="label">Note</span><input name="note" maxLength={300} className="input" placeholder="optional" /></label>
          <div className="flex items-end"><button className="btn btn-accent" disabled={busy}>{busy ? "Saving…" : "Record pay"}</button></div>
        </form>
      )}
      {msg.ok || msg.error ? <p className={`text-sm font-semibold ${msg.error ? "text-rose-500" : "text-lime-700"}`} role="status">{msg.error ?? msg.ok}</p> : null}

      {payouts.length > 0 && (
        <details className="text-sm">
          <summary className="cursor-pointer font-bold">Pay records ({payouts.length})</summary>
          <ul className="mt-2 divide-y divide-line">
            {payouts.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center gap-2 py-2">
                <span className="mr-auto">{isAdmin ? `${teachers[p.teacher_id] ?? "Former teacher"} · ` : ""}{periodLabel(p.month)} · {vnd(p.amount)} · paid {dmy(p.paid_on)} ({p.method}){p.note ? ` · ${p.note}` : ""}</span>
                {isAdmin && <button type="button" className="text-sm font-bold text-rose-500 hover:underline" disabled={busy} onClick={() => confirm("Remove this pay record?") && run(() => deletePayout(p.id))}>Remove</button>}
              </li>
            ))}
          </ul>
        </details>
      )}
      <p className="text-xs text-mute">A record book only: no money moves on the site. Each class&apos;s teacher share goes to its first lead teacher, unless the admin splits it between the class&apos;s teachers on the Classes page.</p>
    </section>
  );
}
