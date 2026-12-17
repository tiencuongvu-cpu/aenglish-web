/** A writing task as the candidate sees it: the question, any Cambridge notes, then the chart, table, diagram or maps. */
import TaskVisual from "@/components/writing/TaskVisual";
import { task1Drawing } from "@/lib/course/task1-visuals";
import type { CourseUnit } from "@/lib/course/types";
import { WritingExtras } from "./CambridgeSpeaking";

type Task = CourseUnit["writing"]["tasks"][number];

export default function TaskBody({ code, index, t }: { code: string; index: number; t: Task }) {
  const drawn = task1Drawing(code, index, t);
  const prompt = drawn?.prompt ?? t.prompt;
  return (
    <>
      {prompt.split(/\n\s*\n/).map((x, k) => (
        <p key={k} className="bk-exam-prompt">{x}</p>
      ))}
      <WritingExtras t={t} />
      {drawn ? (
        <div className="cb-visuals bk-avoid">
          {drawn.visuals.map((v, k) => (
            <div key={k} className="cb-visual">
              <TaskVisual visual={v} />
            </div>
          ))}
        </div>
      ) : (
        t.table && (
          <table className="bk-key bk-key-tight cb-data">
            <caption>{t.table.caption}</caption>
            <thead>
              <tr>
                {t.table.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.table.rows.map((r) => (
                <tr key={r[0]}>{r.map((c, j) => (j ? <td key={j}>{c}</td> : <th key={j}>{c}</th>))}</tr>
              ))}
            </tbody>
          </table>
        )
      )}
    </>
  );
}
