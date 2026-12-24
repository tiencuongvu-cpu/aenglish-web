import { loadMarketingTaskRows } from "@/lib/growth/marketing-data";
import { KEY_DATES, MARKETING_TASKS, PLAN_START } from "@/lib/growth/marketing-plan";
import { mergeTasks, taskDatesInMonth } from "@/lib/growth/repeat-tasks";
import { loadResearch } from "@/lib/growth/research-data";
import type { Layer, SchoolEvent } from "@/lib/school-calendar";

/** Months (YYYY-MM) that touch the range start…end. */
function monthsIn(start: string, end: string) {
  const out: string[] = [];
  const d = new Date(`${start.slice(0, 7)}-01T00:00:00Z`);
  while (d.toISOString().slice(0, 7) <= end.slice(0, 7)) {
    out.push(d.toISOString().slice(0, 7));
    d.setUTCMonth(d.getUTCMonth() + 1);
  }
  return out;
}

/**
 * Marketing and Research & Scholarship on cô An's school calendar (Vu, 18 Dec 2026).
 * Same data and rules as the Marketing calendar and the Research calendar: daily marketing tasks are left out to keep the calendar readable.
 */
export async function loadGrowthEvents(start: string, end: string, today: string, hidden: Set<Layer>): Promise<SchoolEvent[]> {
  const out: SchoolEvent[] = [];
  const inRange = (d: string | null | undefined): d is string => !!d && d >= start && d <= end;

  const [marketing, research] = await Promise.all([
    hidden.has("marketing") ? null : loadMarketingTaskRows(),
    hidden.has("research") ? null : loadResearch(),
  ]);

  if (marketing) {
    const tasks = mergeTasks(MARKETING_TASKS, marketing.rows, today, false, PLAN_START);
    // Weekly tasks: one line per day, so a busy Monday is one line, not five.
    const weekly = new Map<string, { title: string; done: boolean }[]>();
    for (const m of monthsIn(start, end))
      for (const t of tasks)
        for (const d of taskDatesInMonth(t, m)) {
          if (!inRange(d) || d < PLAN_START) continue;
          const done = t.kind === "once" ? t.done : t.done && t.dueOn === d;
          if (t.kind === "weekly") {
            weekly.set(d, [...(weekly.get(d) ?? []), { title: t.title, done }]);
            continue;
          }
          out.push({
            id: `m-${t.key}-${d}`,
            layer: "marketing",
            day: d,
            time: "",
            title: `${done ? "✓ " : ""}${t.title}`,
            sub: t.kind === "once" ? "Marketing task" : "Monthly marketing task",
            href: "/admin/marketing/tasks",
            warn: !done && d < today,
          });
        }
    for (const [d, list] of weekly) {
      const left = list.filter((x) => !x.done);
      const one = list.length === 1;
      out.push({
        id: `mw-${d}`,
        layer: "marketing",
        day: d,
        time: "",
        title: one ? `${list[0].done ? "✓ " : ""}${list[0].title}` : left.length ? `${left.length} of ${list.length} weekly marketing tasks to do` : `✓ ${list.length} weekly marketing tasks done`,
        sub: one ? "Weekly marketing task" : list.map((x) => x.title).join(" · "),
        href: "/admin/marketing/tasks",
        warn: left.length > 0 && d < today,
      });
    }
    for (const k of KEY_DATES)
      if (inRange(k.date)) out.push({ id: `mk-${k.date}`, layer: "marketing", day: k.date, time: "", title: `★ ${k.label}`, sub: "Marketing key date", href: "/admin/marketing/calendar" });
  }

  if (research) {
    for (const t of research.tasks) {
      if (!inRange(t.due_on) || t.status === "skipped") continue;
      const done = t.status === "done";
      out.push({
        id: `r-${t.id}`,
        layer: "research",
        day: t.due_on,
        time: "",
        title: `${done ? "✓ " : ""}${t.title}`,
        sub: t.kind === "deadline" ? "Research deadline" : t.kind === "milestone" ? "Research milestone" : "Research task",
        href: "/admin/research/tasks",
        warn: !done && t.due_on < today,
      });
    }
    for (const s of research.scholarships) {
      const live = !["accepted", "declined", "skipped"].includes(s.status);
      if (inRange(s.opens_on) && live)
        out.push({ id: `so-${s.id}`, layer: "research", day: s.opens_on, time: "", title: `Scholarship opens: ${s.name}`, sub: s.country ?? "Scholarship", href: "/admin/research/scholarships" });
      if (inRange(s.closes_on) && live) {
        const sent = ["submitted", "interview", "offer"].includes(s.status);
        out.push({
          id: `sc-${s.id}`,
          layer: "research",
          day: s.closes_on,
          time: "",
          title: `${sent ? "✓ " : ""}Scholarship closes: ${s.name}`,
          sub: sent ? "Application sent" : (s.country ?? "Scholarship"),
          href: "/admin/research/scholarships",
          warn: !sent && s.closes_on >= today && s.closes_on <= addDaysIso(today, 14),
        });
      }
    }
  }
  return out;
}

const addDaysIso = (s: string, n: number) => new Date(new Date(`${s}T00:00:00Z`).getTime() + n * 86_400_000).toISOString().slice(0, 10);
