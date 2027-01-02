/**
 * "Academic IELTS Writing & Speaking: Teacher's notes" (teachers and the admin only).
 * One 90-minute lesson per chapter, three lessons on developing and linking ideas, and where each chapter is taught
 * in the three Academic IELTS courses. Printed by scripts/course-book/build-books-weasy.py (vol "teachers").
 */
import PrintContents from "@/components/coursebook/PrintContents";
import { LogoMark } from "@/components/Logo";
import { bookParts, type Chapter } from "@/lib/book/build";
import { COURSE_UNITS } from "@/lib/course/units";
import { TYPE_LABEL } from "@/lib/writing/types";
import { SecTitle } from "./parts";
import { LessonPlan } from "./Workshop";

const COURSE = { I5: "Band 5–7", I7: "Band 7–8", I8: "Band 8+" } as const;
const MATCH: Record<string, RegExp> = {
  line: /Line graph/,
  bar: /· Bar chart$/,
  pie: /Pie/,
  table: /· Table$/,
  mixed: /Mixed|and table|Table and/,
  process: /process/i,
  map: /map/i,
  opinion: /· Opinion$/,
  discussion: /Discuss/,
  advantages: /dvantages/,
  problem: /Problem|Causes/,
  "two-part": /Two-part|Positive or negative/,
};

/** Course units that teach this chapter's question type, e.g. "Band 5–7: I5-03, I5-09". */
function inCourses(type: string): string[] {
  const re = MATCH[type];
  if (!re) return [];
  const out: string[] = [];
  for (const lv of ["I5", "I7", "I8"] as const) {
    const codes = COURSE_UNITS.filter((u) => u.level === lv && u.writing?.tasks?.some((t: { label: string }) => re.test(t.label))).map((u) => u.code);
    if (codes.length) out.push(`${COURSE[lv]}: ${codes.join(", ")}`);
  }
  return out;
}

const DEVELOP_LESSON = (focus: string, task: string) => [
  ["0–10", "Diagnose", `Students read the weak ${focus} in 'Developing and linking ideas' and list everything an examiner would mark down. Collect answers on the board.`],
  ["10–25", "Compare", "Students read the strong version and match each change to a criterion. Draw the move-by-move method on the board."],
  ["25–45", "Practise", "Students do the Practice exercises in pairs. Check with the key; ask two pairs to read their best answer aloud."],
  ["45–75", "Apply", `Students rewrite one of their own ${task} using the method, then swap with a partner who underlines each move and each linking device.`],
  ["75–90", "Reflect", "Each student writes down two linking habits to stop (from 'Linking mistakes that cost marks') and one move to add every time."],
];

function DevelopPlan({ title, focus, task }: { title: string; focus: string; task: string }) {
  return (
    <div className="bk-avoid tn-lesson">
      <p className="tn-h">{title}</p>
      <table className="bk-key bk-key-tight ws-plan">
        <tbody>
          {DEVELOP_LESSON(focus, task).map(([t, s, w]) => (
            <tr key={t}>
              <th>{t}</th>
              <td>
                <strong>{s}</strong>
              </td>
              <td>{w}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function TeacherNotes() {
  const chapters = bookParts("complete").flatMap((p) => p.chapters);
  const taught = chapters.filter((c): c is Extract<Chapter, { groups: unknown }> => "groups" in c);
  return (
    <div className="bk tn">
      <section className="bk-front tn-cover">
        <LogoMark size={40} />
        <p className="bk-cover-kicker">For teachers and the school admin only</p>
        <h1>Academic IELTS Writing &amp; Speaking</h1>
        <p className="tn-sub">Teacher&apos;s notes: a 90-minute lesson for every chapter</p>
      </section>
      <PrintContents
        rows={[
          { id: "intro", label: "How to use these notes" },
          ...taught.map((c) => ({ id: `tn-${c.anchor}`, code: String(c.no), label: c.title })),
          { id: "tn-develop", label: "Developing and linking ideas: three lessons" },
        ]}
      />
      <section className="bk-chapter bk-newpage" id="intro" data-toc="How to use these notes">
        <SecTitle icon="i">How to use these notes</SecTitle>
        <ul className="bk-bullets">
          <li>Each chapter of the book ends with a Chapter workshop: Band 6, 7 and 8 answers to the chapter&apos;s worked question, typical mistakes, a planning frame, a sentence bank and a &apos;Your turn&apos; question. The lessons below use the workshop step by step.</li>
          <li>Students should read the chapter opener and the Band 9 model before class. Set them as Before class work from the class page.</li>
          <li>The &apos;Developing and linking ideas&apos; sections (Task 1, Task 2, Speaking) need one lesson each, early in the course: the three plans are at the end.</li>
          <li>Each plan shows where the question type is taught in the three Academic IELTS courses, so you can use the chapter in the same week as the course unit.</li>
          <li>Answer keys for the mistakes and practice exercises are printed in the book itself, so students can check their own work.</li>
        </ul>
      </section>
      {taught.map((c) => {
        const kind = c.kind === "w-type" ? c.type : c.kind;
        const label = c.kind === "w-type" ? `Writing Task ${c.task} · ${TYPE_LABEL[c.type]}` : c.kind === "p1" ? "Speaking · Part 1" : "Speaking · Parts 2 and 3";
        const where = c.kind === "w-type" ? inCourses(c.type) : [];
        return (
          <section key={c.anchor} id={`tn-${c.anchor}`} data-toc={`Chapter ${c.no}: ${c.title}`} className="bk-avoid tn-lesson">
            <p className="tn-h">
              Chapter {c.no} · {c.title}
              <span>{label}</span>
            </p>
            {where.length > 0 && <p className="tn-where">In the courses: {where.join(" · ")}</p>}
            <LessonPlan kind={kind} />
          </section>
        );
      })}
      <section className="bk-chapter bk-newpage" id="tn-develop" data-toc="Developing and linking ideas: three lessons">
        <SecTitle icon="⇄">Developing and linking ideas: three lessons</SecTitle>
        <DevelopPlan title="Writing Task 2" focus="paragraph" task="body paragraphs" />
        <DevelopPlan title="Writing Task 1" focus="paragraph" task="Task 1 body paragraphs" />
        <DevelopPlan title="Speaking" focus="answer" task="Part 1 and Part 3 answers (recorded)" />
      </section>
    </div>
  );
}
