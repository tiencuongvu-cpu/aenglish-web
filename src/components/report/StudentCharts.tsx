"use client";

/**
 * One student's live dashboard: on "My dashboard" > Progress (`you`) and on the teacher's page about the
 * student. Press any tile, bar, dot or day and its own report opens in the side panel.
 */
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { overallBand } from "@/lib/ielts-rounding";
import {
  addDays, CRITERIA, critAverages, daysBetween, dm, IELTS_SKILLS, longDay, lowest, many, meanPct, mondayOf, seen, SKILL_HEX, SKILL_NAME, STATE_HEX, STATE_NAME, STATES, sumTypes,
  type Attempt, type LessonRow, type Skill, type StudentReport, type TaskRow, type TaskState,
} from "@/lib/report/types";
import { Advice, ChartCard, Facts, Go, Lines, Part, Tile, type Line } from "./bits";
import { Bars, Calendar, Columns, DotLine, Empty, Legend, Split } from "./charts";
import { Sheet, useReport } from "./Sheet";

const WEEKS = 13;
const KEY = "aenglish.targetBand";
const TARGETS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
const BLUE = "#2643f5";
const b1 = (n: number) => n.toFixed(1);
const PRACTISE: Record<Skill, string> = { listening: "/tests#listening", reading: "/tests#reading", writing: "/writing", speaking: "/speaking" };
const KIND_NAME: Record<string, string> = { lesson: "Lessons", writing: "Writing", speaking: "Speaking", pig: "Pig Talk", review: "Word reviews", game: "Word game", level: "Level checks" };

type Props = { r: StudentReport; you: boolean; name?: string };

