import { inline, type Block } from "@/lib/lesson";
import { writingPartsOf } from "@/lib/lesson-writing";
import GapFill from "./GapFill";
import LessonWritingBox from "./progress/LessonWritingBox";
import ExamTimer from "./ExamTimer";
import QuizSet from "./QuizSet";
import TaskVisual from "./writing/TaskVisual";
import VocabCards from "./VocabCards";

function Rich({ text }: { text: string }) {
  return (
    <>
      {inline(text).map((p, i) =>
        p.b ? <strong key={i}>{p.t}</strong> : p.i ? <em key={i}>{p.t}</em> : p.u ? <u key={i} className="decoration-2 underline-offset-4">{p.t}</u> : <span key={i}>{p.t}</span>,
      )}
    </>
  );
}

const LETTERS = "ABCDEFGHIJKLMNOP";

/**
 * Renders a post written in the Aenglish lesson format.
 * `letters` labels the reading paragraphs A, B, C… (as in IELTS) so questions can refer to them.
 * Writing tasks get a "Write your answer" box after them (shown only in a lesson that saves progress).
 */
export default function LessonBody({ blocks, dropCap = false, letters = false }: { blocks: Block[]; dropCap?: boolean; letters?: boolean }) {
  let firstP = true;
  let inReading = true;
  let para = 0;
  let ex = 0; // exercise number, in the same order as exercisesOf() on the server
  const writing = writingPartsOf(blocks);
  const rendered = blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            inReading = false;
            return (
              <h2 key={i} id={b.id} className="scroll-mt-28">
                {b.text}
              </h2>
            );
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((it, j) => (
                  <li key={j}><Rich text={it} /></li>
                ))}
              </ul>
            );
          case "tip":
            return (
              <aside key={i} className="my-7 flex gap-3 rounded-2xl border border-line bg-butter-100 p-5 text-[16px] leading-7">
                <span className="font-hand text-2xl leading-none text-tang-600" aria-hidden="true">!</span>
                <p><Rich text={b.text} /></p>
              </aside>
            );
          case "vocab":
            return <VocabCards key={i} items={b.items} />;
          case "quiz":
            return <QuizSet key={i} items={b.items} ex={ex++} />;
          case "gaps":
            return <GapFill key={i} items={b.items} ex={ex++} />;
          case "audio":
            return (
              <audio key={i} className="my-6 w-full" controls preload="none" src={b.src}>
                Your browser cannot play this recording.
              </audio>
            );
          case "timer":
            return <ExamTimer key={i} minutes={b.minutes} />;
          case "visual":
            return (
              <div key={i} className="not-prose my-6">
                <TaskVisual visual={b.visual} />
              </div>
            );
          case "details":
            return (
              <details key={i} className="not-prose my-6 rounded-2xl border border-line bg-white p-4 text-[16px] leading-7 open:bg-paper-2/40">
                <summary className="cursor-pointer font-bold text-brand-700">{b.summary}</summary>
                <div className="mt-3 space-y-2">
                  {b.lines.map((l, j) => (
                    <p key={j}><Rich text={l} /></p>
                  ))}
                </div>
              </details>
            );
          case "table":
            return (
              <div key={i} className="not-prose my-7 overflow-x-auto rounded-2xl border border-line bg-white">
                <table className="w-full min-w-[420px] border-collapse text-left text-[15px]">
                  <thead className="bg-paper-2">
                    <tr>
                      {b.head.map((h, j) => (
                        <th key={j} className="border-b border-line px-4 py-2.5 font-bold"><Rich text={h} /></th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr key={r} className="even:bg-paper-2/50">
                        {row.map((c, j) => (
                          <td key={j} className={`border-b border-line px-4 py-2.5 ${j === 0 ? "font-semibold" : "tabular-nums"}`}><Rich text={c} /></td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default: {
            const cap = dropCap && firstP;
            firstP = false;
            const letter = letters && inReading ? LETTERS[para++] : null;
            return (
              <p
                key={i}
                className={`relative whitespace-pre-line ${cap ? "first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-[68px] first-letter:leading-[0.8] first-letter:font-bold first-letter:text-brand-600" : ""}`}
              >
                {letter && (
                  <span
                    className="absolute top-1 -left-10 hidden h-7 w-7 items-center justify-center rounded-lg border border-line bg-paper-2 font-sans text-xs font-extrabold text-mute lg:flex"
                    aria-label={`Paragraph ${letter}`}
                  >
                    {letter}
                  </span>
                )}
                <Rich text={b.text} />
              </p>
            );
          }
        }
      });
  return (
    <div className="prose-article">
      {rendered.flatMap((el, i) => [
        el,
        ...writing.filter((w) => w.after === i).map((w) => <LessonWritingBox key={`write-${w.part}`} part={w.part} label={w.label} target={w.target} ielts={w.ielts} />),
      ])}
    </div>
  );
}
