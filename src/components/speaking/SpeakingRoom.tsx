"use client";

import { saveMockPart } from "@/lib/ielts-tests/mock-store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { speak, speakParts, stopSpeaking } from "@/components/Speak";
import { part2Intro, START_LONG_TURN } from "@/lib/speaking/examiner";
import { useLongRecorder, type Recording } from "./useLongRecorder";
import { uploadRecordings } from "@/lib/speaking/recordings";

/** lead: what the examiner says before the question (the opening, "Now, let's talk about…"). */
export type RoomStep = { part: 1 | 2 | 3; q: string; lead?: string[]; card?: { title: string; cue: string; points: string[]; explain: string } };
type Answer = { transcript: string; seconds: number; long_pauses: number; conf: number | null; typed: boolean; audioUrl: string | null };

const LIMITS = { 1: { max: 60, silence: 6 }, 2: { max: 125, silence: 12 }, 3: { max: 120, silence: 8 } } as const;
const PREP = 60;
const STAGES = ["Reading what you said…", "Checking fluency and how you develop ideas…", "Looking at vocabulary and grammar…", "Estimating pronunciation from clarity and rhythm…", "Writing better versions of your answers…"];
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const words = (s: string) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’\-%.,]*/g) ?? []).length;
const PART_NAME = { 1: "Part 1 · Interview", 2: "Part 2 · Long turn", 3: "Part 3 · Discussion" } as const;

