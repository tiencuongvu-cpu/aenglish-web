/**
 * "Develop and link": one move from the Writing & Speaking book's "Developing and linking ideas" per unit,
 * so that across a course students meet every move (Vu, 17 Dec 2026). Shown under the plan of every Academic IELTS
 * writing task and after Part 3 in IELTS speaking, in the course units (web and print).
 */
import { Panel } from "@/components/book/parts";
import { volChapterHref, volChapters } from "@/lib/book/web";
import { DEVELOP } from "@/lib/book/workshop/develop";

const guideHref = (which: "task1" | "task2" | "speaking") => {
  const v = which === "speaking" ? "speaking" : "writing";
  const kind = which === "task1" ? "t1-guide" : which === "task2" ? "t2-guide" : "s-marked";
  const c = volChapters(v).find((x) => x.c.kind === kind)?.c;
  return c ? volChapterHref(v, c.no) : "/books";
};

export function DevelopFocus({ which, n }: { which: "task1" | "task2" | "speaking"; n: number }) {
  const g = DEVELOP[which];
  const e = g.extend[n % g.extend.length];
  const l = g.linking[n % g.linking.length];
  const o = g.overuse[n % g.overuse.length];
  const m = g.method;
  return (
    <Panel tone="think" title={which === "speaking" ? "Extend your answers" : "Develop and link"} sub="This unit's focus" className="bk-avoid cb-develop">
      <p className="cb-develop-method">
        <strong>{which === "speaking" ? "Every answer:" : "Every paragraph:"}</strong> {m.map((x) => x.move).join(" → ")}
      </p>
      <ul className="bk-list-tight">
        <li>
          <strong>{e.how}:</strong> {e.phrases.join(" · ")}. <em>{e.example}</em>
        </li>
        <li>
          <strong>{l.tool}:</strong> {l.what} <em>{l.example}</em>
        </li>
        <li>
          <strong>Avoid:</strong> <span className="ws-wrong">{o.wrong}</span> → <span className="ws-right">{o.right}</span> ({o.why})
        </li>
      </ul>
      <p className="cb-develop-more">
        Full guide with exercises: <a href={guideHref(which)}>Developing and linking ideas</a> in Academic IELTS {which === "speaking" ? "Speaking" : "Writing"}.
      </p>
    </Panel>
  );
}
