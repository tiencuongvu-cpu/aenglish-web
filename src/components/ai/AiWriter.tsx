"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { aiContent, type AiRequest, type AiResponse } from "@/app/content-ai-actions";
import { parseLesson } from "@/lib/lesson";
import { useBusy } from "@/lib/use-action";

// The lesson preview (quizzes, cards, gap fills…) loads only when there is an AI result to show,
// so the editors that carry this helper stay light.
const LessonBody = dynamic(() => import("@/components/LessonBody"), { loading: () => <p className="text-sm text-mute">Loading the preview…</p> });

export type PostFields = { title: string; excerpt: string; body: string };
type Kind = "blog" | "shoutout" | "news";
type Done = Extract<AiResponse, { ok: true }> & { mode: "write" | "improve"; original?: string };

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const HOWS: [string, string, string][] = [
  ["rewrite", "Rewrite", "Clearer and smoother, same meaning"],
  ["shorten", "Shorten", "About 40% shorter"],
  ["grammar", "Fix grammar", "Only spelling, grammar and punctuation"],
  ["simpler", "Simpler English", "Short sentences, common words (A2–B1)"],
];
const PLACEHOLDER: Record<Kind, string> = {
  blog: "e.g. A study tip about learning phrasal verbs for B1 students, with 5 common phrasal verbs for school life",
  shoutout: "A few facts: e.g. Lan, grade 9, B1 class. Practised IELTS Speaking every day for 6 weeks; went from Band 5.5 to 6.5 in our practice tests. Parents agreed to the post.",
  news: "",
};
const WHAT: Record<Kind, string> = { blog: "a study tip article", shoutout: "a Hall of Fame note about a student", news: "part of a News Lesson" };

/** First CEFR level in a level field like "B1–B2". */
const firstLevel = (lv?: string | null) => LEVELS.find((l) => (lv ?? "").toUpperCase().startsWith(l)) ?? "B1";

/**
 * "✨ Write with AI" for the post editors: write a new study tip / Hall of Fame note from a short
 * request, or improve what is already written (the selected part, or the whole text). The result is
 * shown first; "Use this" fills the editor (asking before it replaces anything). Nothing is saved.
 */
