"use client";

import { createContext, useContext } from "react";
import type { MarkedQuestion, QGroup, Section } from "@/lib/ielts-tests/types";
import { numbersOf, sectionLabel } from "@/lib/ielts-tests/marking";
import PlanMap, { Diagram } from "./PlanMap";
import { MarkableText } from "./Marks";

type Props = {
  section: Section;
  answers: Record<number, string>;
  setAnswer: (n: number, v: string) => void;
  marked?: Map<number, MarkedQuestion>;
  onShow?: (q: MarkedQuestion) => void;
};

const LETTERS = "ABCDEFGHIJ";

/** Flag for review, as in the computer-delivered test: tap a question number to flag it. */
export const FlagCtx = createContext<{ flags: Set<number>; toggle: (n: number) => void } | null>(null);

function Num({ n, marked, anchor = true }: { n: number; marked?: Map<number, MarkedQuestion>; anchor?: boolean }) {
  const fl = useContext(FlagCtx);
  const m = marked?.get(n);
  const flagged = !m && !!fl?.flags.has(n);
  const tone = !m ? (flagged ? "bg-tang-400 text-ink ring-2 ring-ink" : "bg-ink text-white") : m.correct ? "bg-lime-500 text-white" : "bg-rose-500 text-white";
  const cls = `inline-flex h-7 min-w-7 shrink-0 scroll-mt-40 items-center justify-center rounded-lg px-1.5 text-sm font-extrabold ${tone}`;
  if (!fl || m) return <span id={anchor ? `q-${n}` : undefined} className={cls}>{n}</span>;
  return (
    <span
      id={anchor ? `q-${n}` : undefined}
      role="button"
      tabIndex={0}
      aria-pressed={flagged}
      title={flagged ? "Flagged for review: tap to unflag" : "Tap to flag this question for review"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        fl.toggle(n);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fl.toggle(n);
        }
      }}
      className={`${cls} cursor-pointer`}
    >
      {flagged ? `🚩${n}` : n}
    </span>
  );
}

/** The answer key and explanation under a question, after marking. */
export function Feedback({ q, onShow }: { q?: MarkedQuestion; onShow?: (q: MarkedQuestion) => void }) {
  if (!q) return null;
  return (
    <div className={`mt-2 rounded-xl border p-3 text-sm ${q.correct ? "border-lime-300 bg-lime-100" : "border-rose-100 bg-rose-100/60"}`}>
      <p className="font-bold">
        {q.correct ? "✓ Correct" : q.given ? `✗ Your answer: ${q.given}` : "✗ No answer"} · Answer: <span className="font-extrabold">{q.answer}</span>
      </p>
      <p className="mt-1 text-ink-2">{q.why}</p>
      {q.quote && (
        <p className="mt-1.5 text-ink-2">
          <span className="rounded bg-tang-100 px-1 italic">&ldquo;{q.quote}&rdquo;</span>{" "}
          {onShow && (
            <button type="button" onClick={() => onShow(q)} className="font-bold text-brand-600 underline underline-offset-2">
              Show me where
            </button>
          )}
        </p>
      )}
      {q.para && (
        <p className="mt-1.5 text-ink-2">
          <b>Paraphrase:</b> {q.para}
        </p>
      )}
      {q.trap && (
        <p className="mt-1 text-ink-2">
          <b>Trap:</b> {q.trap}
        </p>
      )}
      {q.tip && (
        <p className="mt-1 rounded-lg bg-white/70 px-2 py-1 text-ink-2">
          <b>Skill tip:</b> {q.tip}
        </p>
      )}
    </div>
  );
}

function Choice({ name, value, checked, label, disabled, onChange, type = "radio" }: { name: string; value: string; checked: boolean; label: React.ReactNode; disabled?: boolean; onChange: () => void; type?: "radio" | "checkbox" }) {
  return (
    <label
      onClick={(e) => {
        // Selecting words in an option to highlight them must not choose the option.
        const sel = window.getSelection();
        if (sel && !sel.isCollapsed && e.currentTarget.contains(sel.anchorNode)) e.preventDefault();
      }}
      className={`flex cursor-pointer items-start gap-2.5 rounded-xl border px-3 py-2 text-[length:calc(15px*var(--ts,1))] transition ${checked ? "border-brand-500 bg-brand-50" : "border-line bg-white hover:border-ink"} ${disabled ? "cursor-default opacity-90" : ""}`}>
      <input type={type} name={name} value={value} checked={checked} disabled={disabled} onChange={onChange} className="mt-1 accent-brand-600" />
      <span>{label}</span>
    </label>
  );
}

