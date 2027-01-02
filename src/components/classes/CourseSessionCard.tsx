import Link from "next/link";
import type { Session } from "@/lib/course/assessment";
import { courseOfLevel } from "@/lib/course/catalogue";
import { coursePath } from "@/lib/course/online";
import { dayText } from "@/lib/course/timetable";
import type { TimetableLesson } from "@/lib/course/timetable-data";

/**
 * "This lesson in the course": the course plan for one timetable lesson (Vu, 17 Dec 2026).
 * A lesson from an automatic timetable carries its course topic; lessons typed by hand are matched to the plan by order.
 */
export default function CourseSessionCard({
  level,
  session,
  total,
  lessonNo,
  teacher,
  classId,
  lessonId,
  dated,
}: {
  level: string;
  session: Session | null;
  total: number;
  lessonNo: number;
  teacher: boolean;
  classId?: string;
  lessonId?: string;
  /** The same lesson on the class timetable: homework with real dates, and what to read and practise. */
  dated?: TimetableLesson;
}) {
  const course = courseOfLevel(level);
  const lv = level.toLowerCase();
  if (!session) {
    return (
      <section className="card space-y-2" data-course-session>
        <p className="eyebrow">This lesson in the course</p>
        <p className="text-ink-2">
          This is lesson {lessonNo} of the class. The {course?.name ?? "course"} plan has {total} lessons, so this one is an extra lesson
          {teacher ? ": use it for revision, a mock test or catching up." : "."}
        </p>
        <Link href={`/course/${lv}`} className="btn-soft text-sm">See the whole course map</Link>
      </section>
    );
  }
  const s = session;
  const unitHref = coursePath(s.code);
  return (
    <section className="card space-y-4" data-course-session>
      <div>
        <p className="eyebrow">This lesson in the course</p>
        <h2 className="h2 mt-1 text-2xl">
          Lesson {s.no} of {total}: {s.title}
        </h2>
        <p className="mt-1 text-sm text-mute">
          {course?.name ?? level} · Week {s.week}
          {s.unit ? ` · Unit ${s.unit.no}: ${s.unit.title}` : ""} · about {s.minutes} minutes
        </p>
        {teacher && dated?.topic !== undefined && !dated?.topic?.includes(s.title) && (
          <p className="mt-1 text-xs text-mute">
            Matched by order: this is the class&apos;s lesson {lessonNo}, so it follows course lesson {s.no}.
          </p>
        )}
      </div>

      {s.aims.length > 0 && (
        <div>
          <h3 className="font-bold">{teacher ? "Aims" : "In this lesson you will"}</h3>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink-2">
            {s.aims.map((a, i) => (
              <li key={i}>
                {a.aim}
                {teacher && <span className="text-mute"> ({a.ref})</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <h3 className="font-bold">Materials</h3>
        <ul className="mt-1 space-y-1 text-sm">
          {s.materials.map((m, i) => (
            <li key={i}>
              {m.href ? (
                <Link href={m.href} className="font-semibold text-brand-600 underline-offset-2 hover:underline">
                  {m.label}
                </Link>
              ) : (
                <span className="font-semibold">{m.label}</span>
              )}
              {m.note && <span className="text-mute"> · {m.note}</span>}
            </li>
          ))}
        </ul>
        <div className="mt-2 flex flex-wrap gap-2">
          <Link href={unitHref} className="btn-soft text-sm">
            {s.unit ? `Open Unit ${s.unit.no}` : "Open this review"}
          </Link>
          <Link href={`/course/${lv}/book?view=1`} className="btn-ghost text-sm">Student&apos;s book</Link>
        </div>
      </div>

      {s.homework.length > 0 && (
        <div>
          <h3 className="font-bold">Homework after this lesson</h3>
          <ul className="mt-1 space-y-2 text-sm text-ink-2">
            {s.homework.map((h, i) => (
              <li key={i}>
                <span className="font-semibold text-ink">{h.title}</span> · {dated?.homework?.[i]?.date ? dayText(dated.homework[i].date!) : h.day} · about {h.minutes} minutes
                {h.tasks.length > 0 && (
                  <ul className="mt-1 list-disc pl-5">
                    {h.tasks.map((t, j) => (
                      <li key={j}>{t}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {dated?.work && (
        <div className="grid gap-3 sm:grid-cols-2" data-lesson-reading>
          {([["Before class", dated.work.before], ["Read in the books", dated.work.read], ["Do more", dated.work.more]] as const).map(([title, list]) => list.length > 0 && (
            <div key={title}>
              <h3 className="font-bold">{title}</h3>
              <ul className="mt-1 space-y-1 text-sm">
                {list.map((r) => <li key={r.href}><Link href={r.href} prefetch={false} className="font-semibold text-brand-600 underline-offset-2 hover:underline">{r.label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {teacher && s.plan && (
        <details className="rounded-xl border-2 border-line bg-paper p-3">
          <summary className="cursor-pointer font-bold">🧑‍🏫 Lesson plan: {s.plan.stages.length} stages, {s.plan.minutes} minutes</summary>
          <ol className="mt-2 space-y-2 text-sm">
            {s.plan.stages.map((st, i) => (
              <li key={i}>
                <span className="font-semibold">
                  {i + 1}. {st.name}
                </span>{" "}
                <span className="text-mute">({st.minutes} min)</span>
                <ul className="mt-1 list-disc pl-5 text-ink-2">
                  {st.steps.map((step, j) => (
                    <li key={j}>{step}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          {s.plan.support && <p className="mt-2 text-sm"><strong>Support:</strong> {s.plan.support}</p>}
          {s.plan.stretch && <p className="mt-1 text-sm"><strong>Stretch:</strong> {s.plan.stretch}</p>}
          <Link href={`${unitHref}/teacher`} className="btn-soft mt-3 text-sm">Full teacher&apos;s guide with answer keys</Link>
        </details>
      )}

      {teacher && (s.form || s.stageForm) && (
        <p className="text-sm text-ink-2">
          <strong>Assessment:</strong>{" "}
          {s.form
            ? `${s.form.criteria.length} quick ratings and a 2-minute exit check for this lesson.`
            : "This lesson feeds the stage form."}{" "}
          {classId ? (
            <Link
              href={`/teacher/classes/${classId}/assess?form=${encodeURIComponent(s.form?.id ?? s.stageForm ?? "")}${lessonId ? `&session=${lessonId}` : ""}`}
              className="font-semibold text-brand-600 hover:underline"
            >
              Fill it in for the class
            </Link>
          ) : (
            <Link
              href={s.form ? `${unitHref}/teacher#unit-form` : `/course/${lv}/assessment#${(s.stageForm ?? "").toLowerCase()}`}
              className="font-semibold text-brand-600 hover:underline"
            >
              See the form
            </Link>
          )}
        </p>
      )}
    </section>
  );
}
