import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import { archiveTask, toggleTask } from "@/app/admin/marketing/actions";
import {
  KIND_LABEL,
  WEEKDAY,
  type ProgrammeModule,
  type TaskView,
} from "@/lib/growth/repeat-tasks";

const nice = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

function when(t: TaskView) {
  if (t.kind === "daily")
    return t.days && t.days.length < 6
      ? "Monday–Friday"
      : t.days?.length === 7
        ? "Every day"
        : "Monday–Saturday";
  if (t.kind === "weekly") return `Every ${WEEKDAY[t.days?.[0] ?? 1]}`;
  if (t.kind === "monthly")
    return `Every month on the ${t.monthDay ?? 1}${[1, 21, 31].includes(t.monthDay ?? 1) ? "st" : [2, 22].includes(t.monthDay ?? 1) ? "nd" : [3, 23].includes(t.monthDay ?? 1) ? "rd" : "th"}`;
  return t.dueOn ? `Due ${nice(t.dueOn)}` : KIND_LABEL.once;
}

/** One task with a tick, its timing, a button to where it is done, and (optionally) its detail and put-away button. */
export default function TaskItem({
  task,
  module,
  detail = false,
  manage = false,
  today,
}: {
  task: TaskView;
  module: ProgrammeModule;
  detail?: boolean;
  manage?: boolean;
  today: string;
}) {
  const late = task.overdue;
  return (
    <li
      id={manage ? `t-${task.key}` : undefined}
      className={`scroll-mt-24 flex gap-3 rounded-2xl border-2 p-3 transition ${task.done ? "border-line bg-paper-2/60" : late ? "border-rose-500 bg-rose-100/40" : "border-line bg-white"}`}
    >
      <ActionForm action={toggleTask} className="shrink-0">
        <input type="hidden" name="module" value={module} />
        <input type="hidden" name="key" value={task.key} />
        <input type="hidden" name="done" value={task.done ? "0" : "1"} />
        <button
          type="submit"
          aria-label={
            task.done
              ? `Mark "${task.title}" as not done`
              : `Mark "${task.title}" as done`
          }
          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-extrabold transition ${task.done ? "border-lime-500 bg-lime-500 text-white" : "border-ink bg-white hover:bg-lime-100"}`}
        >
          {task.done ? "✓" : ""}
        </button>
      </ActionForm>
      <div className="min-w-0 flex-1">
        <p
          className={`font-bold leading-6 ${task.done ? "text-mute line-through" : ""}`}
        >
          {task.title}
        </p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-mute">
          <span className={late ? "text-rose-500" : ""}>
            {late && task.dueOn
              ? `Late: was due ${nice(task.dueOn)}`
              : when(task)}
          </span>
          {task.minutes ? <span>⏱ {task.minutes} min</span> : null}
          {task.custom ? (
            <span className="badge bg-sky-100">Added by you</span>
          ) : null}
          {task.done && task.doneOn && task.doneOn !== today ? (
            <span>Done {nice(task.doneOn)}</span>
          ) : null}
        </p>
        {detail && task.detail ? (
          <p className="mt-1.5 text-sm leading-5 text-ink-2">{task.detail}</p>
        ) : null}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1.5">
        {task.href ? (
          <Link href={task.href} className="btn btn-soft px-3 py-1.5 text-xs">
            Open →
          </Link>
        ) : null}
        {manage ? (
          <ActionForm action={archiveTask}>
            <input type="hidden" name="module" value={module} />
            <input type="hidden" name="key" value={task.key} />
            <input
              type="hidden"
              name="archived"
              value={task.archived ? "0" : "1"}
            />
            <button
              type="submit"
              className="text-xs font-bold text-mute underline hover:text-ink"
            >
              {task.archived ? "Bring back" : "Put away"}
            </button>
          </ActionForm>
        ) : null}
      </div>
    </li>
  );
}
