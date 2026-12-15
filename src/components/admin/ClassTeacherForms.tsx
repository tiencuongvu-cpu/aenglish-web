"use client";
import { stateLabel, useFormAction } from "@/lib/use-action";


type Action = (prev: unknown, formData: FormData) => Promise<{ ok?: string; error?: string } | undefined>;
type Teacher = { id: string; full_name: string };
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

function Note({ state }: { state: { ok?: string; error?: string } | undefined }) {
  if (state?.ok) return <p className="text-sm font-semibold text-lime-700" role="status">{state.ok}</p>;
  if (state?.error) return <p className="text-sm font-semibold text-rose-500" role="alert">{state.error}</p>;
  return null;
}

/** Admin: open a class for any approved teacher. */
export function CreateClassForTeacher({ action, teachers }: { action: Action; teachers: Teacher[] }) {
  const [state, formAction, pending, done] = useFormAction(action, undefined, { reset: true });
  return (
    <form onSubmit={formAction} className="grid gap-3 sm:grid-cols-4 sm:items-end" data-create-class-for>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="nc-name">Class name</label>
        <input className="input" id="nc-name" name="name" required placeholder="e.g. W502 IELTS Writing" />
      </div>
      <div>
        <label className="label" htmlFor="nc-level">Level</label>
        <select className="input" id="nc-level" name="level" defaultValue="B1">
          {LEVELS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="nc-teacher">Main teacher</label>
        <select className="input" id="nc-teacher" name="teacher_id" required defaultValue="">
          <option value="" disabled>Choose…</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>{t.full_name}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-3">
        <label className="label" htmlFor="nc-desc">Description (days, times, goal)</label>
        <input className="input" id="nc-desc" name="description" />
      </div>
      <button className="btn" disabled={pending}>{stateLabel(pending, done, "Create class", "Creating…", "Created")}</button>
      <div className="sm:col-span-4">
        <Note state={state} />
      </div>
    </form>
  );
}

/** Admin: add another teacher to a class, with full rights or for marking only. */
export function AddClassTeacher({ action, teachers, classId }: { action: Action; teachers: Teacher[]; classId: string }) {
  const [state, formAction, pending, done] = useFormAction(action, undefined, { reset: true });
  return (
    <form onSubmit={formAction} className="flex flex-wrap items-end gap-2" data-add-class-teacher>
      <div className="min-w-0 flex-1">
        <label className="label" htmlFor={`at-${classId}`}>Add a teacher</label>
        <select className="input" id={`at-${classId}`} name="teacher_id" required defaultValue="">
          <option value="" disabled>Choose…</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>{t.full_name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor={`ar-${classId}`}>Rights</label>
        <select className="input" id={`ar-${classId}`} name="role" defaultValue="full">
          <option value="full">Full (like the main teacher)</option>
          <option value="marking">Marking only</option>
        </select>
      </div>
      <button className="btn-soft min-h-10" disabled={pending}>{stateLabel(pending, done, "Add", "Adding…", "Added")}</button>
      <div className="w-full">
        <Note state={state} />
      </div>
    </form>
  );
}