export default function AiWriter({
  kind,
  level,
  get,
  onUse,
  generatorHref,
  tip,
}: {
  kind: Kind;
  level?: string | null;
  /** The editor's current values, plus the selected part of the text box (start, end) if any. */
  get: () => PostFields & { selection?: [number, number] };
  onUse: (patch: Partial<PostFields>) => void;
  /** News lessons: where the full lesson generator is (admin only). */
  generatorHref?: string;
  /** Study tips: the skill, question type and course chosen in the editor. The AI follows the ready-made guide for them. */
  tip?: { skill?: string; type?: string; course?: string };
}) {
  const canWrite = kind !== "news";
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"write" | "improve">(canWrite ? "write" : "improve");
  const [brief, setBrief] = useState("");
  const [lv, setLv] = useState(firstLevel(level));
  const [length, setLength] = useState<"short" | "medium" | "long">(kind === "shoutout" ? "short" : "medium");
  const [tone, setTone] = useState<"friendly" | "neutral" | "fun" | "serious">("friendly");
  const [how, setHow] = useState("rewrite");
  const [result, setResult] = useState<Done | null>(null);
  const [view, setView] = useState<"preview" | "text">("preview");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [pending, start] = useBusy();
  const t = tab === "write" && canWrite ? "write" : "improve";
  const tipChosen = kind === "blog" && !!(tip?.type || tip?.skill);

  function run() {
    setError("");
    setMsg("");
    const cur = get();
    let req: AiRequest;
    let original: string | undefined;
    if (t === "write") {
      req = { op: "write", kind: kind as "blog" | "shoutout", brief, level: lv, length, tone, tip: tipChosen ? tip : undefined };
    } else {
      const [a, b] = cur.selection ?? [0, 0];
      original = b > a ? cur.body.slice(a, b) : cur.body;
      req = { op: "improve", how: how as "rewrite", text: original, lessonFormat: kind !== "shoutout", level: level ? firstLevel(level) : undefined, what: WHAT[kind] };
    }
    start(async () => {
      const r = await aiContent(req);
      if (!r.ok) {
        setError(r.error);
        setResult(null);
        return;
      }
      setResult({ ...r, mode: t, original });
      setView("preview");
    });
  }

  function use() {
    if (!result) return;
    const cur = get();
    if (result.mode === "write") {
      const replacing = [cur.title.trim() && "the title", cur.excerpt.trim() && "the summary", cur.body.trim() && "the text"].filter(Boolean);
      if (replacing.length && !confirm(`Replace ${replacing.join(", ")} you already have with the AI's version?`)) return;
      onUse({ title: result.title ?? cur.title, excerpt: result.excerpt ?? cur.excerpt, body: result.body });
    } else {
      const orig = result.original ?? "";
      const whole = orig === cur.body;
      const at = whole ? 0 : cur.body.indexOf(orig);
      if (!orig || at < 0) {
        setError("The text has changed since you asked, so the improved part can't be put back in its place. Press Improve again.");
        return;
      }
      if (!confirm(whole ? "Replace the whole text with the improved version?" : "Replace the selected part with the improved version?")) return;
      onUse({ body: cur.body.slice(0, at) + result.body + cur.body.slice(at + orig.length) });
    }
    setResult(null);
    setMsg("Done. Read it through, then save when you're happy (nothing is published until you save).");
  }

  return (
    <section className="rounded-3xl border-2 border-ink bg-lilac-100/60 p-4 shadow-[3px_3px_0_0_var(--color-ink)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" className="font-display text-lg font-bold" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "▾" : "▸"} ✨ Write with AI
        </button>
        <p className="text-xs text-mute">
          {canWrite ? "Describe what you want, or improve what you wrote." : "Improve the text of this lesson."} You see the result first; nothing is published or sent.
        </p>
      </div>
      {open && (
        <div className="mt-4 space-y-4">
          {kind === "news" && (
            <p className="rounded-2xl bg-white p-3 text-sm">
              {generatorHref ? (
                <>
                  To make a whole new lesson (story, word cards, quiz, IELTS Reading and Writing practice), use the{" "}
                  <Link href={generatorHref} className="font-bold text-brand-700 underline">lesson generator →</Link>. Here you can improve the text of this lesson.
                </>
              ) : (
                "Whole News Lessons are made with the admin's lesson generator. Here you can improve the text you wrote."
              )}
            </p>
          )}
          {canWrite && (
            <div className="inline-flex rounded-full border-2 border-ink bg-paper p-0.5 text-sm font-bold" role="tablist">
              {(["write", "improve"] as const).map((x) => (
                <button key={x} type="button" role="tab" aria-selected={tab === x} onClick={() => setTab(x)} className={`rounded-full px-4 py-1.5 ${tab === x ? "bg-ink text-paper" : "hover:bg-white"}`}>
                  {x === "write" ? "Write something new" : "Improve what I wrote"}
                </button>
              ))}
            </div>
          )}

          {t === "write" ? (
            <div className="grid gap-3">
              <label className="block">
                <span className="label">{kind === "shoutout" ? "A few facts about the student" : tipChosen ? "Extra focus (optional)" : "What should it be about?"}</span>
                {tipChosen && (
                  <span className="mb-1 block text-xs text-mute">
                    The AI follows the ready-made guide for the skill, question type and course chosen above. Add a focus only if you want one, e.g. &quot;numbers and dates in Part 1&quot;.
                  </span>
                )}
                <textarea className="input h-24 leading-6" value={brief} onChange={(e) => setBrief(e.target.value)} placeholder={PLACEHOLDER[kind]} maxLength={1500} />
              </label>
              <div className="flex flex-wrap gap-3">
                {kind === "blog" && (
                  <label className="text-sm font-bold">
                    Level{" "}
                    <select className="input ml-1 inline-block min-h-10 w-auto py-1" value={lv} onChange={(e) => setLv(e.target.value)}>
                      {LEVELS.map((l) => (
                        <option key={l}>{l}</option>
                      ))}
                    </select>
                  </label>
                )}
                <label className="text-sm font-bold">
                  Length{" "}
                  <select className="input ml-1 inline-block min-h-10 w-auto py-1" value={length} onChange={(e) => setLength(e.target.value as "short")}>
                    <option value="short">Short</option>
                    <option value="medium">Medium</option>
                    <option value="long">Long</option>
                  </select>
                </label>
                <label className="text-sm font-bold">
                  Tone{" "}
                  <select className="input ml-1 inline-block min-h-10 w-auto py-1" value={tone} onChange={(e) => setTone(e.target.value as "friendly")}>
                    <option value="friendly">Friendly</option>
                    <option value="neutral">Neutral</option>
                    <option value="fun">Fun</option>
                    <option value="serious">Serious</option>
                  </select>
                </label>
              </div>
              {kind === "shoutout" && <p className="text-xs text-mute">Only celebrate students who (and whose parents, if under 18) agreed. The AI uses only the facts you give.</p>}
            </div>
          ) : (
            <div className="grid gap-2">
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="How to improve">
                {HOWS.map(([v, l, help]) => (
                  <button key={v} type="button" role="radio" aria-checked={how === v} title={help} onClick={() => setHow(v)} className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${how === v ? "bg-ink text-paper" : "bg-white hover:bg-lime-100"}`}>
                    {l}
                  </button>
                ))}
              </div>
              <p className="text-xs text-mute">
                Tip: select a part of the text first (for example one section) to improve only that part. Otherwise the whole text is improved. Exercises, word cards and answers are kept as they are.
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn" disabled={pending || (t === "write" && !tipChosen && brief.trim().length < 8)} onClick={run}>
              {pending ? "Writing…" : t === "write" ? "✨ Write it" : "✨ Improve"}
            </button>
            {pending && <span className="text-xs text-mute">This can take up to half a minute.</span>}
            {error && <span className="text-sm font-semibold text-rose-500">{error}</span>}
            {msg && <span className="text-sm font-semibold text-lime-700">{msg}</span>}
          </div>

          {result && (
            <div className="space-y-3 rounded-2xl border-2 border-dashed border-ink/50 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold">{result.ai ? "✨ AI suggestion" : "Ready-made text"}</p>
                <div className="inline-flex rounded-full border border-line p-0.5 text-xs font-bold">
                  {(["preview", "text"] as const).map((v) => (
                    <button key={v} type="button" onClick={() => setView(v)} className={`rounded-full px-3 py-1 ${view === v ? "bg-ink text-paper" : ""}`}>
                      {v === "preview" ? "Preview" : "Text"}
                    </button>
                  ))}
                </div>
              </div>
              {result.notes.length > 0 && (
                <ul className={`list-disc rounded-xl p-3 pl-7 text-sm ${result.ai ? "bg-butter-100" : "bg-rose-100"}`}>
                  {result.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
              {result.title && <p className="font-display text-xl font-bold">{result.title}</p>}
              {result.excerpt && <p className="text-sm text-mute">{result.excerpt}</p>}
              {view === "preview" ? (
                <div className="max-h-[420px] overflow-y-auto rounded-xl bg-paper p-4">
                  <LessonBody blocks={parseLesson(result.body)} />
                </div>
              ) : (
                <pre className="max-h-[420px] overflow-y-auto rounded-xl bg-paper p-4 font-mono text-xs leading-6 whitespace-pre-wrap">{result.body}</pre>
              )}
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn btn-lime" onClick={use}>Use this</button>
                <button type="button" className="btn-soft" onClick={run} disabled={pending}>Try again</button>
                <button type="button" className="btn-ghost" onClick={() => setResult(null)}>Discard</button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
