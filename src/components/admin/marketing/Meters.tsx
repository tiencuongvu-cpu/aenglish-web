import Link from "next/link";
import type { ReactNode } from "react";

/** Small visual pieces shared by the programme dashboards: a bar against a target range, a funnel and a column chart. */

/** Actual against a [low, high] target. Green once the low end is met, with a marker for where the month should be by now. */
export function TargetBar({
  label,
  value,
  target,
  expected,
  hint,
}: {
  label: string;
  value: number;
  target: [number, number];
  expected?: number;
  hint?: string;
}) {
  const [low, high] = target;
  const max = Math.max(high, value, 1);
  const w = (n: number) => `${Math.min(100, (n / max) * 100)}%`;
  const ok = value >= low;
  const behind =
    !ok && expected !== undefined && value < Math.round(low * expected);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-bold">{label}</p>
        <p className="text-sm font-extrabold">
          <span className="font-display text-xl">
            {value.toLocaleString("en-US")}
          </span>
          <span className="text-mute">
            {" "}
            /{" "}
            {low === high
              ? low.toLocaleString("en-US")
              : `${low.toLocaleString("en-US")}–${high.toLocaleString("en-US")}`}
          </span>
        </p>
      </div>
      <div
        className="relative mt-1.5 h-3 overflow-hidden rounded-full bg-paper-2"
        role="img"
        aria-label={`${label}: ${value} against a target of ${low} to ${high}`}
      >
        <div
          className="absolute inset-y-0 bg-lime-100"
          style={{ left: w(low), width: `calc(${w(high)} - ${w(low)})` }}
        />
        <div
          className={`absolute inset-y-0 left-0 rounded-full ${ok ? "bg-lime-500" : behind ? "bg-rose-500" : "bg-tang-500"}`}
          style={{ width: w(value) }}
        />
        {expected !== undefined && expected < 1 ? (
          <div
            className="absolute inset-y-0 w-0.5 bg-ink"
            style={{ left: w(low * expected) }}
            title="Where the month should be by now"
          />
        ) : null}
      </div>
      <p
        className={`mt-1 text-xs font-bold ${ok ? "text-lime-700" : behind ? "text-rose-500" : "text-mute"}`}
      >
        {ok
          ? "Target reached"
          : behind
            ? "Behind for this point in the month"
            : expected === undefined
              ? `${Math.round((value / Math.max(low, 1)) * 100)}% of the way`
              : "On track"}
        {hint ? ` · ${hint}` : ""}
      </p>
    </div>
  );
}

/** Steps of a funnel with the share that moves from one to the next. */
export function Funnel({
  steps,
}: {
  steps: { label: string; value: number; note?: string; target?: number }[];
}) {
  const max = Math.max(1, ...steps.map((s) => s.value));
  const colors = ["bg-sky-300", "bg-lilac-300", "bg-butter-300", "bg-lime-300"];
  return (
    <ol className="space-y-2" aria-label="Funnel">
      {steps.map((s, i) => {
        const prev = i > 0 ? steps[i - 1].value : 0;
        const rate =
          i > 0 && prev > 0 ? Math.round((s.value / prev) * 100) : null;
        return (
          <li key={s.label}>
            {i > 0 && (
              <p className="py-0.5 pl-3 text-xs font-bold text-mute">
                ↓ {rate === null ? "–" : `${rate}%`}{" "}
                {s.target ? (
                  <span>(aim {Math.round(s.target * 100)}%)</span>
                ) : null}
              </p>
            )}
            <div className="flex items-center gap-3">
              <div className="h-10 flex-1 overflow-hidden rounded-xl bg-paper-2">
                <div
                  className={`flex h-full items-center rounded-xl px-3 ${colors[i % colors.length]}`}
                  style={{ width: `${Math.max(8, (s.value / max) * 100)}%` }}
                >
                  <span className="font-display text-lg font-bold">
                    {s.value.toLocaleString("en-US")}
                  </span>
                </div>
              </div>
              <div className="w-36 shrink-0 text-sm sm:w-44">
                <p className="font-bold leading-5">{s.label}</p>
                {s.note ? <p className="text-xs text-mute">{s.note}</p> : null}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Columns per month for one figure, with the target's low end as a dashed line. */
export function MonthColumns({
  data,
  label,
}: {
  data: { month: string; value: number; low?: number }[];
  label: string;
}) {
  const max = Math.max(1, ...data.map((d) => Math.max(d.value, d.low ?? 0)));
  return (
    <div>
      <p className="text-sm font-bold">{label}</p>
      <div
        className="mt-2 flex h-36 items-end gap-2"
        role="img"
        aria-label={`${label} by month`}
      >
        {data.map((d) => (
          <div
            key={d.month}
            className="relative flex h-full flex-1 flex-col justify-end"
          >
            {d.low !== undefined ? (
              <div
                className="absolute inset-x-0 border-t-2 border-dashed border-ink/40"
                style={{ bottom: `${(d.low / max) * 100}%` }}
              />
            ) : null}
            <div
              className={`rounded-t-lg ${d.low !== undefined && d.value >= d.low ? "bg-lime-500" : "bg-tang-400"}`}
              style={{ height: `${Math.max(2, (d.value / max) * 100)}%` }}
            />
            <span className="absolute -top-5 inset-x-0 text-center text-xs font-extrabold">
              {d.value}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-2">
        {data.map((d) => (
          <span
            key={d.month}
            className="flex-1 text-center text-xs font-bold text-mute"
          >
            {new Date(`${d.month}-01T00:00:00Z`).toLocaleDateString("en-GB", {
              month: "short",
              timeZone: "UTC",
            })}
          </span>
        ))}
      </div>
    </div>
  );
}

/** A list of conditions, each met or not, with how it is measured. */
export function ConditionList({
  items,
}: {
  items: { label: string; met: boolean; how: string; action?: ReactNode }[];
}) {
  return (
    <ul className="space-y-2">
      {items.map((c) => (
        <li
          key={c.label}
          className={`flex items-start gap-3 rounded-2xl border-2 p-3 ${c.met ? "border-lime-500 bg-lime-100/50" : "border-line bg-white"}`}
        >
          <span
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${c.met ? "bg-lime-500 text-white" : "bg-paper-2 text-mute"}`}
            aria-label={c.met ? "Met" : "Not yet"}
          >
            {c.met ? "✓" : "–"}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-bold leading-5">{c.label}</p>
            <p className="mt-0.5 text-xs text-mute">{c.how}</p>
          </div>
          {c.action}
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps of a guide, each with an optional button. */
export function GuideSteps({
  steps,
}: {
  steps: { title: string; text: string; href?: string; link?: string }[];
}) {
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {steps.map((s, i) => (
        <li key={s.title} className="card flex gap-4 p-5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-display text-lg font-bold text-white">
            {i + 1}
          </span>
          <div>
            <h3 className="font-display text-xl font-bold">{s.title}</h3>
            <p className="mt-1.5 leading-6 text-ink-2">{s.text}</p>
            {s.href ? (
              <Link
                href={s.href}
                className="btn btn-soft mt-3 px-4 py-1.5 text-sm"
              >
                {s.link ?? "Open"} →
              </Link>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
