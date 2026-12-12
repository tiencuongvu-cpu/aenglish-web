"use client";

import { useEffect, useMemo, useState } from "react";
import type { Study } from "@/lib/study";

/**
 * "Language to remember" for one Band 9 sample. Designed around three findings from vocabulary research:
 * notice language in context (highlights in the sample), learn it as chunks (collocations, whole sentences),
 * and recall it rather than reread it (tap-to-reveal cards and a gap-fill self-test).
 */
export function StudyBox({ study, text = "", title = "Language to remember" }: { study?: Study; text?: string; title?: string }) {
  const [tab, setTab] = useState<"learn" | "test">("learn");
  const [marks, setMarks] = useState(false);

  useEffect(() => {
    if (!document.documentElement.dataset.studyMarks) {
      try {
        document.documentElement.dataset.studyMarks = localStorage.getItem("study-marks") ?? "off";
      } catch {}
    }
    const sync = () => setMarks(document.documentElement.dataset.studyMarks === "on");
    sync();
    window.addEventListener("study-marks", sync);
    return () => window.removeEventListener("study-marks", sync);
  }, []);
  function toggleMarks() {
    const on = !marks;
    document.documentElement.dataset.studyMarks = on ? "on" : "off";
    try {
      localStorage.setItem("study-marks", on ? "on" : "off");
    } catch {}
    window.dispatchEvent(new Event("study-marks"));
  }

  if (!study) return null;
  const idioms = study.idioms ?? [];
  const sentences = study.sentences ?? [];

  return (
    <section className="rounded-2xl border-2 border-ink bg-lime-100 shadow-[4px_4px_0_0_var(--color-ink)]">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink px-4 py-3">
        <h4 className="font-display text-lg font-extrabold">📒 {title}</h4>
        <div className="flex flex-wrap items-center gap-2">
          {text && (
            <button type="button" onClick={toggleMarks} aria-pressed={marks} className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${marks ? "bg-lime-300" : "bg-white"}`}>
              {marks ? "✓ Highlighted in the answer" : "Highlight in the answer"}
            </button>
          )}
          <div role="tablist" className="flex overflow-hidden rounded-full border-2 border-ink text-sm font-bold">
            <button type="button" role="tab" aria-selected={tab === "learn"} onClick={() => setTab("learn")} className={`px-3 py-1 ${tab === "learn" ? "bg-ink text-white" : "bg-white"}`}>Learn</button>
            <button type="button" role="tab" aria-selected={tab === "test"} onClick={() => setTab("test")} className={`px-3 py-1 ${tab === "test" ? "bg-ink text-white" : "bg-white"}`}>Test yourself</button>
          </div>
        </div>
      </header>

      {tab === "learn" ? (
        <div className="grid gap-5 p-4 lg:grid-cols-2">
          <div className="space-y-5">
            <Block title="High-value vocabulary" hint="Say what it means, then tap to check.">
              <ul className="grid gap-2 sm:grid-cols-2">
                {study.vocab.map(([term, meaning], i) => <FlipCard key={i} front={term} back={meaning} />)}
              </ul>
            </Block>
            <Block title="Collocations & phrases" hint="Learn these as whole chunks, not single words.">
              <ul className="flex flex-wrap gap-1.5">
                {study.phrases.map((p, i) => <li key={i} className="rounded-full border-2 border-ink bg-white px-2.5 py-0.5 text-sm font-semibold">{p}</li>)}
              </ul>
            </Block>
            {idioms.length > 0 && (
              <Block title="Idioms & natural expressions">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {idioms.map(([term, meaning], i) => <FlipCard key={i} front={term} back={meaning} tone="bg-butter-100" />)}
                </ul>
              </Block>
            )}
          </div>
          <div className="space-y-5">
            <Block title="Grammar in focus" hint="The structure, the example from the answer, and how to reuse it.">
              <ol className="space-y-2">
                {study.grammar.map(([form, ex, use], i) => (
                  <li key={i} className="rounded-xl border border-line bg-white p-3 text-sm leading-6">
                    <p className="font-extrabold text-brand">{form}</p>
                    <p className="mt-1 border-l-4 border-lime-500 pl-2 font-serif italic">{ex}</p>
                    <p className="mt-1 text-ink-2">→ {use}</p>
                  </li>
                ))}
              </ol>
            </Block>
            {sentences.length > 0 && (
              <Block title="Sentences worth learning by heart" hint="Read aloud, cover, say it again, then change one detail to make it yours.">
                <ul className="space-y-2">
                  {sentences.map((q, i) => <li key={i} className="rounded-xl bg-white px-3 py-2 font-serif text-[15px] leading-7">“{q}”</li>)}
                </ul>
              </Block>
            )}
          </div>
        </div>
      ) : (
        <SelfTest study={study} text={text} />
      )}
    </section>
  );
}

function Block({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <h5 className="text-xs font-extrabold tracking-wide text-ink uppercase">{title}</h5>
      {hint && <p className="mb-2 text-xs text-mute">{hint}</p>}
      {children}
    </div>
  );
}

function FlipCard({ front, back, tone = "bg-white" }: { front: string; back: string; tone?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className={`h-full w-full rounded-xl border-2 border-ink ${tone} p-2.5 text-left text-sm transition hover:-translate-y-0.5`}>
        <span className="block font-extrabold">{front}</span>
        <span className={`mt-1 block leading-5 ${open ? "text-ink-2" : "text-mute italic"}`}>{open ? back : "Tap to see the meaning"}</span>
      </button>
    </li>
  );
}

type Gap = { before: string; answer: string; after: string; at: number };

/** Gap-fill from the sample's own sentences: retrieval in context. */
function buildGaps(study: Study, text: string): Gap[] {
  const sentences = text.split(/(?<=[.!?])\s+/);
  const terms = [...study.phrases, ...study.vocab.map(([t]) => t), ...(study.idioms ?? []).map(([t]) => t)].filter((t) => !t.includes("…") && t.split(" ").length <= 5);
  const used = new Set<string>();
  const gaps: Gap[] = [];
  for (const term of terms) {
    const re = new RegExp(`(?<![A-Za-z])${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z])`, "i");
    const s = sentences.find((x) => re.test(x) && !used.has(x));
    if (!s) continue;
    const m = s.match(re)!;
    used.add(s);
    gaps.push({ before: s.slice(0, m.index), answer: m[0], after: s.slice((m.index ?? 0) + m[0].length), at: sentences.indexOf(s) });
    if (gaps.length >= 6) break;
  }
  return gaps.sort((a, b) => a.at - b.at); // in the order of the answer
}

const clean = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z' ]/g, "").replace(/\s+/g, " ").trim();

function SelfTest({ study, text }: { study: Study; text: string }) {
  const gaps = useMemo(() => buildGaps(study, text), [study, text]);
  const [vals, setVals] = useState<string[]>(() => gaps.map(() => ""));
  const [checked, setChecked] = useState(false);
  if (!gaps.length) return <p className="p-4 text-sm text-mute">No self-test for this answer yet.</p>;
  const score = gaps.filter((g, i) => clean(vals[i]) === clean(g.answer)).length;
  return (
    <div className="p-4">
      <p className="mb-3 text-sm text-ink-2">Fill each gap with the exact words from the answer. The first letter is given. Try without looking back.</p>
      <ol className="space-y-3">
        {gaps.map((g, i) => {
          const ok = clean(vals[i]) === clean(g.answer);
          return (
            <li key={i} className="rounded-xl bg-white p-3 font-serif text-[15px] leading-8">
              {g.before}
              <input
                aria-label={`Gap ${i + 1}`}
                value={vals[i]}
                onChange={(e) => setVals(vals.map((v, k) => (k === i ? e.target.value : v)))}
                placeholder={`${g.answer[0]}…`}
                style={{ width: `${Math.max(6, g.answer.length + 2)}ch` }}
                className={`mx-1 rounded-md border-2 px-1.5 font-sans text-sm ${checked ? (ok ? "border-lime-500 bg-lime-100" : "border-rose-500 bg-rose-100") : "border-ink"}`}
              />
              {g.after}
              {checked && !ok && <span className="ml-2 font-sans text-sm font-bold text-lime-700">✓ {g.answer}</span>}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" className="btn" onClick={() => setChecked(true)}>Check answers</button>
        <button type="button" className="btn-ghost text-sm" onClick={() => { setVals(gaps.map(() => "")); setChecked(false); }}>Try again</button>
        {checked && <span className="font-bold">{score}/{gaps.length} correct{score === gaps.length ? " 🎉" : ". Read the answer again and retry tomorrow."}</span>}
      </div>
    </div>
  );
}
