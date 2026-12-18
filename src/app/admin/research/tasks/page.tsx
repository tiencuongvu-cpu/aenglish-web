import Link from "next/link";
import { Bar } from "@/components/admin/growth/ProgressRing";
import TaskForm from "@/components/admin/growth/TaskForm";
import TaskItem from "@/components/admin/growth/TaskItem";
import LoadPlanButton from "@/components/admin/growth/LoadPlanButton";
import ResearchHeader from "@/components/admin/research/ResearchHeader";
import { requireRole } from "@/lib/auth";
import { daysUntil, isOpen, progress } from "@/lib/growth/dates";
import { loadResearch } from "@/lib/growth/research-data";
import { STAGES } from "@/lib/growth/research-plan";
import { vnToday } from "@/lib/schedule";
import { loadPlan } from "../actions";

export const metadata = { title: "Tasks · Research & Scholarship" };

type Show = "open" | "late" | "done" | "all";

/** Every task, milestone and deadline of the programme, by stage, with filters and the add form. */
export default async function ResearchTasks({ searchParams }: { searchParams: Promise<{ stage?: string; show?: string; who?: string }> }) {
  await requireRole("admin");
  const sp = await searchParams;
  const d = await loadResearch();
  const today = vnToday();
  const stages = STAGES.map((s) => ({ key: s.key, name: s.name }));
  const show: Show = (["open", "late", "done", "all"] as const).includes(sp.show as Show) ? (sp.show as Show) : "all";
  const who = sp.who ?? "";
  const owners = [...new Set(d.tasks.map((t) => t.owner).filter(Boolean) as string[])].sort();
  const pick = d.tasks.filter(
    (t) =>
      (!sp.stage || t.stage === sp.stage) &&
      (!who || (t.owner ?? "").includes(who)) &&
      (show === "all" || (show === "open" && isOpen(t)) || (show === "done" && t.status === "done") || (show === "late" && isOpen(t) && !!t.due_on && daysUntil(t.due_on, today) < 0)),
  );
  const q = (p: Record<string, string | undefined>) => {
    const u = new URLSearchParams();
    const m = { stage: sp.stage, show: sp.show, who: sp.who, ...p };
    Object.entries(m).forEach(([k, v]) => v && u.set(k, v));
    const s = u.toString();
    return `/admin/research/tasks${s ? `?${s}` : ""}`;
  };
  const groups = [...STAGES.map((s) => ({ key: s.key as string | null, title: `${s.key} · ${s.name}`, months: s.months, goal: s.goal, doneWhen: s.doneWhen })), { key: null, title: "Other tasks", months: "", goal: "", doneWhen: "" }];
  const late = d.tasks.filter((t) => isOpen(t) && t.due_on && daysUntil(t.due_on, today) < 0).length;

  return (
    <>
      <ResearchHeader active="tasks" title="Tasks" lead="Everything in the plan, stage by stage. Tick a task when it is done; open it to tick its steps, read the notes, edit or delete." />

      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-bold text-mute">Show</span>
        {(
          [
            ["all", "All"],
            ["open", "Open"],
            ["late", `Late${late ? ` (${late})` : ""}`],
            ["done", "Done"],
          ] as [Show, string][]
        ).map(([k, l]) => (
          <Link key={k} href={q({ show: k === "all" ? undefined : k })} className={`chip border-2 font-bold ${show === k ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>{l}</Link>
        ))}
        <span className="ml-3 font-bold text-mute">Stage</span>
        <Link href={q({ stage: undefined })} className={`chip border-2 font-bold ${!sp.stage ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>All</Link>
        {STAGES.map((s) => (
          <Link key={s.key} href={q({ stage: s.key })} className={`chip border-2 font-bold ${sp.stage === s.key ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>{s.key}</Link>
        ))}
        {owners.length > 0 && (
          <>
            <span className="ml-3 font-bold text-mute">Who</span>
            <Link href={q({ who: undefined })} className={`chip border-2 font-bold ${!who ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>Everyone</Link>
            {["An", "Vu", "Claude", "Adviser"].filter((o) => owners.some((x) => x.includes(o))).map((o) => (
              <Link key={o} href={q({ who: o })} className={`chip border-2 font-bold ${who === o ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>{o}</Link>
            ))}
          </>
        )}
      </div>

      {d.ready && d.tasks.length === 0 && (
        <section className="card bg-brand-50">
          <h2 className="h2">No tasks yet</h2>
          <p className="mt-2 text-ink-2">Load the plan to start with every task, milestone and deadline of 2027–2028 already in place.</p>
          <div className="mt-4"><LoadPlanButton action={loadPlan} /></div>
        </section>
      )}

      {groups.map((g) => {
        const rows = pick.filter((t) => (g.key ? t.stage === g.key : !t.stage || !STAGES.some((s) => s.key === t.stage)));
        if (!rows.length) return null;
        const p = progress(d.tasks.filter((t) => (g.key ? t.stage === g.key : false)));
        return (
          <section key={g.title} className="card">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="h2">{g.title}</h2>
                {g.months && <p className="mt-1 text-sm text-mute">{g.months} · {g.goal}</p>}
                {g.doneWhen && <p className="mt-1 text-sm"><b>Done when:</b> {g.doneWhen}</p>}
              </div>
              {g.key && (
                <div className="w-48">
                  <p className="text-right text-sm font-bold">{p.done}/{p.total} done</p>
                  <Bar value={p.done} max={p.total} color="bg-lime-500" />
                </div>
              )}
            </div>
            <ul className="mt-4 space-y-2">{rows.map((t) => <TaskItem key={t.id} task={t} stages={stages} today={today} />)}</ul>
          </section>
        );
      })}
      {d.tasks.length > 0 && pick.length === 0 && <p className="rounded-2xl border-2 border-dashed border-line p-6 text-center text-mute">No task matches these filters. <Link href="/admin/research/tasks" className="font-bold underline">Show all</Link></p>}

      <section className="card bg-butter-100" id="add">
        <h2 className="h2">Add a task</h2>
        <p className="mt-1 text-sm text-ink-2">Milestones and deadlines also appear on the road on the Overview and on the Calendar. Every dated task gets email reminders 30, 14 and 3 days before.</p>
        <div className="mt-4"><TaskForm module="research" stages={stages} /></div>
      </section>
    </>
  );
}
