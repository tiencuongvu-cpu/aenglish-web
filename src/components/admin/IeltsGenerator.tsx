"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { readIeltsImages, runIeltsStep, saveIeltsDraft } from "@/app/admin/ielts-actions";
import type { GenInput, StepName } from "@/lib/ielts-gen/generate";
import { KIND_LABEL, type ItemKind } from "@/lib/ielts-gen/schemas";

type Status = "todo" | "doing" | "done" | "error";

const HELP: Record<ItemKind, { question: string; placeholder: string; data?: string }> = {
  t1: {
    question: "The question (the sentence above the chart)",
    placeholder: "e.g. The chart below shows the percentage of households in one city that recycled four types of waste in 2010 and 2020.",
    data: "The chart, table, process or map, written out (every label and number)",
  },
  t2: { question: "The question", placeholder: "e.g. Some people think that every young person should do a year of community service before university.\n\nTo what extent do you agree or disagree?" },
  p1: { question: "The topic and its questions (one per line)", placeholder: "e.g. Topic: Weekends\nWhat do you usually do at the weekend?\nDid you do the same things when you were a child?\n…\n(A topic name alone is fine: the AI adds 4 questions.)" },
  p2: { question: "The cue card (and Part 3 questions, if you have them)", placeholder: "Describe a time when you helped someone.\nYou should say:\nwho you helped\nwhy they needed help\nhow you helped them\nand explain how you felt about it." },
};

/** Shrink a photo in the browser to at most 1600 px and JPEG, so it is small enough to send. */
function shrink(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      const g = c.getContext("2d")!;
      g.fillStyle = "#fff";
      g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => reject(new Error("This file is not a picture the browser can open."));
    img.src = url;
  });
}

