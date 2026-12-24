/**
 * Building blocks of the Vocabulary and Grammar books. They reuse the Writing & Speaking book's parts
 * and classes (bk-*, book.css) and add a few of their own (lb-*, academic.css).
 */
import { Fragment, type ReactNode } from "react";
import { Chips, Panel, SecTitle } from "@/components/book/parts";
import { PosTag, PronPair } from "@/components/dictionary/DictLine";
import { lookup } from "@/lib/dictionary";
import { citeLabel, sourceHref, titleOf } from "@/lib/academic-books/cite";
import type { Block, Seg } from "@/lib/academic-books/types";

/** Inline markup: [[highlight]], **bold**, __ (a gap to write in), {{evidence from the passage or script}}. */
export function rich(text: string): ReactNode {
  const out: ReactNode[] = [];
  const re = /\[\[(.+?)\]\]|\*\*(.+?)\*\*|\{\{(.+?)\}\}|__+/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<mark key={i++} className="study-mark">{m[1]}</mark>);
    else if (m[2] !== undefined) out.push(<strong key={i++}>{m[2]}</strong>);
    else if (m[3] !== undefined) out.push(<span key={i++} className="lb-evidence">{m[3]}</span>);
    else out.push(<span key={i++} className="lb-gap" />);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.length === 1 ? out[0] : <>{out}</>;
}

/** Highlights the marked words inside a quotation. */
function markQuote(quote: string, marks: string[] = []): ReactNode {
  if (!marks.length) return quote;
  const esc = marks.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).sort((a, b) => b.length - a.length);
  const parts = quote.split(new RegExp(`(${esc.join("|")})`, "g"));
  return parts.map((p, i) => (marks.includes(p) ? <mark key={i} className="study-mark">{p}</mark> : <Fragment key={i}>{p}</Fragment>));
}

export const SEG_LABEL: Record<Seg[0], string> = {
  ind: "Independent clause",
  dep: "Dependent clause",
  conj: "Joining word",
  punct: "Punctuation",
  phrase: "Phrase",
  plain: "",
};

export function ParseLegend({ roles }: { roles: Seg[0][] }) {
  return (
    <p className="lb-legend">
      {roles.map((r) => (
        <span key={r} className={`lb-seg lb-seg-${r}`}>
          {SEG_LABEL[r]}
        </span>
      ))}
    </p>
  );
}

function ExerciseBlock({ b, no }: { b: Extract<Block, { k: "exercise" }>; no: string }) {
  return (
    <div className="lb-ex">
      <p className="lb-ex-h">
        <span className="lb-ex-id">{b.id}</span>
        <span>{b.title}</span>
        <a className="lb-ex-key" href={`#key-${no}`}>Answers in the key</a>
      </p>
      <p className="lb-ex-instr">{rich(b.instr)}</p>
      {b.bank && (
        <div className="lb-ex-bank">
          <Chips items={b.bank} />
        </div>
      )}
      <ol className="lb-ex-items">
        {b.items.map((x, i) => (
          <li key={i}>
            {rich(x)}
            {b.lines && <span className="lb-ex-line" />}
          </li>
        ))}
      </ol>
    </div>
  );
}

const LETTERS = "ABCDEFGHIJ";

function ExamBox({ box }: { box: { title?: string; items: string[] } }) {
  return (
    <div className="lb-exam-box">
      {box.title && <p className="lb-exam-box-t">{box.title}</p>}
      <ul>
        {box.items.map((x, i) => (
          <li key={i}>{rich(x)}</li>
        ))}
      </ul>
    </div>
  );
}

