/**
 * Building blocks of the printable book (server components, rendered only by /book-print).
 * Class names start with "bk-" and are styled in src/app/book-print/book.css.
 */
import type { ReactNode } from "react";
import TaskVisual from "@/components/writing/TaskVisual";
import type { ProofCriterion } from "@/lib/band-proof";
import type { Study } from "@/lib/study";
import { highlight } from "@/lib/study-highlight";

/** Page-number lookup: filled in on the second rendering pass. */
export type Pages = Record<string, number>;

/** CSS named page for a chapter or unit (each has its own running head). */
export const pageName = (anchor: string) => `pg-${anchor.replace(/[^a-z0-9]/gi, "")}`;

export function PageNo({ pages, id }: { pages: Pages; id: string }) {
  return <span className="bk-pageno">{pages[id] ?? "000"}</span>;
}

export function Chips({ items, tone = "plain" }: { items: string[]; tone?: "plain" | "brand" | "mint" | "colloc" }) {
  return (
    <ul className={`bk-chips bk-chips-${tone}`}>
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}

export function SecTitle({ icon, children, sub }: { icon?: string; children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="bk-sec" data-toc={icon && typeof children === "string" ? children : undefined}>
      {icon && <span className="bk-sec-icon" aria-hidden="true">{icon}</span>}
      <span className="bk-sec-title">{children}</span>
      {sub && <span className="bk-sec-sub">{sub}</span>}
    </div>
  );
}

export function Box({ tone, title, children, className = "" }: { tone: "brand" | "star" | "mint" | "rose" | "grey"; title?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`bk-box bk-box-${tone} ${className}`}>
      {title && <p className="bk-box-title">{title}</p>}
      {children}
    </div>
  );
}

/**
 * One colour per kind of box, used the same way in the whole book (the key is in "How to use this book"):
 * think = how to approach it, plan = the plan, try = your turn, exam = examiner's view,
 * grammar, vocab, colloc, idiom, learn = the parts of "Language to remember", trap = mistakes to avoid.
 */
export type Tone = "think" | "plan" | "try" | "exam" | "grammar" | "vocab" | "colloc" | "idiom" | "learn" | "trap" | "info";
export const TONE_ICON: Record<Tone, string> = { think: "?", plan: "✎", try: "▶", exam: "✓", grammar: "G", vocab: "Aa", colloc: "+", idiom: "☺", learn: "★", trap: "!", info: "i" };

export function Panel({ tone, title, children, className = "", sub }: { tone: Tone; title: ReactNode; children: ReactNode; className?: string; sub?: ReactNode }) {
  return (
    <div className={`bk-panel bk-t-${tone} ${className}`}>
      <p className="bk-panel-h">
        <span className="bk-panel-icon" aria-hidden="true">{TONE_ICON[tone]}</span>
        <span>{title}</span>
        {sub && <span className="bk-panel-sub">{sub}</span>}
      </p>
      <div className="bk-panel-body">{children}</div>
    </div>
  );
}

export const CRIT_TONE: Record<string, string> = { ta: "brand", cc: "mint", lr: "star", gra: "rose", fc: "brand", pr: "lilac" };

/** The examiner's four criterion notes. */
export function Commentary({ notes, labels, title = "Examiner's commentary" }: { notes: Record<string, string>; labels: Record<string, string>; title?: string }) {
  return (
    <Panel tone="exam" title={title} sub="Why each criterion is Band 9" className="bk-avoid">
      <div className="bk-crit-grid">
        {Object.entries(labels).map(([k, label]) =>
          notes[k] ? (
            <div key={k} className={`bk-crit bk-crit-white bk-crit-${CRIT_TONE[k]}`}>
              <p className="bk-crit-head">
                <span>{label}</span>
                <span className="bk-crit-band">9</span>
              </p>
              <p>{notes[k]}</p>
            </div>
          ) : null,
        )}
      </div>
    </Panel>
  );
}

