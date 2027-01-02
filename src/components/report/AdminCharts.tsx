"use client";

/** The school at a glance on the admin's Overview: every number, bar and class opens its own report. */
import { useState, type ReactNode } from "react";
import { dm, many } from "@/lib/report/types";
import { vnd } from "@/lib/fees";
import { ChartCard, Facts, Go, Lines, Part, Tile } from "./bits";
import { Bars, Columns, Empty, Split } from "./charts";
import { Sheet, useReport } from "./Sheet";

export type AdminClass = { id: string; name: string; course: string; teachers: string; students: number; handed: number | null; here: number | null; avg: number | null; toMark: number; missing: number; quiet: string[]; owed: number; overdue: number };
export type AdminReport = {
  feesOn: boolean;
  classes: AdminClass[];
  months: { month: string; received: number; byClass: { name: string; amount: number }[]; joined: { id: string; name: string }[] }[]; // oldest first
  weeks: { monday: string; active: number; of: number }[];
  bills: { paid: number; partial: number; due: number; overdue: number };
  owed: number;
  overdue: number;
  students: number;
  teachers: number;
};

const BLUE = "#2643f5";
const SOFT = "#7d92ff";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const mName = (m: string) => `${MONTHS[Number(m.slice(5)) - 1]} ${m.slice(0, 4)}`;
/** 12,500,000 as "12.5M", so it fits over a bar. */
const short = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, "")}M` : n >= 1000 ? `${Math.round(n / 1000)}K` : String(n));
const BILL = [["paid", "Paid", "#0f7446"], ["partial", "Part paid", "#ffc629"], ["due", "Due", "#cfcfd9"], ["overdue", "Overdue", "#e83d72"]] as const;
const MEASURES = [["handed", "Handed in"], ["avg", "Average mark"], ["here", "Attendance"], ["quiet", "Quiet students"], ["owed", "Fees owed"]] as const;
type Measure = (typeof MEASURES)[number][0];

export default function AdminCharts({ r, needs, today }: { r: AdminReport; needs: ReactNode; today: ReactNode }) {
  const { view, open, back, close } = useReport();
  const [m, setM] = useState<Measure>("handed");
  const now = r.months.at(-1)!;
  const week = r.weeks.at(-1)!;
  const counted = r.classes.filter((c) => c.handed != null && c.students);
  const handed = counted.length ? Math.round(counted.reduce((t, c) => t + c.handed! * c.students, 0) / counted.reduce((t, c) => t + c.students, 0)) : null;
  const maxOwed = Math.max(1, ...r.classes.map((c) => c.owed));
  const classBars = (k: Measure) => (
    <Bars rows={r.classes.map((c) => ({
      key: c.id, label: c.name, note: many(c.students, "student"), color: BLUE, onOpen: () => open(`class.${c.id}`),
      value: k === "owed" ? (c.owed / maxOwed) * 100 : k === "quiet" ? (c.students ? (c.quiet.length / c.students) * 100 : 0) : c[k],
      text: k === "owed" ? vnd(c.owed) : k === "quiet" ? `${c.quiet.length} of ${c.students}` : c[k] == null ? (k === "avg" ? "No marks yet" : k === "here" ? "No register yet" : "Nothing due yet") : `${c[k]}%`,
    }))} />
  );
  const topMoney = Math.max(1, ...r.months.map((x) => x.received));
  const moneyCols = (height: number) => <Columns height={height} max={topMoney * 1.15} cols={r.months.map((x, i) => ({ key: x.month, label: MONTHS[Number(x.month.slice(5)) - 1], value: x.received, text: x.received ? short(x.received) : undefined, color: i === r.months.length - 1 ? BLUE : SOFT, tip: [vnd(x.received), mName(x.month)], onOpen: () => open(`month.${x.month}`) }))} />;
  const weekCols = (height: number) => <Columns height={height} max={Math.max(1, ...r.weeks.map((w) => w.active)) * 1.15} cols={r.weeks.map((w, i) => ({ key: w.monday, label: dm(w.monday), value: w.active, text: String(w.active), color: i === r.weeks.length - 1 ? BLUE : SOFT, tip: [`${w.active} of ${w.of}`, i === r.weeks.length - 1 ? "This week" : `Week of ${dm(w.monday)}`], onOpen: () => open("study") }))} />;
  const joinCols = (height: number) => <Columns height={height} max={Math.max(1, ...r.months.map((x) => x.joined.length)) * 1.15} cols={r.months.map((x, i) => ({ key: x.month, label: MONTHS[Number(x.month.slice(5)) - 1], value: x.joined.length, text: String(x.joined.length), color: i === r.months.length - 1 ? BLUE : SOFT, tip: [many(x.joined.length, "new student"), mName(x.month)], onOpen: () => open(`joined.${x.month}`) }))} />;
  const off = <Empty>Fee tracking is not switched on yet.</Empty>;

  function report(): { eyebrow?: string; title: string; body: ReactNode } {
    const [kind, id = ""] = [(view ?? "").split(".")[0], (view ?? "").split(".").slice(1).join(".")];
    if (kind === "class") {
      const c = r.classes.find((x) => x.id === id);
      if (c) return {
        eyebrow: [c.course, c.teachers].filter(Boolean).join(" · "), title: c.name,
        body: (
          <>
            <Facts items={[[String(c.students), "students"], [c.handed == null ? "–" : `${c.handed}%`, "handed in"], [c.avg == null ? "–" : `${c.avg}%`, "average mark"], [c.here == null ? "–" : `${c.here}%`, "attendance"]]} />
            <Lines rows={[
              { key: "mark", title: "Waiting for marking", value: String(c.toMark), href: `/teacher/classes/${c.id}/dashboard#report=tasks.waiting` },
              { key: "missing", title: "Missing work", value: String(c.missing), href: `/teacher/classes/${c.id}/dashboard#report=tasks.missing` },
              { key: "all", title: "Every result, student by student", href: `/teacher/classes/${c.id}/dashboard#all-results` },
              { key: "owed", title: "Fees owed", sub: c.overdue ? `${vnd(c.overdue)} is overdue` : undefined, value: vnd(c.owed), href: `/teacher/classes/${c.id}#fees` },
            ]} />
            <Part title="Quiet for 7 days"><Lines rows={c.quiet.map((n, i) => ({ key: String(i), title: n }))} empty="Nobody. Every student has studied." /></Part>
            <div className="flex flex-wrap gap-2"><Go href={`/teacher/classes/${c.id}/dashboard`}>Open the class dashboard</Go></div>
          </>
        ),
      };
    }
    if (kind === "classes") return { eyebrow: "All classes", title: "Class by class", body: <>{MEASURES.map(([k, label]) => <Part key={k} title={label}>{r.classes.length ? classBars(k) : <Empty>No classes yet.</Empty>}</Part>)}<Go href="/admin/report">Open the class report</Go></> };
    if (kind === "study") return {
      eyebrow: "The whole school", title: `${week.active} of ${week.of} students studied this week`,
      body: (
        <>
          <Part title="Week by week">{weekCols(170)}</Part>
          <Part title="Quiet for 7 days, by class">{classBars("quiet")}</Part>
          <Go href="/admin/progress">See every student</Go>
        </>
      ),
    };
    if (kind === "money") return {
      eyebrow: "Fees", title: `${vnd(now.received)} received this month`,
      body: !r.feesOn ? off : (
        <>
          <Facts items={[[vnd(r.owed), "still owed"], [vnd(r.overdue), "overdue"]]} />
          <Part title="Received each month">{moneyCols(170)}</Part>
          <Part title="All bills">{BILL.some(([k]) => r.bills[k]) ? <Split parts={BILL.map(([k, name, color]) => ({ key: k, name, n: r.bills[k], color }))} onOpen={() => open("owed")} /> : <Empty>No bills yet.</Empty>}</Part>
          <Go href="/admin/fees">Open fees and revenue</Go>
        </>
      ),
    };
    if (kind === "owed") return {
      eyebrow: "Fees", title: `${vnd(r.owed)} still owed`,
      body: !r.feesOn ? off : <><Facts items={[[vnd(r.overdue), "overdue"], [String(r.bills.overdue), "overdue bills"]]} /><Part title="By class">{classBars("owed")}</Part><Go href="/admin/fees">Open fees and revenue</Go></>,
    };
    const x = r.months.find((y) => y.month === id);
    if (kind === "month" && x) return {
      eyebrow: "Fees received", title: mName(x.month),
      body: <><Facts items={[[vnd(x.received), "received"]]} /><Part title="By class">{x.byClass.length ? <Bars max={Math.max(...x.byClass.map((b) => b.amount))} rows={x.byClass.map((b) => ({ key: b.name, label: b.name, value: b.amount, text: vnd(b.amount), color: BLUE }))} /> : <Empty>Nothing was received in this month.</Empty>}</Part><button type="button" className="btn-soft" onClick={() => open("money")}>All months</button></>,
    };
    if (kind === "joined") return {
      eyebrow: "New students", title: x ? mName(x.month) : "The last six months",
      body: <>{!x && joinCols(170)}<Lines rows={(x ? [x] : [...r.months].reverse()).flatMap((y) => y.joined.map((s) => ({ key: s.id, title: s.name, sub: mName(y.month), href: `/teacher/students/${s.id}` })))} empty="No new students in this month." /><Go href="/admin/directory?tab=students">Open the students list</Go></>,
    };
    return { title: "Report not found", body: <Empty>This report is not here any more. Close this panel and pick another one.</Empty> };
  }
  const shown = view ? report() : null;

  return (
    <div className="space-y-3" data-live-report>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6" data-school-today>
        <Tile label="Students" value={String(r.students)} sub={`${now.joined.length} new this month`} onOpen={() => open("joined")} />
        <Tile label="Classes" value={String(r.classes.length)} sub={many(r.teachers, "teacher")} onOpen={() => open("classes")} />
        <Tile label="Studied this week" value={`${week.active}/${week.of}`} sub="students, since Monday" onOpen={() => open("study")} />
        <Tile label="Homework handed in" value={handed == null ? "–" : `${handed}%`} sub="of work past its deadline" onOpen={() => open("classes")} />
        <Tile label="Received this month" value={r.feesOn ? vnd(now.received) : "–"} sub={r.feesOn ? mName(now.month) : "not switched on yet"} onOpen={() => open("money")} />
        <Tile label="Fees still owed" value={r.feesOn ? vnd(r.owed) : "–"} sub={r.overdue ? `${vnd(r.overdue)} overdue` : "nothing overdue"} onOpen={() => open("owed")} />
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1fr_1.25fr_1fr] [&>*]:min-w-0">
        <div className="grid">{needs}</div>
        <ChartCard
          title="Classes" onOpen={() => open("classes")}
          side={<div className="order-last flex w-full flex-wrap gap-1" role="group" aria-label="What to compare">{MEASURES.map(([k, label]) => <button key={k} type="button" aria-pressed={m === k} onClick={() => setM(k)} className={`chip cursor-pointer ${m === k ? "!bg-ink text-white" : "hover:border-ink"}`}>{label}</button>)}</div>}
        >
          {r.classes.length ? <div key={m} className="dash-scroll" style={{ "--scroll": "210px" } as React.CSSProperties}>{classBars(m)}</div> : <Empty>No classes yet. Make one in Classes.</Empty>}
        </ChartCard>
        <div className="grid">{today}</div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <ChartCard title="Money received" sub="Each month, in đồng." onOpen={() => open("money")}>{r.feesOn ? moneyCols(110) : off}</ChartCard>
        <ChartCard title="Students who studied" sub="Each week." onOpen={() => open("study")}>{weekCols(110)}</ChartCard>
        <ChartCard title="New students" sub="Each month." onOpen={() => open("joined")}>{joinCols(110)}</ChartCard>
      </div>
      <p className="text-xs text-mute">Press any number, bar or class to open its report.</p>
      <Sheet view={view} onBack={back} onClose={close} eyebrow={shown?.eyebrow} title={shown?.title}>{shown?.body}</Sheet>
    </div>
  );
}
