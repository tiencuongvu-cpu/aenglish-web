import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import { COURSES, courseOfLevel } from "@/lib/course/catalogue";
import { nextMonday } from "@/lib/course/homework-plan";

/** Class page, Tasks: set a whole course's homework (and its classes) in one go. */
export default function CoursePlanForm({ action, classId, classLevel, planned }: { classId: string; action: (fd: FormData) => unknown; classLevel: string; planned: { name: string; set: number; units: number }[] }) {
  const start = nextMonday();
  const def = courseOfLevel(classLevel)?.slug ?? COURSES[0].slug;
  return (
    <div className="rounded-3xl border-2 border-ink/10 bg-butter-100 p-5" data-course-plan>
      <h3 className="h3">Course homework: the whole course in one go</h3>
      <p className="mt-1 text-sm leading-6 text-ink-2">
        Sets one task for every unit, review and the end-of-course test, with a deadline and a plan for each day from the course schedule.
        Students see them on their dashboard, with today&apos;s homework on top. Each task is the online unit, so it marks itself and is handed in automatically; you see who is late or missing on the class dashboard, and parents see it in their report.
      </p>
      <p className="mt-2 text-sm font-semibold" data-plan-to-timetable>
        📅 <Link href={`/teacher/classes/${classId}/schedule#plan`} className="text-brand-700 underline">Make the timetable</Link> first and the homework is set with it, on the days between your real classes. If the class already has one, the dates below come from it.
      </p>
      {planned.length > 0 && (
        <p className="mt-2 text-sm font-semibold" data-course-plan-set>
          Already set here: {planned.map((p) => `${p.name} (${p.set} of ${p.units} tasks)`).join(", ")}.
        </p>
      )}
      <ActionForm action={action} className="mt-4 grid gap-3 sm:grid-cols-4">
        <div className="sm:col-span-3">
          <label className="label" htmlFor="cp-course">Course</label>
          <select className="input" id="cp-course" name="course" defaultValue={def}>
            {COURSES.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name} ({c.weeks} weeks)</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="cp-start">First day</label>
          <input className="input" type="date" id="cp-start" name="start" defaultValue={start} required />
        </div>
        <div className="flex flex-wrap gap-2 sm:col-span-4">
          <button className="btn" name="mode" value="set">Set the course homework</button>
          <button className="btn-ghost" name="mode" value="remove">Take back tasks nobody has started</button>
        </div>
      </ActionForm>
    </div>
  );
}
