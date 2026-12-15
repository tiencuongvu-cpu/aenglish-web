"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { STEP_INFO, overallBand, writingBand, type MockTest } from "@/lib/ielts-tests/mock";
import { readMocks, type MockRecord } from "@/lib/ielts-tests/mock-store";
import { cefrFor, stepsFor, strengthOf, type ReportData, type ReportSkill, type SkillDetail } from "@/lib/ielts-tests/report";

const SKILLS: ReportSkill[] = ["listening", "reading", "writing", "speaking"];
const NAME: Record<ReportSkill, string> = { listening: "Listening", reading: "Reading", writing: "Writing", speaking: "Speaking" };

/** The id of a saved attempt from the link the mock board keeps for each section. */
function idFrom(href?: string) {
  if (!href) return null;
  const m = href.match(/attempts\/([0-9a-f-]{36})/i) ?? href.match(/review=([0-9a-f-]{36})/i);
  return m ? m[1] : null;
}

const fmt = (b: number) => b.toFixed(1);

function Box({ label, band }: { label: string; band: number | null }) {
  return (
    <div className="rounded-xl border-2 border-ink bg-white p-3 text-center print:rounded-none">
      <p className="text-[11px] font-bold tracking-wide text-mute uppercase">{label}</p>
      <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">{band == null ? "–" : fmt(band)}</p>
    </div>
  );
}

/** The Aenglish Predicted Score Report for one mock test, from the bands kept on this device and the saved feedback. */
export default function ScoreReport({ mock }: { mock: MockTest }) {
  const [rec, setRec] = useState<MockRecord | null>(null);
  const [data, setData] = useState<ReportData | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const r = readMocks()[mock.id] ?? {};
    setRec(r);
    fetch("/api/mock-report", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ listening: idFrom(r.listening?.href), reading: idFrom(r.reading?.href), writing1: idFrom(r.writing1?.href), writing2: idFrom(r.writing2?.href), speaking: idFrom(r.speaking?.href) }),
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((d: ReportData) => setData(d))
      .catch(() => setFailed(true));
  }, [mock.id]);

  if (!rec) return <p className="py-10 text-center font-semibold text-mute">Opening your report…</p>;

  const w = rec.writing1 && rec.writing2 ? writingBand(rec.writing1.band, rec.writing2.band) : null;
  const bands: Record<ReportSkill, number | null> = { listening: rec.listening?.band ?? null, reading: rec.reading?.band ?? null, writing: w, speaking: rec.speaking?.band ?? null };
  const complete = SKILLS.every((s) => bands[s] != null);
  const overall = complete ? overallBand(bands.listening!, bands.reading!, bands.writing!, bands.speaking!) : null;
  const dates = [rec.listening, rec.reading, rec.writing1, rec.writing2, rec.speaking].flatMap((p) => (p ? [p.at] : [])).sort();
  const last = dates.length ? new Date(dates[dates.length - 1]) : null;

  if (!complete) {
    const missing = SKILLS.filter((s) => bands[s] == null).map((s) => NAME[s]);
    return (
      <section className="card p-6">
        <p className="font-extrabold">Your report is ready once all four skills are done.</p>
        <p className="mt-1 text-ink-2">Still to do: {missing.join(", ")}.</p>
        <Link href={`/tests/mock/${mock.id}`} className="btn mt-4">Back to {mock.title}</Link>
      </section>
    );
  }

  return <ReportView mock={mock} bands={bands as Record<ReportSkill, number>} overall={overall!} data={data} failed={failed} last={last} />;
}

/** The report itself, kept apart from loading so it can be checked on its own. */
export function ReportView({ mock, bands, overall, data, failed, last }: { mock: MockTest; bands: Record<ReportSkill, number>; overall: number; data: ReportData | null; failed: boolean; last: Date | null }) {
  const detail = (s: ReportSkill): SkillDetail => ({ ...(data?.[s] ?? {}), band: bands[s] });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3 print:hidden">
        <button type="button" className="btn btn-accent" onClick={() => window.print()}>Print or save as PDF</button>
        <Link href={`/tests/mock/${mock.id}`} className="btn-ghost">Back to {mock.title}</Link>
      </div>

      <article className="card-pop space-y-6 bg-white p-5 sm:p-8 print:border-0 print:shadow-none">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <p className="font-display text-2xl font-extrabold tracking-tight">A* English · Aenglish</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Predicted Score Report</h2>
            <p className="mt-1 text-sm font-semibold text-ink-2">IELTS Academic format · {mock.title}</p>
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
            <dt className="font-bold text-mute">Candidate</dt>
            <dd className="font-semibold">{data?.name || "—"}</dd>
            <dt className="font-bold text-mute">Date</dt>
            <dd className="font-semibold">{last ? last.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "—"}</dd>
          </dl>
        </header>

        <section>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {SKILLS.map((s) => (
              <Box key={s} label={NAME[s]} band={bands[s]} />
            ))}
            <div className="col-span-2 rounded-xl border-2 border-ink bg-lime-300 p-3 text-center sm:col-span-1 print:rounded-none">
              <p className="text-[11px] font-bold tracking-wide uppercase">Overall band</p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">{fmt(overall)}</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-ink-2">
            <b>Approximate CEFR level: {cefrFor(overall)}.</b> The overall band is the average of the four skills, rounded to the nearest half band. Writing is Task 1 and Task 2, with Task 2 counting twice.
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="font-display text-xl font-extrabold">Your skills and next steps</h3>
          {failed && <p className="text-sm text-mute">The details from your saved feedback could not be loaded just now, so the steps below use your bands only.</p>}
          {SKILLS.map((s) => {
            const d = detail(s);
            const steps = stepsFor(s, d);
            return (
              <div key={s} className="rounded-2xl border-2 border-line p-4 break-inside-avoid print:rounded-none">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-extrabold">
                    {NAME[s]} · Band {fmt(d.band)} <span className="font-semibold text-mute">· CEFR {cefrFor(d.band)}</span>
                  </p>
                  {d.score && <p className="text-sm font-semibold text-ink-2">{d.score.right} of {d.score.total} correct</p>}
                </div>
                {d.criteria && d.criteria.length > 0 && (
                  <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
                    {d.criteria.map((c) => (
                      <li key={c.key} className="flex justify-between gap-2 border-b border-line py-0.5">
                        <span>{c.label}{s === "writing" && d.task1 ? " (Task 2)" : ""}</span>
                        <b className="tabular-nums">{c.band}</b>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-2 text-sm"><b>Strength:</b> {strengthOf(s, d)}</p>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
                  {steps.map((st, i) => (
                    <li key={i}>
                      {st.text}
                      {st.href && (
                        <>
                          {" "}
                          <Link href={st.href} className="font-semibold text-brand underline print:no-underline">{st.link ?? "Open"}</Link>
                        </>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </section>

        <footer className="border-t-2 border-ink pt-4 text-xs text-ink-2">
          <p>
            <b>This is a predicted score from an Aenglish mock test, not an official IELTS result.</b> IELTS is run by its official partners, and only an official IELTS test gives a Test Report Form. Writing and Speaking bands here are marked by AI against the public band descriptors and may differ from an examiner&apos;s mark.
          </p>
          <p className="mt-1">Sections: {SKILLS.map((s) => `${NAME[s]} (${s === "writing" ? `${STEP_INFO.writing1.time} + ${STEP_INFO.writing2.time}` : STEP_INFO[s].time})`).join(" · ")}</p>
        </footer>
      </article>
    </div>
  );
}
