/** A review unit or end-of-level test in a course book, in the same layout as a unit. */
import {
  ModelText,
  pageName,
  Panel,
  SecTitle,
  words,
} from "@/components/book/parts";
import type { CourseCheck } from "@/lib/course/types";
import { isExamLevel } from "@/lib/course/numbering";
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
  const exam = isExamLevel(c.level);
  const paper = exam && (c.kind === "mock" || c.kind === "test");
  const kindName = c.kind === "mock" ? "Mock exam" : c.kind === "test" ? (exam ? "End-of-course test" : "End-of-level test") : "Review";
  const xStarts = startsOf(c.exercises);
  return (
    <section className="bk-unit" style={{ page: pageName(anchor) }}>
      <header className="bk-unit-head" id={anchor}>
        <div className="bk-unit-kicker">
          <span className="bk-code">{c.code}</span>
          <span>
            {kindName} · {c.covers}
          </span>
        </div>
        <h4 className="bk-unit-title" data-toc={c.title}>{c.title}</h4>
      </header>

      <Panel
        tone="info"
        title={
          c.kind === "review" ? "How to use this review" : "Before you start"
        }
      >
        <p>{c.intro}</p>
        {paper && <p><b>{c.minutes ?? 60} minutes · 40 questions · 0.25 points each.</b> Choose A, B, C or D and answer every question: a wrong answer loses nothing.</p>}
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

      <SecTitle icon={String(++n)}>{paper ? "The paper" : exam ? "Language and exam section" : "Language in use"}</SecTitle>
      {c.exercises.map((ex, i) => (
        <ExerciseBlock key={i} ex={ex} id={`${anchor}-x-${i}`} start={exam ? xStarts[i] : undefined} />
      ))}

      {c.speaking.length > 0 && (
        <>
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
        </>
      )}

      {c.writing.prompt.trim() && (
        <>
          <SecTitle icon={String(++n)}>Writing</SecTitle>
          <div className="bk-task bk-avoid">
            {c.writing.prompt.split(/\n\s*\n/).map((x, i) => (
              <p key={i}>{x}</p>
            ))}
            <p className="cb-target">{c.writing.target}</p>
          </div>
          <SecTitle sub={`${words(c.writing.model)} words`}>Model answer</SecTitle>
          <ModelText text={c.writing.model} task={2} />
        </>
      )}

      {vn && <VnNote text={c.vnTip} />}
    </section>
  );
}
