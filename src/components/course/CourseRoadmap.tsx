"use client";

/**
 * Interactive course roadmap: the whole course as a route of stops (the units, 2 reviews, the final test,
 * the certificate) in three stages. Each stop opens a panel with what it teaches, how much practice it
 * holds in each skill, its day-by-day plan and links to the lesson, the book page, the audio and the
 * homework book. Signed-in students see their own progress on the route (done, started, next).
 * The data comes from lib/course/roadmap.ts, built from the same unit files as the books and lessons.
 */
import { lastUnitOf, unitCountOf } from "@/lib/course/framework";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { hasLoginCookie } from "@/components/progress/LessonProgress";
import type { RoadStop, Roadmap, Skill } from "@/lib/course/roadmap";
import { unitLabel } from "@/lib/course/types";

type Row = { slug: string; score: number; total: number; done_parts: number; all_parts: number };
type State = "done" | "started" | "next" | "todo";

const SKILL_ORDER: Skill[] = ["Reading", "Listening", "Vocabulary", "Grammar", "Pronunciation", "Speaking", "Writing"];
const SKILL_COLOR: Record<Skill, string> = {
  Reading: "var(--color-brand-500)",
  Listening: "var(--color-sky-700)",
  Vocabulary: "var(--color-lime-500)",
  Grammar: "var(--color-tang-500)",
  Pronunciation: "var(--color-lilac-300)",
  Speaking: "var(--color-rose-500)",
  Writing: "var(--color-ink-2)",
};
const DAY_STYLE: Record<string, string> = {
  class: "bg-brand-500 text-white",
  homework: "bg-tang-400 text-ink",
  test: "bg-rose-500 text-white",
  rest: "bg-paper-2 text-mute",
};
const DAY_NAME = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const pct = (r?: Row) => (r && r.total ? Math.round((r.score / r.total) * 100) : null);
const weeksText = (w: number[]) => (!w.length ? "" : w.length === 1 ? `Week ${w[0]}` : `Weeks ${w[0]}–${w[w.length - 1]}`);
const shortName = (s: RoadStop) => (s.kind === "unit" ? String(s.no).padStart(2, "0") : s.kind === "test" ? "Test" : s.kind === "mock" ? s.code.split("-")[1] : s.code.endsWith("R1") ? "R1" : "R2");

function stateOf(s: RoadStop, rows: Map<string, Row> | null): State {
  const r = rows?.get(s.slug);
  if (!r) return "todo";
  if (s.kind === "unit") return r.all_parts > 0 && r.done_parts >= r.all_parts ? "done" : r.done_parts > 0 || r.score > 0 ? "started" : "todo";
  return r.total > 0 ? "done" : "todo";
}

