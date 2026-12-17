/**
 * A level check result (General English or Academic IELTS): the report a learner reads, prints or saves as PDF.
 * No hooks, so it works on the server result page and inside the client runner right after the check.
 */
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { CEFR_NAME, type Placement } from "@/lib/placement/types";

const TITLE = { general: "English Level Check", ielts: "IELTS Level Check" } as const;

const date = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

export type CourseLink = { name: string; href: string; register: string } | null;

/** `course` comes from courseIntro(result.course) (lib/placement/store), so the catalogue stays on the server. */
export default function PlacementResult({ result: r, course, name, actions }: { result: Placement; course: CourseLink; name?: string; actions?: React.ReactNode }) {
  const big = r.kind === "ielts" && r.band != null ? r.band.toFixed(1) : r.level;
  const bigLabel = r.kind === "ielts" ? "Band (estimate)" : CEFR_NAME[r.level];
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3 print:hidden">
        <PrintButton className="btn btn-accent">Download PDF</PrintButton>
        {actions}
      </div>

      <article className="card-pop space-y-6 bg-white p-5 sm:p-8 print:border-0 print:p-0 print:shadow-none">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <p className="font-display text-2xl font-extrabold tracking-tight">Aenglish</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{TITLE[r.kind]} result</h1>
            <p className="mt-1 text-sm font-semibold text-ink-2">{r.kind === "ielts" ? "Academic IELTS format · Listening, Reading, grammar and vocabulary" : "CEFR A1 to C2 · grammar, vocabulary, reading and listening"}</p>
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
            <dt className="font-bold text-mute">Learner</dt>
            <dd className="font-semibold">{name || "—"}</dd>
            <dt className="font-bold text-mute">Date</dt>
            <dd className="font-semibold">{date(r.takenAt)}</dd>
          </dl>
        </header>

        <section className="flex flex-wrap items-center gap-5">
          <span className="inline-flex h-24 min-w-24 flex-col items-center justify-center rounded-2xl border-2 border-ink bg-lime-300 px-3 font-display text-4xl font-extrabold">
            {big}
            <span className="font-sans text-[11px] font-bold tracking-wide uppercase">{bigLabel}</span>
          </span>
          <p className="max-w-xl flex-1 text-lg font-semibold">{r.summary}</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-extrabold">Skill by skill</h2>
          <table className="mt-3 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-mute">
                <th className="py-2 pr-3">Skill</th>
                <th className="py-2 pr-3">Score</th>
                <th className="py-2 pr-3">{r.kind === "ielts" ? "Band" : "Level"}</th>
                <th className="py-2">What it means</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(r.skills).map(([k, s]) => (
                <tr key={k} className="border-b border-line align-top">
                  <td className="py-2 pr-3 font-bold">{s.label}</td>
                  <td className="py-2 pr-3 tabular-nums">{s.score}/{s.total}</td>
                  <td className="py-2 pr-3 font-bold">{s.band != null ? s.band.toFixed(1) : s.level}</td>
                  <td className="py-2 text-ink-2">{s.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h2 className="font-display text-xl font-extrabold">Assessment</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {r.assessment.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border-2 border-ink bg-tang-100 p-4 print:bg-white">
          <h2 className="font-display text-xl font-extrabold">Recommended course</h2>
          {course ? (
            <>
              <p className="mt-1 text-lg font-bold">{course.name}</p>
              {r.classes.length > 0 ? (
                <p className="mt-1 text-sm">Classes for this course: {r.classes.map((c) => c.name).join(", ")}. Cô An places you in one when you register.</p>
              ) : (
                <p className="mt-1 text-sm">Cô An places you in a class for this course when you register.</p>
              )}
              <div className="mt-3 flex flex-wrap gap-3 print:hidden">
                <Link href={course.register} className="btn">Register for this course</Link>
                <Link href={course.href} className="btn-ghost">About the course</Link>
              </div>
              <p className="mt-2 hidden text-sm print:block">aenglish.online{course.href}</p>
            </>
          ) : (
            <>
              <p className="mt-1">Your English is above the Core English courses. The Academic IELTS courses are the next step.</p>
              <Link href="/level-test/ielts" className="btn mt-3 print:hidden">Take the IELTS level check</Link>
            </>
          )}
        </section>

        <section>
          <h2 className="font-display text-xl font-extrabold">Next steps</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            {r.next.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ol>
        </section>

        <p className="border-t border-line pt-3 text-sm text-mute">{r.limits}</p>
      </article>
    </div>
  );
}
