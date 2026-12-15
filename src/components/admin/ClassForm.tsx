"use client";

import { updateClass } from "@/app/admin/actions";
import { stateLabel, useFormAction } from "@/lib/use-action";

type C = { id: string; name: string; level: string; description: string; teacher_id: string };

export default function ClassForm({ c, teachers }: { c: C; teachers: { id: string; full_name: string }[] }) {
  const [state, action, pending, done] = useFormAction(updateClass.bind(null, c.id), undefined);
  return (
    <form onSubmit={action} className="grid gap-3 sm:grid-cols-4">
      <div className="sm:col-span-2">
        <label className="label" htmlFor={`n-${c.id}`}>Class name</label>
        <input className="input" id={`n-${c.id}`} name="name" defaultValue={c.name} required />
      </div>
      <div>
        <label className="label" htmlFor={`l-${c.id}`}>Level</label>
        <select className="input" id={`l-${c.id}`} name="level" defaultValue={c.level}>
          {["A1", "A2", "B1", "B2", "C1", "C2"].map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor={`t-${c.id}`}>Teacher</label>
        <select className="input" id={`t-${c.id}`} name="teacher_id" defaultValue={c.teacher_id}>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>{t.full_name}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-4">
        <label className="label" htmlFor={`d-${c.id}`}>Description (days, times, goal)</label>
        <input className="input" id={`d-${c.id}`} name="description" defaultValue={c.description} />
      </div>
      <div className="flex items-center gap-3 sm:col-span-4">
        <button className="btn min-h-10" disabled={pending}>{stateLabel(pending, done, "Save class", "Saving…", "Saved")}</button>
        {state?.ok && <span className="text-sm font-semibold text-lime-700">{state.ok}</span>}
        {state?.error && <span className="text-sm font-semibold text-rose-500">{state.error}</span>}
      </div>
    </form>
  );
}
