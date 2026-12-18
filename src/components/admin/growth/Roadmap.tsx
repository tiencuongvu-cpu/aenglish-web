import Link from "next/link";
import { vnToday } from "@/lib/schedule";
import { daysUntil, isOpen, niceDate, progress } from "@/lib/growth/dates";
import type { Task } from "@/lib/growth/types";

export type RoadStage = { key: string; name: string; months: string; start: string; end: string };

const STAGE_BG = ["bg-sky-100", "bg-lilac-100", "bg-butter-100", "bg-lime-100", "bg-rose-100", "bg-tang-100"];

/**
 * The whole road on one line: each stage as a band with its progress, every milestone and deadline as a
 * marker at its date (click to open it), and a line for today. Server component, plain HTML.
 */
export default function Roadmap({ stages, tasks, tasksHref }: { stages: RoadStage[]; tasks: Task[]; tasksHref: string }) {
  if (!stages.length) return null;
  const today = vnToday();
  const from = stages[0].start;
  const to = stages[stages.length - 1].end;
  const span = Math.max(1, daysUntil(to, from));
  const pos = (d: string) => Math.max(0, Math.min(100, (daysUntil(d, from) / span) * 100));
  const marks = tasks.filter((t) => t.kind !== "task" && t.due_on && t.due_on >= from && t.due_on <= to);
  const todayPos = today >= from && today <= to ? pos(today) : null;

  // Month ticks, every quarter.
  const ticks: { label: string; at: number }[] = [];
  const [y0, m0] = from.split("-").map(Number);
  for (let i = 0; ; i += 3) {
    const y = y0 + Math.floor((m0 - 1 + i) / 12);
    const m = ((m0 - 1 + i) % 12) + 1;
    const d = `${y}-${String(m).padStart(2, "0")}-01`;
    if (d > to) break;
    ticks.push({ label: `${["Jan", "Apr", "Jul", "Oct"][Math.floor((m - 1) / 3)] ?? ""} ${String(y).slice(2)}`, at: pos(d) });
  }

  return (
    <div className="space-y-3">
      <div className="relative h-24 rounded-2xl border-2 border-ink bg-white">
        {stages.map((s, i) => {
          const left = pos(s.start);
          const width = pos(s.end) - left;
          const p = progress(tasks.filter((t) => t.stage === s.key));
          const now = today >= s.start && today <= s.end;
          return (
            <Link
              key={s.key}
              href={`${tasksHref}?stage=${s.key}`}
              className={`absolute top-0 bottom-0 overflow-hidden border-r-2 border-ink/20 px-2 py-2 hover:brightness-95 ${STAGE_BG[i % STAGE_BG.length]} ${i === 0 ? "rounded-l-[14px]" : ""} ${i === stages.length - 1 ? "rounded-r-[14px] border-r-0" : ""}`}
              style={{ left: `${left}%`, width: `${width}%` }}
              title={`${s.name} · ${s.months} · ${p.done} of ${p.total} done`}
            >
              <span className="block truncate text-xs font-bold text-mute">{s.key} · {s.months}</span>
              <span className="block truncate font-display text-sm font-bold sm:text-base">{s.name}{now ? " ←" : ""}</span>
              <span className="absolute right-2 bottom-2 left-2 block h-1.5 rounded-full bg-white/80">
                <span className="block h-full rounded-full bg-lime-500" style={{ width: `${p.pct}%` }} />
              </span>
            </Link>
          );
        })}
        {todayPos !== null && (
          <div className="pointer-events-none absolute -top-2 -bottom-2 w-0.5 bg-rose-500" style={{ left: `${todayPos}%` }}>
            <span className="absolute -top-5 -translate-x-1/2 rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">Today</span>
          </div>
        )}
      </div>
      <div className="relative h-14">
        {marks.map((t) => {
          const open = isOpen(t);
          const late = open && daysUntil(t.due_on!, today) < 0;
          return (
            <Link
              key={t.id}
              href={`${tasksHref}#t-${t.id}`}
              title={`${niceDate(t.due_on)} · ${t.title}${t.status === "done" ? " (done)" : late ? " (late)" : ""}`}
              className="group absolute top-0 -translate-x-1/2"
              style={{ left: `${pos(t.due_on!)}%` }}
            >
              <span
                className={`block h-3.5 w-3.5 rotate-45 border-2 border-ink ${t.status === "done" ? "bg-lime-500" : late ? "bg-rose-500" : t.kind === "deadline" ? "bg-tang-500" : "bg-brand-600"}`}
              />
              <span className="pointer-events-none absolute top-5 left-1/2 z-10 hidden w-48 -translate-x-1/2 rounded-xl border-2 border-ink bg-white p-2 text-xs shadow-[3px_3px_0_var(--color-ink)] group-hover:block group-focus:block">
                <b className="block">{niceDate(t.due_on)}</b>
                {t.title}
              </span>
            </Link>
          );
        })}
        {ticks.map((t) => (
          <span key={t.label} className="absolute bottom-0 -translate-x-1/2 text-[11px] font-semibold text-mute" style={{ left: `${t.at}%` }}>
            {t.label}
          </span>
        ))}
      </div>
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-mute">
        <span><span className="mr-1 inline-block h-2.5 w-2.5 rotate-45 border border-ink bg-brand-600" />Milestone</span>
        <span><span className="mr-1 inline-block h-2.5 w-2.5 rotate-45 border border-ink bg-tang-500" />Deadline</span>
        <span><span className="mr-1 inline-block h-2.5 w-2.5 rotate-45 border border-ink bg-lime-500" />Done</span>
        <span><span className="mr-1 inline-block h-2.5 w-2.5 rotate-45 border border-ink bg-rose-500" />Late</span>
        <span>Hover or tap a marker for the date; click a stage to see its tasks.</span>
      </p>
    </div>
  );
}
