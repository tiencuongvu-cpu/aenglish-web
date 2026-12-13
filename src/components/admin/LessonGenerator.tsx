"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { runLessonStep, saveGeneratedLesson, suggestLessonTopics } from "@/app/admin/lesson-actions";
import type { GenInput, Practice, Reading, Story } from "@/lib/lesson-gen/format";
import { GEN_LEVELS, type GenLevel, type LessonType } from "@/lib/lesson-gen/levels";

type StepId = "story" | "reading" | "practice" | "save";
const STEPS: [StepId, string][] = [
  ["story", "Writing the story, key words and quiz"],
  ["reading", "Writing the IELTS Reading questions"],
  ["practice", "Writing grammar, speaking and IELTS Writing tasks"],
  ["save", "Saving it as a draft"],
];
type Status = "todo" | "doing" | "done" | "error";
type Drafts = { story?: Story; reading?: Reading; practice?: Practice };

/** Admin form: topic + level → the free AI writes a full lesson in the usual format, saved as a draft. */
export default function LessonGenerator({ aiReady, dailyLimit }: { aiReady: boolean; dailyLimit: number }) {
  const [type, setType] = useState<LessonType>("news");
  const [level, setLevel] = useState<GenLevel>("B1–B2");
  const [topic, setTopic] = useState("");
  const [facts, setFacts] = useState("");
  const [source, setSource] = useState("");
  const [ideas, setIdeas] = useState<string[]>([]);
  const [ideaMsg, setIdeaMsg] = useState("");
  const [ideasBusy, setIdeasBusy] = useState(false);

  const [status, setStatus] = useState<Record<StepId, Status>>({ story: "todo", reading: "todo", practice: "todo", save: "todo" });
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const [waitLeft, setWaitLeft] = useState(0);
  const [notes, setNotes] = useState<string[]>([]);
  const [savedId, setSavedId] = useState("");
  const drafts = useRef<Drafts>({});
  const input = useRef<GenInput | null>(null);
  const cancelled = useRef(false);

  useEffect(() => () => void (cancelled.current = true), []);

  const sleep = (s: number) =>
    new Promise<void>((resolve) => {
      setWaitLeft(s);
      const t = setInterval(() => {
        setWaitLeft((n) => {
          if (n <= 1) {
            clearInterval(t);
            resolve();
            return 0;
          }
          return n - 1;
        });
      }, 1000);
    });

  async function run(fresh: boolean) {
    if (fresh) {
      drafts.current = {};
      input.current = { type, level, topic: topic.trim(), facts: type === "news" ? facts : "", source: source.trim() };
      setNotes([]);
      setSavedId("");
      setStatus({ story: "todo", reading: "todo", practice: "todo", save: "todo" });
    }
    const inp = input.current;
    if (!inp) return;
    setRunning(true);
    setError("");
    try {
      for (const [id] of STEPS) {
        if (cancelled.current) return;
        if (id !== "save" && drafts.current[id]) continue;
        setStatus((s) => ({ ...s, [id]: "doing" }));
        if (id === "save") {
          const { story, reading, practice } = drafts.current;
          const r = await saveGeneratedLesson(inp, story!, reading!, practice!);
          if ("error" in r) throw new Error(r.error);
          setSavedId(r.id);
        } else {
          let tries = 0;
          for (;;) {
            const r = await runLessonStep(id, inp, drafts.current.story);
            if (r.ok) {
              (drafts.current as Record<string, unknown>)[id] = r.data;
              if (r.notes.length) setNotes((n) => [...n, ...r.notes]);
              break;
            }
            if (r.wait && tries < 6) {
              tries++;
              await sleep(Math.min(Math.max(r.wait, 3), 90));
              continue;
            }
            throw new Error(r.error);
          }
        }
        setStatus((s) => ({ ...s, [id]: "done" }));
      }
    } catch (e) {
      const msg = (e as Error).message || "Something went wrong.";
      setError(msg);
      setStatus((s) => {
        const next = { ...s };
        for (const [id] of STEPS) if (next[id] === "doing") next[id] = "error";
        return next;
      });
    } finally {
      setRunning(false);
      setWaitLeft(0);
    }
  }

  async function getIdeas() {
    setIdeasBusy(true);
    setIdeaMsg("");
    try {
      for (let i = 0; i < 3; i++) {
        const r = await suggestLessonTopics(level, type);
        if ("ideas" in r) {
          setIdeas(r.ideas);
          return;
        }
        if ("wait" in r && i < 2) {
          setIdeaMsg(`The free AI is busy. Trying again in ${r.wait} seconds…`);
          await new Promise((res) => setTimeout(res, Math.min(r.wait, 60) * 1000));
          continue;
        }
        setIdeaMsg(r.error);
        return;
      }
    } catch (e) {
      setIdeaMsg((e as Error).message);
    } finally {
      setIdeasBusy(false);
    }
  }

  const started = Object.values(status).some((s) => s !== "todo");
  const canStart = topic.trim().length >= 3 && !running;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <form
        className="card space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (canStart) run(true);
        }}
      >
        {!aiReady && (
          <p className="rounded-xl border-2 border-ink bg-butter-300 p-3 text-sm">
            <strong>No AI key on the server yet.</strong> Add the free Groq key (GROK) or a Gemini key (GEMINI_API_KEY) in the website&apos;s environment variables.
          </p>
        )}
        <fieldset>
          <legend className="label">Kind of lesson</legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {(
              [
                ["news", "📰 News lesson", "Retells a real news story. Paste the facts below."],
                ["topic", "📚 Topic lesson", "An article on an IELTS theme (health, cities, work…)."],
              ] as const
            ).map(([v, label, help]) => (
              <label key={v} className={`flex-1 cursor-pointer rounded-xl border-2 border-ink p-3 ${type === v ? "bg-lime-300 shadow-[3px_3px_0_var(--color-ink)]" : "bg-white"}`}>
                <input type="radio" name="type" value={v} checked={type === v} onChange={() => setType(v)} className="sr-only" />
                <span className="block font-bold">{label}</span>
                <span className="block text-xs text-mute">{help}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-[1fr_10rem]">
          <div>
            <label className="label" htmlFor="topic">{type === "news" ? "News story (a headline or one sentence)" : "Topic"}</label>
            <input
              id="topic"
              className="input"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={type === "news" ? "e.g. Croatia clears its last known minefields" : "e.g. Why do people enjoy scary films?"}
              maxLength={300}
              required
            />
          </div>
          <div>
            <label className="label" htmlFor="level">Level</label>
            <select id="level" className="input" value={level} onChange={(e) => setLevel(e.target.value as GenLevel)}>
              {GEN_LEVELS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <button type="button" className="btn-soft" onClick={getIdeas} disabled={ideasBusy || !aiReady}>
            {ideasBusy ? "Thinking…" : "💡 Suggest new topics"}
          </button>
          {ideaMsg && <p className="mt-2 text-sm text-mute">{ideaMsg}</p>}
          {ideas.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {ideas.map((i) => (
                <button key={i} type="button" onClick={() => setTopic(i)} className={`chip text-left ${topic === i ? "bg-ink text-paper" : "bg-white hover:bg-lime-300"}`}>
                  {i}
                </button>
              ))}
            </div>
          )}
          <p className="mt-2 text-xs text-mute">Ideas avoid the topics of lessons you already have.</p>
        </div>

        {type === "news" && (
          <>
            <div>
              <label className="label" htmlFor="facts">Facts from the news (paste the article or the key facts)</label>
              <textarea
                id="facts"
                className="input min-h-40 font-mono text-sm"
                value={facts}
                onChange={(e) => setFacts(e.target.value)}
                maxLength={8000}
                placeholder="Paste the news text here. The AI uses only these facts for names, numbers, dates and quotes, so the lesson stays true."
              />
              <p className="mt-1 text-xs text-mute">Strongly recommended: the free AI does not read today&apos;s news, so without facts it can only write in general terms.</p>
            </div>
            <div>
              <label className="label" htmlFor="source">Source (shown at the end of the lesson)</label>
              <input id="source" className="input" value={source} onChange={(e) => setSource(e.target.value)} maxLength={300} placeholder="e.g. BBC News, 9 December 2026" />
            </div>
          </>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button className="btn btn-accent btn-lg" disabled={!canStart || !aiReady}>
            {running ? "Writing…" : "✨ Make the lesson"}
          </button>
          <p className="text-xs text-mute">Takes about 1–2 minutes. Up to {dailyLimit} lessons a day. The lesson is saved as a draft: nothing goes on the website until you publish it.</p>
        </div>
      </form>

      <aside className="space-y-4" aria-live="polite">
        <section className="card">
          <h2 className="font-display text-xl font-bold">Progress</h2>
          {!started ? (
            <p className="mt-2 text-sm text-mute">The AI writes the lesson in the same format as the other lessons: story, key vocabulary, quiz, IELTS Reading (True/False/Not Given, matching headings, sentence completion), grammar spot, speaking questions and IELTS Writing Task 1 + Task 2.</p>
          ) : (
            <ol className="mt-3 space-y-2">
              {STEPS.map(([id, label]) => (
                <li key={id} className="flex items-start gap-2">
                  <span aria-hidden className="w-6 text-center">
                    {status[id] === "done" ? "✅" : status[id] === "doing" ? "⏳" : status[id] === "error" ? "⚠️" : "○"}
                  </span>
                  <span className={status[id] === "todo" ? "text-mute" : "font-semibold"}>{label}</span>
                </li>
              ))}
            </ol>
          )}
          {waitLeft > 0 && (
            <p className="mt-3 rounded-xl bg-sky-100 p-3 text-sm">
              The free AI only allows a few thousand words a minute. Continuing by itself in <strong>{waitLeft}</strong> seconds…
            </p>
          )}
          {error && (
            <div className="mt-3 rounded-xl border-2 border-rose-500 bg-rose-100 p-3 text-sm">
              <p>{error}</p>
              <button type="button" className="btn mt-2 min-h-9 px-4" onClick={() => run(false)} disabled={running}>
                Try again
              </button>
            </div>
          )}
        </section>

        {savedId && (
          <section className="card card-pop space-y-3 bg-lime-100">
            <h2 className="font-display text-xl font-bold">Your draft is ready 🎉</h2>
            <p className="text-sm">Open it, read it carefully and change anything you like. Check the facts, the answers and the Task 1 table, then publish.</p>
            {notes.length > 0 && (
              <div>
                <p className="text-sm font-bold">Please check:</p>
                <ul className="ml-5 list-disc text-sm">
                  {notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <Link href={`/admin/posts/${savedId}?ai=1`} className="btn">Open the draft</Link>
              <button type="button" className="btn-ghost" onClick={() => { setSavedId(""); setStatus({ story: "todo", reading: "todo", practice: "todo", save: "todo" }); setTopic(""); setFacts(""); setSource(""); }}>
                Make another
              </button>
            </div>
          </section>
        )}
      </aside>
    </div>
  );
}
