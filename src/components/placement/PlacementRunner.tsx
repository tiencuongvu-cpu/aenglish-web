"use client";

/**
 * Runs one of the two level checks in the browser. The browser only collects answers: /api/placement marks
 * them, decides where part 1 stops, picks the course and saves the result for a signed-in student.
 *   General English: part 1 = up to six level pages (A1 → C2, 7 questions each), stopping when two levels in a
 *   row are hard; part 2 = one reading text and one recording at the level part 1 found.
 *   Academic IELTS: grammar and vocabulary (12) → Listening Parts 2–4 (30) → one Reading passage (13, 20 min).
 */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import QuestionGroup from "@/components/tests/QuestionGroup";
import PlacementResult, { type CourseLink } from "./PlacementResult";
import type { GeneralPublic } from "@/lib/placement/general";
import type { IeltsPublic } from "@/lib/placement/ielts";
import { PLACEMENT_KEY, resultHref, type Lv, type Placement } from "@/lib/placement/types";
import type { Answers, Section } from "@/lib/ielts-tests/types";

type Props = ({ kind: "general"; data: GeneralPublic } | { kind: "ielts"; data: IeltsPublic; readingMinutes: number }) & { name?: string; signedIn: boolean };

type Done = { result: Placement; course: CourseLink; id: string | null; saved: "saved" | "guest" | "staff" | "error" | "limit" };

type Step =
  | { s: "intro" }
  | { s: "one"; page: number }
  | { s: "reading"; level: Lv }
  | { s: "listening"; level: Lv }
  | { s: "lang" }
  | { s: "ilisten"; part: number }
  | { s: "iread" }
  | { s: "done"; done: Done };

