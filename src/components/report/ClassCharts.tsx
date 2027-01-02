"use client";

/** A class's live dashboard for its teacher and the admin: the whole class at once, and one press to the report behind any mark. */
import { useMemo, useState } from "react";
import {
  addDays, BINS, CRITERIA, dm, IELTS_SKILLS, initials, longDay, lowest, many, mean, meanPct, mondayOf, seen, SKILL_HEX, SKILL_NAME, STATE_HEX, STATE_NAME, STATES, sumTypes,
  type ClassReport, type ClassStudent, type Skill, type TaskState,
} from "@/lib/report/types";
import { Advice, ChartCard, Facts, Go, Lines, Part, Tile, type Line } from "./bits";
import { Bars, Calendar, Columns, DotLine, Empty, Legend, Mark, PeopleDots, Split } from "./charts";
import { Sheet, useReport } from "./Sheet";

const WEEKS = 13;
const BLUE = "#2643f5";
const b1 = (n: number) => n.toFixed(1);
type Measure = "avg" | Skill;
const MEASURES: [Measure, string][] = [["avg", "Class marks"], ...IELTS_SKILLS.map((k): [Measure, string] => [k, `IELTS ${SKILL_NAME[k]}`])];
const BANDS: [string, number, number][] = [["Below 5", -1, 5], ["5.0–5.5", 5, 6], ["6.0–6.5", 6, 7], ["7.0–7.5", 7, 8], ["8.0–9.0", 8, 10]];

