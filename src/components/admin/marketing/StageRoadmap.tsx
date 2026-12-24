import { daysBetween } from "@/lib/growth/repeat-tasks";

export type RoadmapStage = {
  key: string;
  name: string;
  start: string;
  end: string;
  goal: string;
  focus?: string[];
  done?: number;
  total?: number;
};

const short = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

/** Stages on a line: past ones ticked, the current one open with its goal, focus and a time bar. */
export default function StageRoadmap({
  stages,
  today,
}: {
  stages: RoadmapStage[];
  today: string;
}) {
  return (
    <ol className="grid gap-4 lg:grid-cols-4">
      {stages.map((s, i) => {
        const state =
          today > s.end ? "past" : today >= s.start ? "now" : "next";
        const span = Math.max(1, daysBetween(s.start, s.end) + 1);
        const gone =
          state === "past"
            ? 100
            : state === "now"
              ? Math.round(((daysBetween(s.start, today) + 1) / span) * 100)
              : 0;
        return (
          <li
            key={s.key}
            className={`relative rounded-3xl border-2 p-5 ${state === "now" ? "border-ink bg-white shadow-[4px_4px_0_var(--color-ink)]" : state === "past" ? "border-line bg-paper-2" : "border-dashed border-line bg-white"}`}
            aria-current={state === "now" ? "step" : undefined}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-extrabold ${state === "past" ? "bg-lime-500 text-white" : state === "now" ? "bg-tang-500" : "bg-paper-2 text-mute"}`}
              >
                {state === "past" ? "✓" : i + 1}
              </span>
              <span
                className={`badge ${state === "now" ? "bg-tang-100" : "bg-paper-2 text-mute"}`}
              >
                {state === "now" ? "Now" : state === "past" ? "Done" : "Next"}
              </span>
            </div>
            <h3 className="mt-3 font-display text-xl font-bold">{s.name}</h3>
            <p className="text-xs font-bold text-mute">
              {short(s.start)} – {short(s.end)}
            </p>
            <p className="mt-2 text-sm leading-5 text-ink-2">{s.goal}</p>
            {state === "now" && s.focus && (
              <ul className="mt-3 space-y-1 text-sm">
                {s.focus.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span aria-hidden="true">→</span>
                    {f}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4">
              <div
                className="h-2 overflow-hidden rounded-full bg-paper-2"
                role="img"
                aria-label={`${gone}% of the time in this stage has passed`}
              >
                <div
                  className={`h-full ${state === "past" ? "bg-lime-500" : "bg-tang-500"}`}
                  style={{ width: `${gone}%` }}
                />
              </div>
              {s.total ? (
                <p className="mt-1.5 text-xs font-bold text-mute">
                  {s.done ?? 0} of {s.total} milestones done
                </p>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
