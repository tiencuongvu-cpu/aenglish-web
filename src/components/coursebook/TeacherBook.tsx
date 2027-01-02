/**
 * The teacher's book of a course (print only, BOOK_PRINT=1 → private/downloads, teachers only):
 * how to use the course, then the teacher's guide of every unit (lib/course/teacher) and the keys of the
 * reviews and the final test. The same guide is on the site at /course/<level>/<code>/teacher.
 */
import { Fragment } from "react";
import { Panel, pageName } from "@/components/book/parts";
import { courseOfLevel } from "@/lib/course/catalogue";
import { lastUnitOf, planOf, unitCountOf } from "@/lib/course/framework";
import { SHEET_NAME } from "@/lib/course/practice";
import { checkGuide, unitGuide } from "@/lib/course/teacher";
import { courseSessions, stageForms, SCALE } from "@/lib/course/assessment";
import { TARGET } from "@/lib/course/descriptors";
import { SessionExtras, SessionFormView, StageFormView } from "@/components/course/AssessmentForm";
import type { CourseCheck, CourseUnit } from "@/lib/course/types";
import { Cover, unitRows } from "./CourseBook";
import PrintContents from "./PrintContents";
import { isExamLevel } from "@/lib/course/numbering";
import { unitLabel } from "@/lib/course/types";

