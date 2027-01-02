/**
 * The homework book of a course (Core English A1–C2, Academic IELTS Band 5–7, 7–8, 8+): every homework day of
 * the course schedule, in order, with the exercises for that day, space to write and the answer key at the back.
 *
 * It is built from the same schedule (schedule() in lib/course/catalogue) and the same unit data as the online
 * units and the course book, so the paper homework, the online homework plan and the book always match.
 * Online stays the main way: there the exercises mark themselves and are handed in automatically.
 */
import { Fragment } from "react";
import { pageName, Panel, StudyPanel } from "@/components/book/parts";
import { courseOfLevel, schedule, type Day, type Week } from "@/lib/course/catalogue";
import { planOf } from "@/lib/course/framework";
import { type Part, UNIT_DAY_PARTS } from "@/lib/course/homework-parts";
import { isCambridge, type CourseCheck, type CourseUnit, type Exercise } from "@/lib/course/types";
import { CollabTask, LongTurnCard } from "./CambridgeSpeaking";
import { Back, Cover, COURSE_BOOK } from "./CourseBook";
import PrintContents from "./PrintContents";
import { ExerciseBlock, numberedThrough, startsOf } from "./Exercise";
import { isExamLevel } from "@/lib/course/numbering";
import TaskBody from "./TaskBody";
import { VnNote, VocabList } from "./Unit";
import { unitLabel } from "@/lib/course/types";

const PARA = "ABCDEFGHIJ";
const DAY_NAME = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Lines({ n }: { n: number }) {
  return (
    <div className="wb-lines" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="cb-write" />
      ))}
    </div>
  );
}

/** Writing lines for a task, from its word target ("at least 250 words" -> about 22 lines). */
const linesFor = (target: string) => {
  const n = Number(target.match(/\d+/)?.[0] ?? 150);
  return Math.max(10, Math.min(24, Math.round(n / 11)));
};

function Exercises({ list, prefix, through }: { list: Exercise[]; prefix: string; through?: boolean }) {
  const starts = startsOf(list);
  return (
    <>
      {list.map((ex, i) => (
        <ExerciseBlock key={i} ex={ex} id={`${prefix}-${i}`} start={through ? starts[i] : undefined} />
      ))}
    </>
  );
}

