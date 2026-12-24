import MarketingHeader from "@/components/admin/marketing/MarketingHeader";
import AddTaskForm from "@/components/admin/marketing/AddTaskForm";
import TaskItem from "@/components/admin/marketing/TaskItem";
import { requireRole } from "@/lib/auth";
import { loadMarketingTaskRows } from "@/lib/growth/marketing-data";
import { MARKETING_TASKS, PLAN_START, STAGES } from "@/lib/growth/marketing-plan";
import { mergeTasks, type TaskView } from "@/lib/growth/repeat-tasks";
import { vnToday } from "@/lib/schedule";

export const metadata = { title: "Marketing tasks", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function MarketingTasksPage() {
  await requireRole("admin");
  const today = vnToday();
  const { rows } = await loadMarketingTaskRows();
  const all = mergeTasks(MARKETING_TASKS, rows, today, true, PLAN_START);
  const live = all.filter((t) => !t.archived);
  const away = all.filter((t) => t.archived);
  const minutes = (ts: TaskView[]) =>
    ts.reduce((s, t) => s + (t.minutes ?? 0), 0);
  const daily = live.filter((t) => t.kind === "daily" && !t.custom);
  const weekly = live.filter((t) => t.kind === "weekly" && !t.custom);
  const monthly = live.filter((t) => t.kind === "monthly" && !t.custom);
  const mine = live.filter((t) => t.custom);
  const groups: { title: string; note: string; items: TaskView[] }[] = [
    {
      title: "Every day",
      note: `About ${minutes(daily.filter((t) => !t.days || t.days.length >= 5))} minutes. Ticks clear each morning.`,
      items: daily,
    },
    {
      title: "Every week",
      note: `About ${minutes(weekly)} minutes across the week. Ticks clear each Monday.`,
      items: weekly,
    },
    { title: "Every month", note: "Ticks clear on the 1st.", items: monthly },
  ];
  const doneWeek = [...daily, ...weekly].filter((t) => t.done).length;

  return (
    <>
      <MarketingHeader
        active="tasks"
        title="Every task, in order"
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          {groups.map((g) => (
            <section
              key={g.title}
              className="card p-5 sm:p-6"
              aria-label={g.title}
            >
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h2 className="h2">{g.title}</h2>
                <p className="text-sm font-bold text-mute">
                  {g.items.filter((t) => t.done).length} of {g.items.length}{" "}
                  done · {g.note}
                </p>
              </div>
              <ul className="mt-4 space-y-2">
                {g.items.map((t) => (
                  <TaskItem
                    key={t.key}
                    task={t}
                    module="marketing"
                    detail
                    manage
                    today={today}
                  />
                ))}
              </ul>
            </section>
          ))}

          <section className="card p-5 sm:p-6" aria-label="Milestones by stage">
            <h2 className="h2">Milestones by stage</h2>
            <p className="mt-1 text-sm text-mute">
              One-off steps on the roadmap. They stay ticked once done.
            </p>
            <div className="mt-4 space-y-5">
              {STAGES.map((s) => {
                const items = live.filter((t) => t.stage === s.key);
                if (!items.length) return null;
                return (
                  <div key={s.key}>
                    <h3 className="font-display text-lg font-bold">
                      {s.name}{" "}
                      <span className="text-sm font-bold text-mute">
                        ({items.filter((t) => t.done).length} of {items.length})
                      </span>
                    </h3>
                    <ul className="mt-2 space-y-2">
                      {items.map((t) => (
                        <TaskItem
                          key={t.key}
                          task={t}
                          module="marketing"
                          detail
                          manage
                          today={today}
                        />
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="card bg-lime-100 p-5">
            <p className="eyebrow">This week</p>
            <p className="mt-1 font-display text-4xl font-bold">{doneWeek}</p>
            <p className="text-sm font-bold text-ink-2">
              daily and weekly tasks ticked so far
            </p>
          </section>
          <AddTaskForm module="marketing" today={today} />
          {mine.length > 0 && (
            <section className="card p-5" aria-label="Your tasks">
              <h2 className="h2">Your tasks</h2>
              <ul className="mt-3 space-y-2">
                {mine.map((t) => (
                  <TaskItem
                    key={t.key}
                    task={t}
                    module="marketing"
                    detail
                    manage
                    today={today}
                  />
                ))}
              </ul>
            </section>
          )}
          {away.length > 0 && (
            <section className="card p-5" aria-label="Put away">
              <h2 className="h2">Put away</h2>
              <p className="mt-1 text-sm text-mute">
                Hidden from reminders. Bring one back at any time.
              </p>
              <ul className="mt-3 space-y-2">
                {away.map((t) => (
                  <TaskItem
                    key={t.key}
                    task={t}
                    module="marketing"
                    manage
                    today={today}
                  />
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </>
  );
}
