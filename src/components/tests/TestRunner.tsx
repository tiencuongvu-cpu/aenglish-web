"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import QuestionGroup from "./QuestionGroup";
import { BandBadge, TypeBars } from "./bits";
import { numbersOf } from "@/lib/ielts-tests/marking";
import { LOCAL_KEY, type AttemptRow, type TestResult } from "@/lib/ielts-tests/result";
import { saveMockPart } from "@/lib/ielts-tests/mock-store";
import type { MarkedQuestion, Test } from "@/lib/ielts-tests/types";

import type { PartAudio } from "@/lib/ielts-tests/audio";
export type { PartAudio };

/** practice: the test is one passage or part (number `part`, from 1), marked without saving; `back` is the practice page. */
type Props = { test: Test; audio?: PartAudio[]; minutes: number; reviewId?: string; mock?: string; practice?: { part: number; back: string } };

const fmt = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, "0")}`;
const flat = (s: string) => s.replace(/[’‘]/g, "'").toLowerCase();

/** Splits text so the quoted words are wrapped in a highlight. */
function Highlight({ text, quote }: { text: string; quote?: string | null }) {
  if (!quote) return <>{text}</>;
  const i = flat(text).indexOf(flat(quote));
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark data-hl className="rounded bg-tang-400 px-0.5 text-ink">{text.slice(i, i + quote.length)}</mark>
      {text.slice(i + quote.length)}
    </>
  );
}

function readLocal(): AttemptRow[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) ?? "[]") as AttemptRow[];
  } catch {
    return [];
  }
}

export default function TestRunner({ test, audio, minutes, reviewId, mock, practice }: Props) {
  const reading = test.skill === "reading";
  const blocks = reading ? test.passages : test.parts;
  const draftKey = `aenglish.tests.draft.${test.id}${practice ? `.p${practice.part}` : ""}`;
  const off = practice ? practice.part - 1 : 0;
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [part, setPart] = useState(0);
  const [pane, setPane] = useState<"text" | "questions">("text");
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState<TestResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [focus, setFocus] = useState<MarkedQuestion | null>(null);
  const [autoNext, setAutoNext] = useState(true);
  const [loading, setLoading] = useState(!!reviewId);
  const audioRef = useRef<HTMLAudioElement>(null);
  const playNext = useRef(false);
  const submitted = useRef(false);

  const where = useMemo(() => {
    const m = new Map<number, number>();
    blocks.forEach((b, i) => b.sections.forEach((s) => numbersOf(s.group).forEach((n) => m.set(n, i))));
    return m;
  }, [blocks]);
  const marked = useMemo(() => (result ? new Map(result.questions.map((q) => [q.n, q])) : undefined), [result]);
  const answered = Object.values(answers).filter((v) => v.trim()).length;
  const nums = useMemo(() => [...where.keys()].sort((a, b) => a - b), [where]);
  const limit = minutes * 60;

  const mark = useCallback(
    async (ans: Record<number, string>, save: boolean, seconds: number) => {
      setBusy(true);
      setError("");
      try {
        const res = await fetch("/api/tests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ skill: test.skill, id: test.id, answers: ans, seconds, save: practice ? false : save, practice: practice ? practice.part - 1 : undefined }) });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Marking failed. Please try again.");
        const r = data as TestResult;
        setResult(r);
        if (save && !practice) {
          const row: AttemptRow = { id: r.attemptId ?? `local-${Date.now()}`, skill: test.skill, test_id: test.id, score: r.score, total: r.total, band: r.band, by_type: r.byType, seconds, created_at: new Date().toISOString(), answers: ans, local: !r.attemptId };
          try {
            localStorage.setItem(LOCAL_KEY, JSON.stringify([row, ...readLocal()].slice(0, 100)));
            localStorage.removeItem(draftKey);
          } catch {}
          if (mock) saveMockPart(mock, test.skill, { band: r.band, href: `/tests/${test.skill}/${test.id}?review=${row.id}`, at: row.created_at, detail: `${r.score}/${r.total} correct` });
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (e) {
        submitted.current = false;
        setError((e as Error).message);
      } finally {
        setBusy(false);
      }
    },
    [test.skill, test.id, draftKey, mock, practice],
  );

  // Load a saved draft, or the attempt being reviewed.
  useEffect(() => {
    if (reviewId) {
      (async () => {
        let row = readLocal().find((r) => r.id === reviewId && r.answers);
        if (!row) {
          const res = await fetch(`/api/tests?attempt=${encodeURIComponent(reviewId)}`);
          if (res.ok) row = (await res.json()).attempt as AttemptRow;
        }
        if (!row?.answers) {
          setError("This attempt could not be found on this device.");
          setLoading(false);
          return;
        }
        setAnswers(row.answers);
        setElapsed(row.seconds ?? 0);
        submitted.current = true;
        await mark(row.answers, false, row.seconds ?? 0);
        setLoading(false);
      })();
      return;
    }
    try {
      const d = JSON.parse(localStorage.getItem(draftKey) ?? "null");
      if (d?.answers) {
        setAnswers(d.answers);
        setElapsed(Number(d.elapsed) || 0);
      }
    } catch {}
  }, [reviewId, draftKey, mark]);

  // Clock, and keep the draft safe if the page is closed.
  useEffect(() => {
    if (result || loading) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [result, loading]);
  useEffect(() => {
    if (result || reviewId || loading) return;
    try {
      localStorage.setItem(draftKey, JSON.stringify({ answers, elapsed }));
    } catch {}
  }, [answers, elapsed, result, reviewId, loading, draftKey]);

  const submit = useCallback(
    (force = false) => {
      if (submitted.current || result) return;
      const left = 40 - Object.values(answers).filter((v) => v.trim()).length;
      if (!force && left > 0 && !window.confirm(`You have ${left} unanswered question${left > 1 ? "s" : ""}. Finish and see your score anyway?`)) return;
      submitted.current = true;
      audioRef.current?.pause();
      mark(answers, true, elapsed);
    },
    [answers, elapsed, mark, result],
  );

  // Reading has a strict 60 minutes, as in the real test.
  useEffect(() => {
    if (reading && !result && !reviewId && elapsed >= limit) submit(true);
  }, [reading, elapsed, limit, result, reviewId, submit]);

  // Play the next part straight after the last one ends.
  useEffect(() => {
    if (playNext.current && audioRef.current) {
      playNext.current = false;
      audioRef.current.play().catch(() => {});
    }
  }, [part]);

  const setAnswer = (n: number, v: string) => !result && setAnswers((a) => ({ ...a, [n]: v }));
  const goTo = (n: number) => {
    const p = where.get(n) ?? 0;
    setPart(p);
    setPane("questions");
    requestAnimationFrame(() => document.getElementById(`q-${n}`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };
  const show = (q: MarkedQuestion) => {
    setFocus(q);
    setPart(q.where - 1);
    setPane("text");
    requestAnimationFrame(() => setTimeout(() => document.querySelector("mark[data-hl]")?.scrollIntoView({ behavior: "smooth", block: "center" }), 60));
  };
  const restart = () => {
    setResult(null);
    setAnswers({});
    setElapsed(0);
    setFocus(null);
    setPart(0);
    submitted.current = false;
    try {
      localStorage.removeItem(draftKey);
    } catch {}
    if (reviewId) window.location.href = `/tests/${test.skill}/${test.id}`;
  };

  const block = blocks[part];
  const lineStarts = audio?.[part]?.starts ?? [];
  const transcript = result?.transcript?.[part] ?? [];
  const focusLine = focus && !reading && focus.where - 1 === part && focus.quote ? transcript.findIndex((l) => flat(l.text).includes(flat(focus.quote!))) : -1;

  const textPane = reading ? (
    <article className="space-y-4">
      <div>
        <p className="text-xs font-extrabold tracking-[0.14em] text-brand-600 uppercase">Reading Passage {part + off + 1}</p>
        <h2 className="mt-1 font-display text-2xl leading-tight font-extrabold sm:text-3xl">{test.passages[part].title}</h2>
        {test.passages[part].subtitle && <p className="mt-1 text-ink-2 italic">{test.passages[part].subtitle}</p>}
      </div>
      {test.passages[part].paragraphs.map((p, i) => (
        <p key={i} className="text-[16.5px] leading-[1.75] text-ink">
          {p.label && <b className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-ink text-xs text-white">{p.label}</b>}
          <Highlight text={p.text} quote={focus && focus.where - 1 === part ? focus.quote : null} />
        </p>
      ))}
    </article>
  ) : (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-extrabold tracking-[0.14em] text-brand-600 uppercase">Part {part + off + 1}</p>
        <p className="mt-1 text-ink-2">{test.parts[part].context}</p>
      </div>
      {audio?.[part] && (
        <div className="rounded-2xl border-2 border-ink bg-paper-2 p-3">
          <audio
            key={audio[part].src}
            ref={audioRef}
            src={audio[part].src}
            controls
            preload="none"
            className="w-full"
            onEnded={() => {
              if (autoNext && !result && part < blocks.length - 1) {
                playNext.current = true;
                setPart(part + 1);
              }
            }}
          />
          <label className="mt-2 flex items-center gap-2 text-sm font-semibold text-ink-2">
            <input type="checkbox" checked={autoNext} onChange={(e) => setAutoNext(e.target.checked)} className="accent-brand-600" />
            Go straight on to the next part, like the real test
          </label>
        </div>
      )}
      {result ? (
        <div className="rounded-2xl border border-line bg-white p-4">
          <p className="mb-2 font-extrabold">Transcript · Part {part + off + 1}</p>
          <div className="space-y-2">
            {transcript.map((l, i) => (
              <p key={i} className={`text-[15.5px] leading-relaxed ${i === focusLine ? "rounded-lg bg-tang-100 p-1.5" : ""}`}>
                <b className={l.who === "Narrator" ? "text-mute" : "text-brand-700"}>{l.who}{l.accent ? ` (${l.accent})` : ""}:</b>{" "}
                <Highlight text={l.text} quote={i === focusLine ? focus?.quote : null} />{" "}
                {lineStarts[i] != null && (
                  <button
                    type="button"
                    className="text-xs font-bold text-brand-600 underline"
                    onClick={() => {
                      if (audioRef.current) {
                        audioRef.current.currentTime = lineStarts[i];
                        audioRef.current.play().catch(() => {});
                      }
                    }}
                  >
                    ▶ play
                  </button>
                )}
              </p>
            ))}
          </div>
        </div>
      ) : (
        <p className="rounded-2xl bg-tang-100 p-3 text-sm text-ink-2">
          Read the questions in the time the recording gives you, then answer while you listen. You hear each part once in the real test. The full script, with the answers highlighted, opens after you finish.
        </p>
      )}
    </div>
  );

  const questionsPane = (
    <div className="space-y-6">
      {block.sections.map((s, i) => (
        <QuestionGroup key={`${part}-${i}`} section={s} answers={answers} setAnswer={setAnswer} marked={marked} onShow={show} />
      ))}
      <div className="flex flex-wrap gap-2 pb-4">
        {part > 0 && <button type="button" className="btn-ghost" onClick={() => { setPart(part - 1); window.scrollTo({ top: 0 }); }}>← {reading ? "Passage" : "Part"} {part}</button>}
        {part < blocks.length - 1 && <button type="button" className="btn" onClick={() => { setPart(part + 1); setPane("text"); window.scrollTo({ top: 0 }); }}>{reading ? "Passage" : "Part"} {part + 2} →</button>}
        {part === blocks.length - 1 && !result && <button type="button" className="btn btn-accent" disabled={busy} onClick={() => submit()}>{busy ? "Marking…" : practice ? "Check my answers" : "Finish and see my band"}</button>}
      </div>
    </div>
  );

  const timeLeft = limit - elapsed;

  return (
    <div className="min-h-screen bg-paper-2">
      <header className="sticky top-0 z-30 border-b-2 border-ink bg-white">
        <div className="container-x flex flex-wrap items-center gap-x-4 gap-y-2 py-2.5">
          <Link href={practice ? practice.back : "/tests"} className="text-sm font-bold text-mute hover:text-ink">{practice ? "← Practice" : "← Tests"}</Link>
          <p className="min-w-0 flex-1 truncate font-display text-lg font-extrabold">{test.title}</p>
          {!result && !loading && (
            <p className={`rounded-xl px-3 py-1 font-mono text-lg font-bold tabular-nums ${reading && timeLeft < 300 ? "bg-rose-100 text-rose-500" : "bg-paper-2"}`} aria-live="off" title={reading ? "Time left" : "Time so far"}>
              {reading ? fmt(timeLeft) : fmt(elapsed)}
            </p>
          )}
          {!result && !loading && (
            <button type="button" className="btn btn-accent min-h-10" disabled={busy} onClick={() => submit()}>
              {busy ? "Marking…" : "Finish"}
            </button>
          )}
        </div>
        <div className="container-x flex gap-1.5 overflow-x-auto pb-2">
          {blocks.map((_, i) => (
            <button key={i} type="button" onClick={() => { setPart(i); window.scrollTo({ top: 0 }); }} className={`rounded-full border px-3.5 py-1.5 text-sm font-bold whitespace-nowrap ${i === part ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
              {reading ? "Passage" : "Part"} {i + off + 1}
            </button>
          ))}
          {reading && (
            <span className="ml-auto flex gap-1.5 lg:hidden">
              {(["text", "questions"] as const).map((p) => (
                <button key={p} type="button" onClick={() => setPane(p)} className={`rounded-full border px-3 py-1.5 text-sm font-bold ${pane === p ? "border-brand-600 bg-brand-600 text-white" : "border-line bg-white"}`}>
                  {p === "text" ? "Passage" : "Questions"}
                </button>
              ))}
            </span>
          )}
        </div>
      </header>

      {error && <p className="container-x mt-4 rounded-xl bg-rose-100 p-3 font-semibold text-rose-500" role="alert">{error}</p>}
      {loading && <p className="container-x py-16 text-center font-semibold text-mute">Opening your answers…</p>}

      {result && (
        <section className="container-x mt-5">
          <div className="card-pop grid gap-5 p-5 sm:grid-cols-[auto_1fr] sm:items-center">
            {!practice && <BandBadge band={result.band} />}
            <div className={practice ? "sm:col-span-2" : ""}>
              <p className="eyebrow">{reading ? "Academic Reading" : "Listening"} · {practice ? "practice" : "your result"}</p>
              <p className="mt-1 font-display text-3xl font-extrabold">{result.score} / {result.total} correct</p>
              <p className="mt-1 text-ink-2">
                Time: {fmt(elapsed)}. {practice ? (result.score / Math.max(result.total, 1) >= 0.75 ? "Well done." : "Read the explanations, then try another set of this type.") : result.band >= 7 ? "Strong work." : result.band >= 6 ? "A solid base to build on." : "Every test makes the next one easier."} Tap <b>Show me where</b> under any answer to see the words that give it.
              </p>
              {!reviewId && !result.saved && <p className="mt-1 text-sm text-mute">Saved on this device.</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                {practice ? (
                  <>
                    <button type="button" className="btn-ghost" onClick={restart}>Try again</button>
                    <Link href={practice.back} className="btn btn-accent">More practice</Link>
                  </>
                ) : mock ? (
                  <Link href={`/tests/mock/${mock}`} className="btn btn-accent">Back to your mock test</Link>
                ) : (
                  <button type="button" className="btn-ghost" onClick={restart}>Try this test again</button>
                )}
                {!practice && <Link href="/tests/progress" className="btn">My test progress</Link>}
              </div>
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-line bg-white p-4">
            <p className="mb-2 font-extrabold">How you did by question type</p>
            <TypeBars byType={result.byType} />
          </div>
        </section>
      )}

      {!loading && (
        <main className="container-x grid gap-5 py-5 lg:grid-cols-2">
          <div className={`${reading && pane !== "text" ? "hidden lg:block" : ""} ${reading ? "lg:sticky lg:top-32 lg:max-h-[calc(100vh-10rem)] lg:overflow-y-auto" : ""} rounded-2xl bg-white p-5 shadow-sm`}>{textPane}</div>
          <div className={`${reading && pane !== "questions" ? "hidden lg:block" : ""}`}>{questionsPane}</div>
        </main>
      )}

      {!loading && (
        <nav className="sticky bottom-0 z-30 border-t-2 border-ink bg-white" aria-label="Questions">
          <div className="container-x flex items-center gap-1 overflow-x-auto py-2">
            <span className="mr-1 shrink-0 text-xs font-bold text-mute">{result ? `${result.score}/${nums.length}` : `${answered}/${nums.length}`}</span>
            {nums.map((n) => {
              const m = marked?.get(n);
              const has = !!answers[n]?.trim();
              const tone = m ? (m.correct ? "border-lime-500 bg-lime-500 text-white" : "border-rose-500 bg-rose-500 text-white") : has ? "border-ink bg-ink text-white" : "border-line bg-white";
              return (
                <button key={n} type="button" onClick={() => goTo(n)} className={`h-8 min-w-8 shrink-0 rounded-md border text-xs font-bold ${tone} ${where.get(n) === part ? "ring-2 ring-tang-500 ring-offset-1" : ""}`} aria-label={`Question ${n}`}>
                  {n}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
