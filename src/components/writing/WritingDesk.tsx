"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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
  const [stage, setStage] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const area = useRef<HTMLTextAreaElement>(null);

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
    const t = setInterval(() => setStage((s) => Math.min(s + 1, STAGES.length - 1)), 9000);
    return () => clearInterval(t);
  }, [busy]);

  const words = countWords(text);
  const secs = startedAt ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0;
  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");
  const over = secs > target * 60;

  async function submit() {
    setError(null);
    if (words < 20) return setError("Write at least a few sentences first.");
    if (words < min && !confirm(`Your answer has ${words} words. IELTS asks for at least ${min}. Submit anyway?`)) return;
    setBusy(true);
    setStage(0);
    try {
      const res = await fetch("/api/writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "mark", promptId, essay: text, minutes: startedAt ? Math.round(secs / 60) : null, assignmentId }),
      });
      const data = (await res.json()) as { id?: string; overall?: number | null; error?: string };
      if (!res.ok || !data.id) throw new Error(data.error ?? "Something went wrong. Please try again.");
      localStorage.removeItem(key);
      if (mock && typeof data.overall === "number") {
        saveMockPart(mock, task === 1 ? "writing1" : "writing2", { band: data.overall, href: `/writing/attempts/${data.id}`, at: new Date().toISOString(), detail: `${words} words` });
        router.push(`/tests/mock/${mock}`);
        return;
      }
      router.push(`/writing/attempts/${data.id}`);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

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
          <button type="button" className="btn btn-accent btn-lg" onClick={submit} disabled={busy || words < 20}>
            {busy ? "Marking…" : "Submit for marking"}
          </button>
        ) : (
          <Link href="/login" className="btn btn-accent btn-lg">Sign in to get your band score</Link>
        )}
      </div>
      {busy && (
        <div className="border-t border-line bg-brand-50 px-5 py-4" role="status">
          <p className="font-bold">Your examiner is marking ({stage + 1}/{STAGES.length})</p>
          <p className="text-sm text-ink-2">{STAGES[stage]} This usually takes 20–60 seconds. Please keep this page open.</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
            <div className="h-full bg-brand-600 transition-all duration-1000" style={{ width: `${((stage + 1) / STAGES.length) * 100}%` }} />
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
