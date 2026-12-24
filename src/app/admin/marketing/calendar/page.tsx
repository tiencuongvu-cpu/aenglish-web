import Link from "next/link";
import MarketingHeader from "@/components/admin/marketing/MarketingHeader";
import { requireRole } from "@/lib/auth";
import { loadMarketingTaskRows } from "@/lib/growth/marketing-data";
import {
  KEY_DATES,
  MARKETING_TASKS,
  PLAN_START,
  STAGES,
} from "@/lib/growth/marketing-plan";
import {
  addDays,
  mergeTasks,
  monthEnd,
  taskDatesInMonth,
  weekday,
} from "@/lib/growth/repeat-tasks";
import { vnToday } from "@/lib/schedule";

export const metadata = {
  title: "Marketing calendar",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

const shift = (m: string, n: number) => {
  const d = new Date(`${m}-01T00:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + n);
  return d.toISOString().slice(0, 7);
};

export default async function MarketingCalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ m?: string }>;
}) {
  await requireRole("admin");
  const today = vnToday();
  const { m } = await searchParams;
  const month =
    m && /^20\d{2}-(0[1-9]|1[0-2])$/.test(m) ? m : today.slice(0, 7);
  const { rows } = await loadMarketingTaskRows();
  const tasks = mergeTasks(MARKETING_TASKS, rows, today, false, PLAN_START);

  type Entry = { label: string; tone: string; href?: string };
  const byDay = new Map<string, Entry[]>();
  const add = (d: string, e: Entry) =>
    byDay.set(d, [...(byDay.get(d) ?? []), e]);
  for (const t of tasks) {
    for (const d of taskDatesInMonth(t, month)) {
      const done = t.kind === "once" ? t.done : t.done && t.dueOn === d;
      add(d, {
        label: `${done ? "✓ " : ""}${t.title}`,
        tone:
          t.kind === "once"
            ? "bg-tang-100"
            : t.kind === "monthly"
              ? "bg-lilac-100"
              : "bg-sky-100",
        href: t.href,
      });
    }
  }
  for (const k of KEY_DATES)
    if (k.date.startsWith(month))
      add(k.date, { label: `★ ${k.label}`, tone: "bg-rose-100" });
  for (const s of STAGES)
    if (s.start.startsWith(month))
      add(s.start, { label: `▶ Stage starts: ${s.name}`, tone: "bg-lime-100" });

  const first = `${month}-01`;
  const last = monthEnd(first);
  const start = addDays(first, 1 - weekday(first));
  const cells: string[] = [];
  for (let d = start; d <= last || weekday(d) !== 1; d = addDays(d, 1))
    cells.push(d);
  const title = new Date(`${first}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <MarketingHeader
        active="calendar"
        title="The month at a glance"
      />
      <section className="card p-4 sm:p-6" aria-labelledby="cal-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="cal-title" className="h2">
            {title}
          </h2>
          <div className="flex gap-2">
            <Link
              href={`/admin/marketing/calendar?m=${shift(month, -1)}`}
              className="btn btn-ghost px-3 py-1.5 text-sm"
            >
              ← Earlier
            </Link>
            <Link
              href="/admin/marketing/calendar"
              className="btn btn-soft px-3 py-1.5 text-sm"
            >
              This month
            </Link>
            <Link
              href={`/admin/marketing/calendar?m=${shift(month, 1)}`}
              className="btn btn-ghost px-3 py-1.5 text-sm"
            >
              Later →
            </Link>
          </div>
        </div>
        <p className="mt-2 flex flex-wrap gap-2 text-xs font-bold">
          <span className="badge bg-sky-100">Weekly task</span>
          <span className="badge bg-lilac-100">Monthly task</span>
          <span className="badge bg-tang-100">Milestone</span>
          <span className="badge bg-rose-100">Key date</span>
          <span className="text-mute">
            Daily tasks (Monday–Saturday) are on the Tasks page.
          </span>
        </p>
        <div className="mt-4 overflow-x-auto">
          <div className="grid min-w-[720px] grid-cols-7 gap-px overflow-hidden rounded-2xl border-2 border-ink bg-line">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <div
                key={d}
                className="bg-ink px-2 py-1.5 text-center text-xs font-extrabold text-white"
              >
                {d}
              </div>
            ))}
            {cells.map((d) => {
              const inMonth = d.startsWith(month);
              const items = byDay.get(d) ?? [];
              return (
                <div
                  key={d}
                  className={`min-h-28 p-1.5 ${inMonth ? "bg-white" : "bg-paper-2/60 text-mute"} ${d === today ? "ring-2 ring-inset ring-tang-500" : ""}`}
                >
                  <p
                    className={`text-xs font-extrabold ${d === today ? "text-tang-600" : ""}`}
                  >
                    {Number(d.slice(8))}
                  </p>
                  <ul className="mt-1 space-y-1">
                    {items.map((e, i) => (
                      <li key={i}>
                        {e.href ? (
                          <Link
                            href={e.href}
                            className={`block rounded-md px-1.5 py-0.5 text-[11px] font-bold leading-4 hover:underline ${e.tone}`}
                          >
                            {e.label}
                          </Link>
                        ) : (
                          <span
                            className={`block rounded-md px-1.5 py-0.5 text-[11px] font-bold leading-4 ${e.tone}`}
                          >
                            {e.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
