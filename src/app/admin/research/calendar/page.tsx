import Link from "next/link";
import Roadmap from "@/components/admin/growth/Roadmap";
import ResearchHeader from "@/components/admin/research/ResearchHeader";
import { requireRole } from "@/lib/auth";
import { daysUntil, isOpen, monthLabel, niceDate } from "@/lib/growth/dates";
import { loadResearch, SCH_STATUS_LABEL } from "@/lib/growth/research-data";
import { STAGES } from "@/lib/growth/research-plan";
import { KIND_ICON } from "@/lib/growth/types";
import { vnToday } from "@/lib/schedule";

export const metadata = { title: "Calendar · Research & Scholarship" };

type Ev = { date: string; title: string; href: string; tone: string; tag: string; done: boolean };

/** Month by month: every dated task, milestone and deadline, and when each scholarship round opens and closes. */
export default async function ResearchCalendar({ searchParams }: { searchParams: Promise<{ past?: string }> }) {
  await requireRole("admin");
  const { past } = await searchParams;
  const d = await loadResearch();
  const today = vnToday();
  const evs: Ev[] = [
    ...d.tasks
      .filter((t) => t.due_on)
      .map((t) => ({
        date: t.due_on!,
        title: `${KIND_ICON[t.kind]} ${t.title}`,
        href: `/admin/research/tasks#t-${t.id}`,
        tone: t.status === "done" ? "bg-lime-100" : isOpen(t) && daysUntil(t.due_on!, today) < 0 ? "bg-rose-100" : t.kind === "deadline" ? "bg-tang-100" : t.kind === "milestone" ? "bg-brand-50" : "bg-white",
        tag: t.status === "done" ? "Done" : t.owner ?? "",
        done: t.status === "done",
      })),
    ...d.scholarships.flatMap((s) => [
      ...(s.opens_on ? [{ date: s.opens_on, title: `🎓 ${s.name} round opens`, href: `/admin/research/scholarships#s-${s.id}`, tone: "bg-sky-100", tag: SCH_STATUS_LABEL[s.status], done: false }] : []),
      ...(s.closes_on ? [{ date: s.closes_on, title: `🎓 ${s.name} closes`, href: `/admin/research/scholarships#s-${s.id}`, tone: "bg-sky-100", tag: SCH_STATUS_LABEL[s.status], done: ["submitted", "interview", "offer", "accepted"].includes(s.status) }] : []),
    ]),
  ].sort((a, b) => a.date.localeCompare(b.date));
  const thisMonth = today.slice(0, 7);
  const months = [...new Set(evs.map((e) => e.date.slice(0, 7)))].filter((m) => past === "1" || m >= thisMonth);
  const hidden = [...new Set(evs.map((e) => e.date.slice(0, 7)))].filter((m) => m < thisMonth).length;
  const stageOf = (m: string) => STAGES.find((s) => `${m}-15` >= s.start && `${m}-15` <= s.end);

  return (
    <>
      <ResearchHeader active="calendar" title="Calendar" lead="Every date in one place: your tasks, conference and journal deadlines, and when each scholarship round opens and closes." />
      <section className="card">
        <Roadmap stages={STAGES} tasks={d.tasks} tasksHref="/admin/research/tasks" />
      </section>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        {hidden > 0 && <Link href={past === "1" ? "/admin/research/calendar" : "/admin/research/calendar?past=1"} className="btn-soft">{past === "1" ? "Hide past months" : `Show ${hidden} past month${hidden === 1 ? "" : "s"}`}</Link>}
        <span className="text-mute">Colours: <span className="badge bg-brand-50">milestone</span> <span className="badge bg-tang-100">deadline</span> <span className="badge bg-sky-100">scholarship</span> <span className="badge bg-rose-100">late</span> <span className="badge bg-lime-100">done</span></span>
      </div>
      {months.length === 0 && <p className="rounded-2xl border-2 border-dashed border-line p-6 text-center text-mute">No dates yet. Load the plan on the Overview, or add tasks with a date.</p>}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {months.map((m) => {
          const st = stageOf(m);
          const list = evs.filter((e) => e.date.startsWith(m));
          return (
            <section key={m} className={`card ${m === thisMonth ? "ring-4 ring-tang-500" : ""}`}>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold">{monthLabel(m)}</h2>
                {st && <span className="badge bg-paper-2">{st.key} · {st.name}</span>}
              </div>
              <ul className="mt-3 space-y-2">
                {list.map((e, i) => (
                  <li key={i}>
                    <Link href={e.href} className={`flex items-start gap-3 rounded-xl border-2 border-ink p-2 text-sm hover:shadow-[2px_2px_0_var(--color-ink)] ${e.tone}`}>
                      <span className="w-12 shrink-0 text-center"><b className="block font-display text-xl leading-none">{Number(e.date.slice(8))}</b><span className="text-[10px] text-mute uppercase">{niceDate(e.date).split(" ")[1]}</span></span>
                      <span className="min-w-0 flex-1">
                        <span className={`font-semibold ${e.done ? "text-mute line-through" : ""}`}>{e.title}</span>
                        {e.tag && <span className="block text-xs text-mute">{e.tag}</span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