export default function CourseRoadmap({ map, accent, pass, title = "Your course map" }: { map: Roadmap; accent: string; pass: number; title?: string }) {
  const [rows, setRows] = useState<Map<string, Row> | null>(null);
  const [view, setView] = useState<"route" | "skills">("route");
  const [open, setOpen] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasLoginCookie()) return;
    let live = true;
    fetch("/api/progress?list=1", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => live && d && setRows(new Map(((d.results ?? []) as Row[]).map((r) => [r.slug, r]))))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const states = useMemo(() => {
    const m = new Map<string, State>();
    let nextSet = false;
    for (const s of map.stops) {
      let st = stateOf(s, rows);
      if (rows && !nextSet && st !== "done") {
        if (st === "todo") st = "next";
        nextSet = true;
      }
      m.set(s.code, st);
    }
    return m;
  }, [map.stops, rows]);

  const ielts = map.ielts;
  // The certificate counts every unit (1–12, or 1–14 for C2); the IELTS Starter unit (no 0) is shown but not counted.
  const units = map.stops.filter((s) => s.kind === "unit" && s.no !== 0);
  const unitsDone = units.filter((s) => states.get(s.code) === "done").length;
  const test = map.stops.find((s) => s.kind === "test");
  const testPct = test ? pct(rows?.get(test.slug)) : null;
  const earned = unitsDone === units.length && testPct !== null && testPct >= pass;
  const next = map.stops.find((s) => states.get(s.code) === "next" || states.get(s.code) === "started");

  const r1 = map.stops.findIndex((s) => s.code.endsWith("-R1"));
  const r2 = map.stops.findIndex((s) => s.code.endsWith("-R2"));
  const withMocks = (note: string, list: RoadStop[]) => (list.some((s) => s.kind === "mock") ? `${note}, with mock exams` : note);
  const stages = [
    { name: "Stage 1", note: `${map.stops[0]?.no === 0 ? "Starter unit, " : ""}Units 1–6 and Review 1`, stops: map.stops.slice(0, r1 + 1) },
    { name: "Stage 2", note: `Units 7–${lastUnitOf(map.level)} and Review 2`, stops: map.stops.slice(r1 + 1, r2 + 1) },
    { name: "Stage 3", note: "Final test and certificate", stops: map.stops.slice(r2 + 1) },
  ].map((st) => ({ ...st, note: withMocks(st.note, st.stops) }));

  const choose = (code: string) => {
    setOpen((o) => (o === code ? null : code));
    setView("route");
    requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };

  const totalQ = SKILL_ORDER.reduce((n, k) => n + (map.totals[k] ?? 0), 0);
  const weeks = Math.max(...map.stops.flatMap((s) => s.weeks), 0);

  return (
    <section className="rounded-3xl border-2 border-ink bg-white p-4 sm:p-6" data-course-roadmap={map.level} aria-label={title}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Course map</p>
          <h2 className="section-title mt-1">{title}</h2>
          <p className="mt-1 text-sm text-mute">
            {weeks} weeks · {ielts || map.exam ? "Starter unit · " : ""}{unitCountOf(map.level)} units · 2 reviews · {map.exam ? "20 mock exams · " : ""}final test · certificate. Tap a stop to see what it teaches, its plan and its links.
          </p>
        </div>
        <div className="flex rounded-full border-2 border-ink p-1 text-sm font-bold" role="tablist" aria-label="Map view">
          {(["route", "skills"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`rounded-full px-4 py-1.5 ${view === v ? "bg-ink text-white" : "hover:bg-paper-2"}`}
            >
              {v === "route" ? "Route" : "Skills map"}
            </button>
          ))}
        </div>
      </div>

      {rows && (
        <div className="mt-5 grid gap-4 rounded-2xl bg-paper-2 p-4 sm:grid-cols-[auto_1fr_auto] sm:items-center" data-roadmap-progress>
          <Ring done={unitsDone} of={units.length} />
          <div className="min-w-0">
            <p className="font-bold">
              {unitsDone} of {units.length} units done · Final test: {testPct === null ? "not taken yet" : `${testPct}%`}
            </p>
            {next && !earned && (
              <p className="mt-1 text-sm text-ink-2">
                Next up:{" "}
                <button type="button" className="font-bold text-brand-600 underline" onClick={() => choose(next.code)}>
                  {next.kind === "unit" ? unitLabel(next.no) : next.title}: {next.kind === "unit" ? next.title : ""}
                </button>
              </p>
            )}
            {earned && <p className="mt-1 text-sm font-semibold text-lime-700">You have finished the course. Well done!</p>}
          </div>
          <Link href={map.certificate} className={earned ? "btn btn-accent" : "btn-ghost"}>
            {earned ? "Get my certificate" : "Certificate: what is left"}
          </Link>
        </div>
      )}

      {view === "route" ? (
        <div className="mt-6 grid gap-5">
          {stages.map((st, si) => (
            <div key={st.name} className="rounded-2xl border border-line p-3 sm:p-4">
              <p className="text-sm font-bold">
                <span className={`mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs text-white ${accent}`}>{si + 1}</span>
                {st.name} <span className="font-normal text-mute">· {st.note}</span>
              </p>
              <ol className="relative mt-3 grid gap-2 sm:grid-cols-7 sm:gap-1">
                <span aria-hidden="true" className="absolute left-[27px] top-2 bottom-2 w-1 rounded bg-line sm:left-6 sm:right-6 sm:top-[27px] sm:bottom-auto sm:h-1 sm:w-auto" />
                {st.stops.map((s) => (
                  <Stop key={s.code} s={s} state={states.get(s.code)!} row={rows?.get(s.slug)} active={open === s.code} accent={accent} onPick={() => choose(s.code)} />
                ))}
                {si === 2 && (
                  <li className="relative flex items-center gap-3 sm:flex-col sm:gap-1 sm:text-center">
                    <Link
                      href={map.certificate}
                      className={`z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-ink text-2xl ${earned ? "bg-tang-400" : "bg-white"}`}
                      aria-label="Certificate"
                    >
                      <span aria-hidden="true">★</span>
                    </Link>
                    <span className="text-sm font-bold">Certificate</span>
                    <span className="text-xs text-mute">{unitCountOf(map.level)} units + {pass}% on the test</span>
                  </li>
                )}
              </ol>
              {open && st.stops.some((s) => s.code === open) && (
                <div ref={panel}>
                  <Detail s={st.stops.find((s) => s.code === open)!} row={rows?.get(st.stops.find((s) => s.code === open)!.slug)} map={map} onClose={() => setOpen(null)} />
                </div>
              )}
            </div>
          ))}
          <Legend signedIn={!!rows} />
        </div>
      ) : (
        <SkillsMap map={map} states={states} totalQ={totalQ} onPick={choose} />
      )}
    </section>
  );
}