const fmt = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, "0")}`;

function questionsOf(ss: Section[]): number[] {
  const out: number[] = [];
  for (const s of ss) {
    const g = s.group;
    if (g.kind === "multi") out.push(...g.ns);
    else if (g.kind === "gap") out.push(...Object.keys(g.answers).map(Number));
    else out.push(...g.items.map((i) => i.n));
  }
  return out;
}

async function post(body: unknown) {
  const r = await fetch("/api/placement", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(((await r.json().catch(() => ({}))) as { error?: string }).error || "The check could not be marked. Please try again.");
  return r.json();
}

function Sections({ sections, answers, setAnswer }: { sections: Section[]; answers: Answers; setAnswer: (n: number, v: string) => void }) {
  return (
    <div className="space-y-6">
      {sections.map((s, i) => (
        <QuestionGroup key={i} section={s} answers={answers} setAnswer={setAnswer} />
      ))}
    </div>
  );
}

function Progress({ label, at, of }: { label: string; at: number; of: number }) {
  return (
    <div className="flex items-center gap-3 text-sm font-bold text-ink-2">
      <span>{label}</span>
      <span className="h-2 flex-1 overflow-hidden rounded-full bg-paper-2">
        <span className="block h-full rounded-full bg-brand-500 transition-all" style={{ width: `${Math.round((at / of) * 100)}%` }} />
      </span>
    </div>
  );
}

export default function PlacementRunner(props: Props) {
  const { kind, name, signedIn } = props;
  const [step, setStep] = useState<Step>({ s: "intro" });
  const [answers, setAnswers] = useState<Record<string, Answers>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [left, setLeft] = useState<number | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const finishing = useRef(false);

  const part = (key: string) => answers[key] ?? {};
  const setter = (key: string) => (n: number, v: string) => setAnswers((a) => ({ ...a, [key]: { ...(a[key] ?? {}), [n]: v } }));

  const go = (next: Step) => {
    setError("");
    setStep(next);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  async function finish(all = answers) {
    if (finishing.current) return;
    finishing.current = true;
    setBusy(true);
    setError("");
    try {
      const done = (await post({ kind, step: "finish", answers: all })) as Done;
      if (done.saved === "guest") {
        try {
          localStorage.setItem(PLACEMENT_KEY, JSON.stringify({ kind, answers: all, at: Date.now() }));
        } catch {}
      }
      setLeft(null);
      go({ s: "done", done });
    } catch (e) {
      finishing.current = false;
      setError(e instanceof Error ? e.message : "The check could not be marked. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  // The IELTS reading passage has a clock, as in the test; at 0:00 the answers go in as they are.
  useEffect(() => {
    if (step.s !== "iread" || left == null) return;
    if (left <= 0) {
      void finish();
      return;
    }
    const t = setTimeout(() => setLeft((x) => (x == null ? x : x - 1)), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step.s, left]);

  // Leaving the page part-way loses the answers, so the browser asks first.
  useEffect(() => {
    if (step.s === "intro" || step.s === "done") return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [step.s]);

  const blank = (ss: Section[], key: string) => questionsOf(ss).filter((n) => !(part(key)[n] ?? "").trim()).length;

  const nav = (label: string, onClick: () => void, unanswered: number) => (
    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-5">
      <button type="button" className="btn btn-accent btn-lg" disabled={busy} onClick={onClick}>
        {busy ? "Marking…" : label}
      </button>
      {unanswered > 0 && <span className="text-sm text-mute">{unanswered} left blank. That is fine if you don&apos;t know: a guess makes the result less accurate.</span>}
      {error && <p className="w-full font-semibold text-rose-500">{error}</p>}
    </div>
  );

  // ---------- intro ----------
  if (step.s === "intro") {
    const general = kind === "general";
    return (
      <div ref={top} className="card-pop scroll-mt-24 bg-white p-6 sm:p-8">
        <h2 className="font-display text-2xl font-extrabold">{general ? "How the English level check works" : "How the IELTS level check works"}</h2>
        {general ? (
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li><b>Grammar and vocabulary</b>: one page per level, from A1 up. It stops when the questions get too hard, so most people do three or four pages.</li>
            <li><b>Reading</b>: one short text at your level.</li>
            <li><b>Listening</b>: one recording at your level. Use headphones if you can.</li>
          </ol>
        ) : (
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li><b>Grammar and vocabulary</b>: 12 questions from B2 to C2.</li>
            <li><b>Listening</b>: Parts 2, 3 and 4 of an IELTS test, 30 questions, about {props.kind === "ielts" ? Math.max(1, Math.round(props.data.listening.audio.reduce((s, a) => s + a.duration, 0) / 60)) : 15} minutes of audio. Use headphones.</li>
            <li><b>Reading</b>: one Academic passage, 13 questions, {"readingMinutes" in props ? props.readingMinutes : 20} minutes.</li>
          </ol>
        )}
        <p className="mt-4 text-ink-2">
          {general ? "It takes about 20 to 30 minutes." : "It takes about 45 minutes."} You get a level, a report on each skill and the course that fits you, which you can save as a PDF.{" "}
          {signedIn ? "Your result is saved to your dashboard, and your teacher and cô An see it." : "Sign in first if you want the result saved to your account; you can also sign in afterwards."}
        </p>
        {!signedIn && (
          <p className="mt-2 text-sm">
            <Link href="/login" className="font-bold text-brand-600 underline">Sign in</Link> or <Link href="/join" className="font-bold text-brand-600 underline">create a free account</Link>.
          </p>
        )}
        <button type="button" className="btn btn-accent btn-lg mt-6" onClick={() => go(general ? { s: "one", page: 0 } : { s: "lang" })}>
          Start the check
        </button>
      </div>
    );
  }

  // ---------- result ----------
  if (step.s === "done") {
    const d = step.done;
    const note =
      d.saved === "saved" ? (
        <p className="rounded-2xl bg-lime-100 p-4 font-semibold print:hidden">
          Saved to your dashboard. Your teacher and cô An can see it. <Link href={resultHref(d.id!)} className="underline">Open the saved result</Link>
        </p>
      ) : d.saved === "guest" ? (
        <p className="rounded-2xl bg-tang-100 p-4 font-semibold print:hidden">
          This result is not saved yet. <Link href="/login" className="underline">Sign in</Link> or <Link href="/join" className="underline">create a free account</Link> on this device in the next 30 days, and it is saved to your dashboard for your teacher.
        </p>
      ) : d.saved === "limit" ? (
        <p className="rounded-2xl bg-tang-100 p-4 font-semibold print:hidden">You have saved six checks today, so this one is not saved. Download the PDF to keep it.</p>
      ) : d.saved === "staff" ? (
        <p className="rounded-2xl bg-paper-2 p-4 font-semibold print:hidden">Staff account: results are shown but not saved.</p>
      ) : d.saved === "error" ? (
        <p className="rounded-2xl bg-rose-100 p-4 font-semibold print:hidden">The result could not be saved just now. Download the PDF to keep it.</p>
      ) : null;
    return (
      <div ref={top} className="scroll-mt-24 space-y-4">
        {note}
        <PlacementResult result={d.result} course={d.course} name={name} />
      </div>
    );
  }

  // ---------- General English ----------
  if (props.kind === "general") {
    const g = props.data;
    if (step.s === "one") {
      const b = g.blocks[step.page];
      return (
        <div ref={top} className="card-pop scroll-mt-24 bg-white p-5 sm:p-8">
          <Progress label={`Part 1 · Grammar and vocabulary · page ${step.page + 1}`} at={step.page + 1} of={g.blocks.length + 2} />
          <h2 className="mt-4 font-display text-2xl font-extrabold">Level {b.level}</h2>
          <div className="mt-5">
            <Sections sections={b.sections} answers={part("one")} setAnswer={setter("one")} />
          </div>
          {nav(
            "Next",
            async () => {
              setBusy(true);
              setError("");
              try {
                const r = (await post({ kind: "general", step: "block", upto: step.page, answers: { one: part("one") } })) as { stop: boolean; level: Lv | null };
                if (r.stop && r.level) go({ s: "reading", level: r.level });
                else go({ s: "one", page: step.page + 1 });
              } catch (e) {
                setError(e instanceof Error ? e.message : "Please try again.");
              } finally {
                setBusy(false);
              }
            },
            blank(b.sections, "one"),
          )}
        </div>
      );
    }
    if (step.s === "reading") {
      const r = g.two[step.level].reading;
      return (
        <div ref={top} className="card-pop scroll-mt-24 bg-white p-5 sm:p-8">
          <Progress label="Part 2 · Reading" at={g.blocks.length + 1} of={g.blocks.length + 2} />
          <div className="mt-5 grid gap-8 lg:grid-cols-2">
            <article className="space-y-3">
              <h2 className="font-display text-2xl font-extrabold">{r.title}</h2>
              {r.paragraphs.map((p, i) => (
                <p key={i} className="text-[16.5px] leading-[1.75]">
                  {p.label && <b className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-ink text-xs text-white">{p.label}</b>}
                  {p.text}
                </p>
              ))}
            </article>
            <Sections sections={r.sections} answers={part("reading")} setAnswer={setter("reading")} />
          </div>
          {nav("Next: listening", () => go({ s: "listening", level: step.level }), blank(r.sections, "reading"))}
        </div>
      );
    }
    if (step.s === "listening") {
      const l = g.two[step.level].listening;
      return (
        <div ref={top} className="card-pop scroll-mt-24 bg-white p-5 sm:p-8">
          <Progress label="Part 2 · Listening" at={g.blocks.length + 2} of={g.blocks.length + 2} />
          <h2 className="mt-4 font-display text-2xl font-extrabold">{l.title}</h2>
          <p className="mt-1 text-ink-2">{l.context}</p>
          <div className="mt-4 rounded-2xl border-2 border-ink bg-paper-2 p-3">
            <audio src={l.audio} controls preload="none" className="w-full" />
            <p className="mt-2 text-sm text-ink-2">Read the questions first, then play the recording. You may listen twice.</p>
          </div>
          <div className="mt-6">
            <Sections sections={l.sections} answers={part("listening")} setAnswer={setter("listening")} />
          </div>
          {nav("Finish and see my result", () => void finish(), blank(l.sections, "listening"))}
        </div>
      );
    }
  }

  // ---------- Academic IELTS ----------
  if (props.kind === "ielts") {
    const d = props.data;
    const steps = 2 + d.listening.test.parts.length;
    if (step.s === "lang") {
      return (
        <div ref={top} className="card-pop scroll-mt-24 bg-white p-5 sm:p-8">
          <Progress label="Section 1 · Grammar and vocabulary" at={1} of={steps} />
          <div className="mt-5">
            <Sections sections={d.language} answers={part("language")} setAnswer={setter("language")} />
          </div>
          {nav("Next: listening", () => go({ s: "ilisten", part: 0 }), blank(d.language, "language"))}
        </div>
      );
    }
    if (step.s === "ilisten") {
      const p = d.listening.test.parts[step.part];
      const a = d.listening.audio[step.part];
      const last = step.part === d.listening.test.parts.length - 1;
      return (
        <div ref={top} className="card-pop scroll-mt-24 bg-white p-5 sm:p-8">
          <Progress label={`Section 2 · Listening · Part ${step.part + 2}`} at={2 + step.part} of={steps} />
          <p className="mt-4 text-ink-2">{p.context}</p>
          <div className="mt-4 rounded-2xl border-2 border-ink bg-paper-2 p-3">
            <audio key={a.src} src={a.src} controls preload="none" className="w-full" />
            <p className="mt-2 text-sm text-ink-2">As in the test, read the questions first and play the recording once, answering as you listen.</p>
          </div>
          <div className="mt-6">
            <Sections sections={p.sections} answers={part("listening")} setAnswer={setter("listening")} />
          </div>
          {nav(
            last ? "Next: reading" : `Next: Part ${step.part + 3}`,
            () => {
              if (last) {
                setLeft(props.readingMinutes * 60);
                go({ s: "iread" });
              } else go({ s: "ilisten", part: step.part + 1 });
            },
            blank(p.sections, "listening"),
          )}
        </div>
      );
    }
    if (step.s === "iread") {
      const p = d.reading.passages[0];
      return (
        <div ref={top} className="card-pop scroll-mt-24 bg-white p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-60 flex-1">
              <Progress label="Section 3 · Reading" at={steps} of={steps} />
            </div>
            {left != null && <span className={`rounded-xl border-2 border-ink px-3 py-1 font-extrabold tabular-nums ${left < 120 ? "bg-rose-100" : "bg-lime-100"}`}>{fmt(left)}</span>}
          </div>
          <div className="mt-5 grid gap-8 lg:grid-cols-2">
            <article className="space-y-3">
              <h2 className="font-display text-2xl font-extrabold">{p.title}</h2>
              {p.subtitle && <p className="text-ink-2 italic">{p.subtitle}</p>}
              {p.paragraphs.map((x, i) => (
                <p key={i} className="text-[16.5px] leading-[1.75]">
                  {x.label && <b className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-ink text-xs text-white">{x.label}</b>}
                  {x.text}
                </p>
              ))}
            </article>
            <Sections sections={p.sections} answers={part("reading")} setAnswer={setter("reading")} />
          </div>
          {nav("Finish and see my result", () => void finish(), blank(p.sections, "reading"))}
        </div>
      );
    }
  }
  return null;
}
