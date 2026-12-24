/** One exercise of a course unit, printed like a course book: numbered items, options, blanks, and its answers for the key. */
import { Fragment } from "react";
import type { Exercise } from "@/lib/course/types";
import { questionsLabel } from "@/lib/course/numbering";

export { numberedThrough, questionsLabel, startsOf } from "@/lib/course/numbering";

const LETTER = "ABCDEFGH";
const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];

/** "She has lived here [[since]] 2010." -> text with a numbered blank. */
function GapLine({ line, n }: { line: string; n: number }) {
  const parts = line.split(/\[\[.+?\]\]/);
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>
          {p}
          {i < parts.length - 1 && <span className="cb-blank">{n}</span>}
        </Fragment>
      ))}
    </>
  );
}

export function ExerciseBlock({ ex, id, start }: { ex: Exercise; id: string; start?: number }) {
  const s = start ?? 1;
  return (
    <div className="cb-ex" id={id}>
      <p className="cb-ex-title">{start ? `${questionsLabel(start, ex)} · ${ex.title}` : ex.title}</p>
      <p className="cb-ex-instr">{ex.instruction}</p>
      {ex.kind === "headings" && (
        <div className="cb-headings">
          <p className="bk-mini-h">List of headings</p>
          <ol>
            {ex.headings.map((h, i) => (
              <li key={i}>
                <span className="cb-roman">{ROMAN[i]}</span> {h}
              </li>
            ))}
          </ol>
        </div>
      )}
      {ex.kind === "match" && (
        <div className="cb-headings">
          <p className="bk-mini-h">{ex.list}</p>
          <ol>
            {ex.options.map((o, i) => (
              <li key={i}>
                <span className="cb-roman">{LETTER[i]}</span> {o}
              </li>
            ))}
          </ol>
        </div>
      )}
      <ol className="cb-items">
        {ex.kind === "choice" &&
          ex.items.map((it, i) => (
            <li key={i} className="bk-avoid">
              <span className="cb-n">{s + i}</span>
              <span>
                {it.q}
                <span className="cb-opts">
                  {it.options.map((o, j) => (
                    <span key={j} className="cb-opt">
                      <b>{LETTER[j]}</b> {o}
                    </span>
                  ))}
                </span>
              </span>
            </li>
          ))}
        {ex.kind === "tfng" &&
          ex.items.map((it, i) => (
            <li key={i}>
              <span className="cb-n">{s + i}</span>
              <span className="cb-grow">{it.q}</span>
              <span className="cb-line">{"\u00a0"}</span>
            </li>
          ))}
        {ex.kind === "headings" &&
          ex.items.map((it, i) => (
            <li key={i}>
              <span className="cb-n">{s + i}</span>
              <span className="cb-grow">{it.para}</span>
              <span className="cb-line">{"\u00a0"}</span>
            </li>
          ))}
        {ex.kind === "match" &&
          ex.items.map((it, i) => (
            <li key={i}>
              <span className="cb-n">{s + i}</span>
              <span className="cb-grow">{it.q}</span>
              <span className="cb-line">{"\u00a0"}</span>
            </li>
          ))}
        {ex.kind === "gaps" &&
          ex.items.map((it, i) => (
            <li key={i}>
              <span className="cb-n">{s + i}</span>
              <span>
                <GapLine line={it} n={s + i} />
              </span>
            </li>
          ))}
        {ex.kind === "open" &&
          ex.items.map((it, i) => (
            <li key={i}>
              <span className="cb-n">{s + i}</span>
              <span className="cb-grow">
                {it.q}
                <span className="cb-write" />
              </span>
            </li>
          ))}
      </ol>
    </div>
  );
}

/** The answers of one exercise, as short strings, for the answer key. */
export function answersOf(ex: Exercise): string[] {
  switch (ex.kind) {
    case "choice":
      return ex.items.map(
        (it) => `${LETTER[it.answer]} (${it.options[it.answer]})`,
      );
    case "tfng":
      return ex.items.map((it) => it.answer);
    case "headings":
      return ex.items.map(
        (it) => `${ROMAN[it.answer]} (${ex.headings[it.answer]})`,
      );
    case "match":
      return ex.items.map((it) => `${LETTER[it.answer]} (${ex.options[it.answer]})`);
    case "gaps":
      return ex.items.map((it) =>
        [...it.matchAll(/\[\[(.+?)\]\]/g)]
          .map((m) =>
            m[1]
              .split("|")
              .map((a) => a.trim())
              .join(" / "),
          )
          .join("; "),
      );
    case "open":
      return ex.items.map((it) => it.answer);
  }
}
