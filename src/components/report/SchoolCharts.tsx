"use client";

/** Every class side by side on the teacher's home page; one press opens a class's report. */
import { useRouter } from "next/navigation";
import { useState } from "react";
import { dm, IELTS_SKILLS, many, seen, SKILL_HEX, SKILL_NAME, type ClassGlance } from "@/lib/report/types";
import { ChartCard, Facts, Go, Lines, Part } from "./bits";
import { Bars, Columns, Empty } from "./charts";
import { Sheet, useReport } from "./Sheet";

const BLUE = "#2643f5";
const MEASURES = [["handed", "Work handed in"], ["avg", "Average mark"], ["active", "Active this week"]] as const;

export default function SchoolCharts({ classes, today }: { classes: ClassGlance[]; today: string }) {
  const router = useRouter();
  const { view, open, back, close } = useReport();
  const [m, setM] = useState<(typeof MEASURES)[number][0]>("handed");
  const value = (c: ClassGlance) => (m === "active" ? (c.students ? Math.round((c.active / c.students) * 100) : null) : c[m]);

  const c = view?.startsWith("class.") ? classes.find((x) => x.id === view.slice(6)) : undefined;
  const top = Math.max(1, c?.students ?? 1);
  return (
    <div data-live-report>
      <ChartCard
        title="Your classes at a glance" sub="Press a class to open its report."
        side={
          <div className="flex flex-wrap gap-1" role="group" aria-label="What to compare">
            {MEASURES.map(([k, label]) => <button key={k} type="button" aria-pressed={m === k} onClick={() => setM(k)} className={`chip cursor-pointer ${m === k ? "!bg-ink text-white" : "hover:border-ink"}`}>{label}</button>)}
          </div>
        }
      >
        <div key={m}>
          <Bars rows={classes.map((x) => {
            const v = value(x);
            return { key: x.id, label: x.name, value: v, text: m === "active" ? `${x.active} of ${x.students}` : v == null ? (m === "avg" ? "No marks yet" : "Nothing due yet") : `${v}%`, note: many(x.students, "student"), color: BLUE, onOpen: () => open(`class.${x.id}`) };
          })} />
        </div>
      </ChartCard>

      <Sheet view={view} onBack={back} onClose={close} eyebrow={c ? many(c.students, "student") : undefined} title={c?.name ?? "Report not found"}>
        {!c ? <Empty>This report is not here any more. Close this panel and pick another one.</Empty> : (
          <>
            <Facts items={[[c.handed == null ? "–" : `${c.handed}%`, "handed in"], [c.avg == null ? "–" : `${c.avg}%`, "average mark"], [String(c.toMark), "to mark"]]} />
            <Part title="Students who studied, week by week" note="The last eight weeks.">
              <Columns max={top} cols={c.weeks.map((w, i) => ({ key: w.monday, label: dm(w.monday), value: w.active, text: w.active ? String(w.active) : undefined, color: i === 7 ? BLUE : "#7d92ff", tip: [`${w.active} of ${c.students}`, i === 7 ? "This week" : `Week of ${dm(w.monday)}`], onOpen: () => router.push(`/teacher/classes/${c.id}/dashboard#report=active.${w.monday}`) }))} />
            </Part>
            <Part title="Skills" note="The class average in each skill.">
              <Bars rows={IELTS_SKILLS.map((s) => ({ key: s, label: SKILL_NAME[s], value: c.skills[s] ?? null, text: c.skills[s] == null ? "No marks yet" : `${c.skills[s]}%`, color: SKILL_HEX[s], onOpen: () => router.push(`/teacher/classes/${c.id}/dashboard#report=skill.${s}`) }))} />
            </Part>
            <Part title="Newest tasks past their deadline">
              <Lines rows={c.tasks.map((t) => ({ key: t.id, title: t.title, sub: `${t.handed} of ${c.students} handed in`, value: t.avg == null ? undefined : `${t.avg}%`, href: `/teacher/classes/${c.id}/dashboard#report=task.${t.id}` }))} empty="No deadlines have passed yet." />
            </Part>
            <Part title="Quiet for a week or more">
              <Lines rows={c.quiet.map((q) => ({ key: q.id, title: q.name, sub: `last studied ${seen(q.last, today)}`, href: `/teacher/students/${q.id}` }))} empty="Nobody. Every student has studied in the last seven days." />
            </Part>
            <Go href={`/teacher/classes/${c.id}/dashboard`}>Open the class dashboard</Go>
          </>
        )}
      </Sheet>
    </div>
  );
}
