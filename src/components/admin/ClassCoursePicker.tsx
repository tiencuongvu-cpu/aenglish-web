import ActionForm from "@/components/ActionForm";
import { DSAT_COURSES } from "@/lib/class-course";
import { COURSES } from "@/lib/course/catalogue";

/** Admin only: which course a class studies. Its students can open that course (and no other paid course). */
export default function ClassCoursePicker({ action, course, compact = false }: { action: (fd: FormData) => unknown; course: string | null; compact?: boolean }) {
  return (
    <ActionForm action={action} className="flex flex-wrap items-center gap-2" id={compact ? undefined : "class-course"}>
      <label className={compact ? "sr-only" : "text-sm font-bold"} htmlFor={`course-${compact ? "c" : "p"}`}>Course this class studies</label>
      <select id={`course-${compact ? "c" : "p"}`} name="course" defaultValue={course ?? ""} className="input min-h-9 w-auto py-1 text-sm">
        <option value="">Other class (no course)</option>
        {COURSES.map((c) => (
          <option key={c.level} value={c.level}>{c.name}</option>
        ))}
        {Object.entries(DSAT_COURSES).map(([v, n]) => (
          <option key={v} value={v}>{n}</option>
        ))}
      </select>
      <button className="btn-soft min-h-9 py-1">Save</button>
    </ActionForm>
  );
}