function Ring({ done, of }: { done: number; of: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" role="img" aria-label={`${done} of ${of} units done`}>
      <circle cx="32" cy="32" r={r} fill="none" stroke="var(--color-line)" strokeWidth="8" />
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke="var(--color-lime-500)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${(c * done) / of} ${c}`}
        transform="rotate(-90 32 32)"
      />
      <text x="32" y="37" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--color-ink)">
        {done}/{of}
      </text>
    </svg>
  );
}

function Stop({ s, state, row, active, accent, onPick }: { s: RoadStop; state: State; row?: Row; active: boolean; accent: string; onPick: () => void }) {
  const part = row && row.all_parts ? Math.min(1, row.done_parts / row.all_parts) : 0;
  const ring =
    state === "started" ? { background: `conic-gradient(var(--color-lime-500) ${Math.round(part * 360)}deg, var(--color-line) 0deg)` } : undefined;
  const face =
    state === "done" ? "bg-lime-500 text-white" : s.kind === "unit" ? (active ? `${accent} text-white` : "bg-white") : active ? `${accent} text-white` : "bg-butter-300";
  const label = `${s.kind === "unit" ? unitLabel(s.no) : s.title}: ${s.kind === "unit" ? s.title : s.theme}. ${weeksText(s.weeks)}.${state === "done" ? " Done." : state === "started" ? " Started." : state === "next" ? " Next." : ""}`;
  return (
    <li className="relative flex items-center gap-3 sm:flex-col sm:gap-1 sm:text-center" data-stop={s.code} data-state={state}>
      <button
        type="button"
        onClick={onPick}
        aria-expanded={active}
        aria-label={label}
        className={`group relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full p-[3px] transition-transform hover:scale-110 focus-visible:scale-110 ${active ? "scale-110" : ""}`}
        style={ring ?? { background: "var(--color-ink)" }}
      >
        {state === "next" && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-brand-500 opacity-30" />}
        <span className={`relative flex h-full w-full items-center justify-center rounded-full border-2 border-white font-display text-sm font-bold ${face}`}>
          {state === "done" ? "✓" : shortName(s)}
        </span>
      </button>
      <button type="button" onClick={onPick} tabIndex={-1} aria-hidden="true" className="min-w-0 text-left sm:text-center">
        <span className="block text-sm font-bold leading-tight sm:line-clamp-2">{s.kind === "unit" ? s.title : s.title.replace(/^.*?:\s*/, "")}</span>
        <span className="block text-xs text-mute">
          {weeksText(s.weeks)}
          {row && s.kind !== "unit" && pct(row) !== null ? ` · ${pct(row)}%` : ""}
        </span>
      </button>
    </li>
  );
}

function Detail({ s, row, map, onClose }: { s: RoadStop; row?: Row; map: Roadmap; onClose: () => void }) {
  const max = Math.max(...SKILL_ORDER.map((k) => s.count[k] ?? 0), 1);
  const score = pct(row);
  return (
    <div className="mt-4 rounded-2xl border-2 border-ink bg-white p-4 sm:p-5" data-stop-detail={s.code}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-mute">
            {s.kind === "unit" ? unitLabel(s.no) : s.kind === "review" ? "Review" : s.kind === "mock" ? "Mock exam" : "Final test"} · {weeksText(s.weeks)}
            {score !== null ? ` · your score ${score}%` : ""}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold">{s.title}</h3>
          <p className="mt-1 text-ink-2">{s.theme}</p>
        </div>
        <button type="button" onClick={onClose} className="btn-ghost text-sm" aria-label="Close details">
          Close
        </button>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-2">
        <div className="grid content-start gap-3 text-[15px]">
          {s.grammar && <p><b>Grammar:</b> {s.grammar}</p>}
          {s.vocab && <p><b>Vocabulary:</b> {s.vocab}</p>}
          {s.skills && <p><b>Skills:</b> {s.skills}</p>}
          {s.pron && <p><b>Pronunciation:</b> {s.pron}</p>}
          {s.focus && <p><b>{s.focusLabel} focus:</b> {s.focus}</p>}
          {s.goals.length > 0 && (
            <div>
              <p className="font-bold">By the end you can</p>
              <ul className="mt-1 grid gap-1">
                {s.goals.map((g) => (
                  <li key={g} className="flex gap-2">
                    <span aria-hidden="true" className="text-lime-700">✓</span>
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div>
          <p className="font-bold">Practice in this {s.kind === "unit" ? "unit" : "check"}</p>
          <ul className="mt-2 grid gap-1.5">
            {SKILL_ORDER.filter((k) => (s.count[k] ?? 0) > 0).map((k) => (
              <li key={k} className="grid grid-cols-[7.5rem_1fr_2.5rem] items-center gap-2 text-sm">
                <span className="font-semibold">{k}</span>
                <span className="h-3 overflow-hidden rounded-full bg-paper-2">
                  <span className="block h-full rounded-full" style={{ width: `${((s.count[k] ?? 0) / max) * 100}%`, background: SKILL_COLOR[k] }} />
                </span>
                <span className="text-right tabular-nums text-mute">{s.count[k]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-1 text-xs text-mute">Questions in each skill (Speaking and Writing: tasks).</p>
          {SKILL_ORDER.some((k) => s.tasks[k]?.length) && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {SKILL_ORDER.flatMap((k) =>
                (s.tasks[k] ?? []).map((t) => (
                  <span key={k + t} className="chip bg-paper-2 text-xs" title={k}>
                    <span aria-hidden="true" className="mr-1 inline-block h-2 w-2 rounded-full" style={{ background: SKILL_COLOR[k] }} />
                    {t}
                  </span>
                )),
              )}
            </div>
          )}
        </div>
      </div>

      {s.days.length > 0 && (
        <details className="mt-5 rounded-xl bg-paper-2 p-3" open={s.days.length === 1}>
          <summary className="cursor-pointer font-bold">Day-by-day plan</summary>
          <div className="mt-3 grid gap-3">
            {s.days.map((wk, wi) => (
              <div key={wi}>
                <p className="text-xs font-bold uppercase tracking-wide text-mute">Week {s.weeks[wi]}</p>
                <ol className="mt-1 grid grid-cols-7 gap-1">
                  {wk.map((d) => (
                    <li key={d.day} className={`rounded-lg px-1 py-1.5 text-center text-[11px] leading-tight ${DAY_STYLE[d.kind] ?? "bg-white"}`} title={`${d.title}${d.minutes ? ` · ${d.minutes} min` : ""}: ${d.tasks.join(" ")}`}>
                      <span className="block font-bold">{DAY_NAME[(d.day - 1) % 7]}</span>
                      <span className="block">{d.minutes ? `${d.minutes}′` : "–"}</span>
                    </li>
                  ))}
                </ol>
                <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
                  {wk.filter((d) => d.kind !== "rest").map((d) => (
                    <li key={d.day}>
                      <b>{DAY_NAME[(d.day - 1) % 7]}</b> · {d.title}
                      {d.minutes ? <span className="text-mute"> ({d.minutes} min)</span> : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Link href={s.lesson} className="btn">{s.kind === "unit" ? "Open the lesson" : s.kind === "review" ? "Do the review" : s.kind === "mock" ? "Take the mock exam" : "Take the test"}</Link>
        <Link href={s.book} className="btn btn-white">Book page</Link>
        <Link href={map.homework} className="btn-ghost">Homework book</Link>
      </div>
      {s.kind === "unit" && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <Link href={`${s.lesson}-prep`} className="font-bold text-brand-600 hover:underline">Before class: read and learn first</Link>
          <Link href={`${s.lesson}-extra`} className="font-bold text-brand-600 hover:underline">Extra practice</Link>
          <Link href={`${s.lesson}/teacher`} className="text-mute hover:underline">For teachers: lesson plans, answer keys and forms</Link>
        </div>
      )}
      {s.kind !== "unit" && (
        <div className="mt-3 text-sm">
          <Link href={`${s.lesson.split("/").slice(0, 3).join("/")}/assessment#${s.lesson.split("/").pop()}`} className="text-mute hover:underline">For teachers: how to run it and the assessment form</Link>
        </div>
      )}
      {s.audio && (
        <div className="mt-3">
          <p className="text-sm font-semibold">Listening audio</p>
          <audio controls preload="none" src={s.audio} className="mt-1 w-full max-w-md">
            <a href={s.audio}>Listen</a>
          </audio>
        </div>
      )}
    </div>
  );
}

function SkillsMap({ map, states, totalQ, onPick }: { map: Roadmap; states: Map<string, State>; totalQ: number; onPick: (code: string) => void }) {
  const max = Object.fromEntries(SKILL_ORDER.map((k) => [k, Math.max(...map.stops.map((s) => s.count[k] ?? 0), 1)])) as Record<Skill, number>;
  return (
    <div className="mt-6">
      <div className="mb-4 flex flex-wrap gap-2">
        {SKILL_ORDER.map((k) => (
          <span key={k} className="chip bg-paper-2 text-sm">
            <span aria-hidden="true" className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full" style={{ background: SKILL_COLOR[k] }} />
            {k} <b className="ml-1 tabular-nums">{map.totals[k]}</b>
          </span>
        ))}
        <span className="chip bg-ink text-sm text-white">All practice <b className="ml-1 tabular-nums">{totalQ}</b></span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-1 text-sm">
          <caption className="sr-only">Practice in each skill, stop by stop</caption>
          <thead>
            <tr>
              <th className="text-left font-bold">Stop</th>
              {SKILL_ORDER.map((k) => (
                <th key={k} className="font-semibold text-mute">{k === "Pronunciation" ? "Pron." : k === "Vocabulary" ? "Vocab" : k}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {map.stops.map((s) => (
              <tr key={s.code}>
                <th scope="row" className="text-left font-normal">
                  <button type="button" onClick={() => onPick(s.code)} className="flex items-center gap-2 text-left hover:underline">
                    <span className={`inline-flex h-7 w-9 shrink-0 items-center justify-center rounded-md border border-ink text-xs font-bold ${states.get(s.code) === "done" ? "bg-lime-500 text-white" : s.kind === "unit" ? "bg-white" : "bg-butter-300"}`}>
                      {states.get(s.code) === "done" ? "✓" : shortName(s)}
                    </span>
                    <span className="line-clamp-1 font-semibold">{s.kind === "unit" ? s.title : s.title.replace(/^.*?:\s*/, "")}</span>
                  </button>
                </th>
                {SKILL_ORDER.map((k) => {
                  const v = s.count[k] ?? 0;
                  return (
                    <td
                      key={k}
                      className="h-8 rounded-md text-center tabular-nums"
                      style={{ background: v ? `color-mix(in srgb, ${SKILL_COLOR[k]} ${Math.round(15 + (v / max[k]) * 70)}%, white)` : "var(--color-paper-2)", color: v && v / max[k] > 0.6 ? "white" : "var(--color-ink)" }}
                      title={`${k}: ${v}`}
                    >
                      {v || "·"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-mute">Darker means more practice. Speaking and Writing count tasks; the other skills count questions. Tap a stop to open it on the route.</p>
    </div>
  );
}

function Legend({ signedIn }: { signedIn: boolean }) {
  const item = (cls: string, text: string, mark = "") => (
    <span className="flex items-center gap-1.5">
      <span aria-hidden="true" className={`inline-flex h-4 w-4 items-center justify-center rounded-full border border-ink text-[9px] text-white ${cls}`}>{mark}</span>
      {text}
    </span>
  );
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-mute">
      {item("bg-white", "Unit")}
      {item("bg-butter-300", "Review or test")}
      {signedIn && item("bg-lime-500", "Done", "✓")}
      {signedIn && item("bg-brand-500", "Next")}
      {!signedIn && <span>Sign in to see your own progress on the map.</span>}
    </div>
  );
}
