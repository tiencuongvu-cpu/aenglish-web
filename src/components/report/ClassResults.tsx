"use client";

/**
 * Every kind of result for the whole class in one table: a row for each student, a column for each kind.
 * Press a column's name to sort, a number to open that student's report, a class average to open the class's.
 */
import { useRouter } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { addDays, attendancePct, CEFR_ORDER, dm, dueTasks, handedPct, IELTS_SKILLS, many, mean, meanPct, REGISTER, REGISTER_HEX, SKILL_HEX, SKILL_NAME, type ClassReport, type ClassStudent, type Presence, type Skill } from "@/lib/report/types";
import { Facts, Lines, Part } from "./bits";
import { Bars, Columns, Empty } from "./charts";
import { Sheet, useReport } from "./Sheet";

const BLUE = "#2643f5";
const HERE: Record<Presence, string> = { present: "Came", late: "Late", excused: "Excused", absent: "Absent" };
type Key = "avg" | "handed" | "here" | "units" | "days" | "level" | Skill;
type Col = { key: Key; head: string; title: string; max: number; color: string; value: (s: ClassStudent) => number | null; show: (v: number) => string; to: string };

export default function ClassResults({ r }: { r: ClassReport }) {
  const router = useRouter();
  const { view, open, back, close } = useReport("rec.");
  const [sort, setSort] = useState<{ key: Key | "name"; up: boolean }>({ key: "name", up: true });
  const n = r.students.length;
  const due = useMemo(() => dueTasks(r), [r]);

  const cols = useMemo(() => {
    const days = new Map<string, number>();
    const from = addDays(r.today, -27);
    for (const [day, people] of Object.entries(r.log)) if (day >= from) for (const p of people) days.set(p.id, (days.get(p.id) ?? 0) + 1);
    const pct = (v: number) => `${Math.round(v)}%`;
    const band = (k: Skill): Col => ({ key: k, head: SKILL_NAME[k], title: `IELTS ${SKILL_NAME[k]} band`, max: 9, color: SKILL_HEX[k], value: (s) => s[k], show: (v) => v.toFixed(1), to: `skill.${k}` });
    const all: Col[] = [
      { key: "avg", head: "Average", title: "Average mark", max: 100, color: BLUE, value: (s) => s.avg, show: pct, to: "marks" },
      { key: "handed", head: "Handed in", title: "Work handed in", max: 100, color: BLUE, value: (s) => handedPct([s], due), show: pct, to: "tasks" },
      { key: "here", head: "Attendance", title: "Attendance", max: 100, color: BLUE, value: (s) => s.here, show: pct, to: "rec.register" },
      ...(r.course ? [{ key: "units", head: "Units", title: "Course units finished", max: r.course.units.length, color: BLUE, value: (s: ClassStudent) => s.units, show: (v: number) => String(Math.round(v * 10) / 10), to: "rec.courses" } satisfies Col] : []),
      { key: "days", head: "Study days", title: "Days studied in the last four weeks", max: 28, color: BLUE, value: (s) => days.get(s.id) ?? 0, show: (v) => String(Math.round(v)), to: "study" },
      ...IELTS_SKILLS.filter((k) => r.students.some((s) => s[k] != null)).map(band),
      { key: "level", head: "Level", title: "Newest level check", max: 6, color: BLUE, value: (s) => (s.level ? CEFR_ORDER.indexOf(s.level) + 1 || null : null), show: (v) => CEFR_ORDER[Math.round(v) - 1] ?? "–", to: "rec.levels" },
    ];
    return all;
  }, [r, due]);
  // The same sums as on the Charts page: marks, hand-ins and lessons count one by one, not student by student.
  const classMean = (c: Col) => {
    if (c.key === "avg") return meanPct(r.students.flatMap((s) => Object.values(s.cells).map((x) => x.p)));
    if (c.key === "handed") return handedPct(r.students, due);
    if (c.key === "here") return attendancePct(r.students.flatMap((s) => Object.values(s.register).map((status) => ({ status }))));
    return mean(r.students.map(c.value).filter((x): x is number => x != null));
  };
  const rows = useMemo(() => {
    const c = cols.find((x) => x.key === sort.key);
    const d = sort.up ? 1 : -1;
    return [...r.students].sort((a, b) => {
      if (!c) return d * a.name.localeCompare(b.name, "vi");
      const [x, y] = [c.value(a), c.value(b)];
      return x == null || y == null ? (x == null ? 1 : 0) - (y == null ? 1 : 0) : d * (x - y); // no result yet: always last
    });
  }, [r, cols, sort]);
  const student = (s: ClassStudent, to: string) => router.push(`/teacher/students/${s.id}#report=${to}`);
  const press = (key: Key | "name") => setSort((s) => (s.key === key ? { key, up: !s.up } : { key, up: key === "name" }));
  const head = (key: Key | "name", label: string, title: string) => (
    <th key={key} scope="col" aria-sort={sort.key === key ? (sort.up ? "ascending" : "descending") : undefined} className={`px-1 py-1.5 font-semibold ${key === "name" ? "sticky left-0 z-10 bg-white text-left" : "text-left"}`}>
      <button type="button" onClick={() => press(key)} title={`Sort by: ${title}`} className="rp-mark px-1 text-xs font-bold whitespace-nowrap text-ink-2 hover:underline">{label}<span aria-hidden="true">{sort.key === key ? (sort.up ? " ↑" : " ↓") : ""}</span></button>
    </th>
  );
  const cell = (c: Col, v: number | null, label: string, go: () => void, bold = false) => (
    <td key={c.key} className="px-1 py-1">
      {v == null ? <span className="px-1 text-mute">–</span> : (
        <button type="button" onClick={go} aria-label={`${label}, ${c.title}: ${c.show(v)}. Open the report`} className="rp-mark block w-full min-w-16 rounded px-1 text-left hover:bg-paper-2">
          <span className={`block tabular-nums ${bold ? "font-extrabold" : "font-semibold"}`}>{c.show(v)}</span>
          <span className="block h-1 overflow-hidden rounded-full bg-paper-2"><span className="block h-full rounded-full" style={{ width: `${Math.min(100, (v / c.max) * 100)}%`, background: c.color }} /></span>
        </button>
      )}
    </td>
  );

  function report(): { eyebrow?: string; title: string; body: ReactNode } {
    const [kind, id = ""] = (view ?? "").split(".").slice(1);
    const c = kind === "col" ? cols.find((x) => x.key === id) : undefined;
    if (c) {
      const people = r.students.filter((s) => c.value(s) != null).sort((a, b) => c.value(a)! - c.value(b)!);
      const m = classMean(c);
      return {
        eyebrow: "The whole class", title: c.title,
        body: (
          <>
            <Facts items={[[m == null ? "–" : c.show(m), "class average"], [`${people.length}/${n}`, "students with a result"]]} />
            {c.key === "here" && r.sessions.length > 0 && (
              <Part title="Lesson by lesson" note="How many students came. Press a lesson to see who.">
                <Columns max={Math.max(1, n)} cols={r.sessions.slice(-16).map((x) => { const k = r.students.filter((s) => ["present", "late"].includes(s.register[x.id])).length; return { key: x.id, label: dm(x.at), value: k, text: String(k), color: BLUE, tip: [many(k, "student"), `${dm(x.at)}${x.topic ? ` · ${x.topic}` : ""}`], onOpen: () => open(`rec.session.${x.id}`) }; })} />
              </Part>
            )}
            {c.key === "units" && r.course && (
              <Part title={r.course.title} note="How many students have finished each unit.">
                <Columns max={Math.max(1, n)} cols={r.course.units.map((u) => ({ key: u.label, label: u.label, value: u.done, text: u.done ? String(u.done) : undefined, color: BLUE, tip: [`${u.done} of ${n} finished`, `Unit ${u.label}: ${u.title}`], onOpen: () => open(`rec.unit.${u.label}`) }))} />
              </Part>
            )}
            <Part title="Students, lowest first">
              {people.length ? <Bars max={c.max} rows={people.map((s) => ({ key: s.id, label: s.name, value: c.value(s), text: c.show(c.value(s)!), color: c.color, onOpen: () => student(s, c.to) }))} /> : <Empty>No results yet.</Empty>}
            </Part>
          </>
        ),
      };
    }
    const x = kind === "session" ? r.sessions.find((y) => y.id === id) : undefined;
    if (x) return {
      eyebrow: `Register · ${dm(x.at)}`, title: x.topic || "Lesson",
      body: (
        <>
          <Facts items={REGISTER.map((k) => [String(r.students.filter((s) => s.register[x.id] === k).length), HERE[k].toLowerCase()])} />
          <Lines rows={r.students.filter((s) => s.register[x.id]).sort((a, b) => REGISTER.indexOf(b.register[x.id]) - REGISTER.indexOf(a.register[x.id])).map((s) => ({ key: s.id, title: s.name, value: HERE[s.register[x.id]], color: REGISTER_HEX[s.register[x.id]], onOpen: () => student(s, "rec.register") }))} />
        </>
      ),
    };
    const u = kind === "unit" ? r.course?.units.find((y) => y.label === id) : undefined;
    if (u) return { eyebrow: `${r.course!.title} · Unit ${u.label}`, title: u.title, body: <Facts items={[[`${u.done}/${n}`, "students finished"], [u.avg == null ? "–" : `${u.avg}%`, "average score"]]} /> };
    return { title: "Report not found", body: <Empty>This report is not here any more. Close this panel and pick another one.</Empty> };
  }

  const shown = view ? report() : null;
  return (
    <section className="card !p-4" data-live-report="rec" id="ielts-bands">
      <h2 className="h2">Every result, student by student</h2>
      <p className="text-sm text-mute">Press a heading to sort and a number to open its report. IELTS bands are the average of the last five answers.</p>
      {!n ? <div className="mt-3"><Empty>No students yet. Share the class code or add students on the class page.</Empty></div> : (
        <div className="dash-scroll mt-2 overflow-x-auto" style={{ "--scroll": "calc(100dvh - 250px)" } as React.CSSProperties}>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-ink">{head("name", "Student", "name")}{cols.map((c) => head(c.key, c.head, c.title))}</tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr className="bg-paper-2/60">
                <th scope="row" className="sticky left-0 z-10 bg-white px-2 py-1 text-left font-extrabold whitespace-nowrap">Class average</th>
                {cols.map((c) => cell(c, classMean(c), "Class average", () => open(`rec.col.${c.key}`), true))}
              </tr>
              {rows.map((s) => (
                <tr key={s.id}>
                  <th scope="row" className="sticky left-0 z-10 max-w-40 truncate bg-white px-2 py-1 text-left font-semibold sm:max-w-none"><button type="button" onClick={() => router.push(`/teacher/students/${s.id}`)} className="rp-mark text-left hover:underline">{s.name}</button></th>
                  {cols.map((c) => cell(c, c.value(s), s.name, () => student(s, c.to)))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Sheet view={view} onBack={back} onClose={close} eyebrow={shown?.eyebrow} title={shown?.title}>{shown?.body}</Sheet>
    </section>
  );
}
