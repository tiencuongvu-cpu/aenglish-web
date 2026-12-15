"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { addFees } from "@/app/admin/fee-actions";
import { vnToday } from "@/lib/fees";
import { stateLabel, useBusy } from "@/lib/use-action";

type Person = { id: string; full_name: string; classIds: string[] };
type Cls = { id: string; name: string };

/** Admin: add a one-off bill for any students (class fees are created from the class page). */
export default function FeeBoard({ students, classes }: { students: Person[]; classes: Cls[] }) {
  const router = useRouter();
  const [pending, start, done] = useBusy();
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const [form, setForm] = useState({ classId: "", studentIds: [] as string[], period: "", amount: "", due: vnToday(), note: "" });
  const pickable = form.classId ? students.filter((s) => s.classIds.includes(form.classId)) : students;

  const act = (fn: () => Promise<{ ok?: string; error?: string }>) =>
    start(async () => {
      const r = await fn();
      setMsg(r);
      if (r.ok) router.refresh();
      return r;
    });

  return (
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
        <h2 className="h2 text-2xl sm:col-span-6">Add a one-off bill</h2>
        <p className="-mt-2 text-sm text-mute sm:col-span-6">For regular class fees, open the class and use “Create bills” in its Fees part: it uses the class plan and each student&apos;s discount.</p>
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
        <label className="sm:col-span-2"><span className="label">Due date</span><input type="date" className="input" required value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} /></label>
        <label className="sm:col-span-4"><span className="label">Note (optional)</span><input className="input" maxLength={300} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="e.g. paid in cash, sibling discount" /></label>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-6">
          <button className="btn btn-accent" disabled={pending}>{stateLabel(pending, done, "Add bill", "Saving…", "Saved")}</button>
          {msg.ok && <span className="text-sm font-semibold text-lime-700">{msg.ok}</span>}
          {msg.error && <span className="text-sm font-semibold text-rose-500">{msg.error}</span>}
        </div>
      </form>
  );
}