export default function ClassCharts({ r, toMark }: { r: ClassReport; toMark: number }) {
  const { view, open, back, close } = useReport();
  const [measure, setMeasure] = useState<Measure>("avg");
  const [teachSkill, setTeachSkill] = useState<"writing" | "speaking">("writing");
  const n = r.students.length;

  const d = useMemo(() => {
    const first = addDays(mondayOf(r.today), -(WEEKS - 1) * 7);
    const days = Array.from({ length: WEEKS * 7 }, (_, i) => {
      const day = addDays(first, i);
      const monthStart = i % 7 === 0 && (i === 0 ? day.slice(8) < "22" : day.slice(5, 7) !== addDays(day, -7).slice(5, 7));
      return { day, n: r.log[day]?.length ?? 0, month: monthStart ? dm(day).split(" ")[1] : null };
    });
    const person = new Map(r.students.map((s) => [s.id, s]));
    const tasks = r.tasks.map((t) => {
      const by = Object.fromEntries(STATES.map((k) => [k, r.students.filter((s) => s.cells[t.id]?.s === k)])) as Record<TaskState, ClassStudent[]>;
      return { ...t, by, avg: meanPct(r.students.map((s) => s.cells[t.id]?.p ?? null)) };
    });
    // The bars show tasks that are due or already have work; course homework set for later weeks stays out.
    const live = tasks.filter((t) => t.by.marked.length + t.by.waiting.length + t.by.missing.length > 0).sort((a, b) => String(b.due ?? b.at).localeCompare(String(a.due ?? a.at)));
    const count = (k: TaskState) => tasks.reduce((x, t) => x + t.by[k].length, 0);
    const skills = IELTS_SKILLS.map((k) => ({ k, v: meanPct(r.students.flatMap((s) => tasks.filter((t) => t.skill === k).map((t) => s.cells[t.id]?.p ?? null))) }));
    const crits = Object.fromEntries((["writing", "speaking"] as const).map((k) => {
      const rows = r.students.map((s) => s.crits[k]).filter((x): x is number[] => !!x);
      return [k, { n: rows.length, avg: rows.length ? [0, 1, 2, 3].map((i) => mean(rows.map((x) => x[i]))!) : null }];
    })) as Record<"writing" | "speaking", { n: number; avg: number[] | null }>;
    const monday = mondayOf(r.today);
    const week = Array.from({ length: 7 }, (_, k) => addDays(monday, k));
    const active = r.students.filter((s) => week.some((x) => r.log[x]?.some((p) => p.id === s.id)));
    const here = r.students.map((s) => s.here).filter((x): x is number => x != null);
    const units = r.students.map((s) => s.units).filter((x): x is number => x != null);
    return {
      days, person, tasks, live, count, skills, crits, active,
      quiet: r.students.filter((s) => !s.lastDay || s.lastDay <= addDays(r.today, -7)),
      avg: meanPct(r.students.flatMap((s) => Object.values(s.cells).map((c) => c.p))),
      here: here.length ? Math.round(mean(here)!) : null,
      units: r.course && units.length ? mean(units) : null,
      due: live.filter((t) => t.due && t.due < r.today),
    };
  }, [r]);
  const handed = d.due.length && n ? Math.round((d.due.reduce((x, t) => x + t.by.marked.length + t.by.waiting.length, 0) / (d.due.length * n)) * 100) : null;
  const top = Math.max(1, Math.min(n, Math.max(...d.days.map((x) => x.n))));

  const personLine = (s: ClassStudent, sub: string, value?: string): Line => ({ key: s.id, title: s.name, sub, value, onOpen: () => open(`student.${s.id}`) });
  const score = (s: ClassStudent, m: Measure) => s[m];
  const show = (v: number, m: Measure) => (m === "avg" ? `${v}%` : `Band ${b1(v)}`);
  const groupsFor = (m: Measure) => {
    const bins = m === "avg" ? BINS : BANDS;
    const groups = bins.map(([label, lo, hi]) => ({ label, people: r.students.filter((s) => score(s, m) != null && score(s, m)! >= lo && score(s, m)! < hi) }));
    const none = r.students.filter((s) => score(s, m) == null);
    return none.length ? [...groups, { label: "No marks", people: none }] : groups;
  };
  const dots = (m: Measure) => (
    <PeopleDots
      onOpen={(id) => open(`student.${id}`)}
      groups={groupsFor(m).map((g) => ({ label: g.label, people: g.people.map((s) => ({ id: s.id, initials: initials(s.name), flag: s.missing > 0, tip: [s.name, [score(s, m) == null ? "no marks yet" : show(score(s, m)!, m), s.missing ? `${s.missing} missing` : ""].filter(Boolean).join(" · ")] })) }))}
    />
  );
  const critBars = (k: "writing" | "speaking") => {
    const avg = d.crits[k].avg;
    if (!avg) return <Empty>No marked {SKILL_NAME[k]} yet.</Empty>;
    const low = lowest(avg);
    return <Bars max={9} rows={avg.map((c, i) => ({ key: String(i), label: CRITERIA[k][i][0], value: c, text: b1(c), note: i === low ? "lowest" : undefined, color: SKILL_HEX[k], onOpen: () => open(`crit.${k}.${i}`) }))} />;
  };
  const taskRow = (t: (typeof d.tasks)[number]) => {
    const parts = STATES.filter((k) => t.by[k].length);
    return (
      <li key={t.id}>
        <Mark tip={[t.title, STATES.filter((k) => t.by[k].length).map((k) => `${STATE_NAME[k]}: ${t.by[k].length}`).join(" · ")]} onOpen={() => open(`task.${t.id}`)} className="rp-track block w-full px-2 py-1.5 text-left">
          <span className="flex items-baseline justify-between gap-3 text-sm">
            <span className="min-w-0 truncate font-semibold">{t.title}</span>
            <span className="shrink-0 text-xs text-mute">{t.avg == null ? (t.due ? `due ${dm(t.due)}` : "") : <b className="text-sm text-ink tabular-nums">{t.avg}%</b>}</span>
          </span>
          <span className="mt-1 flex h-3 gap-0.5">
            {parts.map((k) => <span key={k} className="rp-fill rp-right block h-full rounded-[3px]" style={{ flex: `${t.by[k].length} 1 0`, background: STATE_HEX[k] }} />)}
          </span>
        </Mark>
      </li>
    );
  };

  function report(): { eyebrow?: string; title: string; body: React.ReactNode } {
    const v = view ?? "";
    const [kind, ...rest] = v.split(".");
    const id = rest.join(".");

    if (kind === "student") {
      const s = d.person.get(id);
      if (s) {
        const cells = d.tasks.filter((t) => s.cells[t.id]).sort((a, b) => String(a.due ?? a.at).localeCompare(String(b.due ?? b.at)));
        const marked = cells.filter((t) => s.cells[t.id].p != null);
        const missing = cells.filter((t) => s.cells[t.id].s === "missing");
        const strip = Array.from({ length: 28 }, (_, i) => addDays(r.today, i - 27));
        const studied = strip.filter((x) => r.log[x]?.some((p) => p.id === s.id)).length;
        const bands = (k: Skill) => s.bands.filter((x) => x.skill === k);
        return {
          eyebrow: `Last studied ${seen(s.lastDay, r.today)}`, title: s.name,
          body: (
            <>
              <Facts items={[[s.avg == null ? "–" : `${s.avg}%`, "average mark"], [String(s.missing), s.missing === 1 ? "task missing" : "tasks missing"], [`${studied}/28`, "days studied"]]} />
              <Part title="Marks, oldest to newest">
                {marked.length ? (
                  <>
                    <Columns max={100} ticks={[0, 50, 100]} guide={s.avg == null ? undefined : { at: s.avg, name: `Average ${s.avg}%` }} cols={marked.slice(-16).map((t) => ({ key: t.id, value: s.cells[t.id].p, color: SKILL_HEX[t.skill], tip: [`${s.cells[t.id].p}%`, t.title], onOpen: () => open(`task.${t.id}`) }))} />
                    <Legend items={IELTS_SKILLS.filter((k) => marked.slice(-16).some((t) => t.skill === k)).map((k) => [SKILL_NAME[k], SKILL_HEX[k]])} />
                  </>
                ) : <Empty>No marked tasks yet.</Empty>}
              </Part>
              {IELTS_SKILLS.filter((k) => bands(k).length).map((k) => (
                <Part key={k} title={`IELTS ${SKILL_NAME[k]} bands`}>
                  <DotLine min={3} max={9} ticks={[3, 5, 7, 9]} color={SKILL_HEX[k]} points={bands(k).map((x, i) => ({ key: String(i), value: x.band, tip: [`Band ${b1(x.band)}`, dm(x.at)], onOpen: () => open(`bands.${k}`) }))} />
                </Part>
              ))}
              <Part title="Study in the last four weeks">
                <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1">
                  {strip.map((x, i) => {
                    const on = r.log[x]?.find((p) => p.id === s.id);
                    return <Mark key={x} tip={[on ? on.kinds.join(", ") : "No study", longDay(x)]} onOpen={() => open(`day.${x}`)} x={((i % 14) / 13) * 100} className="aspect-square max-h-8 w-full"><span className="rp-fill block h-full w-full rounded" style={{ background: on ? BLUE : "#f0f0f4" }} /></Mark>;
                  })}
                </div>
              </Part>
              {missing.length > 0 && <Part title="Missing work"><Lines rows={missing.map((t) => ({ key: t.id, title: t.title, color: STATE_HEX.missing, sub: t.due ? `was due ${dm(t.due)}` : undefined, onOpen: () => open(`task.${t.id}`) }))} /></Part>}
              <Go href={`/teacher/students/${s.id}`}>Full progress and notes</Go>
            </>
          ),
        };
      }
    }

    if (kind === "task") {
      const t = d.tasks.find((x) => x.id === id);
      if (t) {
        const scored = r.students.filter((s) => s.cells[t.id]?.p != null);
        const list = STATES.flatMap((k) => [...t.by[k]].sort((a, b) => (a.cells[t.id].p ?? 0) - (b.cells[t.id].p ?? 0)));
        return {
          eyebrow: [SKILL_NAME[t.skill], t.due ? `due ${dm(t.due)}` : "no deadline"].join(" · "), title: t.title,
          body: (
            <>
              <Facts items={[[t.avg == null ? "–" : `${t.avg}%`, "average mark"], [`${t.by.marked.length + t.by.waiting.length}/${n}`, "handed in"], [String(t.by.missing.length), "missing"]]} />
              <Split parts={STATES.map((k) => ({ key: k, name: STATE_NAME[k], n: t.by[k].length, color: STATE_HEX[k] }))} onOpen={(k) => open(`taskstate.${t.id}.${k}`)} />
              {scored.length > 0 && (
                <Part title="How the marks spread" note="Each dot is a student.">
                  <PeopleDots onOpen={(x) => open(`student.${x}`)} groups={BINS.map(([label, lo, hi]) => ({ label, people: scored.filter((s) => s.cells[t.id].p! >= lo && s.cells[t.id].p! < hi).map((s) => ({ id: s.id, initials: initials(s.name), tip: [s.name, `${s.cells[t.id].p}%`] })) }))} />
                </Part>
              )}
              <Part title="Student by student"><Lines rows={list.map((s) => ({ ...personLine(s, STATE_NAME[s.cells[t.id].s], s.cells[t.id].p == null ? undefined : `${s.cells[t.id].p}%`), color: STATE_HEX[s.cells[t.id].s] }))} /></Part>
              <Go href={`/teacher/assignments/${t.id}`}>{t.by.waiting.length ? `Mark ${many(t.by.waiting.length, "answer")}` : "Open the task"}</Go>
            </>
          ),
        };
      }
    }
    if (kind === "taskstate") {
      const t = d.tasks.find((x) => x.id === rest[0]);
      const k = rest[1] as TaskState;
      if (t && k in STATE_NAME) return { eyebrow: t.title, title: STATE_NAME[k], body: <><Lines rows={t.by[k].map((s) => personLine(s, `last studied ${seen(s.lastDay, r.today)}`, s.cells[t.id].p == null ? undefined : `${s.cells[t.id].p}%`))} empty="No students here." /><Go href={`/teacher/assignments/${t.id}`}>Open the task</Go></> };
    }

    if (kind === "tasks") {
      const k = STATES.find((x) => x === id);
      const rows = d.tasks.filter((t) => (k ? t.by[k].length : true)).sort((a, b) => String(b.due ?? b.at).localeCompare(String(a.due ?? a.at)));
      return {
        eyebrow: "Class work", title: k ? STATE_NAME[k] : "All tasks",
        body: (
          <>
            {!k && <Split parts={STATES.map((x) => ({ key: x, name: STATE_NAME[x], n: d.count(x), color: STATE_HEX[x] }))} onOpen={(x) => open(`tasks.${x}`)} />}
            {k === "missing" && (
              <Part title="Who is missing work">
                <Lines rows={r.students.filter((s) => s.missing).sort((a, b) => b.missing - a.missing).map((s) => personLine(s, `last studied ${seen(s.lastDay, r.today)}`, String(s.missing)))} empty="Nobody is missing work." />
              </Part>
            )}
            <Part title={k === "missing" ? "Which tasks" : "Task by task"}>
              <Lines rows={rows.map((t) => ({ key: t.id, title: t.title, color: SKILL_HEX[t.skill], sub: [SKILL_NAME[t.skill], t.due ? `due ${dm(t.due)}` : "", k ? many(t.by[k].length, "student") : `${t.by.marked.length + t.by.waiting.length} of ${n} handed in`].filter(Boolean).join(" · "), value: t.avg == null ? undefined : `${t.avg}%`, onOpen: () => open(`task.${t.id}`) }))} empty="No tasks here." />
            </Part>
          </>
        ),
      };
    }

    if (kind === "marks") {
      return {
        eyebrow: "Class work", title: d.avg == null ? "Marks" : `Class average ${d.avg}%`,
        body: d.avg == null ? <Empty>No marked work yet.</Empty> : (
          <>
            <Part title="Where each student stands" note="Each dot is a student's average. A red mark means work is missing.">{dots("avg")}</Part>
            <Part title="Skills">{skillBars()}</Part>
            <Part title="Lowest average first"><Lines rows={r.students.filter((s) => s.avg != null).sort((a, b) => a.avg! - b.avg!).map((s) => personLine(s, `${many(s.done, "task")} handed in${s.missing ? ` · ${s.missing} missing` : ""}`, `${s.avg}%`))} /></Part>
          </>
        ),
      };
    }

    if (kind === "skill" && id in SKILL_NAME) {
      const k = id as Skill;
      const tasks = d.tasks.filter((t) => t.skill === k).sort((a, b) => String(a.due ?? a.at).localeCompare(String(b.due ?? b.at)));
      const scored = tasks.filter((t) => t.avg != null);
      const people = r.students.map((s) => ({ s, v: meanPct(tasks.map((t) => s.cells[t.id]?.p ?? null)) })).filter((x): x is { s: ClassStudent; v: number } => x.v != null).sort((a, b) => a.v - b.v);
      return {
        eyebrow: "Class work", title: SKILL_NAME[k],
        body: (
          <>
            {scored.length ? <Part title="The class average in each task"><Columns max={100} ticks={[0, 50, 100]} cols={scored.slice(-14).map((t) => ({ key: t.id, value: t.avg, color: SKILL_HEX[k], tip: [`${t.avg}%`, t.title], onOpen: () => open(`task.${t.id}`) }))} /></Part> : <Empty>No marked {SKILL_NAME[k]} tasks yet.</Empty>}
            {people.length > 0 && <Part title="Students, lowest first"><Bars rows={people.map(({ s, v: p }) => ({ key: s.id, label: s.name, value: p, text: `${p}%`, color: SKILL_HEX[k], onOpen: () => open(`student.${s.id}`) }))} /></Part>}
          </>
        ),
      };
    }

    if (kind === "bands" && id in SKILL_NAME) {
      const k = id as Skill;
      const people = r.students.filter((s) => s[k] != null).sort((a, b) => a[k]! - b[k]!);
      return {
        eyebrow: "IELTS", title: `${SKILL_NAME[k]} bands`,
        body: (
          <>
            <Part title="Where each student stands" note="The average of each student's last five answers.">{dots(k)}</Part>
            {k === "writing" || k === "speaking" ? (
              <Part title="The four criteria" note="The class average. Press one to see who needs it most.">{critBars(k)}</Part>
            ) : (
              <Part title="Question types, weakest first" note="Right answers in each student's last five tests."><Bars rows={sumTypes(r.students.map((s) => ({ types: s.types[k] }))).map((x) => ({ key: x.label, label: x.label, note: `${x.right} of ${x.total}`, value: x.pct, text: `${x.pct}%`, color: SKILL_HEX[k] }))} /></Part>
            )}
            <Part title="Lowest band first"><Lines rows={people.map((s) => personLine(s, many(s.bands.filter((x) => x.skill === k).length, "recent answer"), b1(s[k]!)))} empty="No marked answers yet." /></Part>
          </>
        ),
      };
    }

    if (kind === "crit" && (rest[0] === "writing" || rest[0] === "speaking")) {
      const k = rest[0];
      const i = Number(rest[1]);
      const c = CRITERIA[k][i];
      if (c) {
        const people = r.students.filter((s) => s.crits[k]).sort((a, b) => a.crits[k]![i] - b.crits[k]![i]);
        return {
          eyebrow: `IELTS ${SKILL_NAME[k]}`, title: c[0],
          body: (
            <>
              <Facts items={[[d.crits[k].avg ? b1(d.crits[k].avg![i]) : "–", "class average"], [String(people.length), people.length === 1 ? "student marked" : "students marked"]]} />
              <Advice title="One thing to teach">{c[1]}</Advice>
              <Part title="Students, lowest first" note="The average of their last five answers."><Bars max={9} rows={people.map((s) => ({ key: s.id, label: s.name, value: s.crits[k]![i], text: b1(s.crits[k]![i]), color: SKILL_HEX[k], onOpen: () => open(`student.${s.id}`) }))} /></Part>
            </>
          ),
        };
      }
    }

    if (kind === "day") {
      const here = r.log[id] ?? [];
      const away = r.students.filter((s) => !here.some((p) => p.id === s.id));
      return {
        eyebrow: seen(id, r.today), title: longDay(id),
        body: (
          <>
            <Facts items={[[`${here.length}/${n}`, "students studied"]]} />
            <Lines rows={here.flatMap((p) => (d.person.get(p.id) ? [personLine(d.person.get(p.id)!, p.kinds.join(", "))] : []))} empty="Nobody studied on this day." />
            {here.length > 0 && away.length > 0 && <Part title="No study saved"><Lines rows={away.map((s) => personLine(s, `last studied ${seen(s.lastDay, r.today)}`))} /></Part>}
          </>
        ),
      };
    }

    if (kind === "active") {
      const monday = /^\d{4}-\d\d-\d\d$/.test(id) ? mondayOf(id) : mondayOf(r.today);
      const now = monday === mondayOf(r.today);
      const week = Array.from({ length: 7 }, (_, k) => addDays(monday, k));
      const active = r.students.filter((s) => week.some((x) => r.log[x]?.some((p) => p.id === s.id)));
      return {
        eyebrow: now ? "Since Monday" : `Week of ${dm(monday)}`, title: `${active.length} of ${n} students studied`,
        body: (
          <>
            <Columns max={Math.max(1, n)} cols={week.map((x) => { const k = r.log[x]?.length ?? 0; return { key: x, label: longDay(x).slice(0, 3), value: k, text: k ? String(k) : undefined, color: BLUE, tip: [many(k, "student"), longDay(x)], onOpen: () => open(`day.${x}`) }; })} />
            {!now && <Part title="Who studied"><Lines rows={active.map((s) => personLine(s, many(week.filter((x) => r.log[x]?.some((p) => p.id === s.id)).length, "day")))} empty="Nobody studied in this week." /></Part>}
            <Part title="Quiet for a week or more"><Lines rows={d.quiet.map((s) => personLine(s, `last studied ${seen(s.lastDay, r.today)}`))} empty="Nobody. Every student has studied in the last seven days." /></Part>
            <Part title="Longest streaks"><Lines rows={r.students.filter((s) => s.streak > 0).sort((a, b) => b.streak - a.streak).slice(0, 5).map((s) => personLine(s, `last studied ${seen(s.lastDay, r.today)}`, many(s.streak, "day")))} empty="No streaks yet." /></Part>
          </>
        ),
      };
    }
    return { title: "Report not found", body: <Empty>This report is not here any more. Close this panel and pick another one.</Empty> };
  }

  function skillBars() {
    return <Bars rows={d.skills.map(({ k, v }) => ({ key: k, label: SKILL_NAME[k], value: v, text: v == null ? "No marks yet" : `${v}%`, color: SKILL_HEX[k], onOpen: () => open(`skill.${k}`) }))} />;
  }

  const shown = view ? report() : null;
  const teach = (["writing", "speaking"] as const).filter((k) => d.crits[k].avg);
  const crit = teach.includes(teachSkill) ? teachSkill : (teach[0] ?? "writing");
  return (
    <section className="space-y-3" data-live-report>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <Tile label="Class average" value={d.avg == null ? "–" : `${d.avg}%`} sub="of all marked work" onOpen={() => open("marks")} />
        <Tile label="Handed in" value={handed == null ? "–" : `${handed}%`} sub={d.count("missing") ? `${d.count("missing")} missing` : "of tasks past their deadline"} onOpen={() => open(d.count("missing") ? "tasks.missing" : "tasks")} />
        <Tile label="To mark" value={String(toMark)} sub="handed in, not marked" onOpen={() => open("tasks.waiting")} />
        <Tile label="Active this week" value={`${d.active.length}/${n}`} sub={d.quiet.length ? `${d.quiet.length} quiet for a week` : "nobody is quiet"} onOpen={() => open("active")} />
        <Tile label="Attendance" value={d.here == null ? "–" : `${d.here}%`} sub={r.sessions.length ? `in ${many(r.sessions.length, "lesson")}` : "no register yet"} onOpen={() => open("rec.col.here")} />
        {r.course ? <Tile label="Course units" value={d.units == null ? "–" : `${Math.round(d.units * 10) / 10}/${r.course.units.length}`} sub="finished, on average" onOpen={() => open("rec.col.units")} /> : <Tile label="Tasks" value={String(r.tasks.length)} sub="set so far" onOpen={() => open("tasks")} />}
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <ChartCard
          title="Where each student stands" sub="Each dot is a student. A red mark means work is missing." onOpen={() => open(measure === "avg" ? "marks" : `bands.${measure}`)}
          side={
            <div className="flex flex-wrap gap-1" role="group" aria-label="What to show">
              {MEASURES.filter(([m]) => m === "avg" || r.students.some((s) => s[m] != null)).map(([m, label]) => <button key={m} type="button" aria-pressed={measure === m} onClick={() => setMeasure(m)} className={`chip cursor-pointer ${measure === m ? "!bg-ink text-white" : "hover:border-ink"}`}>{label}</button>)}
            </div>
          }
        >
          {n ? <div key={measure}>{dots(measure)}</div> : <Empty>No students yet.</Empty>}
        </ChartCard>
        <ChartCard title="Study days" sub="Darker means more students studied." onOpen={() => open("active")}>
          <Calendar days={d.days} today={r.today} top={top} tip={(day, k) => [many(k, "student"), longDay(day)]} onOpen={(day) => open(`day.${day}`)} />
        </ChartCard>
      </div>

      <div className={`grid gap-3 md:grid-cols-2 ${teach.length ? "xl:grid-cols-[1.25fr_1fr_1fr]" : ""}`}>
        <ChartCard title="Tasks" sub="The newest four, with the average mark at the end." onOpen={() => open("tasks")}>
          {d.live.length ? (
            <>
              <ul>{d.live.slice(0, 4).map(taskRow)}</ul>
              <Legend items={STATES.map((k) => [STATE_NAME[k], STATE_HEX[k]])} />
            </>
          ) : <Empty>Nothing is due or handed in yet.</Empty>}
        </ChartCard>
        <ChartCard title="Skills" sub="The class average in each skill." onOpen={() => open("marks")}>{skillBars()}</ChartCard>
        {teach.length > 0 && (
          <ChartCard
            title="What to teach next" onOpen={() => open(`bands.${crit}`)} className="md:col-span-2 xl:col-span-1"
            side={teach.length > 1 ? (
              <div className="order-last flex w-full gap-1" role="group" aria-label="Which skill">
                {teach.map((k) => <button key={k} type="button" aria-pressed={crit === k} onClick={() => setTeachSkill(k)} className={`chip cursor-pointer ${crit === k ? "!bg-ink text-white" : "hover:border-ink"}`}>{SKILL_NAME[k]}</button>)}
              </div>
            ) : undefined}
          >
            <div key={crit}>{critBars(crit)}</div>
          </ChartCard>
        )}
      </div>

      <p className="text-xs text-mute">Press any number, bar, dot or day to open its report.</p>
      <Sheet view={view} onBack={back} onClose={close} eyebrow={shown?.eyebrow} title={shown?.title}>{shown?.body}</Sheet>
    </section>
  );
}