export default function TeacherBook({ level, units, checks }: { level: string; units: CourseUnit[]; checks: CourseCheck[] }) {
  const course = courseOfLevel(level)!;
  const ielts = level.startsWith("I");
  const exam = isExamLevel(level);
  const plan = planOf(level)!;
  const sessions = courseSessions(level);
  const stages = stageForms(level);
  const t = TARGET[level as keyof typeof TARGET];
  const byNo = (n: number) => checks.filter((c) => (n === 6 ? c.code.endsWith("R1") : n === lastUnitOf(level) ? c.code.endsWith("R2") : false));
  return (
    <div className="bk">
      <Cover level={level} teacher />
      <PrintContents
        rows={[{ id: "intro", label: "How to use this teacher's book" }, ...unitRows(level, units.filter((u) => unitGuide(u)), checks, "tg")]}
        note="Tap a line to go to its page. In the app or a PDF reader, open the contents or bookmarks list to jump to any part of a unit."
      />
      <section className="bk-chapter bk-newpage" style={{ page: pageName("intro") }}>
        <h2 className="bk-ch-title bk-ch-title-plain" id="intro">How to use this teacher&apos;s book</h2>
        <p>
          {course.name}: {plan.aim} The course has {ielts || exam ? "a Starter unit in week 1, then 12 units" : `${unitCountOf(level)} units`}, two reviews and a final test{exam ? ", plus 20 full mock exams (1 to 6 in weeks 8, 10, 12, 14, 15 and 16, 7 to 20 for extra practice)" : ""}, {exam ? `one unit a week with two classes of ${course.classMinutes} minutes` : ielts ? "one unit a week with two classes of 120 minutes" : `one unit every two weeks with two classes a week of ${course.classMinutes} minutes`}. Every unit has the same parts, so students always know where they are.
        </p>
        <Panel tone="plan" title="For each unit">
          <ul className="bk-bullets">
            <li><b>Before class:</b> set {SHEET_NAME.prep} on your class page two or three days before the first class (goals, key words, grammar, the reading text and a self-marking word check). You see who has done it.</li>
            <li><b>In class:</b> follow the stages of each class with their timing; the answer keys are next to the stage that uses them.</li>
            <li><b>Homework:</b> set the whole course homework once from your class page; students see each day on their dashboard and their scores come back to you.</li>
            <li><b>More practice:</b> {SHEET_NAME.extra} gives every unit dozens more self-marking questions, for students who need more or finish early.</li>
            <li><b>Marking:</b> writing is handed in online, marked with AI help and then by you; speaking is assessed in class with the criteria in each unit.</li>
          </ul>
        </Panel>
        <Panel tone="exam" title="How students are assessed">
          <ul className="bk-bullets">
            <li><b>The standard:</b> {exam ? `the Hà Nội Grade 10 entrance paper in English: 40 multiple-choice questions in 60 minutes, 0.25 points each; the lower secondary programme (CEFR ${t.cefr}) for writing and speaking in class.` : ielts ? `the public Academic IELTS band descriptors (Writing Task 1 and 2, Speaking) and band scores for Reading and Listening; the band counted as "met" rises through the course to ${t.bandLabel}.` : t.exam ? `the CEFR ${t.cefr} can-do statements, and the Cambridge ${t.exam} assessment scales for writing and speaking.` : `the CEFR ${t.cefr} can-do statements for each skill.`} Entry: {t.entry}. Exit: {t.exit}.</li>
            <li><b>Every class</b> has a session form: 3 to 6 criteria, each with what &quot;developing&quot;, &quot;met&quot; and &quot;above&quot; look like and the evidence to look at, and a 2-minute exit check.</li>
            <li><b>Every unit</b> ends with a unit form (all skills, the unit goals, study habits, next step). <b>Review 1</b> is the mid-course assessment, <b>Review 2</b> the second, and the <b>final test</b> gives the {exam ? "exam score out of 10 and the score in each question type; the mock exams track the score week by week" : ielts ? "band for each skill" : "level reached"}.</li>
            <li><b>The scale</b> is the same everywhere: {SCALE.map((x) => `${x.score} ${x.label}`).join(", ")}. Score what you saw today, not what the student usually does.</li>
          </ul>
        </Panel>
        <Panel tone="info" title="On the site">
          <p>Each unit&apos;s guide is also on aenglish.online for teachers, next to the student unit, its {SHEET_NAME.prep} and {SHEET_NAME.extra} pages.</p>
        </Panel>
      </section>
      {units.map((u) => {
        const g = unitGuide(u);
        if (!g) return null;
        const a = `tg${u.code.toLowerCase()}`;
        return (
          <Fragment key={u.code}>
            <section className="bk-unit tg-unit" style={{ page: pageName(a) }}>
              <header className="bk-unit-head" id={a}>
                <div className="bk-unit-kicker">
                  <span className="bk-code">{u.code}</span>
                  <span>{g.weeks.length > 1 ? `Weeks ${g.weeks[0]}–${g.weeks[g.weeks.length - 1]}` : `Week ${g.weeks[0]}`}</span>
                  <span className="bk-topic">{u.theme}</span>
                </div>
                <h4 className="bk-unit-title" data-toc={`${unitLabel(u.no)}: ${u.title}`}>{unitLabel(u.no)}: {u.title}</h4>
              </header>
              <table className="tg-table">
                <tbody>
                  {g.overview.map(([k, v]) => (
                    <tr key={k}><th>{k}</th><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
              <Panel tone="learn" title="By the end, students can">
                <ul className="bk-bullets">{g.goals.map((x) => <li key={x}>{x}</li>)}</ul>
              </Panel>
              <Panel tone="info" title="Before the first class">
                <ul className="bk-bullets">{g.before.map((x) => <li key={x}>{x}</li>)}</ul>
              </Panel>
              {g.classes.map((c, ci) => {
                const ses = sessions.filter((x) => x.code === u.code)[ci];
                return (
                <div key={c.title} className="tg-class">
                  <p className="tg-class-h" data-toc={c.title.replace(/^./, (x) => x.toUpperCase())}>{c.title.replace(/^./, (x) => x.toUpperCase())} <span>{ses ? `Week ${ses.week}, ${ses.dayName} · ` : ""}{c.minutes} min</span></p>
                  {ses ? <SessionExtras s={ses} print /> : <p className="tg-aims"><b>Aims:</b> {c.aims.join("; ")}.</p>}
                  <table className="tg-stages">
                    <tbody>
                      {c.stages.map((s, i) => (
                        <tr key={s.name}>
                          <th>{i + 1}. {s.name}<span>{s.minutes} min</span></th>
                          <td>
                            <ul>{s.steps.map((x, k) => <li key={k}>{x}</li>)}</ul>
                            {s.keys?.map((k) => (
                              <p key={k.title} className="tg-key"><b>Key · {k.title}:</b> {k.answers.join(" · ")}</p>
                            ))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="tg-diff"><b>Help weaker students:</b> {c.support} <b>Stretch:</b> {c.stretch}</p>
                  {ses?.form && <SessionFormView f={ses.form} print />}
                </div>
                );
              })}
              <Panel tone="plan" title="Homework to set">
                <ul className="bk-bullets">{g.homework.map((h) => <li key={h.day}><b>{h.day}</b> ({h.minutes} min): {h.tasks.join("; ")}</li>)}</ul>
                <p>{g.extra}</p>
              </Panel>
              {g.watch.length > 0 && (
                <Panel tone="trap" title="Watch for">
                  <ul className="bk-bullets">{g.watch.map((w) => <li key={w.wrong}>✗ {w.wrong} → ✓ {w.right} <i>({w.why})</i></li>)}</ul>
                </Panel>
              )}
              {g.vn.length > 0 && (
                <Panel tone="info" title="Ghi chú cho học viên Việt Nam">
                  <ul className="bk-bullets" lang="vi">{g.vn.map((x) => <li key={x}>{x}</li>)}</ul>
                </Panel>
              )}
              <Panel tone="exam" title="Marking">
                <ul className="bk-bullets">{g.marking.map((x) => <li key={x}>{x}</li>)}</ul>
              </Panel>
              {(() => {
                const f = stages.find((x) => x.id === `${u.code}-unit`);
                return f ? <StageFormView f={f} print /> : null;
              })()}
            </section>
            {byNo(u.no).map((c) => <CheckGuide key={c.code} c={c} />)}
          </Fragment>
        );
      })}
      {checks.filter((c) => c.kind === "test" || c.kind === "mock").map((c) => <CheckGuide key={c.code} c={c} />)}
    </div>
  );
}

function CheckGuide({ c }: { c: CourseCheck }) {
  const g = checkGuide(c);
  const a = `tg${c.code.toLowerCase()}`;
  return (
    <section className="bk-unit tg-unit" style={{ page: pageName(a) }}>
      <header className="bk-unit-head" id={a}>
        <div className="bk-unit-kicker">
          <span className="bk-code">{c.code}</span>
          <span className="bk-topic">{c.covers}</span>
        </div>
        <h4 className="bk-unit-title" data-toc={c.title}>{c.title}</h4>
      </header>
      <p>{g.intro}</p>
      <Panel tone="plan" title="How to run it">
        <ul className="bk-bullets">
          {isExamLevel(c.level) && c.kind !== "review" ? (
            <li>The full 40-question paper in 60 minutes, in one sitting, as in the real exam. Online, the clock starts with the paper and the score comes back to you; on paper, collect the answer sheets on time. Then go through the explanations below, question type by question type.</li>
          ) : (
            <li>{c.kind === "test" ? "Reading, grammar and vocabulary in the first test class; writing (timed) and speaking in the second." : "Reading and language in the first review class; speaking in pairs and a timed writing task in the second."}</li>
          )}
          <li>Students do the marked parts online, so scores come back to you; use the keys below for paper copies.</li>
          {(g.writing.target || g.speaking.length > 0) && <li>{g.writing.target ? `Writing: ${g.writing.target}. ` : ""}{g.speaking.length ? `Speaking: ${g.speaking.slice(0, 2).join(" ")}` : ""}</li>}
        </ul>
      </Panel>
      <Panel tone="exam" title="Answer key">
        {g.keys.map((k) => (
          <p key={k.title} className="tg-key"><b>{k.title}:</b> {k.answers.join(" · ")}</p>
        ))}
      </Panel>
      {(() => {
        const f = stageForms(c.level).find((x) => x.id === c.code);
        return f ? <StageFormView f={f} print /> : null;
      })()}
    </section>
  );
}
