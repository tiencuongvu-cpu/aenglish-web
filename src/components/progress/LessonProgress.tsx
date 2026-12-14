"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

type Part = { s: number; b: number; t: number; n: number; at: string; a?: (number | string | null)[]; ba?: (number | string | null)[] };
export type SavedWriting = { part: string; body: string; word_count: number; updated_at: string };
type Result = { parts: Record<string, Part>; score: number; total: number; done_parts: number; all_parts: number };
type Who = "loading" | "guest" | "student" | "pending" | "other";

type Ctx = {
  slug: string;
  who: Who;
  writings: Record<string, SavedWriting>;
  saveWriting: (part: string, body: string) => Promise<{ ok: boolean; error?: string }>;
  result: Result | null;
  words: Set<string>;
  toggleWord: (word: string) => Promise<string | null>;
  save: (ex: number, answers: unknown[]) => Promise<{ ok: boolean; part?: Part; error?: string }>;
};

/** Where a level check taken before logging in waits (see LevelSync). */
export const LEVEL_KEY = "aenglish-level-check";

/** Exported for tests; pages use LessonProgressProvider. */
export const LessonCtx = createContext<Ctx | null>(null);

/** True when the browser holds a login cookie (Supabase, or the demo's hint). Saves a request for visitors. */
export function hasLoginCookie() {
  return typeof document !== "undefined" && /(?:^|;\s*)(sb-[^=]*auth-token|an_demo_hint)/.test(document.cookie);
}

