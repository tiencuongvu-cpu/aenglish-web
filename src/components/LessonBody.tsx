import { inline, type Block } from "@/lib/lesson";
import QuizSet from "./QuizSet";
import VocabCards from "./VocabCards";

function Rich({ text }: { text: string }) {
  return (
    <>
      {inline(text).map((p, i) =>
        p.b ? <strong key={i}>{p.t}</strong> : p.i ? <em key={i}>{p.t}</em> : <span key={i}>{p.t}</span>,
      )}
    </>
  );
}

/** Renders a post written in the An English lesson format. */
export default function LessonBody({ blocks, dropCap = false }: { blocks: Block[]; dropCap?: boolean }) {
  let firstP = true;
  return (
    <div className="prose-article">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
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
              <aside key={i} className="my-7 flex gap-3 rounded-2xl border-2 border-ink bg-butter-100 p-5 text-[16px] leading-7">
                <span className="font-hand text-2xl leading-none text-tang-600" aria-hidden="true">!</span>
                <p><Rich text={b.text} /></p>
              </aside>
            );
          case "vocab":
            return <VocabCards key={i} items={b.items} />;
          case "quiz":
            return <QuizSet key={i} items={b.items} />;
          default: {
            const cap = dropCap && firstP;
            firstP = false;
            return (
              <p
                key={i}
                className={`whitespace-pre-line ${cap ? "first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-[68px] first-letter:leading-[0.8] first-letter:font-semibold first-letter:text-brand-600" : ""}`}
              >
                <Rich text={b.text} />
              </p>
            );
          }
        }
      })}
    </div>
  );
}