/** "Language to remember": grammar, vocabulary, collocations, idioms and sentences, each in its own colour. */
export function StudyPanel({ study, title = "Language to remember" }: { study?: Study; title?: string }) {
  if (!study) return null;
  const idioms = study.idioms ?? [];
  const sentences = study.sentences ?? [];
  return (
    <div className="bk-study">
      <p className="bk-study-title">
        <span aria-hidden="true">★</span> {title}
      </p>
      {study.grammar.length > 0 && (
        <Panel tone="grammar" title="Grammar in use">
          <table className="bk-gtable">
            <tbody>
              {study.grammar.map(([form, ex, use], i) => (
                <tr key={i}>
                  <th>{form}</th>
                  <td>
                    <em>“{ex}”</em>
                    <span className="bk-gtable-use">→ {use}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      )}
      <div className="bk-study-cols">
        {study.vocab.length > 0 && (
          <Panel tone="vocab" title="Precise vocabulary">
            <dl className="bk-vocab">
              {study.vocab.map(([t, m], i) => (
                <div key={i}>
                  <dt>{t}</dt>
                  <dd>{m}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        )}
        <div className="bk-study-stack">
          {study.phrases.length > 0 && (
            <Panel tone="colloc" title="Collocations and phrases">
              <Chips items={study.phrases} tone="colloc" />
            </Panel>
          )}
          {idioms.length > 0 && (
            <Panel tone="idiom" title="Idiomatic language">
              <dl className="bk-vocab">
                {idioms.map(([t, m], i) => (
                  <div key={i}>
                    <dt>{t}</dt>
                    <dd>{m}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          )}
        </div>
      </div>
      {sentences.length > 0 && (
        <Panel tone="learn" title="Sentences to learn by heart">
          <ul className="bk-learn">
            {sentences.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  );
}

/** Paragraph roles for the margin of a Writing model answer. */
const OVERVIEW = /^(overall|in general|in summary|it is clear|generally|in short|at a glance|in brief)/i;
function roles(paras: string[], task: 1 | 2): string[] {
  const introOverview = task === 1 && /\b(overall|it is clear that)\b/i.test(paras[0] ?? "");
  // Task 1: the overview is usually paragraph 2; a later paragraph starting "Overall" overrides that.
  const late = paras.findIndex((p, i) => i > 1 && OVERVIEW.test(p.trim()));
  const ov = task === 1 && !introOverview ? (late > 0 ? late : 1) : -1;
  let body = 0;
  return paras.map((_, i) => {
    if (i === 0) return introOverview ? "Introduction + overview" : "Introduction";
    if (i === ov) return "Overview";
    if (task === 2 && i === paras.length - 1) return "Conclusion";
    body += 1;
    return `Body ${body}`;
  });
}

export const words = (s: string) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’\-%.,]*/g) ?? []).length;

export function ModelText({ text, study, task }: { text: string; study?: Study; task: 1 | 2 }) {
  const paras = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const r = roles(paras, task);
  return (
    <div className="bk-model">
      {paras.map((p, i) => (
        <div key={i} className="bk-model-row">
          <span className="bk-model-role">{r[i]}</span>
          <p>{highlight(p, study)}</p>
        </div>
      ))}
    </div>
  );
}

export function SpokenText({ text, study }: { text: string; study?: Study }) {
  return (
    <div className="bk-spoken">
      {text
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map((p, i) => (
          <p key={i}>{highlight(p.trim(), study)}</p>
        ))}
    </div>
  );
}

export function Visuals({ visuals }: { visuals: Parameters<typeof TaskVisual>[0]["visual"][] }) {
  return (
    <div className="bk-visuals">
      {visuals.map((v, i) => (
        <div key={i} className="bk-visual">
          <TaskVisual visual={v} />
        </div>
      ))}
    </div>
  );
}

/** A full "Detailed marking" table for one model (chapter openers). */
export function ProofTable({ proof, labels }: { proof: ProofCriterion[]; labels: Record<string, string> }) {
  return (
    <div className="bk-proof">
      {proof.map((c) => (
        <div key={c.key} className="bk-proof-crit">
          <p className={`bk-proof-head bk-crit-${CRIT_TONE[c.key]}`}>{labels[c.key]}: Band 9</p>
          <table>
            <thead>
              <tr>
                <th style={{ width: "19%" }}>Feature</th>
                <th style={{ width: "25%" }}>What Band 9 needs</th>
                <th style={{ width: "34%" }}>What this answer does</th>
                <th style={{ width: "22%" }}>What a Band 7 answer does</th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r, i) => (
                <tr key={i}>
                  <th>{r.name}</th>
                  <td>{r.need}</td>
                  <td>
                    {r.verdict.replace(/In the model audio/g, "In a Band 9 delivery").replace(/Listen to the model and copy it:/g, "Read it aloud like this:").replace(/Notice in the model audio how/g, "Notice how, when the model is spoken,").replace(/ shadow the audio, then record yourself\./g, " read the model aloud, then record yourself.")}
                    {r.evidence.length > 0 && (
                      <span className="bk-proof-ev">
                        {r.evidence.slice(0, 6).map((e, j) => (
                          <span key={j}>{e}</span>
                        ))}
                      </span>
                    )}
                  </td>
                  <td>{r.lower}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