function GapLines({ g, answers, setAnswer, marked }: { g: Extract<QGroup, { kind: "gap" }> } & Omit<Props, "section" | "onShow">) {
  const done = !!marked;
  // Text between the gaps can be highlighted; ids use the group's first question number, so they are unique in a test.
  const base = `qg${numbersOf(g)[0]}`;
  const field = (n: number) => {
    const m = marked?.get(n);
    return (
      <span key={`gap-${n}`} className="mx-1 inline-flex items-center gap-1 align-middle">
        <Num n={n} marked={marked} />
        <input
          aria-label={`Question ${n}`}
          value={answers[n] ?? ""}
          disabled={done}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => setAnswer(n, e.target.value)}
          className={`h-9 w-36 rounded-lg border-2 bg-white px-2 text-[length:calc(15px*var(--ts,1))] font-semibold outline-none focus:border-brand-500 ${m ? (m.correct ? "border-lime-500" : "border-rose-500") : "border-line"}`}
        />
      </span>
    );
  };
  const fill = (line: string, at: string) =>
    line.split(/(\{\d+\})/).map((part, i) => {
      const m = part.match(/^\{(\d+)\}$/);
      return m ? field(Number(m[1])) : part ? <MarkableText key={i} id={`${base}-${at}-${i}`} text={part} /> : null;
    });

  const blocks: React.ReactNode[] = [];
  let table: string[][] = [];
  let tableAt = 0;
  const flush = () => {
    if (!table.length) return;
    const [head, ...rows] = table;
    const t0 = tableAt;
    blocks.push(
      <div key={`t${blocks.length}`} className="overflow-x-auto">
        <table className="w-full border-collapse text-[length:calc(15px*var(--ts,1))]">
          <thead>
            <tr>{head.map((c, i) => <th key={i} className="border border-line bg-paper-2 px-2 py-1.5 text-left">{fill(c, `${t0}c${i}`)}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => <td key={j} className="border border-line px-2 py-1.5">{fill(c, `${t0 + i + 1}c${j}`)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>,
    );
    table = [];
  };
  g.lines.forEach((line, i) => {
    if (line.startsWith("|")) {
      if (!table.length) tableAt = i;
      table.push(line.split("|").slice(1, -1).map((c) => c.trim()));
      return;
    }
    flush();
    if (line.startsWith("## ")) blocks.push(<p key={i} className="mt-2 font-extrabold"><MarkableText id={`${base}-${i}`} text={line.slice(3)} /></p>);
    else if (line.startsWith("- ")) blocks.push(<p key={i} className="pl-4 leading-[2.6] -indent-3">• {fill(line.slice(2), String(i))}</p>);
    else if (line.startsWith("> ")) {
      // Flow-chart step: a box, with an arrow from the step before it.
      if (i > 0 && g.lines[i - 1].startsWith("> ")) blocks.push(<p key={`a${i}`} aria-hidden className="text-center text-xl font-extrabold leading-6 text-ink/60">↓</p>);
      blocks.push(<p key={i} className="mx-auto max-w-xl rounded-xl border-2 border-ink/70 px-3 py-1 text-center leading-[2.6]">{fill(line.slice(2), String(i))}</p>);
    } else if (line.startsWith("_ ")) blocks.push(<p key={i} className="leading-[2.6]">{fill(line.slice(2), String(i))}</p>);
    else blocks.push(<p key={i} className="leading-[2.6]">{fill(line, String(i))}</p>);
  });
  flush();
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      {g.title && <p className="mb-1 text-center font-display text-lg font-extrabold"><MarkableText id={`${base}-title`} text={g.title} /></p>}
      {blocks}
    </div>
  );
}

export default function QuestionGroup({ section, answers, setAnswer, marked, onShow }: Props) {
  const g = section.group;
  const done = !!marked;
  const ns = numbersOf(g);
  const fb = (n: number) => <Feedback q={marked?.get(n)} onShow={onShow} />;

  let body: React.ReactNode = null;
  switch (g.kind) {
    case "tfng":
    case "ynng": {
      const opts = g.kind === "tfng" ? ["TRUE", "FALSE", "NOT GIVEN"] : ["YES", "NO", "NOT GIVEN"];
      body = g.items.map((it) => (
        <div key={it.n} className="rounded-2xl border border-line bg-white p-3">
          <p className="flex gap-2.5 font-semibold"><Num n={it.n} marked={marked} /> <span><MarkableText id={`qt${it.n}`} text={it.text} /></span></p>
          <div className="mt-2 flex flex-wrap gap-2 pl-9">
            {opts.map((o) => (
              <Choice key={o} name={`q${it.n}`} value={o} checked={answers[it.n] === o} disabled={done} onChange={() => setAnswer(it.n, o)} label={<span className="text-sm font-bold">{o}</span>} />
            ))}
          </div>
          <div className="pl-9">{fb(it.n)}</div>
        </div>
      ));
      break;
    }
    case "mcq":
      body = g.items.map((it) => (
        <div key={it.n} className="rounded-2xl border border-line bg-white p-3">
          <p className="flex gap-2.5 font-semibold"><Num n={it.n} marked={marked} /> <span><MarkableText id={`qt${it.n}`} text={it.text} /></span></p>
          <div className="mt-2 grid gap-1.5 pl-9">
            {it.options.map((o, i) => (
              <Choice key={i} name={`q${it.n}`} value={LETTERS[i]} checked={answers[it.n] === LETTERS[i]} disabled={done} onChange={() => setAnswer(it.n, LETTERS[i])} label={<><b className="mr-1.5">{LETTERS[i]}</b><MarkableText id={`qo${it.n}-${i}`} text={o} /></>} />
            ))}
          </div>
          <div className="pl-9">{fb(it.n)}</div>
        </div>
      ));
      break;
    case "multi": {
      const chosen = g.ns.map((n) => answers[n]).filter(Boolean);
      const toggle = (L: string) => {
        const next = chosen.includes(L) ? chosen.filter((x) => x !== L) : chosen.length < g.ns.length ? [...chosen, L].sort() : chosen;
        g.ns.forEach((n, i) => setAnswer(n, next[i] ?? ""));
      };
      body = (
        <div className="rounded-2xl border border-line bg-white p-3">
          <p className="flex gap-2.5 font-semibold">
            <span className="flex gap-1">{g.ns.map((n) => <Num key={n} n={n} marked={marked} />)}</span> <span><MarkableText id={`qt${g.ns[0]}`} text={g.text} /></span>
          </p>
          <div className="mt-2 grid gap-1.5">
            {g.options.map((o, i) => (
              <Choice key={i} type="checkbox" name={`q${g.ns[0]}-${i}`} value={LETTERS[i]} checked={chosen.includes(LETTERS[i])} disabled={done} onChange={() => toggle(LETTERS[i])} label={<><b className="mr-1.5">{LETTERS[i]}</b><MarkableText id={`qo${g.ns[0]}-${i}`} text={o} /></>} />
            ))}
          </div>
          {fb(g.ns[0])}
        </div>
      );
      break;
    }
    case "match":
    case "headings": {
      body = (
        <>
          {g.kind === "match" && g.plan ? (
            <PlanMap plan={g.plan} id={`plan-${ns[0]}`} />
          ) : (
          <div className="rounded-2xl border-2 border-ink bg-paper-2 p-3">
            <p className="mb-1.5 text-sm font-extrabold tracking-wide uppercase">{g.kind === "headings" ? "List of headings" : <MarkableText id={`qp${ns[0]}`} text={g.prompt} />}</p>
            <ul className="grid gap-1 text-[length:calc(15px*var(--ts,1))]">
              {g.options.map((o) => (
                <li key={o.key} className="flex gap-2"><b className="w-8 shrink-0">{o.key}</b><span><MarkableText id={`qk${ns[0]}-${o.key}`} text={o.text} /></span></li>
              ))}
            </ul>
            {g.kind === "match" && g.reuse && <p className="mt-2 text-xs font-semibold text-mute">You may use any letter more than once.</p>}
          </div>
          )}
          {g.items.map((it) => (
            <div key={it.n} className="rounded-2xl border border-line bg-white p-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Num n={it.n} marked={marked} />
                <span className="flex-1 font-semibold"><MarkableText id={`qt${it.n}`} text={it.text} /></span>
                <select
                  aria-label={`Question ${it.n}`}
                  value={answers[it.n] ?? ""}
                  disabled={done}
                  onChange={(e) => setAnswer(it.n, e.target.value)}
                  className="h-10 rounded-lg border-2 border-line bg-white px-2 font-bold focus:border-brand-500"
                >
                  <option value="">Choose</option>
                  {g.options.map((o) => <option key={o.key} value={o.key}>{o.key}</option>)}
                </select>
              </div>
              {fb(it.n)}
            </div>
          ))}
        </>
      );
      break;
    }
    case "gap":
      body = (
        <>
          {g.diagram && <Diagram plan={g.diagram} id={`diagram-${ns[0]}`} />}
          <GapLines g={g} answers={answers} setAnswer={setAnswer} marked={marked} />
          {done && <div className="grid gap-1">{ns.map((n) => <div key={n} className="flex gap-2"><Num n={n} marked={marked} anchor={false} /><div className="flex-1">{fb(n)}</div></div>)}</div>}
        </>
      );
      break;
  }

  return (
    <section className="space-y-2.5">
      <div>
        <p className="text-sm font-extrabold tracking-wide text-brand-600 uppercase">{sectionLabel(section)}</p>
        <p className="mt-0.5 text-[length:calc(15px*var(--ts,1))] text-ink-2"><MarkableText id={`qi${ns[0]}`} text={section.instruction} /></p>
      </div>
      {body}
    </section>
  );
}