export default function StudentCharts({ r, you, name = "" }: Props) {
  const { view, open, back, close } = useReport();
  const [target, setTarget] = useState(7);
  useEffect(() => {
    const t = Number(localStorage.getItem(KEY));
    if (TARGETS.includes(t)) setTarget(t);
  }, []);

  const d = useMemo(() => {
    const first = addDays(mondayOf(r.today), -(WEEKS - 1) * 7);
    const days = Array.from({ length: WEEKS * 7 }, (_, i) => {
      const day = addDays(first, i);
      const monthStart = i % 7 === 0 && (i === 0 ? day.slice(8) < "22" : day.slice(5, 7) !== addDays(day, -7).slice(5, 7));
      return { day, n: r.log[day]?.length ?? 0, month: monthStart ? dm(day).split(" ")[1] : null };
    });
    const weeks = Array.from({ length: 8 }, (_, i) => addDays(mondayOf(r.today), (i - 7) * 7)).map((monday) => ({ monday, items: Array.from({ length: 7 }, (_, k) => r.log[addDays(monday, k)] ?? []).flat() }));
    const bySkill = Object.fromEntries(IELTS_SKILLS.map((s) => [s, r.attempts.filter((a) => a.skill === s)])) as Record<Skill, Attempt[]>;
    const latest = IELTS_SKILLS.map((s) => bySkill[s].at(-1)?.band ?? null);
    const marked = r.tasks.filter((t): t is TaskRow & { pct: number } => t.pct != null);
    const states = Object.fromEntries(STATES.map((s) => [s, r.tasks.filter((t) => t.state === s)])) as Record<TaskState, TaskRow[]>;
    return {
      days, weeks, bySkill, latest, marked, states,
      overall: latest.every((x) => x != null) ? overallBand(...(latest as [number, number, number, number])) : null,
      avg: meanPct(marked.map((t) => t.pct)),
      lessonAvg: meanPct(r.lessons.map((l) => l.pct)),
      due: states.marked.length + states.waiting.length + states.missing.length,
    };
  }, [r]);

  const taskLine = (t: TaskRow): Line => ({
    key: t.id, title: t.title, color: STATE_HEX[t.state],
    sub: [SKILL_NAME[t.skill], t.state === "waiting" && t.pct != null ? "scored automatically" : STATE_NAME[t.state], t.late ? "handed in late" : "", t.at ? dm(t.at) : t.due ? `due ${dm(t.due)}` : ""].filter(Boolean).join(" · "),
    value: t.pct != null ? `${t.pct}%` : undefined, onOpen: () => open(`task.${t.id}`),
  });
  const attLine = (a: Attempt): Line => ({ key: a.id, title: a.label, color: SKILL_HEX[a.skill], sub: [dm(a.at), a.note, a.estimate ? "quick estimate" : ""].filter(Boolean).join(" · "), value: b1(a.band), onOpen: () => open(`att.${a.skill}.${a.id}`) });
  const lessonLine = (l: LessonRow): Line => ({ key: l.slug, title: l.title, sub: [dm(l.at), l.level, `${l.done} of ${l.all} exercises`].filter(Boolean).join(" · "), value: `${l.pct}%`, color: BLUE, onOpen: () => open(`lesson.${l.slug}`) });
  const bandLine = (s: Skill, height?: number, last = 8) => (
    <DotLine
      points={d.bySkill[s].slice(-last).map((a) => ({ key: a.id, value: a.band, tip: [`Band ${b1(a.band)}`, `${a.label} · ${dm(a.at)}`], onOpen: () => open(`att.${s}.${a.id}`) }))}
      min={3} max={9} ticks={[3, 5, 7, 9]} color={SKILL_HEX[s]} target={you ? target : undefined} height={height}
    />
  );
  const taskCols = (rows: (TaskRow & { pct: number })[], text = false) =>
    rows.map((t) => ({ key: t.id, value: t.pct, text: text ? String(t.pct) : undefined, color: SKILL_HEX[t.skill], tip: [`${t.pct}%`, t.title] as [string, string], onOpen: () => open(`task.${t.id}`) }));
  const skillBars = IELTS_SKILLS.map((s) => {
    const rows = d.marked.filter((t) => t.skill === s);
    const v = meanPct(rows.map((t) => t.pct));
    return { key: s, label: SKILL_NAME[s], value: v, text: v == null ? "No marks yet" : `${v}%`, note: rows.length ? many(rows.length, "task") : undefined, color: SKILL_HEX[s], onOpen: () => open(`cskill.${s}`) };
  });
  const quietTasks = !r.tasks.length;
  const noBands = !r.attempts.length;

  // ---------------------------------------------------------------- the reports
  function report(): { eyebrow?: string; title: string; body: React.ReactNode } {
    const v = view ?? "";
    const dot = v.indexOf(".");
    const kind = dot < 0 ? v : v.slice(0, dot);
    const id = dot < 0 ? "" : v.slice(dot + 1);

    if (kind === "study") {
      const byWeekday = Array.from({ length: 7 }, (_, k) => d.days.filter((x, i) => i % 7 === k && x.n > 0).length);
      const kinds = new Map<string, number>();
      for (const items of Object.values(r.log)) for (const x of items) kinds.set(x.kind, (kinds.get(x.kind) ?? 0) + 1);
      const rows = [...kinds].sort((a, b) => b[1] - a[1]);
      return {
        eyebrow: "The last 13 weeks", title: "Study rhythm",
        body: (
          <>
            <Facts items={[[String(r.stats.streak), "days in a row now"], [String(r.stats.best), "best run"], [`${r.stats.activeDays30}/30`, "days studied"]]} />
            <Part title="Week by week" note="How many things were studied each week. Press a week to see them.">{weekCols()}</Part>
            <Part title="Which days?" note="On how many of the 13 weeks there was study on each day.">
              <Bars max={WEEKS} rows={["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((w, i) => ({ key: w, label: w, value: byWeekday[i], text: many(byWeekday[i], "week"), color: BLUE }))} />
            </Part>
            <Part title="What was studied">
              {rows.length ? <Bars max={rows[0][1]} rows={rows.map(([k, n]) => ({ key: k, label: KIND_NAME[k] ?? k, value: n, text: String(n), color: BLUE }))} /> : <Empty>Nothing saved yet.</Empty>}
            </Part>
          </>
        ),
      };
    }

    if (kind === "day") {
      const items = r.log[id] ?? [];
      return {
        eyebrow: seen(id, r.today), title: longDay(id),
        body: (
          <>
            <Facts items={[[String(items.length), items.length === 1 ? "thing studied" : "things studied"], [String(new Set(items.map((x) => x.kind)).size), "kinds of practice"]]} />
            <Lines rows={items.map((x, i) => ({ key: String(i), title: x.label, sub: KIND_NAME[x.kind], href: x.href }))} empty={you ? "No study saved on this day. Even one quiz counts." : "No study saved on this day."} />
            <button type="button" className="btn-soft" onClick={() => open(`week.${mondayOf(id)}`)}>See the whole week</button>
          </>
        ),
      };
    }

    if (kind === "week") {
      const days = Array.from({ length: 7 }, (_, k) => addDays(id, k));
      const items = days.flatMap((x) => (r.log[x] ?? []).map((i) => ({ ...i, day: x })));
      const prev = Array.from({ length: 7 }, (_, k) => r.log[addDays(id, k - 7)]?.length ?? 0).reduce((a, b) => a + b, 0);
      const counts = days.map((x) => r.log[x]?.length ?? 0);
      const diff = items.length - prev;
      return {
        eyebrow: id === mondayOf(r.today) ? "This week" : "Week", title: `${dm(id)} to ${dm(addDays(id, 6))}`,
        body: (
          <>
            <Facts items={[[String(items.length), "things studied"], [`${counts.filter(Boolean).length}/7`, "days"], [diff > 0 ? `+${diff}` : String(diff), "against the week before"]]} />
            <Columns max={Math.max(3, ...counts)} cols={days.map((x, i) => ({ key: x, label: longDay(x).slice(0, 3), value: x > r.today ? 0 : counts[i], text: counts[i] ? String(counts[i]) : undefined, color: BLUE, tip: [String(counts[i]), longDay(x)], onOpen: () => open(`day.${x}`) }))} />
            <Lines rows={items.map((x, i) => ({ key: String(i), title: x.label, sub: `${longDay(x.day)} · ${KIND_NAME[x.kind] ?? "Practice"}`, href: x.href }))} empty="Nothing was studied this week." />
          </>
        ),
      };
    }

    if (kind === "ielts") {
      return {
        eyebrow: "IELTS", title: d.overall != null ? `Estimated overall: Band ${b1(d.overall)}` : "The four skills",
        body: (
          <>
            <Columns max={9} ticks={[0, 3, 5, 7, 9]} height={190} guide={you ? { at: target, name: `Target ${b1(target)}` } : undefined}
              cols={IELTS_SKILLS.map((s, i) => ({ key: s, label: SKILL_NAME[s], value: d.latest[i], text: d.latest[i] != null ? b1(d.latest[i]!) : "–", color: SKILL_HEX[s], tip: [d.latest[i] != null ? `Band ${b1(d.latest[i]!)}` : "No marked work yet", SKILL_NAME[s]], onOpen: () => open(`skill.${s}`) }))} />
            <p className="text-sm text-mute">The newest band in each skill. Practice and AI bands are estimates, not official IELTS results.</p>
            <Part title="Newest first"><Lines rows={[...r.attempts].reverse().slice(0, 30).map(attLine)} /></Part>
          </>
        ),
      };
    }

    if (kind === "skill" && id in SKILL_NAME) {
      const s = id as Skill;
      const rows = d.bySkill[s];
      const crits = s === "writing" || s === "speaking" ? critAverages(rows.map((a) => a.crits)) : null;
      const types = sumTypes(rows.slice(-5));
      const low = crits ? lowest(crits) : -1;
      const names = s === "writing" || s === "speaking" ? CRITERIA[s] : [];
      const best = rows.length ? Math.max(...rows.map((a) => a.band)) : null;
      return {
        eyebrow: "IELTS", title: SKILL_NAME[s],
        body: !rows.length ? (
          <>
            <Empty>No marked {SKILL_NAME[s]} yet.</Empty>
            {you && <Go href={PRACTISE[s]}>Start {SKILL_NAME[s]}</Go>}
          </>
        ) : (
          <>
            <Facts items={[[b1(rows.at(-1)!.band), "newest band"], [b1(best!), "best band"], [String(rows.length), rows.length === 1 ? "answer marked" : "answers marked"]]} />
            <Part title="Over time" note={`Each dot is one ${s === "reading" || s === "listening" ? "test" : "answer"}. Press it to see the marks.`}>{bandLine(s, 170, 14)}</Part>
            {crits && (
              <Part title="What makes the band" note="The average of the last five answers in each of the four criteria.">
                <Bars max={9} rows={crits.map((c, i) => ({ key: names[i][0], label: names[i][0], value: c, text: b1(c), color: SKILL_HEX[s], note: i === low ? "lowest" : undefined }))} />
                {low >= 0 && <Advice title={`Work on ${names[low][0].toLowerCase()} next`}>{names[low][1]}</Advice>}
              </Part>
            )}
            {types.length > 0 && (
              <Part title="Question types, weakest first" note="Right answers in the last five tests.">
                <Bars rows={types.map((t) => ({ key: t.label, label: t.label, value: t.pct, text: `${t.pct}%`, note: `${t.right} of ${t.total}`, color: SKILL_HEX[s] }))} />
              </Part>
            )}
            <Part title="Every answer"><Lines rows={[...rows].reverse().map(attLine)} /></Part>
            {you && <Go href={PRACTISE[s]}>Practise {SKILL_NAME[s]}</Go>}
          </>
        ),
      };
    }

    if (kind === "att") {
      const s = id.slice(0, id.indexOf(".")) as Skill;
      const a = r.attempts.find((x) => x.skill === s && x.id === id.slice(id.indexOf(".") + 1));
      if (a) {
        const before = d.bySkill[s].slice(0, d.bySkill[s].indexOf(a));
        const prev = before.at(-1);
        const diff = prev ? a.band - prev.band : null;
        const names = s === "writing" || s === "speaking" ? CRITERIA[s] : [];
        const low = lowest(a.crits);
        return {
          eyebrow: `IELTS ${SKILL_NAME[s]} · ${dm(a.at)}`, title: a.label,
          body: (
            <>
              <Facts items={[[b1(a.band), a.estimate ? "band (quick estimate)" : "band"], [diff == null ? "First" : diff > 0 ? `+${b1(diff)}` : b1(diff), diff == null ? "answer in this skill" : "against the one before"]]} />
              <p className="text-sm text-mute">{a.note}</p>
              {names.length > 0 && a.crits.every(Number.isFinite) && (
                <Part title="The four criteria">
                  <Columns max={9} ticks={[0, 3, 5, 7, 9]} height={170} cols={a.crits.map((c, i) => ({ key: names[i][0], label: names[i][0], value: c, text: String(c), color: SKILL_HEX[s], tip: [`Band ${c}`, names[i][0]], onOpen: () => open(`skill.${s}`) }))} />
                  {low >= 0 && <Advice title={`Lowest here: ${names[low][0].toLowerCase()}`}>{names[low][1]}</Advice>}
                </Part>
              )}
              {a.types.length > 0 && (
                <Part title="Right answers by question type">
                  <Bars rows={sumTypes([a]).map((t) => ({ key: t.label, label: t.label, value: t.pct, text: `${t.right} of ${t.total}`, color: SKILL_HEX[s] }))} />
                </Part>
              )}
              <div className="flex flex-wrap gap-2">
                {a.href && <Go href={a.href}>{s === "reading" || s === "listening" ? "Open the test and answers" : "Open the full marking"}</Go>}
                <button type="button" className="btn-ghost" onClick={() => open(`skill.${s}`)}>All {SKILL_NAME[s]}</button>
              </div>
            </>
          ),
        };
      }
    }

    if (kind === "marks") {
      const rows = d.marked.slice(-24);
      return {
        eyebrow: "Class work", title: d.avg == null ? "Marks" : `Average mark ${d.avg}%`,
        body: rows.length ? (
          <>
            <Part title="Every marked task, oldest to newest" note="Press a bar to open the task.">
              <Columns max={100} ticks={[0, 50, 100]} height={180} guide={{ at: d.avg!, name: `Average ${d.avg}%` }} cols={taskCols(rows)} />
              <Legend items={IELTS_SKILLS.filter((s) => rows.some((t) => t.skill === s)).map((s) => [SKILL_NAME[s], SKILL_HEX[s]])} />
            </Part>
            <Part title="By skill"><Bars rows={skillBars} /></Part>
            <Part title="Newest first"><Lines rows={[...d.marked].reverse().map(taskLine)} /></Part>
          </>
        ) : <Empty>No marked tasks yet.</Empty>,
      };
    }

    if (kind === "cskill" && id in SKILL_NAME) {
      const s = id as Skill;
      const rows = d.marked.filter((t) => t.skill === s);
      const avg = meanPct(rows.map((t) => t.pct));
      const all = r.tasks.filter((t) => t.skill === s);
      return {
        eyebrow: "Class work", title: `${SKILL_NAME[s]} tasks`,
        body: (
          <>
            {avg != null && <Facts items={[[`${avg}%`, "average"], [`${Math.max(...rows.map((t) => t.pct))}%`, "best mark"], [String(rows.length), rows.length === 1 ? "task marked" : "tasks marked"]]} />}
            {avg != null && <Columns max={100} ticks={[0, 50, 100]} guide={{ at: avg, name: `Average ${avg}%` }} cols={taskCols(rows.slice(-16))} />}
            <Lines rows={[...all].reverse().map(taskLine)} empty={`No ${SKILL_NAME[s]} tasks yet.`} />
            <button type="button" className="btn-soft" onClick={() => open(`skill.${s}`)}>IELTS {SKILL_NAME[s]} practice</button>
          </>
        ),
      };
    }

    if (kind === "task") {
      const t = r.tasks.find((x) => x.id === id);
      if (t) {
        const others = d.marked.filter((x) => x.skill === t.skill && x.id !== t.id);
        const avg = meanPct(others.map((x) => x.pct));
        return {
          eyebrow: [t.cls, SKILL_NAME[t.skill]].filter(Boolean).join(" · "), title: t.title,
          body: (
            <>
              <Facts items={[[t.score != null ? `${t.score}/${t.max}` : STATE_NAME[t.state], "result"], [t.at ? dm(t.at) : "Not yet", t.late ? "handed in, late" : "handed in"], [t.due ? dm(t.due) : "None", "deadline"]]} />
              {t.pct != null && (
                <Bars rows={[
                  { key: "this", label: "This task", value: t.pct, text: `${t.pct}%`, color: SKILL_HEX[t.skill] },
                  ...(avg != null ? [{ key: "avg", label: `${you ? "Your other" : "Other"} ${SKILL_NAME[t.skill]} tasks`, note: many(others.length, "task"), value: avg, text: `${avg}%`, color: "#9a99a6" }] : []),
                ]} />
              )}
              {t.feedback && <Part title={you ? "What your teacher wrote" : "Your feedback"}><p className="rounded-xl bg-butter-100 p-4 text-sm leading-6 whitespace-pre-wrap">{t.feedback}</p></Part>}
              <div className="flex flex-wrap gap-2">
                <Go href={t.href}>{you && (t.state === "todo" || t.state === "missing") ? "Do this task" : "Open the task"}</Go>
                <button type="button" className="btn-ghost" onClick={() => open(`cskill.${t.skill}`)}>All {SKILL_NAME[t.skill]} tasks</button>
              </div>
            </>
          ),
        };
      }
    }

    if (kind === "tasks") {
      const state = STATES.find((s) => s === id);
      const rows = state ? d.states[state] : r.tasks;
      return {
        eyebrow: "Class work", title: state ? STATE_NAME[state] : "All class tasks",
        body: (
          <>
            {!state && r.tasks.length > 0 && <Split parts={STATES.map((s) => ({ key: s, name: STATE_NAME[s], n: d.states[s].length, color: STATE_HEX[s] }))} onOpen={(k) => open(`tasks.${k}`)} />}
            <Lines rows={(state === "todo" || state === "missing" ? rows : [...rows].reverse()).map(taskLine)} empty="No tasks here." />
          </>
        ),
      };
    }

    if (kind === "lessons") {
      const levels = ["A1", "A2", "B1", "B2", "C1", "C2"].map((lv) => ({ lv, rows: r.lessons.filter((l) => (l.level ?? "").toUpperCase().startsWith(lv)) })).filter((x) => x.rows.length);
      return {
        eyebrow: "Newest 40 lessons", title: "Lessons",
        body: !r.lessons.length ? <Empty>No lesson exercises checked yet.</Empty> : (
          <>
            <Facts items={[[`${d.lessonAvg}%`, "average score"], [String(r.lessons.filter((l) => l.all > 0 && l.done >= l.all).length), "finished"], [String(r.lessons.filter((l) => l.done < l.all).length), "started"]]} />
            <Columns max={100} ticks={[0, 50, 100]} cols={lessonCols(20)} />
            {levels.length > 0 && <Part title="Average by level"><Bars rows={levels.map((x) => { const p = meanPct(x.rows.map((l) => l.pct))!; return { key: x.lv, label: x.lv, note: many(x.rows.length, "lesson"), value: p, text: `${p}%`, color: BLUE }; })} /></Part>}
            <Part title="Newest first"><Lines rows={[...r.lessons].reverse().map(lessonLine)} /></Part>
          </>
        ),
      };
    }

    if (kind === "lesson") {
      const l = r.lessons.find((x) => x.slug === id);
      if (l) {
        const worst = [...l.parts].filter((p) => p.total > 0 && p.best < p.total).sort((a, b) => a.best / a.total - b.best / b.total)[0];
        return {
          eyebrow: [l.level, dm(l.at)].filter(Boolean).join(" · "), title: l.title,
          body: (
            <>
              <Facts items={[[`${l.pct}%`, "of the exercises tried"], [`${l.done}/${l.all}`, "exercises checked"], [`${l.score}/${l.total}`, "points in the whole lesson"]]} />
              {l.parts.length > 0 && <Part title="Exercise by exercise" note="The best score in each one.">
                <Bars rows={l.parts.map((p, i) => ({ key: String(i), label: p.label, note: p.tries > 1 ? `${p.tries} tries` : undefined, value: p.total ? (p.best / p.total) * 100 : 0, text: `${p.best} of ${p.total}`, color: BLUE }))} />
              </Part>}
              {you && worst && <Advice title={`Try “${worst.label}” again`}>{worst.best} of {worst.total} right so far. Your best score is the one that counts.</Advice>}
              <Go href={l.href}>{l.href.startsWith("/library") ? "Open the lesson" : "See the answers"}</Go>
            </>
          ),
        };
      }
    }
    return { title: "Report not found", body: <Empty>This report is not here any more. Close this panel and pick another one.</Empty> };
  }

  function weekCols() {
    return <Columns max={Math.max(4, ...d.weeks.map((w) => w.items.length))} cols={d.weeks.map((w, i) => ({ key: w.monday, label: dm(w.monday), value: w.items.length, text: w.items.length ? String(w.items.length) : undefined, color: i === 7 ? BLUE : "#7d92ff", tip: [many(w.items.length, "activity", "activities"), i === 7 ? "This week" : `Week of ${dm(w.monday)}`], onOpen: () => open(`week.${w.monday}`) }))} />;
  }
  function lessonCols(n: number) {
    return r.lessons.slice(-n).map((l) => ({ key: l.slug, value: l.pct, color: BLUE, tip: [`${l.pct}%`, l.title] as [string, string], onOpen: () => open(`lesson.${l.slug}`) }));
  }

  const shown = view ? report() : null;
  const lastBands = d.latest.filter((x): x is number => x != null);
  const quietDays = r.stats.lastDay ? daysBetween(r.stats.lastDay, r.today) : null;

  return (
    <section className="space-y-3" id="bands" data-live-report>
      <h2 className="sr-only">{you ? "My progress, live" : `${name}'s progress, live`}</h2>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Tile label="Study streak" value={many(r.stats.streak, "day")} sub={r.stats.streak ? `best run ${many(r.stats.best, "day")}` : quietDays == null ? "not started yet" : `last studied ${seen(r.stats.lastDay, r.today)}`} onOpen={() => open("study")} />
        <Tile label="IELTS" value={d.overall != null ? b1(d.overall) : lastBands.length ? b1(Math.max(...lastBands)) : "–"} sub={d.overall != null ? "estimated overall band" : lastBands.length ? `best of ${many(lastBands.length, "skill")} so far` : "no marked work yet"} onOpen={() => open("ielts")} />
        <Tile label="Average mark" value={d.avg == null ? "–" : `${d.avg}%`} sub={`in ${many(d.marked.length, "marked task")}`} onOpen={() => open("marks")} />
        <Tile label="Tasks handed in" value={d.due ? `${d.states.marked.length + d.states.waiting.length}/${d.due}` : "–"} sub={d.states.missing.length ? `${d.states.missing.length} missing` : "nothing missing"} onOpen={() => open(d.states.missing.length ? "tasks.missing" : "tasks")} />
        <div className="col-span-2 grid lg:col-span-1"><Tile label="Lessons" value={String(r.lessons.length)} sub={d.lessonAvg == null ? "none started yet" : `average score ${d.lessonAvg}%`} onOpen={() => open("lessons")} /></div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,2.3fr)_minmax(0,1fr)]">
        <ChartCard
          title={d.overall != null ? `IELTS bands: estimated overall ${b1(d.overall)}` : "IELTS bands"}
          sub={`Estimates, not official results.${you ? " Dashed line: your target." : ""}`}
          side={you ? (
            <label className="flex items-center gap-2 text-xs font-semibold">
              My target
              <select className="input w-auto !px-2 !py-0.5 !text-sm" value={target} onChange={(e) => {
                setTarget(Number(e.target.value));
                try { localStorage.setItem(KEY, e.target.value); } catch {}
              }}>
                {TARGETS.map((t) => <option key={t} value={t}>Band {b1(t)}</option>)}
              </select>
            </label>
          ) : undefined}
          onOpen={() => open("ielts")}
        >
          {noBands && !you ? <Empty>No marked IELTS practice yet.</Empty> : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
              {IELTS_SKILLS.map((s, i) => {
                const now = d.latest[i];
                const gap = now == null ? null : target - now;
                return (
                  <div key={s} className="min-w-0">
                    <button type="button" onClick={() => open(`skill.${s}`)} className="rp-mark mb-1.5 flex w-full items-baseline justify-between gap-2 text-left hover:underline">
                      <span className="flex items-center gap-2 text-sm font-bold"><span className="h-2.5 w-2.5 rounded-full" style={{ background: SKILL_HEX[s] }} aria-hidden="true" />{SKILL_NAME[s]}</span>
                      <span className="font-display text-xl leading-6 font-extrabold">{now == null ? "–" : b1(now)}</span>
                    </button>
                    {now == null ? <div className="flex h-24 items-center justify-center rounded-xl bg-paper-2 text-sm text-mute">{you ? <Link href={PRACTISE[s]} className="font-bold text-brand-600 underline">Start {SKILL_NAME[s]}</Link> : "Nothing marked yet"}</div> : bandLine(s)}
                    {you && gap != null && <p className="mt-1.5 text-xs font-semibold text-ink-2">{gap <= 0 ? "At or above your target" : `${b1(gap)} below your target`}</p>}
                  </div>
                );
              })}
            </div>
          )}
        </ChartCard>
        <ChartCard title="Study days" sub="The last 13 weeks. Darker means more." onOpen={() => open("study")}>
          <Calendar days={d.days} today={r.today} top={4} tip={(day, n) => [n ? many(n, "activity", "activities") : "No study", longDay(day)]} onOpen={(day) => open(`day.${day}`)} />
        </ChartCard>
      </div>

      <div className={`grid gap-3 md:grid-cols-2 ${quietTasks ? "" : "xl:grid-cols-[1.35fr_1fr_1.15fr]"}`}>
        {!quietTasks && (
          <ChartCard title="Class marks" sub="Every marked task, oldest to newest." onOpen={() => open("marks")}>
            {d.marked.length ? (
              <>
                <Columns max={100} ticks={[0, 50, 100]} height={112} guide={{ at: d.avg!, name: `Average ${d.avg}%` }} cols={taskCols(d.marked.slice(-16))} />
                <Legend items={IELTS_SKILLS.filter((s) => d.marked.slice(-16).some((t) => t.skill === s)).map((s) => [SKILL_NAME[s], SKILL_HEX[s]])} />
              </>
            ) : <Empty>The first marked task appears here.</Empty>}
          </ChartCard>
        )}
        {!quietTasks && <ChartCard title="Skills in class work" sub="The average mark in each skill."><Bars rows={skillBars} /></ChartCard>}
        {quietTasks && <ChartCard title="Each week" sub="How many things were studied." onOpen={() => open(`week.${mondayOf(r.today)}`)}>{weekCols()}</ChartCard>}
        <div className={`grid content-start gap-3 ${quietTasks ? "" : "md:col-span-2 md:grid-cols-2 xl:col-span-1 xl:grid-cols-1"}`}>
          {!quietTasks && (
            <ChartCard title="Where the tasks stand" onOpen={() => open("tasks")}>
              <Split parts={STATES.map((s) => ({ key: s, name: STATE_NAME[s], n: d.states[s].length, color: STATE_HEX[s] }))} onOpen={(k) => open(`tasks.${k}`)} />
            </ChartCard>
          )}
          <ChartCard title="Lesson scores" sub={quietTasks ? "The best score in each lesson, oldest to newest." : undefined} onOpen={r.lessons.length ? () => open("lessons") : undefined}>
            {r.lessons.length ? <Columns max={100} ticks={[0, 100]} height={quietTasks ? 120 : 52} cols={lessonCols(16)} /> : <Empty>{you ? <>Check a quiz in <Link href="/library" className="font-bold text-brand-600 underline">a lesson</Link> and your first bar appears here.</> : "No lesson exercises checked yet."}</Empty>}
          </ChartCard>
        </div>
      </div>

      <p className="text-xs text-mute">Press any number, bar, dot or day to open its report.</p>
      <Sheet view={view} onBack={back} onClose={close} eyebrow={shown?.eyebrow} title={shown?.title}>{shown?.body}</Sheet>
    </section>
  );
}