export default function SpeakingRoom({ mode, setId, steps, signedIn, assignmentId = null, loginHref, mockTest }: { mode: "part1" | "part23" | "mock"; setId: string; steps: RoomStep[]; signedIn: boolean; assignmentId?: string | null; loginHref: string; mockTest?: string }) {
  const router = useRouter();
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(Answer | null)[]>(() => steps.map(() => null));
  const [showQ, setShowQ] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [prep, setPrep] = useState<number | null>(null);
  const [notes, setNotes] = useState("");
  const [typing, setTyping] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);

  const step = steps[i];
  const lim = LIMITS[step.part];
  const ans = answers[i];
  const finished = i >= steps.length - 1 && !!ans;

  const rec = useLongRecorder({
    maxSec: lim.max,
    silenceStopSec: lim.silence,
    onDone: (r: Recording) => {
      setAnswers((a) => a.map((x, k) => (k === i ? { transcript: r.text, seconds: r.seconds, long_pauses: r.long_pauses, conf: r.conf, typed: false, audioUrl: r.audioUrl } : x)));
    },
  });

  useEffect(() => {
    try {
      setShowQ(localStorage.getItem("speak-text") === "on");
    } catch {}
  }, []);

  // The examiner reads each question aloud when it appears (Part 2: the card instructions).
  useEffect(() => {
    if (!started) return;
    setTyping(false);
    setTyped("");
    if (voiceOn) {
      const said = step.card ? part2Intro(step.card.cue) : step.q;
      if (step.lead?.length) speakParts([...step.lead, said]);
      else speak(said);
    }
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    return () => stopSpeaking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, started]);

  // Part 2 preparation minute
  useEffect(() => {
    if (prep == null) return;
    if (prep <= 0) {
      setPrep(null);
      if (voiceOn) speak(START_LONG_TURN, { onEnd: () => void rec.start() });
      else void rec.start();
      return;
    }
    const t = setTimeout(() => setPrep((p) => (p == null ? null : p - 1)), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prep]);

  useEffect(() => {
    if (!busy) return;
    const t = setInterval(() => setStage((s) => Math.min(s + 1, STAGES.length - 1)), 8000);
    return () => clearInterval(t);
  }, [busy]);

  function answerNow() {
    stopSpeaking();
    void rec.start();
  }
  function redo() {
    rec.cancel();
    setAnswers((a) => a.map((x, k) => (k === i ? null : x)));
  }
  function saveTyped() {
    const t = typed.trim();
    if (!t) return;
    setAnswers((a) => a.map((x, k) => (k === i ? { transcript: t, seconds: 0, long_pauses: 0, conf: null, typed: true, audioUrl: null } : x)));
    setTyping(false);
  }
  function next() {
    stopSpeaking();
    rec.cancel();
    if (i < steps.length - 1) setI(i + 1);
  }

  async function submit() {
    setBusy(true);
    setStage(0);
    setError(null);
    try {
      const res = await fetch("/api/speaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "mark", mode, setId, assignmentId, answers: answers.map((a) => ({ transcript: a?.transcript ?? "", seconds: a?.seconds ?? 0, long_pauses: a?.long_pauses ?? 0, conf: a?.conf ?? null, typed: a?.typed ?? false })) }),
      });
      const data = (await res.json()) as { id?: string; overall?: number | null; error?: string };
      if (!res.ok || !data.id) throw new Error(data.error ?? "Something went wrong. Please try again.");
      // Keep the recordings for your teacher (private, deleted after about six months). A failed upload never stops you.
      await Promise.race([uploadRecordings(data.id, answers.map((a) => (a?.typed ? null : a?.audioUrl))), new Promise((r) => setTimeout(r, 20_000))]);
      if (mockTest && data.id && typeof data.overall === "number") {
        saveMockPart(mockTest, "speaking", { band: data.overall, href: `/speaking/attempts/${data.id}`, at: new Date().toISOString() });
        router.push(`/tests/mock/${mockTest}`);
        return;
      }
      router.push(`/speaking/attempts/${data.id}`);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  if (!started)
    return (
      <div className="card-pop space-y-4 p-6 sm:p-8">
        <h3 className="font-display text-2xl font-extrabold">Ready when you are</h3>
        <ul className="space-y-2 text-[15px] leading-7">
          <li>🎧 The examiner reads each question aloud. The words stay hidden, like in the real test; tap <b>Show question text</b> if you need them.</li>
          <li>🎙️ Tap <b>Answer</b> and speak. It stops by itself when you go quiet, or tap <b>Done</b>.{steps.some((s) => s.part === 2) ? " In Part 2 you get 1 minute to make notes, then speak for up to 2 minutes." : ""}</li>
          <li>📝 After each answer you see what the browser heard. Record again if it misheard you badly.</li>
          <li>✅ At the end, {signedIn ? "send your answers for an estimated band and feedback on every answer." : "sign in to get an estimated band and feedback on every answer."}</li>
          {signedIn && <li>🔒 Your recordings are saved privately with your result, so you and your teacher can listen again. Only you and your teachers can play them, and they are deleted after six months.</li>}
        </ul>
        {rec.supported === false && (
          <p className="rounded-xl bg-butter-100 p-3 text-sm font-semibold">Your browser can&apos;t turn speech into text. Use Chrome, Edge or Safari for speaking, or type your answers (your Fluency and Pronunciation bands will be limited).</p>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-accent btn-lg" onClick={() => setStarted(true)}>Start the test</button>
          <label className="inline-flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" className="h-4 w-4" checked={voiceOn} onChange={(e) => setVoiceOn(e.target.checked)} /> Examiner reads questions aloud
          </label>
        </div>
      </div>
    );

  return (
    <div ref={top} className="scroll-mt-24 space-y-4">
      {/* progress */}
      <div className="flex flex-wrap items-center gap-2" aria-label="Progress">
        {steps.map((s, k) => (
          <span key={k} className={`h-2.5 flex-1 rounded-full ${k < i || answers[k] ? "bg-lime-500" : k === i ? "bg-tang-400" : "bg-line"}`} title={`Question ${k + 1}`} />
        ))}
      </div>

      <div className="card-pop space-y-5 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="badge bg-ink text-white">{PART_NAME[step.part]}</span>
          <span className="text-sm font-bold text-mute">Question {i + 1} of {steps.length}</span>
        </div>

        {step.card ? (
          <div className="rounded-2xl border-2 border-ink bg-white p-5">
            <p className="text-xs font-extrabold tracking-wide text-mute uppercase">Task card</p>
            <p className="mt-1 font-display text-xl font-bold">{step.card.cue}</p>
            <p className="mt-3 text-sm font-semibold">You should say:</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-6">
              {step.card.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="mt-1">{step.card.explain}</p>
          </div>
        ) : (
          <div className="rounded-2xl bg-paper p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-2xl" aria-hidden="true">🧑‍🏫</span>
              <button type="button" className="btn-soft" onClick={() => speak(step.q)}>▶ Repeat the question</button>
              <button type="button" className="btn-soft" onClick={() => setShowQ((v) => !v)} aria-expanded={showQ}>{showQ ? "🙈 Hide question text" : "👀 Show question text"}</button>
            </div>
            {showQ ? <p className="mt-3 font-display text-xl font-bold">{step.q}</p> : <p className="mt-3 text-sm text-mute">Listen to the examiner. The question text is hidden, as in the real test.</p>}
          </div>
        )}

        {/* Part 2 preparation */}
        {step.part === 2 && !ans && !rec.listening && (
          <div className="space-y-3 rounded-2xl bg-butter-100 p-4">
            {prep == null ? (
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn btn-accent" onClick={() => { stopSpeaking(); setPrep(PREP); }}>Start 1-minute preparation</button>
                <button type="button" className="btn-ghost" onClick={answerNow}>Skip preparation and speak</button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-4xl font-extrabold tabular-nums">{fmt(prep)}</span>
                <span className="text-sm font-semibold">Make notes: key words only, one line for each point.</span>
                <button type="button" className="btn-ghost ml-auto" onClick={() => setPrep(0)}>I&apos;m ready, start speaking</button>
              </div>
            )}
            <label className="block">
              <span className="label">Your notes (only for you, not marked)</span>
              <textarea className="input min-h-24" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={"who / where / when\nwhat happened\nwhy it matters (2 reasons)"} />
            </label>
          </div>
        )}
        {step.part === 2 && notes && (rec.listening || ans) && <p className="rounded-xl bg-butter-100 p-3 text-sm whitespace-pre-line"><b>Your notes:</b> {notes}</p>}

        {/* Answering */}
        {!ans && (
          <div className="space-y-3">
            {rec.listening ? (
              <div className="rounded-2xl border-2 border-tang-500 bg-tang-100 p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="relative flex h-4 w-4"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tang-500 opacity-60" /><span className="relative inline-flex h-4 w-4 rounded-full bg-tang-500" /></span>
                  <span className="font-display text-3xl font-extrabold tabular-nums">{fmt(rec.elapsed)}</span>
                  <span className="text-sm font-semibold">{step.part === 2 ? (rec.elapsed < 60 ? "Keep going: aim for at least 1 minute 30." : rec.elapsed < 120 ? "Great, keep developing your story to 2 minutes." : "Time is up soon.") : "Listening… stop when you have answered."}</span>
                  <button type="button" className="btn btn-accent ml-auto" onClick={rec.stop}>Done</button>
                </div>
                {step.part === 2 && (
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
                    <div className={`h-full ${rec.elapsed >= 90 ? "bg-lime-500" : "bg-tang-500"}`} style={{ width: `${Math.min(100, (rec.elapsed / 120) * 100)}%` }} />
                  </div>
                )}
                <p className="mt-3 min-h-6 text-[15px] leading-7 text-ink-2">{rec.interim || "Start speaking…"}</p>
              </div>
            ) : typing ? (
              <div className="space-y-2">
                <textarea className="input min-h-32" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Type what you would say. Fluency and Pronunciation can't be judged from typing." />
                <div className="flex gap-2">
                  <button type="button" className="btn btn-accent" onClick={saveTyped} disabled={!typed.trim()}>Save this answer</button>
                  <button type="button" className="btn-ghost" onClick={() => setTyping(false)}>Back to speaking</button>
                </div>
              </div>
            ) : (
              step.part !== 2 || prep == null ? (
                <div className="flex flex-wrap items-center gap-3">
                  {step.part !== 2 && (
                    <button type="button" className="btn btn-accent btn-lg" onClick={answerNow} disabled={rec.supported === false}>🎙️ Answer</button>
                  )}
                  <button type="button" className="text-sm font-bold underline" onClick={() => setTyping(true)}>Type instead</button>
                  <button type="button" className="text-sm font-bold text-mute underline" onClick={() => setAnswers((a) => a.map((x, k) => (k === i ? { transcript: "", seconds: 0, long_pauses: 0, conf: null, typed: false, audioUrl: null } : x)))}>Skip</button>
                </div>
              ) : null
            )}
            {rec.error && <p className="text-sm font-semibold text-rose-500" role="alert">{rec.error}</p>}
          </div>
        )}

        {/* After the answer */}
        {ans && (
          <div className="space-y-3">
            <div className="rounded-2xl border border-line bg-white p-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-mute">
                <span>{ans.typed ? "Typed answer" : "What the browser heard"}</span>
                {!ans.typed && <span>· {fmt(ans.seconds)}</span>}
                <span>· {words(ans.transcript)} words</span>
                {!ans.typed && ans.long_pauses > 0 && <span>· {ans.long_pauses} long pause{ans.long_pauses > 1 ? "s" : ""}</span>}
              </div>
              <p className="mt-2 leading-7">{ans.transcript || <span className="text-mute">Nothing was heard. Check your microphone and record again.</span>}</p>
              {ans.audioUrl && <audio className="mt-3 w-full" controls src={ans.audioUrl} />}
            </div>
            {step.part === 2 && !ans.typed && ans.seconds < 60 && <p className="rounded-xl bg-butter-100 p-3 text-sm font-semibold">That was under a minute. In the test, keep talking for 1.5–2 minutes: add a detail, a feeling, or a second reason.</p>}
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn-ghost" onClick={redo}>Record again</button>
              {!finished && <button type="button" className="btn btn-accent" onClick={next}>Next question →</button>}
            </div>
          </div>
        )}
      </div>

      {/* Finish */}
      {finished && (
        <div className="card space-y-3">
          <h3 className="h2">All done! {answers.filter(Boolean).length} answers recorded.</h3>
          {signedIn ? (
            <>
              <p className="text-sm text-ink-2">A panel of AI examiners gives a band for Fluency, Vocabulary, Grammar and Pronunciation, comments on every answer and shows a better version of each.</p>
              <button type="button" className="btn btn-accent btn-lg" onClick={submit} disabled={busy}>{busy ? STAGES[stage] : "Get my band and feedback"}</button>
            </>
          ) : (
            <>
              <p className="text-sm text-ink-2">Marking is free for members. Sign in (or create a free account), then do the practice again to get your band.</p>
              <Link href={loginHref} className="btn btn-accent">Sign in to get marked</Link>
            </>
          )}
          {error && <p className="text-sm font-semibold text-rose-500" role="alert">{error}</p>}
        </div>
      )}
      {!finished && i > 0 && (
        <button type="button" className="text-sm font-bold text-mute underline" onClick={() => { rec.cancel(); stopSpeaking(); setI(i - 1); }}>← Previous question</button>
      )}
    </div>
  );
}