/** Admin: add an IELTS Writing question or Speaking set from text or photos; the AI fills in the full format. */
export default function IeltsGenerator({ aiReady, dailyLimit, steps }: { aiReady: boolean; dailyLimit: number; steps: Record<ItemKind, { step: StepName; label: string }[]> }) {
  const [kind, setKind] = useState<ItemKind>("t2");
  const [question, setQuestion] = useState("");
  const [data, setData] = useState("");
  const [notes, setNotes] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [readMsg, setReadMsg] = useState("");
  const [reading, setReading] = useState(false);

  const [status, setStatus] = useState<Record<string, Status>>({});
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const [waitLeft, setWaitLeft] = useState(0);
  const [checks, setChecks] = useState<string[]>([]);
  const [savedId, setSavedId] = useState("");
  const done = useRef<Partial<Record<StepName, Record<string, unknown>>>>({});
  const input = useRef<GenInput | null>(null);
  const cancelled = useRef(false);
  useEffect(() => () => void (cancelled.current = true), []);

  const list = [...steps[kind], { step: "save" as const, label: "Saving it as a draft" }];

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

  async function addFiles(files: FileList | null) {
    if (!files) return;
    setReadMsg("");
    try {
      const out: string[] = [];
      for (const f of Array.from(files).slice(0, 3 - images.length)) out.push(await shrink(f));
      setImages((x) => [...x, ...out].slice(0, 3));
    } catch (e) {
      setReadMsg((e as Error).message);
    }
  }

  async function readPhotos() {
    setReading(true);
    setReadMsg("Reading the photo…");
    try {
      for (let i = 0; i < 4; i++) {
        const r = await readIeltsImages(kind, images, question);
        if (r.ok) {
          setQuestion(r.question);
          if (r.data) setData(r.data);
          setReadMsg(`Done. Please check the text below against the photo${r.notes ? `. The AI says: ${r.notes}` : "."}`);
          return;
        }
        if (r.wait && i < 3) {
          setReadMsg(`The free AI is busy. Trying again in ${r.wait} seconds…`);
          await new Promise((res) => setTimeout(res, Math.min(r.wait!, 60) * 1000));
          continue;
        }
        setReadMsg(r.error);
        return;
      }
    } catch (e) {
      setReadMsg((e as Error).message);
    } finally {
      setReading(false);
    }
  }

  async function run(fresh: boolean) {
    if (fresh) {
      done.current = {};
      input.current = { kind, question: question.trim(), data: kind === "t1" ? data : "", notes };
      setChecks([]);
      setSavedId("");
      setStatus({});
    }
    const inp = input.current;
    if (!inp) return;
    setRunning(true);
    setError("");
    const all = [...steps[inp.kind], { step: "save" as const, label: "" }];
    try {
      for (const { step } of all) {
        if (cancelled.current) return;
        if (step !== "save" && done.current[step]) continue;
        setStatus((s) => ({ ...s, [step]: "doing" }));
        if (step === "save") {
          const r = await saveIeltsDraft(inp, done.current);
          if ("error" in r) throw new Error(r.error);
          setSavedId(r.id);
        } else {
          let tries = 0;
          for (;;) {
            const r = await runIeltsStep(inp, step, done.current);
            if (r.ok) {
              done.current[step] = r.data;
              if (r.notes.length) setChecks((n) => [...n, ...r.notes]);
              break;
            }
            if (r.wait && tries < 8) {
              tries++;
              await sleep(Math.min(Math.max(r.wait, 3), 90));
              continue;
            }
            throw new Error(r.error);
          }
        }
        setStatus((s) => ({ ...s, [step]: "done" }));
      }
    } catch (e) {
      setError((e as Error).message || "Something went wrong.");
      setStatus((s) => Object.fromEntries(Object.entries(s).map(([k, v]) => [k, v === "doing" ? "error" : v])));
    } finally {
      setRunning(false);
      setWaitLeft(0);
    }
  }

  const started = Object.keys(status).length > 0;
  const canStart = question.trim().length >= 8 && !running && aiReady;
  const h = HELP[kind];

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
          <legend className="label">What are you adding?</legend>
          <div className="mt-1 grid grid-cols-2 gap-2">
            {(Object.keys(KIND_LABEL) as ItemKind[]).map((k) => (
              <label key={k} className={`cursor-pointer rounded-xl border-2 border-ink p-3 ${kind === k ? "bg-lime-300 shadow-[3px_3px_0_var(--color-ink)]" : "bg-white"}`}>
                <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="sr-only" disabled={running} />
                <span className="block font-bold">{k.startsWith("t") ? "✍️" : "🎤"} {KIND_LABEL[k]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="rounded-2xl border-2 border-dashed border-ink/40 p-4">
          <p className="font-bold">📷 From a photo or scan (optional)</p>
          <p className="text-sm text-mute">
            Add up to 3 pictures: a photo of the question, a screenshot, {kind === "t1" ? "and the chart, table, diagram or map. The AI copies the question and every number, and the website draws the chart again in its own style." : "a page from a book or worksheet. The AI copies the question for you."}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {images.map((src, i) => (
              <span key={i} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`Photo ${i + 1}`} className="h-20 w-20 rounded-xl border border-line object-cover" />
                <button type="button" onClick={() => setImages((x) => x.filter((_, k) => k !== i))} className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-ink text-xs font-bold text-paper" aria-label={`Remove photo ${i + 1}`}>
                  ✕
                </button>
              </span>
            ))}
            {images.length < 3 && (
              <label className="btn-soft cursor-pointer">
                + Add photo
                <input type="file" accept="image/png,image/jpeg,image/webp" multiple className="sr-only" onChange={(e) => addFiles(e.target.files)} />
              </label>
            )}
            {images.length > 0 && (
              <button type="button" className="btn" onClick={readPhotos} disabled={reading || running || !aiReady}>
                {reading ? "Reading…" : "Read the photo"}
              </button>
            )}
          </div>
          {readMsg && <p className="mt-2 text-sm" aria-live="polite">{readMsg}</p>}
        </div>

        <div>
          <label className="label" htmlFor="q">{h.question}</label>
          <textarea id="q" className="input min-h-36" value={question} onChange={(e) => setQuestion(e.target.value)} maxLength={4000} placeholder={h.placeholder} />
          <p className="mt-1 text-xs text-mute">Type or paste it, or read it from a photo above. The standard exam lines (&quot;You should spend about…&quot;, &quot;Write at least…&quot;) are added by the website.</p>
        </div>
        {kind === "t1" && (
          <div>
            <label className="label" htmlFor="data">{h.data}</label>
            <textarea
              id="data"
              className="input min-h-32 font-mono text-sm"
              value={data}
              onChange={(e) => setData(e.target.value)}
              maxLength={6000}
              placeholder={"e.g. Bar chart, unit %. Categories: paper, glass, plastic, food waste.\n2010: 45, 30, 20, 5\n2020: 70, 55, 60, 35"}
            />
            <p className="mt-1 text-xs text-mute">The Band 9 answers use only these numbers. If you leave it empty, the AI makes realistic numbers for you.</p>
          </div>
        )}
        <div>
          <label className="label" htmlFor="notes">Notes for the AI (optional)</label>
          <input id="notes" className="input" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={1000} placeholder="e.g. Make answer 2 disagree. Use Vietnamese examples." />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="btn btn-accent btn-lg" disabled={!canStart}>
            {running ? "Writing…" : "✨ Make it with AI"}
          </button>
          <p className="text-xs text-mute">Takes 1–3 minutes. Up to {dailyLimit} questions a day. Saved as a draft: students see it only after you publish it.</p>
        </div>
      </form>

      <aside className="space-y-4" aria-live="polite">
        <section className="card">
          <h2 className="font-display text-xl font-bold">Progress</h2>
          {!started ? (
            <p className="mt-2 text-sm text-mute">
              The AI writes everything the built-in {kind.startsWith("t") ? "Writing questions" : "Speaking sets"} have:{" "}
              {kind.startsWith("t")
                ? "how to think about the question, the plan (thesis and the main idea of each paragraph), two different Band 9 answers, the examiner's notes for each criterion and \"Language to remember\" (grammar, vocabulary, phrases, idioms, sentences). The Detailed marking is worked out by the website, as for every sample."
                : "tips, ideas, two different Band 9 answers for every question, the examiner's notes, and \"Language to remember\". Students hear every answer read aloud, as on the other sets."}
            </p>
          ) : (
            <ol className="mt-3 space-y-2">
              {list.map(({ step, label }) => (
                <li key={step} className="flex items-start gap-2">
                  <span aria-hidden className="w-6 text-center">{status[step] === "done" ? "✅" : status[step] === "doing" ? "⏳" : status[step] === "error" ? "⚠️" : "○"}</span>
                  <span className={!status[step] ? "text-mute" : "font-semibold"}>{label}</span>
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
            <p className="text-sm">Open it to see it exactly as students will, check it, change anything you like, then publish.</p>
            {checks.length > 0 && (
              <div>
                <p className="text-sm font-bold">Please check:</p>
                <ul className="ml-5 list-disc text-sm">
                  {checks.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <Link href={`/admin/ielts/${savedId}`} className="btn">Open the draft</Link>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  setSavedId("");
                  setStatus({});
                  setQuestion("");
                  setData("");
                  setImages([]);
                  setReadMsg("");
                }}
              >
                Add another
              </button>
            </div>
          </section>
        )}
      </aside>
    </div>
  );
}
