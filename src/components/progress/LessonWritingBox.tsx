"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { countWords, MAX_WRITING } from "@/lib/lesson-writing";
import { useLessonProgress } from "./LessonProgress";

type Draft = { body: string; at: number };
const draftKey = (slug: string, part: string) => `aenglish-write:${slug}:${part}`;

function readDraft(key: string): Draft | null {
  try {
    const d = JSON.parse(localStorage.getItem(key) ?? "null") as Draft | null;
    return d && typeof d.body === "string" ? d : null;
  } catch {
    return null;
  }
}

const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });

/**
 * "Write your answer" box under a lesson's writing task. The draft is kept in this browser while
 * typing; Save stores it in the student's account (lesson_writings), where the teacher sees it too.
 */
export default function LessonWritingBox({ part, label, target, ielts }: { part: string; label: string; target: number | null; ielts: 1 | 2 | null }) {
  const ctx = useLessonProgress();
  const slug = ctx?.slug ?? "";
  const saved = ctx?.writings[part] ?? null;
  const [text, setText] = useState<string | null>(null); // null = not changed on this page yet
  const [draftNote, setDraftNote] = useState(false);
  const [state, setState] = useState<"idle" | "saving" | "saved" | string>("idle");
  const loaded = useRef(false);

  // Once we know who is reading: start from a newer draft on this device, else from the saved text.
  useEffect(() => {
    if (!ctx || !slug || ctx.who === "loading" || loaded.current) return;
    loaded.current = true;
    const d = readDraft(draftKey(slug, part));
    if (d && d.body.trim() && d.body !== saved?.body && (!saved || d.at > Date.parse(saved.updated_at))) {
      setText(d.body);
      setDraftNote(true);
    }
  }, [ctx, slug, part, saved]);

  // Keep a draft in this browser while typing (half a second after the last key).
  useEffect(() => {
    if (text == null || !slug) return;
    const t = setTimeout(() => {
      try {
        if (text.trim()) localStorage.setItem(draftKey(slug, part), JSON.stringify({ body: text, at: Date.now() }));
        else localStorage.removeItem(draftKey(slug, part));
      } catch {}
    }, 500);
    return () => clearTimeout(t);
  }, [text, slug, part]);

  if (!ctx || ctx.who === "loading" || ctx.who === "other") return null;
  const value = text ?? saved?.body ?? "";
  const words = countWords(value);
  const changed = value !== (saved?.body ?? "");
  const canSave = ctx.who === "student";

  const save = async () => {
    setState("saving");
    const r = await ctx.saveWriting(part, value);
    if (r.ok) {
      try {
        localStorage.removeItem(draftKey(slug, part));
      } catch {}
      setDraftNote(false);
      setState("saved");
    } else setState(r.error ?? "Could not save.");
  };

  return (
    <div className="not-prose my-8 rounded-3xl border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_var(--color-ink)] sm:p-6" data-writing-box={part}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-display text-lg font-bold">Write your answer</p>
        <p className="text-xs font-semibold text-mute">{label}</p>
      </div>
      {draftNote && <p className="mt-2 rounded-xl bg-butter-100 px-3 py-1.5 text-xs font-semibold">Unsaved draft from this device{canSave ? ": press Save to keep it in your account." : "."}</p>}
      <textarea
        value={value}
        onChange={(e) => {
          setText(e.target.value.slice(0, MAX_WRITING));
          if (state !== "saving") setState("idle");
        }}
        rows={ielts === 2 ? 14 : 9}
        maxLength={MAX_WRITING}
        placeholder={ielts ? "Write your answer here. Plan first, then write in paragraphs." : "Write your answer here."}
        aria-label={`Your answer: ${label}`}
        className="input mt-3 min-h-40 w-full resize-y text-[16px] leading-7"
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <p className={`text-sm font-bold ${target && words >= target ? "text-lime-700" : "text-mute"}`} aria-live="polite">
          {words} word{words === 1 ? "" : "s"}
          {target ? ` · aim for ${target}+` : ""}
        </p>
        {canSave ? (
          <button type="button" className="btn ml-auto" disabled={!value.trim() || state === "saving" || (!changed && !!saved)} onClick={save}>
            {state === "saving" ? "Saving…" : saved && !changed ? "Saved" : "Save"}
          </button>
        ) : null}
      </div>
      <p className="mt-2 text-sm text-mute" data-writing-line>
        {ctx.who === "guest" ? (
          <>
            <Link href="/login" className="font-bold text-brand-600 underline">Log in to save your writing</Link>. Until then it is kept on this device only.
          </>
        ) : ctx.who === "pending" ? (
          "Your writing will be saved once your teacher approves your account. Until then it is kept on this device only."
        ) : state === "saved" && saved ? (
          <span className="font-bold text-lime-700">✓ Saved · {when(saved.updated_at)} · your teacher can read it in My work</span>
        ) : state !== "idle" && state !== "saving" && state !== "saved" ? (
          <span className="font-bold text-rose-600">{state}</span>
        ) : saved ? (
          <>Saved · {when(saved.updated_at)}{changed ? " · you have changes that are not saved yet" : ""}</>
        ) : (
          "Not saved yet. Your draft is kept on this device while you type."
        )}
      </p>
      {ielts && (
        <p className="mt-2 text-sm">
          <Link href={`/writing?task=${ielts}`} className="font-bold text-brand-600 hover:underline">Get a band score: practise an IELTS Writing Task {ielts} →</Link>
        </p>
      )}
    </div>
  );
}
