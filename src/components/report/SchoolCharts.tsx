"use client";

/** Every class side by side on the teacher's home page; one press opens a class's report. */
import { useRouter } from "next/navigation";
import { useState } from "react";
import { dm, IELTS_SKILLS, many, seen, SKILL_HEX, SKILL_NAME, type ClassGlance, type Skill } from "@/lib/report/types";
import { ChartCard, Facts, Go, Lines, Part } from "./bits";
import { Bars, Columns, Empty } from "./charts";
import { Sheet, useReport } from "./Sheet";

const BLUE = "#2643f5";
const MEASURES = [["handed", "Work handed in"], ["avg", "Average mark"], ["here", "Attendance"], ["active", "Active this week"]] as const;

export default function SchoolCharts({ classes, today, weeks }: { classes: ClassGlance[]; today: string; /** students who studied in each of the last eight weeks, each person once */ weeks: { monday: string; active: number; of: number }[] }) {
  const router = useRouter();
  const { view, open, back, close } = useReport();
  const [m, setM] = useState<(typeof MEASURES)[number][0]>("handed");
  const value = (c: ClassGlance) => (m === "active" ? (c.students ? Math.round((c.active / c.students) * 100) : null) : c[m]);

  const c = view?.startsWith("class.") ? classes.find((x) => x.id === view.slice(6)) : undefined;
  const top = Math.max(1, c?.students ?? 1);
  const wk = view?.startsWith("week.") ? weeks.find((w) => w.monday === view.slice(5)) : undefined;
  const sk = IELTS_SKILLS.find((s) => view === `skills.${s}`);
  const skillMean = (s: Skill) => {
    const rows = classes.filter((x) => x.skills[s] != null && x.students);
    const n = rows.reduce((t, x) => t + x.students, 0);
    return n ? Math.round(rows.reduce((t, x) => t + x.skills[s]! * x.students, 0) / n) : null;
  };
  const weekName = (monday: string) => (monday === weeks.at(-1)?.monday ? "This week" : `Week of ${dm(monday)}`);
  return (
    <div className="space-y-3" data-live-report>
      <ChartCard
        title="Your classes at a glance" sub="Press a class to open its report."
        side={
          <div className="flex flex-wrap gap-1" role="group" aria-label="What to compare">
            {MEASURES.map(([k, label]) => <button key={k} type="button" aria-pressed={m === k} onClick={() => setM(k)} className={`chip cursor-pointer ${m === k ? "!bg-ink text-white" : "hover:border-ink"}`}>{label}</button>)}
          </div>
        }
      >
        <div key={m} className="dash-scroll" style={{ "--scroll": "220px" } as React.CSSProperties}>
          <Bars rows={classes.map((x) => {
            const v = value(x);
            return { key: x.id, label: x.name, value: v, text: m === "active" ? `${x.active} of ${x.students}` : v == null ? (m === "avg" ? "No marks yet" : m === "here" ? "No register yet" : "Nothing due yet") : `${v}%`, note: many(x.students, "student"), color: BLUE, onOpen: () => open(`class.${x.id}`) };
          })} />
        </div>
      </ChartCard>

      <div className="grid gap-3 md:grid-cols-2">
        <ChartCard title="Students who studied" sub="Each week, in all these classes.">
          <Columns height={130} max={Math.max(1, ...weeks.map((w) => w.of))} cols={weeks.map((w, i) => ({ key: w.monday, label: dm(w.monday), value: w.active, text: String(w.active), color: i === weeks.length - 1 ? BLUE : "#7d92ff", tip: [`${w.active} of ${w.of}`, weekName(w.monday)], onOpen: () => open(`week.${w.monday}`) }))} />
        </ChartCard>
        <ChartCard title="Skills" sub="The average mark over these classes.">
          <Bars rows={IELTS_SKILLS.map((s) => { const v = skillMean(s); return { key: s, label: SKILL_NAME[s], value: v, text: v == null ? "No marks yet" : `${v}%`, color: SKILL_HEX[s], onOpen: () => open(`skills.${s}`) }; })} />
        </ChartCard>
      </div>

      <Sheet view={view} onBack={back} onClose={close} eyebrow={c ? many(c.students, "student") : wk || sk ? "All these classes" : undefined} title={c?.name ?? (wk ? weekName(wk.monday) : sk ? SKILL_NAME[sk] : "Report not found")}>
        {wk ? (
          <>
            <Facts items={[[`${wk.active}/${wk.of}`, "students studied"]]} />
            <Part title="Class by class"><Bars rows={classes.map((x) => { const n = x.weeks.find((w) => w.monday === wk.monday)?.active ?? 0; return { key: x.id, label: x.name, value: x.students ? (n / x.students) * 100 : 0, text: `${n} of ${x.students}`, color: BLUE, onOpen: () => open(`class.${x.id}`) }; })} /></Part>
          </>
        ) : sk ? (
          <>
            <Facts items={[[skillMean(sk) == null ? "–" : `${skillMean(sk)}%`, "average mark"]]} />
            <Part title="Class by class"><Bars rows={classes.map((x) => ({ key: x.id, label: x.name, value: x.skills[sk] ?? null, text: x.skills[sk] == null ? "No marks yet" : `${x.skills[sk]}%`, color: SKILL_HEX[sk], onOpen: () => open(`class.${x.id}`) }))} /></Part>
          </>
        ) : !c ? <Empty>This report is not here any more. Close this panel and pick another one.</Empty> : (
          <>
            <Facts items={[[c.handed == null ? "–" : `${c.handed}%`, "handed in"], [c.avg == null ? "–" : `${c.avg}%`, "average mark"], [c.here == null ? "–" : `${c.here}%`, "attendance"], [String(c.toMark), "to mark"]]} />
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
