import ActionForm from "@/components/ActionForm";
import { COURSES, courseOfLevel } from "@/lib/course/catalogue";
import { dayLabel, nextMonday } from "@/lib/course/homework-plan";

/** Class page, Tasks: set a whole course's homework (and its classes) in one go. */
export default function CoursePlanForm({ action, classLevel, planned }: { action: (fd: FormData) => unknown; classLevel: string; planned: { name: string; set: number; units: number }[] }) {
  const start = nextMonday();
  const def = courseOfLevel(classLevel)?.slug ?? COURSES[0].slug;
  return (
    <div className="rounded-3xl border-2 border-ink/10 bg-butter-100 p-5" data-course-plan>
      <h3 className="h3">Course homework: the whole course in one go</h3>
      <p className="mt-1 text-sm leading-6 text-ink-2">
        Sets one task for every unit, review and the end-of-course test, with a deadline and a plan for each day from the course schedule.
        Students see them on their dashboard, with today&apos;s homework on top. Each task is the online unit, so it marks itself and is handed in automatically; you see who is late or missing on the class dashboard, and parents see it in their report.
      </p>
      {planned.length > 0 && (
        <p className="mt-2 text-sm font-semibold" data-course-plan-set>
          Already set here: {planned.map((p) => `${p.name} (${p.set} of ${p.units} tasks)`).join(", ")}.
        </p>
      )}
      <ActionForm action={action} className="mt-4 grid gap-3 sm:grid-cols-4">
        <div className="sm:col-span-2">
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
        <div>
          <label className="label" htmlFor="cp-time">Class time</label>
          <input className="input" type="time" id="cp-time" name="time" defaultValue="18:00" />
        </div>
        <label className="flex items-start gap-2 text-sm sm:col-span-4">
          <input type="checkbox" name="classes" defaultChecked className="mt-1" />
          <span>Also put the course&apos;s classes on the timetable at this time: days 1 and 4 of each week (with a Monday start, {dayLabel(start).slice(0, 3)} and Thursday), so you can take the register.</span>
        </label>
        <div className="flex flex-wrap gap-2 sm:col-span-4">
          <button className="btn" name="mode" value="set">Set the course homework</button>
          <button className="btn-ghost" name="mode" value="remove">Take back tasks nobody has started</button>
        </div>
      </ActionForm>
    </div>
  );
}
