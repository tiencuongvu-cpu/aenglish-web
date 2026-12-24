import Link from "next/link";
import TaskItem from "@/components/admin/marketing/TaskItem";
import type { ProgrammeModule, Reminders } from "@/lib/growth/repeat-tasks";

/** Late, today and the next 7 days, each with its own tick. */
export default function ReminderPanel({
  r,
  module,
  today,
  allHref,
}: {
  r: Reminders;
  module: ProgrammeModule;
  today: string;
  allHref: string;
}) {
  const todayCount = r.today.length;
  const mins = [...r.overdue, ...r.today].reduce(
    (s, t) => s + (t.minutes ?? 0),
    0,
  );
  return (
    <section
      className="card p-5 sm:p-6"
      aria-labelledby={`${module}-reminders`}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Reminders</p>
          <h2 id={`${module}-reminders`} className="h2 mt-1">
            {r.overdue.length + todayCount === 0
              ? "Nothing due today"
              : `${r.overdue.length + todayCount} to do today`}
          </h2>
          {mins > 0 ? (
            <p className="mt-1 text-sm font-bold text-mute">
              About {mins} minutes in all.
            </p>
          ) : null}
        </div>
        <Link href={allHref} className="btn btn-ghost px-4 py-2 text-sm">
          All tasks →
        </Link>
      </div>
      {r.overdue.length > 0 && (
        <>
          <h3 className="mt-5 text-sm font-extrabold uppercase tracking-wide text-rose-500">
            Late
          </h3>
          <ul className="mt-2 space-y-2">
            {r.overdue.map((t) => (
              <TaskItem key={t.key} task={t} module={module} today={today} />
            ))}
          </ul>
        </>
      )}
      {todayCount > 0 && (
        <>
          <h3 className="mt-5 text-sm font-extrabold uppercase tracking-wide text-tang-600">
            Today
          </h3>
          <ul className="mt-2 space-y-2">
            {r.today.map((t) => (
              <TaskItem key={t.key} task={t} module={module} today={today} />
            ))}
          </ul>
        </>
      )}
      {r.week.length > 0 && (
        <>
          <h3 className="mt-5 text-sm font-extrabold uppercase tracking-wide text-mute">
            Next 7 days
          </h3>
          <ul className="mt-2 space-y-2">
            {r.week.slice(0, 6).map((t) => (
              <TaskItem key={t.key} task={t} module={module} today={today} />
            ))}
          </ul>
          {r.week.length > 6 ? (
            <p className="mt-2 text-sm text-mute">
              and {r.week.length - 6} more on the Tasks page.
            </p>
          ) : null}
        </>
      )}
    </section>
  );
}