/** Wraps a published lesson: loads the student's saved scores once and saves each checked exercise. */
export function LessonProgressProvider({ slug, children }: { slug: string; children: ReactNode }) {
  const [who, setWho] = useState<Who>("loading");
  const [result, setResult] = useState<Result | null>(null);
  const [words, setWords] = useState<Set<string>>(new Set());
  const [writings, setWritings] = useState<Record<string, SavedWriting>>({});

  useEffect(() => {
    if (!hasLoginCookie()) {
      setWho("guest");
      return;
    }
    fetch(`/api/progress?slug=${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        setWho(!d.signedIn ? "guest" : d.member ? "student" : d.pending && d.role === "student" ? "pending" : "other");
        setResult(d.result ?? null);
        setWords(new Set(d.words ?? []));
        setWritings(Object.fromEntries(((d.writings ?? []) as SavedWriting[]).map((w) => [w.part, w])));
      })
      .catch(() => setWho("guest"));
  }, [slug]);

  const save = useCallback<Ctx["save"]>(
    async (ex, answers) => {
      try {
        const r = await fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "lesson", slug, ex, answers }) });
        const d = await r.json();
        if (!r.ok) return { ok: false, error: d.error ?? "Could not save." };
        setResult((old) => ({ parts: { ...(old?.parts ?? {}), [ex]: d.part }, score: d.score, total: d.total, done_parts: d.done_parts, all_parts: d.all_parts }));
        return { ok: true, part: d.part };
      } catch {
        return { ok: false, error: "No connection: your score was not saved." };
      }
    },
    [slug],
  );

  const saveWriting = useCallback<Ctx["saveWriting"]>(
    async (part, body) => {
      try {
        const r = await fetch("/api/lesson-writing", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug, part, body }) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok) return { ok: false, error: d.error ?? "Could not save." };
        setWritings((w) => ({ ...w, [part]: { part, body, word_count: d.word_count, updated_at: d.updated_at } }));
        return { ok: true };
      } catch {
        return { ok: false, error: "No connection: your writing is kept on this device. Try again soon." };
      }
    },
    [slug],
  );

  const toggleWord = useCallback(
    async (word: string) => {
      const has = words.has(word);
      setWords((w) => { const n = new Set(w); if (has) n.delete(word); else n.add(word); return n; });
      try {
        const r = await fetch("/api/words", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: has ? "remove" : "add", slug, word }) });
        if (r.ok) return null;
        const d = await r.json().catch(() => ({}));
        throw new Error(d.error ?? "Could not save the word.");
      } catch (e) {
        setWords((w) => { const n = new Set(w); if (has) n.add(word); else n.delete(word); return n; });
        return (e as Error).message;
      }
    },
    [slug, words],
  );

  return <LessonCtx.Provider value={{ slug, who, result, save, words, toggleWord, writings, saveWriting }}>{children}</LessonCtx.Provider>;
}

export const useLessonProgress = () => useContext(LessonCtx);

/** Line under an exercise: last saved score before checking, "Saved" after. */
export function ExerciseSaveLine({ ex, state }: { ex?: number; state: "idle" | "saving" | "saved" | string }) {
  const ctx = useLessonProgress();
  if (!ctx || ex == null || ctx.who === "loading" || ctx.who === "other") return null;
  const part = ctx.result?.parts?.[ex];
  let text: ReactNode = null;
  if (ctx.who === "guest") {
    text = (
      <>
        <Link href="/login" className="font-bold text-brand-600 underline">Log in</Link> to save your score and keep your streak.
      </>
    );
  } else if (ctx.who === "pending") {
    text = "Your scores will be saved once your teacher approves your account.";
  } else if (state === "saving") {
    text = "Saving your score…";
  } else if (state === "saved" && part) {
    text = <span className="font-bold text-lime-700">✓ Saved to your progress · best {part.b}/{part.t}</span>;
  } else if (state !== "idle" && state !== "saved") {
    text = <span className="font-bold text-rose-600">{state}</span>;
  } else if (part) {
    text = `Last time: ${part.s}/${part.t} · best ${part.b}/${part.t} · tried ${part.n} time${part.n > 1 ? "s" : ""}`;
  }
  return text ? <p className="w-full text-sm text-mute" data-save-line>{text}</p> : null;
}

/**
 * The answers a signed-in student gave last time to one exercise (null if none or they don't fit),
 * so QuizSet / GapFill can show them again under "Your saved answers".
 */
export function useSavedAnswers(ex: number | undefined, length: number) {
  const ctx = useLessonProgress();
  if (!ctx || ex == null || ctx.who !== "student") return null;
  const part = ctx.result?.parts?.[ex];
  if (!part?.a || part.a.length !== length) return null;
  return { answers: part.a, score: part.s, total: part.t, at: part.at };
}

/** The label over an exercise that shows saved answers. */
export function SavedAnswersBar({ at, score, total, onRetry }: { at: string; score: number; total: number; onRetry: () => void }) {
  const day = new Date(at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-ink bg-lime-100 px-4 py-2.5" data-saved-answers>
      <span className="text-sm font-extrabold">Your saved answers</span>
      <span className="text-sm text-ink-2">{day} · {score}/{total} correct</span>
      <button type="button" className="btn-soft ml-auto" onClick={onRetry}>Try again</button>
    </div>
  );
}

/** Small hook for QuizSet / GapFill: call check(answers) when the student checks. */
export function useExerciseSave(ex?: number) {
  const ctx = useLessonProgress();
  const [state, setState] = useState<string>("idle");
  const check = (answers: unknown[]) => {
    if (!ctx || ex == null || ctx.who !== "student") return;
    setState("saving");
    ctx.save(ex, answers).then((r) => setState(r.ok ? "saved" : (r.error ?? "Could not save.")));
  };
  return { state, check, reset: () => setState("idle") };
}

/** Sidebar card on a lesson page: how much of this lesson the student has done. */
export function LessonScoreCard({ exercises }: { exercises: number }) {
  const ctx = useLessonProgress();
  if (!ctx || exercises === 0 || ctx.who === "loading" || ctx.who === "other") return null;
  if (ctx.who !== "student")
    return (
      <div className="rounded-3xl border border-line bg-lime-100 p-6">
        <p className="font-display text-lg font-bold">Save your progress</p>
        <p className="mt-1 text-sm text-ink-2">
          {ctx.who === "pending" ? "Once your teacher approves your account, every quiz you check here is saved." : "Students who log in keep every score, build a daily streak and see their weekly goal."}
        </p>
        {ctx.who === "guest" && <Link href="/login" className="btn btn-lime mt-4">Log in</Link>}
      </div>
    );
  const r = ctx.result;
  const done = r?.done_parts ?? 0;
  const p = r?.total ? Math.round((r.score / r.total) * 100) : 0;
  return (
    <div className="rounded-3xl border border-line bg-white p-6" data-lesson-score>
      <p className="font-display text-lg font-bold">My progress</p>
      <p className="mt-1 text-sm text-mute">{done ? `${done} of ${exercises} exercises checked` : `${exercises} exercises to check`}</p>
      <div className="mt-3 h-3 overflow-hidden rounded-full border border-line bg-paper">
        <div className="h-full bg-lime-300 transition-all" style={{ width: `${(done / exercises) * 100}%` }} />
      </div>
      {r && done > 0 && (
        <p className="mt-3 text-sm">
          Best score so far: <strong>{r.score}/{r.total}</strong> ({p}%){done >= exercises ? " · Lesson done 🎉" : ""}
        </p>
      )}
      <Link href="/student" className="mt-3 inline-block text-sm font-bold text-brand-600 hover:underline">My streak and weekly goal →</Link>
    </div>
  );
}