function DayHead({ week, d, online }: { week: number; d: Day; online?: string }) {
  return (
    <div className="wb-day bk-avoid">
      <p className="wb-day-head" data-toc={`Week ${week}, Day ${d.day}: ${d.title}`}>
        <span className="wb-tick" aria-hidden="true" />
        <span className="wb-day-when">
          Week {week} · Day {d.day} ({DAY_NAME[d.day - 1]})
        </span>
        <span className="wb-day-title">{d.title}</span>
        <span className="wb-day-min">{d.minutes} min</span>
      </p>
      <ul className="wb-day-tasks">
        {d.tasks.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {online && <p className="wb-day-online">{online}</p>}
    </div>
  );
}

/** The line under a mock exam day (Grade 10 Entrance English). */
const mockLine = (code: string) =>
  `Online: ${code} on aenglish.online has the 60-minute clock and marks the paper, with an explanation for every answer. On paper: Mock exam ${code.slice(-1)} is in the course book, with the answers and explanations after it.`;

/** The line under a day: what the online unit does for it, if anything. */
function onlineLine(code: string, parts: Part[]) {
  if (parts.includes("writing")) return "Online: hand in your writing on the unit page; the AI marks it, then your teacher checks it.";
  const marked: Part[] = ["vocab", "reading", "grammar", "pron", "listening", "review"];
  if (parts.some((p) => marked.includes(p)))
    return `Online: unit ${code} on aenglish.online marks these exercises and hands your score in. On paper: do them here, then check with the key at the back.`;
  return undefined;
}

function UnitPart({ part, u, vn }: { part: Part; u: CourseUnit; vn: boolean }) {
  const a = u.code.toLowerCase();
  switch (part) {
    case "words":
      return (
        <>
          <VocabList u={u} vn={vn} />
          {vn && <VnNote text={u.vocab.vn} />}
        </>
      );
    case "vocab":
      return <Exercises list={u.vocab.practice} prefix={`hw-${a}-v`} />;
    case "reading":
      return (
        <>
          <article className="cb-article">
            <p className="cb-article-title">{u.reading.title}</p>
            <p className="cb-article-lead">{u.reading.lead}</p>
            <div className="bk-model">
              {u.reading.paras.map((p, i) => (
                <div key={i} className="bk-model-row">
                  <span className="bk-model-role cb-para">{PARA[i]}</span>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </article>
          <Exercises list={u.reading.tasks} prefix={`hw-${a}-r`} through={numberedThrough(u.level)} />
        </>
      );
    case "grammar":
      return (
        <>
          <Panel tone="grammar" title={u.grammar.title} className="bk-avoid">
            <table className="bk-key bk-key-tight">
              <tbody>
                {u.grammar.rules.map(([form, ex, use]) => (
                  <tr key={form + ex}>
                    <th>{form}</th>
                    <td>
                      <i>{ex}</i>
                      <br />
                      {use}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
          <Exercises list={u.grammar.practice} prefix={`hw-${a}-g`} />
        </>
      );
    case "sentences":
      return (
        <div className="cb-ex">
          <p className="cb-ex-title">Your sentences</p>
          <p className="cb-ex-instr">Write 5 true sentences about yourself with this unit&apos;s grammar ({u.grammar.title}).</p>
          <ol className="cb-items">
            {[1, 2, 3, 4, 5].map((n) => (
              <li key={n}>
                <span className="cb-n">{n}</span>
                <span className="cb-grow">
                  <span className="cb-write" />
                </span>
              </li>
            ))}
          </ol>
        </div>
      );
    case "pron":
      return (
        <>
          <Panel tone="info" title={u.pron.title} className="bk-avoid">
            <p className="bk-mini-h">Say these aloud, then record yourself once</p>
            <ul className="bk-learn">
              {u.pron.drill.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Panel>
          <Exercises list={u.pron.practice} prefix={`hw-${a}-p`} />
        </>
      );
    case "listening":
      return (
        <>
          <Panel tone="info" title={u.listening.title}>
            <p>{u.listening.context}</p>
            <p className="cb-audio">
              <span className="cb-audio-icon" aria-hidden="true">
                ♪
              </span>
              Audio {u.code} plays on the unit page on aenglish.online. The audio script is at the back of this book.
            </p>
          </Panel>
          <Exercises list={u.listening.tasks} prefix={`hw-${a}-l`} through={numberedThrough(u.level)} />
        </>
      );
    case "card":
      return (
        <>
          {isCambridge(u.speaking) ? (
            u.speaking.longTurn ? <LongTurnCard s={u.speaking} /> : <CollabTask s={u.speaking} />
          ) : (
          <div className="bk-cue">
            <p className="bk-cue-head">{isExamLevel(u.level) ? "One-minute talk" : "PART 2 · Candidate task card"}</p>
            <p className="bk-cue-main">{u.speaking.card.cue}</p>
            <p className="bk-cue-say">You should say:</p>
            <ul>
              {u.speaking.card.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="bk-cue-main bk-cue-explain">{u.speaking.card.explain}</p>
            <p className="bk-cue-foot">{isExamLevel(u.level) ? "Talk for about one minute." : "Talk for one to two minutes."} You have one minute to think and make notes.</p>
          </div>
          )}
          <div className="cb-ex bk-avoid">
            <p className="cb-ex-title">{isCambridge(u.speaking) ? (u.speaking.longTurn ? "Your notes for the long turn" : "Your notes: what you like and why") : "Your 1-minute notes"}</p>
            <Lines n={4} />
            <p className="cb-ex-title">3 phrases from the model answer to use next time</p>
            <Lines n={3} />
          </div>
        </>
      );
    case "writing":
      return (
        <>
          {u.writing.tasks.map((t, ti) => (
            <div key={t.label} className="cb-writing">
              <div className="bk-exam">
                <p className="bk-exam-head">
                  <span>{t.label.toUpperCase()}</span>
                  <span>{t.target}</span>
                </p>
                <TaskBody code={u.code} index={ti} t={t} />
              </div>
              <p className="wb-note">Plan it with the plan in the course book, then write. Hand it in online to get it marked; the model answer is in the course book.</p>
              <Lines n={linesFor(t.target)} />
            </div>
          ))}
        </>
      );
    case "study":
      return <StudyPanel study={u.study} title="Language to remember from this unit" />;
    case "review":
      return (
        <>
          <Exercises list={u.review} prefix={`hw-${a}-x`} through={isExamLevel(u.level)} />
          <div className="bk-box bk-box-mint bk-avoid">
            <p className="bk-box-title">Can you do it? Tick what you can do now.</p>
            <ul className="cb-ticks">
              {u.goals.map((g) => (
                <li key={g}>I can {g}.</li>
              ))}
            </ul>
          </div>
          {vn && <VnNote text={u.vnTip} />}
        </>
      );
  }
}

function UnitHomework({ weeks, u, vn }: { weeks: Week[]; u: CourseUnit; vn: boolean }) {
  const a = `hw${u.code.toLowerCase()}`;
  const span = weeks.length > 1 ? `Weeks ${weeks[0].no}–${weeks[weeks.length - 1].no}` : `Week ${weeks[0].no}`;
  return (
    <section className="bk-unit" style={{ page: pageName(a) }}>
      <header className="bk-unit-head" id={a}>
        <div className="bk-unit-kicker">
          <span className="bk-code">{u.code}</span>
          <span>{span}</span>
          <span className="bk-topic">{u.theme}</span>
        </div>
        <h4 className="bk-unit-title" data-toc={`${unitLabel(u.no)}: ${u.title}`}>
          {unitLabel(u.no)}: {u.title}
        </h4>
      </header>
      {weeks.map((w) =>
        w.days
          .filter((d) => d.kind === "homework")
          .map((d) => (
            <Fragment key={`${w.no}-${d.day}`}>
              <DayHead week={w.no} d={d} online={d.code ? mockLine(d.code) : onlineLine(u.code, UNIT_DAY_PARTS[d.title] ?? [])} />
              {(UNIT_DAY_PARTS[d.title] ?? []).map((p) => (
                <UnitPart key={p} part={p} u={u} vn={vn} />
              ))}
            </Fragment>
          )),
      )}
    </section>
  );
}

function CheckHomework({ w, c }: { w: Week; c?: CourseCheck }) {
  const a = `hw${(w.code ?? `w${w.no}`).toLowerCase()}`;
  return (
    <section className="bk-unit" style={{ page: pageName(a) }}>
      <header className="bk-unit-head" id={a}>
        <div className="bk-unit-kicker">
          <span className="bk-code">{w.code}</span>
          <span>Week {w.no}</span>
        </div>
        <h4 className="bk-unit-title" data-toc={w.title}>{w.title}</h4>
      </header>
      {w.kind === "test" && (
        <Panel tone="info" title="Test week">
          <p>The test itself is done in class and online{isExamLevel(w.code ?? "") ? " (it is also in the course book, after Review 2)" : ""}, so it is not in this book. Your homework this week is below.</p>
        </Panel>
      )}
      {w.days
        .filter((d) => d.kind === "homework")
        .map((d) => (
          <Fragment key={d.day}>
            <DayHead
              week={w.no}
              d={d}
              online={
                d.code
                  ? mockLine(d.code)
                  : c && d.title === "Review online"
                  ? `Online: ${w.code} on aenglish.online marks these exercises and hands your score in. On paper: do them here, then check with the key at the back.`
                  : undefined
              }
            />
            {c && /^Review online$/.test(d.title) && (
              <>
                {c.reading && (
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
                )}
                <Exercises list={c.reading?.tasks ?? []} prefix={`${a}-r`} />
                <Exercises list={c.exercises} prefix={`${a}-x`} through={isExamLevel(c.level)} />
              </>
            )}
            {/^(Fix your writing|Rewrite)$/.test(d.title) && (
              <div className="cb-ex">
                <p className="cb-ex-title">Your rewrite</p>
                <Lines n={14} />
              </div>
            )}
            {d.title === "Self-check" && (
              <div className="cb-ex bk-avoid">
                <table className="bk-key wb-self">
                  <thead>
                    <tr>
                      <th>Skill</th>
                      <th>What I can do now</th>
                      <th>What I will practise next</th>
                    </tr>
                  </thead>
                  <tbody>
                    {["Reading", "Listening", "Writing", "Speaking", "Grammar and vocabulary"].map((s) => (
                      <tr key={s}>
                        <th>{s}</th>
                        <td />
                        <td />
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Fragment>
        ))}
    </section>
  );
}

function PlanTable({ weeks }: { weeks: Week[] }) {
  return (
    <section className="bk-chapter bk-newpage" style={{ page: pageName("plan") }}>
      <h2 className="bk-ch-title bk-ch-title-plain" id="plan">
        Your homework plan
      </h2>
      <p>
        Every week of the course, with its homework days. Day 1 is the first class of the week. Tick a day when it is done; your teacher sees the same plan online
        with dates, and each week&apos;s homework is due at 9 pm on its last homework day.
      </p>
      <table className="cb-maptable wb-plan">
        <thead>
          <tr>
            <th>Week</th>
            <th>Unit</th>
            <th>Homework days</th>
            <th>Min</th>
            <th>Done</th>
          </tr>
        </thead>
        <tbody>
          {weeks.map((w) => {
            const hw = w.days.filter((d) => d.kind === "homework");
            return (
              <tr key={w.no}>
                <th>
                  <span className="cb-map-no">{w.no}</span>
                </th>
                <td>
                  <b>{w.code ? <a href={`#hw${w.code.toLowerCase()}`}>{w.title}</a> : w.title}</b>
                  {w.code && <span className="cb-map-theme">{w.code}</span>}
                </td>
                <td>
                  {hw.map((d) => (
                    <span key={d.day} className="wb-plan-day">
                      Day {d.day}: {d.title}
                    </span>
                  ))}
                </td>
                <td>{hw.reduce((n, d) => n + d.minutes, 0)}</td>
                <td>
                  <span className="wb-tick" aria-hidden="true" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

function HowToUseHomework({ ielts, exam = false }: { ielts: boolean; exam?: boolean }) {
  return (
    <section className="bk-chapter bk-newpage" style={{ page: pageName("intro") }}>
      <h2 className="bk-ch-title bk-ch-title-plain" id="intro">
        How to use this homework book
      </h2>
      <p>
        This book has all the homework of the course, day by day, in the same order as the course schedule. {ielts || exam ? "One unit takes one week" : "One unit takes two weeks"}:
        classes are on Day 1 and Day 4, and the other days are homework. Each day says what to do, how long it takes and which exercises to do.
      </p>
      <Panel tone="info" title="Online first, paper when you need it">
        <ul className="bk-bullets">
          <li>Your teacher sets the course homework on aenglish.online, with the date of every day. Your dashboard shows today&apos;s homework.</li>
          <li>Online, every exercise marks itself, and your score is handed in to your teacher automatically when you press Check.</li>
          <li>Use this book when you want to work on paper, or with no internet. Check your answers with the key at the back, then do the exercises online too, so your teacher sees your score.</li>
          <li>Writing is handed in online: the AI marks it, then your teacher checks it. Model answers and plans are in the course book.</li>
        </ul>
      </Panel>
      <Panel tone="try" title="Every day">
        <ul className="cb-ticks">
          <li>Do the day&apos;s homework on the day: little and often works best.</li>
          <li>Tick the day in this book and in your homework plan.</li>
          <li>Look again at every wrong answer and find out why it was wrong.</li>
        </ul>
      </Panel>
    </section>
  );
}

export default function Workbook({ level, units, checks, vn = true }: { level: string; units: CourseUnit[]; checks: CourseCheck[]; vn?: boolean }) {
  const course = courseOfLevel(level)!;
  const weeks = schedule(course);
  const ielts = level.startsWith("I");
  const exam = isExamLevel(level);
  const byCode = new Map<string, Week[]>();
  for (const w of weeks) if (w.code) byCode.set(w.code, [...(byCode.get(w.code) ?? []), w]);
  const reviews = checks.filter((c) => c.kind === "review");
  return (
    <div className="bk">
      <Cover level={level} homework />
      <section className="bk-front bk-titlepage">
        <div>
          <p className="bk-eyebrow">{exam ? "Aenglish Exam English" : ielts ? "Aenglish Academic IELTS" : "Aenglish Core English"}</p>
          <p className="bk-tp-title">{exam ? "Grade 10 Entrance English" : ielts ? `Academic IELTS ${planOf(level)!.name}` : `Core English ${level}`}</p>
          <p className="bk-tp-sub">Homework book · goes with the course book and the online course</p>
          <p className="bk-tp-author">{COURSE_BOOK.author}</p>
        </div>
        <div className="bk-imprint">
          <p className="bk-tp-ed">{COURSE_BOOK.edition}</p>
          <p>
            © 2026 Aenglish (aenglish.online). For Aenglish students and teachers. All texts, exercises and recordings are original and were written for Aenglish.
          </p>
          <p>IELTS is a registered trademark of the University of Cambridge, the British Council and IDP Education Australia. This book is independent and not endorsed by them.</p>
        </div>
      </section>
      <PrintContents
        rows={[
          { id: "intro", label: "How to use this homework book" },
          { id: "plan", label: "Your homework plan" },
          ...[...byCode.entries()].map(([code, ws]) => {
            const u = units.find((x) => x.code === code);
            return { id: `hw${code.toLowerCase()}`, code, label: u ? `${unitLabel(u.no)}: ${u.title}` : ws[0].title };
          }),
          { id: "appx-audio", label: "Audio scripts" },
          { id: "appx-key", label: "Answer key" },
        ]}
        note="Tap a line to go to its page. In the app or a PDF reader, open the contents or bookmarks list to jump to any part of a unit."
      />
      <HowToUseHomework ielts={ielts} exam={exam} />
      <PlanTable weeks={weeks} />
      {[...byCode.entries()].map(([code, ws]) => {
        const u = units.find((x) => x.code === code);
        if (u) return <UnitHomework key={code} weeks={ws} u={u} vn={vn} />;
        return <CheckHomework key={code} w={ws[0]} c={checks.find((c) => c.code === code)} />;
      })}
      <Back units={units} checks={reviews} />
    </div>
  );
}

