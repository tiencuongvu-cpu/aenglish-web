"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import QuestionGroup, { FlagCtx } from "./QuestionGroup";
import { MarkableText, MarksProvider, MarkTip } from "./Marks";
import { BandBadge, TypeBars } from "./bits";
import { numbersOf } from "@/lib/ielts-tests/marking";
import { LOCAL_KEY, type AttemptRow, type TestResult } from "@/lib/ielts-tests/result";
import { saveMockPart } from "@/lib/ielts-tests/mock-store";
import type { MarkedQuestion, Test } from "@/lib/ielts-tests/types";

import type { PartAudio } from "@/lib/ielts-tests/audio";
export type { PartAudio };

/** practice: the test is one passage or part (number `part`, from 1), marked without saving; `back` is the practice page. */
/** exam: the timed exam view. All parts on one page, one clock with Start and Pause, real IELTS timing
 *  (Reading 60 minutes; Listening the whole recording, played straight through once, plus 2 minutes to check). */
type Props = { test: Test; audio?: PartAudio[]; minutes: number; reviewId?: string; mock?: string; practice?: { part: number; back: string }; exam?: boolean; taskId?: string };

/** Minutes to check answers after the Listening recording, as in the computer-delivered test. */
const CHECK_SECONDS = 120;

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

export default function TestRunner({ test, audio, minutes, reviewId, mock, practice, exam = false, taskId }: Props) {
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
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pos, setPos] = useState(0);
  const [audioDone, setAudioDone] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const playNext = useRef(false);
  const resumeAt = useRef<{ part: number; t: number } | null>(null);
  const submitted = useRef(false);
  /** Computer-test tools: text size (1, 1.15, 1.3) and questions flagged for review. */
  const [ts, setTs] = useState(1);
  const [flags, setFlags] = useState<Set<number>>(new Set());

  const where = useMemo(() => {
    const m = new Map<number, number>();
    blocks.forEach((b, i) => b.sections.forEach((s) => numbersOf(s.group).forEach((n) => m.set(n, i))));
    return m;
  }, [blocks]);
  const marked = useMemo(() => (result ? new Map(result.questions.map((q) => [q.n, q])) : undefined), [result]);
  const answered = Object.values(answers).filter((v) => v.trim()).length;
  const nums = useMemo(() => [...where.keys()].sort((a, b) => a - b), [where]);
  const examLive = exam && !result && !reviewId;
  const audioTotal = audio ? audio.reduce((n, a) => n + a.duration, 0) : minutes * 60;
  const limit = exam && !reading ? Math.ceil(audioTotal) + CHECK_SECONDS : minutes * 60;
  const partStart = (i: number) => (audio ?? []).slice(0, i).reduce((n, a) => n + a.duration, 0);

  const mark = useCallback(
    async (ans: Record<number, string>, save: boolean, seconds: number) => {
      setBusy(true);
      setError("");
      try {
        const res = await fetch("/api/tests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ skill: test.skill, id: test.id, answers: ans, seconds, save: practice ? false : save, practice: practice ? practice.part - 1 : undefined, task: taskId }) });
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
    [test.skill, test.id, draftKey, mock, practice, taskId],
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
        if (exam && d.started) {
          const p = Math.min(Math.max(Number(d.part) || 0, 0), blocks.length - 1);
          resumeAt.current = { part: p, t: Number(d.t) || 0 };
          setPart(p);
          setAudioDone(!!d.audioDone);
          setStarted(true);
          setPaused(true);
        }
      }
    } catch {}
  }, [reviewId, draftKey, mark, exam, blocks.length]);

  useEffect(() => {
    try {
      const f = JSON.parse(localStorage.getItem(`${draftKey}:flags`) ?? "[]");
      if (Array.isArray(f)) setFlags(new Set(f.filter((n) => typeof n === "number")));
      const z = Number(localStorage.getItem("aenglish:test-size"));
      if ([1, 1.15, 1.3].includes(z)) setTs(z);
    } catch {}
  }, [draftKey]);
  const toggleFlag = useCallback(
    (n: number) =>
      setFlags((old) => {
        const f = new Set(old);
        if (f.has(n)) f.delete(n);
        else f.add(n);
        try {
          if (f.size) localStorage.setItem(`${draftKey}:flags`, JSON.stringify([...f]));
          else localStorage.removeItem(`${draftKey}:flags`);
        } catch {}
        return f;
      }),
    [draftKey],
  );
  const flagCtx = useMemo(() => (result ? null : { flags, toggle: toggleFlag }), [result, flags, toggleFlag]);
  const nextSize = () => {
    const z = ts === 1 ? 1.15 : ts === 1.15 ? 1.3 : 1;
    setTs(z);
    try {
      localStorage.setItem("aenglish:test-size", String(z));
    } catch {}
  };
  const rootStyle = { "--ts": ts, fontSize: `${16 * ts}px` } as React.CSSProperties;
  const sizeBtn = (
    <button type="button" onClick={nextSize} className="rounded-xl border-2 border-line bg-white px-2.5 py-1 text-sm font-extrabold hover:border-ink" title="Text size" aria-label={`Text size ${ts === 1 ? "normal" : ts === 1.15 ? "large" : "extra large"}: change`}>
      A<span className="text-base">A</span>{ts === 1 ? "" : ts === 1.15 ? "+" : "++"}
    </button>
  );

  // Clock, and keep the draft safe if the page is closed.
  useEffect(() => {
    if (result || loading) return;
    if (exam && !reviewId && (!started || paused)) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [result, loading, exam, reviewId, started, paused]);
  useEffect(() => {
    if (result || reviewId || loading) return;
    try {
      localStorage.setItem(draftKey, JSON.stringify({ answers, elapsed, started, part, t: Math.floor(audioRef.current?.currentTime ?? 0), audioDone }));
    } catch {}
  }, [answers, elapsed, result, reviewId, loading, draftKey, started, part, audioDone]);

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

  // Reading has a strict 60 minutes, as in the real test; in the timed exam view Listening ends when its time is up too.
  useEffect(() => {
    if ((reading || exam) && !result && !reviewId && elapsed >= limit) submit(true);
  }, [reading, exam, elapsed, limit, result, reviewId, submit]);

  // Play the next part straight after the last one ends.
  useEffect(() => {
    if (playNext.current && audioRef.current) {
      playNext.current = false;
      audioRef.current.play().catch(() => {});
    }
  }, [part]);

  const setAnswer = (n: number, v: string) => !result && setAnswers((a) => ({ ...a, [n]: v }));
  const goTo = (n: number) => {
    if (examLive) {
      document.getElementById(`q-${n}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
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

  /** Timed exam: Start (or Continue after a reload) plays the recording from where it stopped and starts the clock. */
  const startExam = () => {
    setStarted(true);
    setPaused(false);
    if (!reading && audioRef.current) {
      const a = audioRef.current;
      const r = resumeAt.current;
      resumeAt.current = null;
      const go = () => {
        if (r && r.t > 0) a.currentTime = r.t;
        a.play().catch(() => {});
      };
      if (audioDone) return;
      if (!r || a.readyState >= 1) go();
      else a.addEventListener("loadedmetadata", go, { once: true });
    }
  };
  const pauseExam = () => {
    setPaused(true);
    audioRef.current?.pause();
  };
  const jump = (i: number) => document.getElementById(`part-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  // In the exam view the recording moves the page: when a new part starts, its questions come into view.
  useEffect(() => {
    if (examLive && !reading && started) jump(part);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [part]);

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
        <MarkTip />
      </div>
      {test.passages[part].paragraphs.map((p, i) => (
        <p key={i} className="text-[length:calc(16.5px*var(--ts,1))] leading-[1.75] text-ink">
          {p.label && <b className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-ink text-xs text-white">{p.label}</b>}
          {result ? <Highlight text={p.text} quote={focus && focus.where - 1 === part ? focus.quote : null} /> : <MarkableText id={`p${part}-${i}`} text={p.text} />}
        </p>
      ))}
    </article>
  ) : (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-extrabold tracking-[0.14em] text-brand-600 uppercase">Part {part + off + 1}</p>
        <p className="mt-1 text-ink-2"><MarkableText id={`lc${part}`} text={test.parts[part].context} /></p>
        <MarkTip where="the questions" />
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
              <p key={i} className={`text-[length:calc(15.5px*var(--ts,1))] leading-relaxed ${i === focusLine ? "rounded-lg bg-tang-100 p-1.5" : ""}`}>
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
          Read the questions in the time the recording gives you, then answer while you listen. You hear each part once in the real test, with half a minute to check your answers at the end of each part. The full script, with the answers highlighted, opens after you finish.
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

  const numNav = (
    <nav className="sticky bottom-0 z-30 border-t-2 border-ink bg-white" aria-label="Questions">
      <div className="container-x flex items-center gap-1 overflow-x-auto py-2">
        <span className="mr-1 shrink-0 text-xs font-bold text-mute">{result ? `${result.score}/${nums.length}` : `${answered}/${nums.length}`}</span>
        {!result && flags.size > 0 && <span className="mr-1 shrink-0 text-xs font-bold text-tang-600">🚩 {flags.size} to review</span>}
        {nums.map((n) => {
          const m = marked?.get(n);
          const has = !!answers[n]?.trim();
          const fl = !m && flags.has(n);
          const tone = m ? (m.correct ? "border-lime-500 bg-lime-500 text-white" : "border-rose-500 bg-rose-500 text-white") : fl ? "border-ink bg-tang-400 text-ink" : has ? "border-ink bg-ink text-white" : "border-line bg-white";
          return (
            <button key={n} type="button" onClick={() => goTo(n)} className={`h-8 min-w-8 shrink-0 rounded-md border text-xs font-bold ${tone} ${where.get(n) === part ? "ring-2 ring-tang-500 ring-offset-1" : ""}`} aria-label={`Question ${n}${fl ? ", flagged for review" : ""}`} title={fl ? "Flagged for review" : undefined}>
              {fl ? `🚩${n}` : n}
            </button>
          );
        })}
      </div>
    </nav>
  );

  if (examLive && !loading) {
    const left = limit - elapsed;
    const heard = Math.min(audioTotal, partStart(part) + pos);
    const backHref = mock ? `/tests/mock/${mock}` : "/tests";
    return (
      <div className="min-h-screen bg-paper-2" style={rootStyle}>
      <FlagCtx.Provider value={flagCtx}>
      <MarksProvider storeKey={draftKey} enabled={!result && !loading}>
        <header className="sticky top-0 z-30 border-b-2 border-ink bg-white">
          <div className="container-x flex flex-wrap items-center gap-x-4 gap-y-2 py-2.5">
            <Link href={backHref} className="text-sm font-bold text-mute hover:text-ink">{mock ? "← Mock test" : "← Tests"}</Link>
            <p className="min-w-0 flex-1 truncate font-display text-lg font-extrabold">{test.title} <span className="font-sans text-sm font-bold text-mute">· timed</span></p>
            <p className={`rounded-xl px-3 py-1 font-mono text-lg font-bold tabular-nums ${left < 300 ? "bg-rose-100 text-rose-500" : "bg-paper-2"}`} title="Time left">
              {fmt(left)}
            </p>
            {sizeBtn}
            {started && !paused ? (
              <button type="button" className="btn-ghost min-h-10" onClick={pauseExam}>❚❚ Pause</button>
            ) : (
              <button type="button" className="btn min-h-10" onClick={startExam}>▶ {started ? "Continue" : "Start"}</button>
            )}
            {started && (
              <button type="button" className="btn btn-accent min-h-10" disabled={busy} onClick={() => submit()}>
                {busy ? "Marking…" : "Finish"}
              </button>
            )}
          </div>
          {!reading && audio && (
            <div className="container-x pb-2">
              <audio
                key={audio[part].src}
                ref={audioRef}
                src={audio[part].src}
                preload="auto"
                onTimeUpdate={(e) => setPos(e.currentTarget.currentTime)}
                onEnded={() => {
                  setPos(0);
                  if (part < blocks.length - 1) {
                    playNext.current = true;
                    setPart(part + 1);
                  } else setAudioDone(true);
                }}
              />
              <div className="flex items-center gap-3 text-sm font-bold">
                <span className="shrink-0">{audioDone ? "Recording finished: check your answers" : `🎧 Part ${part + 1} of ${blocks.length}`}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-paper-2" aria-hidden>
                  <span className="block h-full rounded-full bg-brand-600 transition-[width]" style={{ width: `${audioDone ? 100 : (heard / Math.max(audioTotal, 1)) * 100}%` }} />
                </span>
                <span className="shrink-0 font-mono tabular-nums text-mute">{fmt(audioDone ? audioTotal : heard)} / {fmt(audioTotal)}</span>
              </div>
            </div>
          )}
          {started && (
            <div className="container-x flex gap-1.5 overflow-x-auto pb-2">
              {blocks.map((_, i) => (
                <button key={i} type="button" onClick={() => jump(i)} className={`rounded-full border px-3.5 py-1.5 text-sm font-bold whitespace-nowrap ${!reading && i === part && !audioDone ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
                  {reading ? "Passage" : "Part"} {i + 1}
                </button>
              ))}
            </div>
          )}
        </header>

        {error && <p className="container-x mt-4 rounded-xl bg-rose-100 p-3 font-semibold text-rose-500" role="alert">{error}</p>}

        {!started ? (
          <section className="container-x max-w-2xl py-10">
            <div className="card-pop space-y-3 p-6">
              <p className="eyebrow">{reading ? "Academic Reading" : "Listening"} · timed, like the real test</p>
              <h1 className="font-display text-3xl font-extrabold">{test.title}</h1>
              {reading ? (
                <ul className="list-disc space-y-1 pl-5 text-ink-2">
                  <li>Three passages and 40 questions on one page. Scroll down to move from one passage to the next.</li>
                  <li>You have <b>60 minutes</b>. There is no extra time to copy answers, so type them as you go.</li>
                  <li>Keep to the word limit in each instruction: an answer with too many words is marked wrong. Copy spelling exactly from the passage.</li>
                  <li>The test ends and is marked when the time runs out.</li>
                  <li>Tools as in the computer test: select words in a passage or a question to <b>highlight</b> them or add a <b>note</b>, tap a question number to <b>flag it for review</b>, and use <b>AA</b> for bigger text.</li>
                </ul>
              ) : (
                <ul className="list-disc space-y-1 pl-5 text-ink-2">
                  <li>One recording with all four parts ({fmt(audioTotal)}) and 40 questions on one page. It plays straight through, once, and the page moves to each part as it starts.</li>
                  <li>The recording gives you time to read the questions before each part (and before each section inside a part), and half a minute to check your answers after each part. Answer while you listen.</li>
                  <li>Keep to the word limit in each instruction: an answer with too many words is marked wrong. Spelling counts; British and American spellings are both accepted.</li>
                  <li>When the recording ends you have <b>2 minutes</b> to check, then the test is marked. Use headphones in a quiet room.</li>
                  <li>Tools as in the computer test: select words in the questions to <b>highlight</b> them or add a <b>note</b>, tap a question number to <b>flag it for review</b>, and use <b>AA</b> for bigger text.</li>
                </ul>
              )}
              <p className="text-sm text-mute">Pause is there for a phone call or the doorbell. The real test has no pause, so try to do it in one go.</p>
              <button type="button" className="btn btn-accent btn-lg" onClick={startExam}>▶ Start the {reading ? "60-minute" : "Listening"} test</button>
            </div>
          </section>
        ) : (
          <main className={`container-x space-y-8 py-5 ${paused ? "pointer-events-none blur-sm select-none" : ""}`} aria-hidden={paused}>
            {blocks.map((b, i) => (
              <section key={i} id={`part-${i}`} className="scroll-mt-44 space-y-4">
                <p className="text-xs font-extrabold tracking-[0.14em] text-brand-600 uppercase">{reading ? "Reading Passage" : "Part"} {i + 1}</p>
                {reading ? (
                  <div className="grid gap-5 lg:grid-cols-2">
                    <article className="space-y-4 self-start rounded-2xl bg-white p-5 shadow-sm lg:sticky lg:top-36 lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto">
                      <h2 className="font-display text-2xl leading-tight font-extrabold sm:text-3xl">{test.passages[i].title}</h2>
                      {test.passages[i].subtitle && <p className="text-ink-2 italic">{test.passages[i].subtitle}</p>}
                      {i === 0 && <MarkTip />}
                      {test.passages[i].paragraphs.map((p, j) => (
                        <p key={j} className="text-[length:calc(16.5px*var(--ts,1))] leading-[1.75] text-ink">
                          {p.label && <b className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-ink text-xs text-white">{p.label}</b>}
                          <MarkableText id={`p${i}-${j}`} text={p.text} />
                        </p>
                      ))}
                    </article>
                    <div className="space-y-6">
                      {b.sections.map((sec, j) => (
                        <QuestionGroup key={`${i}-${j}`} section={sec} answers={answers} setAnswer={setAnswer} />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <p className="text-ink-2"><MarkableText id={`lc${i}`} text={test.parts[i].context} /></p>
                      {i === 0 && <MarkTip where="the questions" />}
                    </div>
                    {b.sections.map((sec, j) => (
                      <QuestionGroup key={`${i}-${j}`} section={sec} answers={answers} setAnswer={setAnswer} />
                    ))}
                  </div>
                )}
              </section>
            ))}
            <div className="pb-4">
              <button type="button" className="btn btn-accent" disabled={busy} onClick={() => submit()}>{busy ? "Marking…" : "Finish and see my band"}</button>
            </div>
          </main>
        )}
        {started && numNav}
      </MarksProvider>
      </FlagCtx.Provider>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper-2" style={rootStyle}>
      <FlagCtx.Provider value={flagCtx}>
      <MarksProvider storeKey={draftKey} enabled={!result && !loading}>
      <header className="sticky top-0 z-30 border-b-2 border-ink bg-white">
        <div className="container-x flex flex-wrap items-center gap-x-4 gap-y-2 py-2.5">
          <Link href={practice ? practice.back : "/tests"} className="text-sm font-bold text-mute hover:text-ink">{practice ? "← Practice" : "← Tests"}</Link>
          <p className="min-w-0 flex-1 truncate font-display text-lg font-extrabold">{test.title}</p>
          {!result && !loading && (
            <p className={`rounded-xl px-3 py-1 font-mono text-lg font-bold tabular-nums ${reading && timeLeft < 300 ? "bg-rose-100 text-rose-500" : "bg-paper-2"}`} aria-live="off" title={reading ? "Time left" : "Time so far"}>
              {reading ? fmt(timeLeft) : fmt(elapsed)}
            </p>
          )}
          {!result && !loading && sizeBtn}
          {!result && !loading && !practice && !reviewId && answered === 0 && (
            <Link href={`/tests/${test.skill}/${test.id}?exam=1`} className="hidden text-sm font-bold text-brand-600 underline sm:inline" title="All parts on one page, real timing, Start and Pause">⏱ Timed exam view</Link>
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
              {!reviewId && result.handedIn && <p className="mt-1 text-sm font-bold text-brand-700" data-handed-in>✓ Handed in to your class task. Your teacher sees this result.</p>}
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

      {!loading && numNav}
      </MarksProvider>
      </FlagCtx.Provider>
    </div>
  );
}
