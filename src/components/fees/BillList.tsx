"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { deletePayment, editBill, recordPayment, setBillStatus } from "@/app/fees/actions";
import { billState, dmy, owed, received, STATE_LABEL, STATE_TONE, vnd, vnToday, type Bill, type Payment } from "@/lib/fees";
import { stateLabel, useBusy } from "@/lib/use-action";

type Res = { ok?: string; error?: string };
const METHOD = { cash: "cash", bank: "bank transfer", other: "other" } as const;

/** A list of bills with their payments and the actions staff need: record a payment, edit, waive. */
export default function BillList({
  bills,
  payments,
  names,
  classNames = {},
  showStudent = true,
  isAdmin = false,
  empty = "No bills here.",
}: {
  bills: Bill[];
  payments: Payment[];
  names: Record<string, string>;
  classNames?: Record<string, string>;
  showStudent?: boolean;
  isAdmin?: boolean;
  empty?: string;
}) {
  const router = useRouter();
  const [pending, start, done] = useBusy();
  const [open, setOpen] = useState<{ id: string; mode: "pay" | "edit" | "history" } | null>(null);
  const [msg, setMsg] = useState<Res & { id?: string }>({});
  const today = vnToday();

  const act = (id: string, fn: () => Promise<Res>, close = true) =>
    start(async () => {
      const r = await fn();
      setMsg({ ...r, id });
      if (r.ok) {
        if (close) setOpen(null);
        router.refresh();
      }
      return r;
    });

  if (!bills.length) return <p className="text-sm text-mute">{empty}</p>;

  return (
    <ul className="divide-y divide-line" data-bill-list>
      {bills.map((b) => {
        const state = billState(b, payments, today);
        const left = owed(b, payments);
        const got = received(b, payments);
        const mine = payments.filter((p) => p.fee_id === b.id).sort((x, y) => x.paid_on.localeCompare(y.paid_on));
        const isOpen = open?.id === b.id;
        return (
          <li key={b.id} className="py-3" data-bill={state}>
            <div className="flex flex-wrap items-start gap-x-4 gap-y-1">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  {showStudent && <span>{names[b.student_id] ?? "Former student"} · </span>}
                  {b.period}
                  {b.class_id && classNames[b.class_id] && <span className="font-normal text-mute"> · {classNames[b.class_id]}</span>}
                </p>
                <p className="text-sm text-mute">
                  {vnd(b.amount)}
                  {b.discount ? ` (after ${vnd(b.discount)} discount)` : ""}
                  {b.due_date ? ` · due ${dmy(b.due_date)}` : ""}
                  {got > 0 && state !== "paid" ? ` · received ${vnd(got)}, ${vnd(left)} left` : ""}
                  {b.reminded_at ? ` · reminded ${dmy(b.reminded_at)}` : ""}
                  {b.note ? ` · ${b.note}` : ""}
                </p>
              </div>
              <span className={`badge ${STATE_TONE[state]}`}>{STATE_LABEL[state]}{state === "paid" && b.paid_on ? ` ${dmy(b.paid_on)}` : ""}</span>
              <div className="flex flex-wrap gap-3 text-sm font-bold">
                {b.status === "due" && <button type="button" className="text-lime-700 hover:underline" onClick={() => setOpen(isOpen && open?.mode === "pay" ? null : { id: b.id, mode: "pay" })}>Record payment</button>}
                {mine.length > 0 && <button type="button" className="text-ink-2 hover:underline" onClick={() => setOpen(isOpen && open?.mode === "history" ? null : { id: b.id, mode: "history" })}>Payments ({mine.length})</button>}
                <button type="button" className="text-ink-2 hover:underline" onClick={() => setOpen(isOpen && open?.mode === "edit" ? null : { id: b.id, mode: "edit" })}>Edit</button>
                {b.status === "due" && got === 0 && (
                  <button type="button" className="text-ink-2 hover:underline" disabled={pending} onClick={() => confirm(`Waive ${b.period} for ${names[b.student_id] ?? "this student"}?`) && act(b.id, () => setBillStatus(b.id, "waived"))}>Waive</button>
                )}
                {b.status === "waived" && <button type="button" className="text-ink-2 hover:underline" disabled={pending} onClick={() => act(b.id, () => setBillStatus(b.id, "due"))}>Open again</button>}
              </div>
            </div>

            {isOpen && open?.mode === "pay" && (
              <form
                className="mt-3 grid gap-2 rounded-2xl bg-paper-2 p-3 sm:grid-cols-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  act(b.id, () => recordPayment(b.id, { amount: String(f.get("amount") ?? ""), paidOn: String(f.get("paidOn") ?? ""), method: String(f.get("method") ?? "cash"), note: String(f.get("note") ?? "") }));
                }}
              >
                <label><span className="label">Amount (đồng)</span><input name="amount" className="input" inputMode="numeric" defaultValue={String(left)} /></label>
                <label><span className="label">Date</span><input name="paidOn" type="date" className="input" defaultValue={today} max={today} /></label>
                <label><span className="label">How</span>
                  <select name="method" className="input" defaultValue="cash"><option value="cash">Cash</option><option value="bank">Bank transfer</option><option value="other">Other</option></select>
                </label>
                <label><span className="label">Note</span><input name="note" className="input" maxLength={300} placeholder="optional" /></label>
                <div className="flex items-end"><button className="btn btn-accent w-full" disabled={pending}>{stateLabel(pending, done, "Save payment", "Saving…", "Saved")}</button></div>
                <p className="text-xs text-mute sm:col-span-5">A smaller amount is saved as a part payment. The bill turns “Paid” when the full {vnd(b.amount)} has been received.</p>
              </form>
            )}

            {isOpen && open?.mode === "edit" && (
              <form
                className="mt-3 grid gap-2 rounded-2xl bg-paper-2 p-3 sm:grid-cols-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  act(b.id, () => editBill(b.id, { period: String(f.get("period") ?? ""), amount: String(f.get("amount") ?? ""), due: String(f.get("due") ?? ""), note: String(f.get("note") ?? "") }));
                }}
              >
                <label><span className="label">For</span><input name="period" className="input" maxLength={40} defaultValue={b.period} required /></label>
                <label><span className="label">Amount (đồng)</span><input name="amount" className="input" inputMode="numeric" defaultValue={String(b.amount)} required /></label>
                <label><span className="label">Due date</span><input name="due" type="date" className="input" defaultValue={b.due_date ?? ""} /></label>
                <label><span className="label">Note</span><input name="note" className="input" maxLength={300} defaultValue={b.note ?? ""} /></label>
                <div className="flex items-end"><button className="btn w-full" disabled={pending}>{stateLabel(pending, done, "Save", "Saving…", "Saved")}</button></div>
              </form>
            )}

            {isOpen && open?.mode === "history" && (
              <ul className="mt-3 space-y-1 rounded-2xl bg-paper-2 p-3 text-sm">
                {mine.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-center gap-3">
                    <span className="font-semibold">{vnd(p.amount)}</span>
                    <span className="text-mute">{dmy(p.paid_on)} · {METHOD[p.method] ?? p.method}{p.note ? ` · ${p.note}` : ""}</span>
                    {isAdmin && (
                      <button type="button" className="ml-auto font-bold text-rose-500 hover:underline" disabled={pending} onClick={() => confirm(`Remove this payment of ${vnd(p.amount)}?`) && act(b.id, () => deletePayment(p.id), false)}>Remove</button>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {msg.id === b.id && (msg.ok || msg.error) && <p className={`mt-2 text-sm font-semibold ${msg.ok ? "text-lime-700" : "text-rose-500"}`} role="status">{msg.ok ?? msg.error}</p>}
          </li>
        );
      })}
    </ul>
  );
}