/** A question set in the real test's layout: "Questions 1–6", the instruction, a box, then the questions. */
function ExamBlock({ b, no }: { b: Extract<Block, { k: "exam" }>; no: string }) {
  return (
    <section className="lb-exam" id={b.id.replace(/\s+/g, "-").toLowerCase()}>
      <header className="lb-exam-h">
        <span className="lb-ex-id">{b.id}</span>
        <span className="lb-exam-title">{b.title}</span>
        {b.time && <span className="lb-exam-time">{b.time}</span>}
        <a className="lb-ex-key" href={`#key-${no}`}>Answers in the key</a>
      </header>
      <p className="lb-exam-src">{rich(b.source)}</p>
      {b.audio && (
        <audio className="lb-audio" controls preload="none" src={b.audio}>
          Your browser cannot play this recording.
        </audio>
      )}
      {b.groups.map((g, gi) => {
        let n = g.from;
        return (
          // A box of options with short items (matching) stays on one page with its items, as on a real question paper.
          <div key={gi} className={g.box && !g.notes && g.items.every((it) => !it.opts) ? "lb-exam-g lb-exam-g-keep" : "lb-exam-g"}>
            <p className="lb-exam-q">{g.from === g.to ? `Question ${g.from}` : `Questions ${g.from}–${g.to}`}</p>
            {g.instr.map((t, i) => (
              <p key={i} className="lb-exam-instr">
                {rich(t)}
              </p>
            ))}
            {g.figure && (
              <figure className="lb-exam-fig">
                <div dangerouslySetInnerHTML={{ __html: g.figure.svg }} />
                {g.figure.caption && <figcaption>{g.figure.caption}</figcaption>}
              </figure>
            )}
            {g.box && !g.notes && <ExamBox box={g.box} />}
            {g.notes ? (
              <div className="lb-exam-notes">
                {g.notes.title && <p className="lb-exam-notes-t">{g.notes.title}</p>}
                {g.notes.lines.map((x, i) => (
                  <p key={i}>{rich(x)}</p>
                ))}
              </div>
            ) : null}
            {g.box && g.notes && <ExamBox box={g.box} />}
            {g.notes ? null : (
              <ol className="lb-exam-items">
                {g.items.map((it, i) => {
                  const first = n;
                  n += it.span ?? 1;
                  return (
                    <li key={i} value={first}>
                      <span className="lb-exam-n">{(it.span ?? 1) > 1 ? `${first}–${first + (it.span ?? 1) - 1}` : first}</span>
                      <span className="lb-exam-text">
                        {rich(it.q)}
                        {it.opts && (
                          <span className="lb-exam-opts">
                            {it.opts.map((o, j) => (
                              <span key={j} className="lb-exam-opt">
                                <b>{LETTERS[j]}</b> {rich(o)}
                              </span>
                            ))}
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        );
      })}
    </section>
  );
}

export function Blocks({ blocks, chapter }: { blocks: Block[]; chapter: string }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} b={b} chapter={chapter} />
      ))}
    </>
  );
}

function BlockView({ b, chapter }: { b: Block; chapter: string }): ReactNode {
  switch (b.k) {
    case "p":
      return <p className={b.lead ? "bk-lead" : ""}>{rich(b.text)}</p>;
    case "h":
      return (
        <SecTitle icon={b.icon} sub={b.sub}>
          {b.text}
        </SecTitle>
      );
    case "bullets":
      return (
        <ul className="bk-bullets">
          {b.items.map((x, i) => (
            <li key={i}>{rich(x)}</li>
          ))}
        </ul>
      );
    case "panel":
      return (
        <Panel tone={b.tone} title={b.title} sub={b.sub} className={b.avoid === false ? "" : "bk-avoid"}>
          <Blocks blocks={b.body} chapter={chapter} />
        </Panel>
      );
    case "words":
      return (
        <table className="lb-words">
          <tbody>
            {b.rows.map(([t, c, m, e], i) => {
              const d = lookup(t, m);
              return (
                <tr key={i}>
                  <th>
                    {t}
                    {d.pos ? <PosTag pos={d.pos} className="lb-cls" /> : <span className="lb-cls">{c}</span>}
                    {(d.uk || d.us) && (
                      <span className="lb-ipa">
                        <PronPair word={t} uk={d.uk} us={d.us} />
                      </span>
                    )}
                  </th>
                  <td>
                    <span className="lb-mean">{m}</span>
                    {d.vi && (
                      <span className="lb-vi" lang="vi">
                        <span className="lb-vi-tag">VN</span>
                        {d.vi}
                      </span>
                    )}
                    {e && <span className="lb-eg">{rich(e)}</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      );
    case "family":
      return (
        <table className="lb-family">
          <thead>
            <tr>
              {b.head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j}>{c ? rich(c) : "–"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "colloc":
      return (
        <div className="lb-forks">
          {b.items.map((f) => (
            <div key={f.word} className="lb-fork">
              <ul className="lb-fork-side lb-fork-before">
                {f.before.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="lb-fork-word">{f.word}</p>
              <ul className="lb-fork-side">
                {f.after.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "cites":
      return (
        <div className="lb-cites">
          {b.items.map((c, i) => (
            <figure key={i} className="lb-cite">
              <figcaption>
                <a className="lb-cite-code" href={sourceHref(c.code)}>{citeLabel(c.code, c.where)}</a>
                <span className="lb-cite-title">{titleOf(c.code)}</span>
              </figcaption>
              <blockquote>“{markQuote(c.quote, c.mark)}”</blockquote>
              {c.note && <p className="lb-cite-note">{rich(c.note)}</p>}
            </figure>
          ))}
        </div>
      );
    case "compare":
      return (
        <table className="bk-key bk-key-tight lb-compare">
          <thead>
            <tr>
              {b.head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map(([a, m, e], i) => (
              <tr key={i}>
                <th>{rich(a)}</th>
                <td>{rich(m)}</td>
                <td className="lb-serif">{rich(e)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "mistakes":
      return (
        <table className="bk-mistakes lb-mistakes">
          <tbody>
            {b.rows.map(([w, r, why], i) => (
              <tr key={i}>
                <td className="bk-x">✗ {rich(w)}</td>
                <td className="bk-tick">
                  ✓ {rich(r)}
                  {why && <span className="lb-why">{rich(why)}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "table":
      return (
        <table className={`bk-key bk-key-tight ${b.first === false ? "lb-nofirst" : ""}`}>
          <thead>
            <tr>
              {b.head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) =>
                  j === 0 && b.first !== false ? <th key={j}>{rich(c)}</th> : <td key={j}>{rich(c)}</td>,
                )}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "formula":
      return (
        <table className="bk-gtable lb-formula">
          <tbody>
            {b.rows.map(([f, e, u], i) => (
              <tr key={i}>
                <th>{rich(f)}</th>
                <td>
                  <em>{rich(e)}</em>
                  <span className="bk-gtable-use">→ {rich(u)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "parse": {
      const roles = [...new Set(b.items.flatMap((it) => it.segs.map((s) => s[0])))].filter((r) => r !== "plain" && r !== "punct");
      return (
        <div className="lb-parse">
          <ParseLegend roles={roles} />
          {b.items.map((it, i) => (
            <div key={i} className="lb-parse-row">
              <p className="lb-parse-meta">
                {it.type && <span className="lb-parse-type">{it.type}</span>}
                {it.code && it.where ? (
                  <a className="lb-cite-code" href={sourceHref(it.code)}>{citeLabel(it.code, it.where)}</a>
                ) : (
                  it.label && <span className="lb-parse-label">{it.label}</span>
                )}
              </p>
              <p className="lb-parse-s">
                {it.segs.map(([r, t], j) => (
                  <span key={j} className={`lb-seg lb-seg-${r}`}>
                    {t}
                  </span>
                ))}
              </p>
              {it.note && <p className="lb-cite-note">{rich(it.note)}</p>}
            </div>
          ))}
        </div>
      );
    }
    case "exercise":
      return <ExerciseBlock b={b} no={chapter} />;
    case "exam":
      return <ExamBlock b={b} no={chapter} />;
    case "learn":
      return (
        <ul className="bk-learn">
          {b.items.map((x, i) => (
            <li key={i}>
              {x.text}
              {x.code && <span className="lb-learn-code">{x.code.replace(" ", " · ")}</span>}
            </li>
          ))}
        </ul>
      );
    case "register":
      return (
        <table className="lb-register">
          <thead>
            <tr>
              <th>{b.head[0]}</th>
              <th aria-hidden="true" />
              <th>{b.head[1]}</th>
            </tr>
          </thead>
          <tbody>
            {b.rows.map(([a, c], i) => (
              <tr key={i}>
                <td>{rich(a)}</td>
                <td className="lb-arrow">⇄</td>
                <td>{rich(c)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "chips":
      return <Chips items={b.items} tone={b.tone} />;
    case "newpage":
      return <div className="bk-newpage" />;
    case "passage":
      return (
        <article className="lb-passage" id={b.id}>
          <header className="lb-passage-h">
            <span className="lb-passage-id">{b.id}</span>
            <span className="lb-passage-title">{b.title}</span>
            {b.sub && <span className="lb-passage-sub">{b.sub}</span>}
          </header>
          {b.paras.map((x, i) => (
            <p key={i} className="lb-passage-p">
              {x.label && <span className="lb-passage-label">{x.label}</span>}
              {rich(x.text)}
            </p>
          ))}
        </article>
      );
    case "script":
      return (
        <article className="lb-script" id={b.id}>
          <header className="lb-passage-h">
            <span className="lb-passage-id">{b.id}</span>
            <span className="lb-passage-title">{b.title}</span>
            {b.sub && <span className="lb-passage-sub">{b.sub}</span>}
          </header>
          {b.audio && (
            <audio className="lb-audio" controls preload="none" src={b.audio}>
              Your browser cannot play this recording.
            </audio>
          )}
          <dl className="lb-script-lines">
            {b.lines.map((x, i) => (
              <div key={i} className="lb-script-row">
                <dt>{x.who ?? ""}</dt>
                <dd>{rich(x.text)}</dd>
              </div>
            ))}
          </dl>
        </article>
      );
  }
}

/** The Listening exam blocks of a list of blocks that carry their recording script (printed in the answer key). */
export function examScriptsIn(blocks: Block[]): Extract<Block, { k: "exam" }>[] {
  return blocks.flatMap((b) => (b.k === "exam" && b.script ? [b] : b.k === "panel" ? examScriptsIn(b.body) : []));
}

/** Every exercise in a list of blocks, in order (for the answer key). */
export function exercisesIn(blocks: Block[]): Extract<Block, { k: "exercise" }>[] {
  return blocks.flatMap((b) =>
    b.k === "exercise"
      ? [b]
      : b.k === "exam"
        ? [
            {
              k: "exercise" as const,
              id: b.id,
              title: b.title,
              instr: "",
              items: b.groups.flatMap((g) => g.answers.map((_, i) => `${g.from + i}`)),
              answers: b.groups.flatMap((g) => g.answers.map((a, i) => `**${g.from + i}.** ${a}`)),
            },
          ]
        : b.k === "panel"
          ? exercisesIn(b.body)
          : [],
  );
}
