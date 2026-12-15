import { approveStudent, rejectStudent } from "@/app/admin/actions";
import ActionForm from "@/components/ActionForm";

export type ClassOption = { id: string; name: string; level: string; teacher: string };

/** Approve a waiting student into a class or as a free learner, or decline them. Server component. */
export default function StudentApproval({ studentId, classes, compact = false }: { studentId: string; classes: ClassOption[]; compact?: boolean }) {
  return (
    <div className={`flex flex-wrap items-end gap-2 ${compact ? "" : "pt-1"}`}>
      <ActionForm action={approveStudent.bind(null, studentId)} className="flex flex-wrap items-end gap-2">
        <label className="block">
          {!compact && <span className="label">Place them in</span>}
          <select name="class_id" defaultValue="free" className="input min-h-10 w-64 py-1.5" aria-label="Class for this student">
            <option value="free">Free learner (no class)</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} · {c.level}{c.teacher ? ` · ${c.teacher}` : ""}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-lime min-h-10 px-4">Approve</button>
      </ActionForm>
      <ActionForm action={rejectStudent.bind(null, studentId)}>
        <button className="btn-soft min-h-10">Decline</button>
      </ActionForm>
    </div>
  );
}

type Db = { from: (t: string) => { select: (c: string) => PromiseLike<{ data: unknown }> } };

/** All classes with their teacher's name, for the "place them in" list. */
export async function loadClassOptions(supabase: unknown): Promise<ClassOption[]> {
  const db = supabase as Db;
  const [{ data: cls }, { data: teachers }] = await Promise.all([
    db.from("classes").select("id, name, level, teacher_id"),
    db.from("profiles").select("id, full_name, role"),
  ]);
  const names = new Map(((teachers ?? []) as { id: string; full_name: string }[]).map((t) => [t.id, t.full_name]));
  return ((cls ?? []) as { id: string; name: string; level: string; teacher_id: string }[])
    .map((c) => ({ id: c.id, name: c.name, level: c.level, teacher: names.get(c.teacher_id) ?? "" }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
