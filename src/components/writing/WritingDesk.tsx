"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MarkingError, sendForMarking, waitForJob, type Marked } from "@/lib/marking-client";
import { saveMockPart } from "@/lib/ielts-tests/mock-store";

const countWords = (s: string) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’\-%.,]*/g) ?? []).length;

const STAGES = [
  "Reading your answer from start to finish…",
  "Checking the task: every part answered?",
  "Following your paragraphs and linking…",
  "Looking at vocabulary and grammar…",
  "Writing your feedback and a Band 9 rewrite…",
];

export default function WritingDesk({ promptId, task, signedIn, assignmentId = null, mock }: { promptId: string; task: 1 | 2; signedIn: boolean; assignmentId?: string | null; mock?: string }) {
  const router = useRouter();
  const key = `aw-draft-${promptId}`;
  const min = task === 1 ? 150 : 250;
  const target = task === 1 ? 20 : 40;
  const [text, setText] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [busy, setBusy] = useState(false);
  const [waited, setWaited] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const status = useRef<HTMLDivElement>(null);
  /** Set at the first press, before React redraws, so a quick second press does nothing. */
  const sending = useRef(false);
  const jobStore = `aw-job-${promptId}`;

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null") as { text: string; startedAt: number | null } | null;
      if (saved) {
        setText(saved.text ?? "");
        setStartedAt(saved.startedAt ?? null);
      }
    } catch {}
    setLoaded(true);
  }, [key]);

  useEffect(() => {
    if (!loaded) return;
    const t = setTimeout(() => localStorage.setItem(key, JSON.stringify({ text, startedAt })), 400);
    return () => clearTimeout(t);
  }, [text, startedAt, key, loaded]);

  useEffect(() => {
    if (!startedAt) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [startedAt]);

  useEffect(() => {
    if (!busy) return;
    const from = Date.now();
    setWaited(0);
    status.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    const t = setInterval(() => setWaited(Math.floor((Date.now() - from) / 1000)), 1000);
    return () => clearInterval(t);
  }, [busy]);

  // The page was reloaded while the examiners were marking: go on waiting for that marking.
  useEffect(() => {
    if (!loaded || !signedIn || sending.current) return;
    let job: { id: string; at: number } | null = null;
    try {
      job = JSON.parse(localStorage.getItem(jobStore) ?? "null");
    } catch {}
    if (!job?.id || Date.now() - job.at > 10 * 60_000) return;
    const id = job.id;
    void run(async () => {
      const r = await waitForJob("/api/writing", id);
      if (!r) throw new MarkingError("The marking was interrupted. Your answer is still here: please submit it again.");
      return r;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  const words = countWords(text);
  const secs = startedAt ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0;
  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");
  const over = secs > target * 60;

  async function submit() {
    if (sending.current) return;
    setError(null);
    if (words < 20) return setError("Write at least a few sentences first.");
    if (words < min && !confirm(`Your answer has ${words} words. IELTS asks for at least ${min}. Submit anyway?`)) return;
    await run(() =>
      sendForMarking("/api/writing", { action: "mark", promptId, essay: text, minutes: startedAt ? Math.round(secs / 60) : null, assignmentId }, (job) => {
        try {
          localStorage.setItem(jobStore, JSON.stringify({ id: job, at: Date.now() }));
        } catch {}
      }),
    );
  }

  async function run(mark: () => Promise<Marked>) {
    if (sending.current) return;
    sending.current = true;
    setError(null);
    setBusy(true);
    try {
      const data = await mark();
      try {
        localStorage.removeItem(key);
        localStorage.removeItem(jobStore);
      } catch {}
      if (mock && typeof data.overall === "number") {
        saveMockPart(mock, task === 1 ? "writing1" : "writing2", { band: data.overall, href: `/writing/attempts/${data.id}`, at: new Date().toISOString(), detail: `${words} words` });
        router.push(`/tests/mock/${mock}`);
        return;
      }
      router.push(`/writing/attempts/${data.id}${data.same ? "?same=1" : ""}`);
    } catch (e) {
      try {
        localStorage.removeItem(jobStore);
      } catch {}
      sending.current = false;
      setError((e as Error).message);
      setBusy(false);
    }
  }

  const stage = Math.min(Math.floor(waited / 12), STAGES.length - 1);

  return (
    <div className="rounded-3xl border-2 border-ink bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          {startedAt ? (
            <span className={`rounded-xl px-3 py-1.5 font-mono text-lg font-bold tabular-nums ${over ? "bg-rose-100 text-rose-500" : "bg-paper-2"}`} aria-live="off">
              ⏱ {mm}:{ss}
            </span>
          ) : (
            <button type="button" className="btn-soft" onClick={() => { setStartedAt(Date.now()); area.current?.focus(); }}>
              ⏱ Start the {target}-minute timer
            </button>
          )}
          {startedAt && (
            <button type="button" className="text-xs font-bold text-mute underline" onClick={() => setStartedAt(null)}>
              reset
            </button>
          )}
        </div>
        <p className={`text-sm font-bold ${words >= min ? "text-lime-700" : "text-mute"}`}>
          {words} / {min}+ words {words >= min && "✓"}
        </p>
      </div>
      <label htmlFor={`essay-${promptId}`} className="sr-only">Your answer</label>
      <textarea
        id={`essay-${promptId}`}
        ref={area}
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={busy}
        spellCheck={false}
        autoCorrect="off"
        autoCapitalize="sentences"
        placeholder={task === 1 ? "Introduction (paraphrase)…\n\nOverview: Overall, …\n\nBody paragraph 1…\n\nBody paragraph 2…" : "Introduction + your position…\n\nBody paragraph 1: one main idea, developed…\n\nBody paragraph 2: one main idea, developed…\n\nConclusion…"}
        className="block min-h-[420px] w-full resize-y bg-white px-4 py-4 font-serif text-[17px] leading-8 text-ink placeholder:text-mute/50 focus:outline-none sm:px-6"
      />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-5">
        <p className="text-xs text-mute">Spell-check is off, as in the real test. Your draft is saved on this device as you type. Leave a blank line between paragraphs.</p>
        {signedIn ? (
          <button type="button" className="btn btn-accent btn-lg" onClick={submit} disabled={busy || words < 20} aria-busy={busy}>
            {busy ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" /> Marking…
              </>
            ) : "Submit for marking"}
          </button>
        ) : (
          <Link href="/login" className="btn btn-accent btn-lg">Sign in to get your band score</Link>
        )}
      </div>
      {busy && (
        <div ref={status} className="scroll-mb-6 rounded-b-3xl border-t border-line bg-brand-50 px-5 py-4">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-bold" role="status">Your answer is with the examiners</p>
            <span className="font-mono text-sm font-bold tabular-nums">{Math.floor(waited / 60)}:{String(waited % 60).padStart(2, "0")}</span>
          </div>
          <p className="text-sm text-ink-2">{STAGES[stage]} This usually takes 1–2 minutes. You only need to press once: the same answer is never marked twice.</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
            {/* Moves every second and slows down near the end, because nobody knows the exact time. */}
            <div className="h-full origin-left bg-brand-600 transition-transform duration-1000 ease-linear" style={{ transform: `scaleX(${(1 - Math.exp(-(waited + 2) / 45)).toFixed(3)})` }} />
          </div>
        </div>
      )}
      {error && <p className="border-t border-line bg-rose-100 px-5 py-3 text-sm font-semibold text-rose-500" role="alert">{error}</p>}
      {!signedIn && (
        <p className="border-t border-line bg-butter-100 px-5 py-3 text-sm">
          You can practise here without an account. <Link href="/join" className="font-bold underline">Create a free account</Link> to get an examiner-style band for each criterion, detailed corrections and a record of your progress.
        </p>
      )}
    </div>
  );
}
