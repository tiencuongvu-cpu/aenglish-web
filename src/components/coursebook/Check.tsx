/** A review unit or end-of-level test in a course book, in the same layout as a unit. */
import {
  ModelText,
  pageName,
  Panel,
  SecTitle,
  words,
} from "@/components/book/parts";
import type { CourseCheck } from "@/lib/course/types";
import { ExerciseBlock, numberedThrough, startsOf } from "./Exercise";
import { VnNote } from "./Unit";

const PARA = "ABCDEFGHIJ";

export default function Check({
  c,
  vn = true,
}: {
  c: CourseCheck;
  vn?: boolean;
}) {
  const anchor = c.code.toLowerCase();
  const readingWords = c.reading
    ? c.reading.paras.reduce((n, p) => n + words(p), 0)
    : 0;
  let n = 0;
  return (
    <section className="bk-unit" style={{ page: pageName(anchor) }}>
      <header className="bk-unit-head" id={anchor}>
        <div className="bk-unit-kicker">
          <span className="bk-code">{c.code}</span>
          <span>
            {c.kind === "test" ? "End-of-level test" : "Review"} · {c.covers}
          </span>
        </div>
        <h4 className="bk-unit-title">{c.title}</h4>
      </header>

      <Panel
        tone="info"
        title={
          c.kind === "test" ? "Before you start" : "How to use this review"
        }
      >
        <p>{c.intro}</p>
      </Panel>

      {c.reading && (
        <>
          <SecTitle icon={String(++n)} sub={`${readingWords} words`}>
            Reading
          </SecTitle>
          <article className="cb-article">
            <p className="cb-article-title">{c.reading.title}</p>
            <div className="bk-model">
              {c.reading.paras.map((p, i) => (
                <div key={i} className="bk-model-row">
                  <span className="bk-model-role cb-para">{PARA[i]}</span>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </article>
          {c.reading.tasks.map((ex, i) => (
            <ExerciseBlock key={i} ex={ex} id={`${anchor}-r-${i}`} start={numberedThrough(c.level) ? startsOf(c.reading!.tasks)[i] : undefined} />
          ))}
        </>
      )}

      <SecTitle icon={String(++n)}>Language in use</SecTitle>
      {c.exercises.map((ex, i) => (
        <ExerciseBlock key={i} ex={ex} id={`${anchor}-x-${i}`} />
      ))}

      <SecTitle icon={String(++n)}>Speaking</SecTitle>
      <Panel
        tone="try"
        title="Answer the questions with a partner or your teacher"
      >
        <ol className="bk-bullets">
          {c.speaking.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </Panel>

      <SecTitle icon={String(++n)}>Writing</SecTitle>
      <div className="bk-task bk-avoid">
        {c.writing.prompt.split(/\n\s*\n/).map((x, i) => (
          <p key={i}>{x}</p>
        ))}
        <p className="cb-target">{c.writing.target}</p>
      </div>
      <SecTitle sub={`${words(c.writing.model)} words`}>Model answer</SecTitle>
      <ModelText text={c.writing.model} task={2} />

      {vn && <VnNote text={c.vnTip} />}
    </section>
  );
}
