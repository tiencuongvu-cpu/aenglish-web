/** A whole course book for one level (A1–C2), in the layout of the Academic IELTS book. */
import { Fragment } from "react";
import { LogoMark } from "@/components/Logo";
import {
  pageName,
  Panel,
  SecTitle,
  TONE_ICON,
  type Tone,
} from "@/components/book/parts";
import { lastUnitOf, planOf, UNIT_PARTS, UNIT_PARTS_IELTS } from "@/lib/course/framework";
import type { CourseCheck, CourseUnit, Exercise } from "@/lib/course/types";
import { answersOf, numberedThrough, numberedTitle, startsOf } from "./Exercise";
import Check from "./Check";
import PrintContents, { type PrintTocRow } from "./PrintContents";
import { isExamLevel } from "@/lib/course/numbering";
import { unitLabel } from "@/lib/course/types";
import Unit from "./Unit";

export const COURSE_BOOK = {
  series: "Aenglish Core English",
  publisher: "Aenglish · aenglish.online",
  edition: "First edition · December 2026",
  author: "Written and edited by the Aenglish team",
};

const COLOUR_KEY: [Tone, string, string][] = [
  [
    "try",
    "Your turn",
    "Warm-ups, speaking tasks and writing: do it before you read on.",
  ],
  ["think", "Notice", "Find the grammar in the text before you read the rule."],
  ["grammar", "Grammar", "The rules, with examples from the unit."],
  ["vocab", "Vocabulary", "Key words with simple meanings and examples."],
  ["colloc", "Phrases", "Word partnerships to reuse when you speak and write."],
  [
    "info",
    "Listening and pronunciation",
    "What you will hear and how to say it.",
  ],
  ["plan", "The plan", "How to organise your writing, paragraph by paragraph."],
  ["trap", "The trap", "The mistake that holds most learners back."],
  ["learn", "Sentences to learn", "Whole sentences worth learning by heart."],
];

/** Page reference that WeasyPrint fills in with target-counter() (see course.css). */
const PageRef = ({ id }: { id: string }) => (
  <a className="cb-pageref" href={`#${id}`} />
);

const isIeltsBook = (level: string) => level.startsWith("I");
const isExamBook = (level: string) => isExamLevel(level);
const IELTS_STEPS = ["I5", "I7", "I8"];

export function Cover({ level, homework = false, teacher = false }: { level: string; homework?: boolean; teacher?: boolean }) {
  const L = planOf(level)!;
  const ielts = isIeltsBook(level);
  const exam = isExamBook(level);
  // The exam book climbs the score scale of the paper (out of 10), with the course target in yellow.
  const steps = exam ? ["5", "7", "9+"] : ielts ? IELTS_STEPS : ["A1", "A2", "B1", "B2", "C1", "C2"];
  const current = exam ? "9+" : level;
  const stepLabel = (c: string) => (ielts ? (planOf(c)?.name.replace("Band ", "") ?? c) : c);
  return (
    <section className="bk-cover">
      <div className="bk-cover-top">
        <LogoMark size={46} light />
        <span>English</span>
      </div>
      <div className="bk-cover-main">
        <p className="bk-cover-kicker">
          {exam ? "Aenglish Exam English · Hà Nội Grade 10 entrance exam" : ielts ? `Academic IELTS · IELTS ${L.ielts}` : `Core English · CEFR ${L.code} · IELTS ${L.ielts}`}
          {homework ? " · Homework book" : teacher ? " · Teacher's book" : ""}
        </p>
        {exam ? (
          <p className="bk-cover-title">
            Grade 10
            <br />
            <span>Entrance English</span>
          </p>
        ) : ielts ? (
          <p className="bk-cover-title">
            IELTS
            <br />
            <span>{L.name}</span>
          </p>
        ) : (
          <p className="bk-cover-title">
            {L.code}
            <br />
            <span>{L.name}</span>
          </p>
        )}
        <p className="bk-cover-sub">{homework ? "Every homework day of the course, with its exercises, space to write and the answer key." : teacher ? "Every class of the course step by step: aims, stages with timing, answer keys, homework to set, what to watch for and marking." : L.aim}</p>
        <ul className="bk-cover-facts">
          {homework ? (
            <li>
              <strong>{exam ? 16 : ielts ? 15 : 27}</strong> weeks
              <br />
              day by day
            </li>
          ) : exam ? (
            <li>
              <strong>12</strong> units
              <br />2 reviews, a test and 20 mock exams
            </li>
          ) : (
            <li>
              <strong>12</strong> units
              <br />2 reviews and a test
            </li>
          )}
          {homework ? (
            <li>
              <strong>Answers</strong>
              <br />
              at the back
            </li>
          ) : exam ? (
            <li>
              <strong>40</strong> questions
              <br />
              in 60 minutes, every part
            </li>
          ) : ielts ? (
            <li>
              <strong>4</strong> papers
              <br />
              in every unit
            </li>
          ) : (
            <li>
              <strong>Cambridge</strong> exam parts
              <br />
              in every unit
            </li>
          )}
        </ul>
      </div>
      <div className="bk-cover-art" aria-hidden="true">
        <svg viewBox="0 0 400 260" width="100%">
          {steps.map((c, i) => {
            const wide = ielts || exam;
            const w = wide ? 110 : 54;
            const gap = wide ? 130 : 64;
            const rise = wide ? 60 : 34;
            return (
              <g key={c}>
                <rect
                  x={10 + i * gap}
                  y={220 - i * rise}
                  width={w}
                  height={30 + i * rise}
                  rx="6"
                  fill={c === current ? "#ffc629" : "#ffffff"}
                  opacity={c === current ? 1 : 0.85}
                />
                <text
                  x={10 + w / 2 + i * gap}
                  y={212 - i * rise}
                  textAnchor="middle"
                  fontSize="18"
                  fontWeight="800"
                  fill={c === current ? "#ffc629" : "#ffffff"}
                >
                  {stepLabel(c)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="bk-cover-foot">
        <span>{COURSE_BOOK.publisher}</span>
        <span>{COURSE_BOOK.edition}</span>
      </div>
    </section>
  );
}

/** Contents lines of the units with the reviews, test and mock exams after them; `prefix` is the start of the anchors (tg, hw). */
export function unitRows(level: string, units: CourseUnit[], checks: CourseCheck[], prefix = ""): PrintTocRow[] {
  return units.flatMap((u) => [
    { id: `${prefix}${u.code.toLowerCase()}`, code: u.code, label: `${unitLabel(u.no)}: ${u.title}` },
    ...checksAfter(level, u.no, checks).map((c) => ({ id: `${prefix}${c.code.toLowerCase()}`, code: c.code, label: c.title })),
  ]);
}

/** The reviews and tests printed after a unit: Review 1 after Unit 6, the rest after the last unit. */
const checksAfter = (level: string, no: number, checks: CourseCheck[]) =>
  checks.filter((c) => (no === 6 && c.code.endsWith("-R1")) || (no === lastUnitOf(level) && !c.code.endsWith("-R1")));

function BookMap({ level, have }: { level: string; have: Set<number> }) {
  const L = planOf(level)!;
  return (
    <section className="bk-front cb-map">
      <h2 className="bk-front-h" id="map">
        Map of the book
      </h2>
      <table className="cb-maptable">
        <thead>
          <tr>
            <th>Unit</th>
            <th>Grammar</th>
            <th>Vocabulary</th>
            <th>{isIeltsBook(level) ? "Skills and IELTS" : "Skills and exam"}</th>
            <th>Pronunciation</th>
            <th>Page</th>
          </tr>
        </thead>
        <tbody>
          {L.units.map((x) => (
            <tr key={x.no} className={have.has(x.no) ? "cb-have" : ""}>
              <th>
                <span className="cb-map-no">{x.no}</span>
                {have.has(x.no) ? <a href={`#${level.toLowerCase()}-${String(x.no).padStart(2, "0")}`}>{x.title}</a> : x.title}
                <span className="cb-map-theme">{x.theme}</span>
              </th>
              <td>{x.grammar}</td>
              <td>{x.vocab}</td>
              <td>
                {x.skills}
                {x.ielts && (
                  <span className="cb-map-ielts">{!isIeltsBook(level) || x.ielts.startsWith("Mock test: ") ? "Exam" : "IELTS"}: {x.ielts}</span>
                )}
              </td>
              <td>{x.pron}</td>
              <td className="cb-map-page">
                {have.has(x.no) ? (
                  <PageRef
                    id={`${level.toLowerCase()}-${String(x.no).padStart(2, "0")}`}
                  />
                ) : (
                  "–"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="bk-toc-note">
        Review 1 comes after Unit 6; Review 2 and the{" "}
        {isIeltsBook(level) || isExamBook(level) ? "end-of-course" : "end-of-level"} test come after Unit {lastUnitOf(level)}
        {isExamBook(level) ? ", followed by Mock exams 1 to 20 in the exact format of the paper" : ""}. The audio scripts and the answer key are at the back of
        the book.
      </p>
    </section>
  );
}

/** The parts of a Grade 10 Entrance unit (Vu, 24 Dec 2026). */
const EXAM_UNIT_PARTS: [string, string][] = [
  ["Warm-up and goals", "Start talking; see what you will be able to do"],
  ["Reading", "An original text with exam-style questions: main idea, details, true or false"],
  ["Vocabulary", "Key words with meanings, examples, word families and collocations"],
  ["Grammar", "Notice the grammar in the text, the rules, the trap, practice"],
  ["Listening", "An original recording with questions, to build listening and natural spoken English"],
  ["Pronunciation", "The sounds and word stress that the exam tests, with a drill"],
  ["Speaking", "Questions and a one-minute talk on the topic, with a model answer"],
  ["Writing", "A short task with a plan and a model answer"],
  ["Exam practice and self-check", "Questions in the exact types of the paper, numbered as in the real exam, with explanations in the key"],
];

export function HowToUse({ ielts = false, exam = false }: { ielts?: boolean; exam?: boolean }) {
  return (
    <section
      className="bk-chapter bk-newpage"
      style={{ page: pageName("intro") }}
    >
      <h2 className="bk-ch-title bk-ch-title-plain" id="intro">
        How to use this book
      </h2>
      {exam ? (
        <p>
          Every unit is built the same way as in the Core English books, so you
          always know where to look, and ends with Exam practice in the exact
          question types of the Hà Nội Grade 10 entrance paper, numbered as in the
          real exam. The course takes 16 weeks: two classes of 90 minutes and about
          three hours of online practice each week. The 20 mock exams are full
          40-question papers: do each one in 60 minutes, then check every answer
          with its explanation. Your class does mocks 1 to 6; use mocks 7 to 20
          for extra practice up to exam day (17 to 20 are a little harder).
        </p>
      ) : ielts ? (
        <p>
          Every unit is built the same way as in the Core English books, so you
          always know where to look. One unit takes one week: two classes of two
          hours and about four hours of online practice, with a full IELTS task
          for each paper.
        </p>
      ) : (
        <p>
          Every unit is built the same way, from A1 to C2, so you always know
          where to look. One unit takes two weeks: four classes and about two
          hours of online practice each week.
        </p>
      )}
      <table className="bk-key">
        <tbody>
          {(exam ? EXAM_UNIT_PARTS : ielts ? UNIT_PARTS_IELTS : UNIT_PARTS).map(([k, v], i) => (
            <tr key={k}>
              <th>
                {i ? `${i}  ` : ""}
                {k}
              </th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <SecTitle>The colour key</SecTitle>
      <p>
        Every kind of box has its own colour, everywhere in the book{exam ? " and in the Core English books" : " and in the Academic IELTS book"}, so you can find what you need at a glance.
      </p>
      <div className="bk-key-grid">
        {COLOUR_KEY.map(([tone, name, text]) => (
          <div key={tone} className={`bk-keychip bk-t-${tone}`}>
            <span className="bk-panel-icon" aria-hidden="true">
              {TONE_ICON[tone]}
            </span>
            <span>
              <strong>{name}</strong>
              {text}
            </span>
          </div>
        ))}
      </div>
      <Panel tone="info" title="Online with every unit">
        <ul className="bk-bullets">
          <li>
            Exercises are marked automatically on aenglish.online, the audio
            plays on the unit page, key words go to your Word bank with one tap,
            and your teacher can set any unit as class work.
          </li>
        </ul>
      </Panel>
    </section>
  );
}

type KeyEx = [string, Exercise, number | undefined];

/** Tasks of one section for the key, with their first question number when the section is numbered straight through. */
const keyPart = (part: string, list: Exercise[], through: boolean): KeyEx[] => {
  const starts = startsOf(list);
  return list.map((e, i) => [part, e, through ? starts[i] : undefined] as KeyEx);
};

function exercisesOf(u: CourseUnit): KeyEx[] {
  const through = numberedThrough(u.level);
  return [
    ...keyPart("Reading", u.reading.tasks, through),
    ...keyPart("Vocabulary", u.vocab.practice, false),
    ...keyPart("Grammar", u.grammar.practice, false),
    ...keyPart("Listening", u.listening.tasks, through),
    ...keyPart("Pronunciation", u.pron.practice, false),
    ...keyPart(isExamLevel(u.level) ? "Exam practice" : "Review", u.review, isExamLevel(u.level)),
  ];
}

export function Back({
  units,
  checks,
}: {
  units: CourseUnit[];
  checks: CourseCheck[];
}) {
  return (
    <div style={{ page: pageName("appx") }}>
      <section className="bk-chapter bk-newpage">
        <h2 className="bk-ch-title bk-ch-title-plain" id="appx-audio">
          Audio scripts
        </h2>
        {units.map((u) => (
          <div key={u.code} className="cb-script">
            <p className="cb-script-head" data-toc={`${u.code} ${u.listening.title}`}>
              <span className="bk-code">{u.code}</span> {u.listening.title}
            </p>
            {u.listening.script.map(([who, line], i) => (
              <p key={i} className="cb-script-line">
                <b>{who}:</b> {line}
              </p>
            ))}
          </div>
        ))}
      </section>
      <section className="bk-chapter bk-newpage">
        <h2 className="bk-ch-title bk-ch-title-plain" id="appx-key">
          Answer key
        </h2>
        {units.map((u) => (
          <div key={u.code} className="cb-key">
            <p className="cb-script-head" data-toc={`${u.code} ${u.title}`}>
              <span className="bk-code">{u.code}</span> {u.title}
            </p>
            <div className="cb-key-cols">
              {exercisesOf(u).map(([part, ex, start], i) => (
                <div key={i} className="cb-key-ex bk-avoid">
                  <p className="cb-key-title">
                    {ex.title.startsWith(part) ? "" : `${part} · `}{numberedTitle(start, ex)}
                  </p>
                  <ol className={isExamLevel(u.level) ? "cb-why" : undefined} style={start ? { counterReset: `k ${start - 1}` } : undefined}>
                    {answersOf(ex, isExamLevel(u.level)).map((a, j) => (
                      <li key={j}>{a}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        ))}
        {checks.map((c) => (
          <div key={c.code} className="cb-key">
            <p className="cb-script-head" data-toc={`${c.code} ${c.title}`}>
              <span className="bk-code">{c.code}</span> {c.title}
            </p>
            <div className="cb-key-cols">
              {[
                ...keyPart("Reading", c.reading?.tasks ?? [], numberedThrough(c.level)),
                ...keyPart(isExamLevel(c.level) ? (c.kind === "review" ? "Language and exam" : "The paper") : "Language in use", c.exercises, isExamLevel(c.level)),
              ].map(([part, ex, start], i) => (
                <div key={i} className="cb-key-ex bk-avoid">
                  <p className="cb-key-title">
                    {ex.title.startsWith(part) ? "" : `${part} · `}{numberedTitle(start, ex)}
                  </p>
                  <ol className={isExamLevel(c.level) ? "cb-why" : undefined} style={start ? { counterReset: `k ${start - 1}` } : undefined}>
                    {answersOf(ex, isExamLevel(c.level)).map((a, j) => (
                      <li key={j}>{a}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default function CourseBook({
  level,
  units,
  checks = [],
  vn = true,
}: {
  level: string;
  units: CourseUnit[];
  checks?: CourseCheck[];
  vn?: boolean;
}) {
  return (
    <div className="bk">
      <Cover level={level} />
      <section className="bk-front bk-titlepage">
        <div>
          <p className="bk-eyebrow">{isExamBook(level) ? "Aenglish Exam English" : isIeltsBook(level) ? "Aenglish Academic IELTS" : "Aenglish"}</p>
          <p className="bk-tp-title">
            {isExamBook(level) ? "Grade 10 Entrance English" : isIeltsBook(level) ? `Academic IELTS ${planOf(level)!.name}` : `Core English ${level}`}
          </p>
          <p className="bk-tp-sub">
            {isExamBook(level)
              ? "for Grade 9 students who sit the Hà Nội Grade 10 entrance exam in English (40 questions, 60 minutes)"
              : isIeltsBook(level)
              ? "one of three Aenglish Academic IELTS course books: Band 5–7, Band 7–8 and Band 8+"
              : `${planOf(level)!.name} · one of six books from A1 to C2`}
          </p>
          <p className="bk-tp-author">{COURSE_BOOK.author}</p>
        </div>
        <div className="bk-imprint">
          <p className="bk-tp-ed">{COURSE_BOOK.edition}</p>
          <p>
            © 2026 Aenglish (aenglish.online). For Aenglish students and
            teachers. All texts, recordings, exercises and model answers are
            original and were written for Aenglish to the CEFR. People and
            places in the texts are invented unless stated; figures in charts
            and tables are practice data.
          </p>
          <p>
            IELTS is a registered trademark of the University of Cambridge, the
            British Council and IDP Education Australia. This book is
            independent and not endorsed by them.
          </p>
        </div>
      </section>
      <PrintContents
        rows={[
          { id: "map", label: "Map of the book" },
          { id: "intro", label: "How to use this book" },
          ...unitRows(level, units, checks),
          { id: "appx-audio", label: "Audio scripts" },
          { id: "appx-key", label: "Answer key" },
        ]}
        note="Tap a line to go to its page. In the app or a PDF reader, open the contents or bookmarks list to jump to any part of a unit."
      />
      <BookMap level={level} have={new Set(units.map((u) => u.no))} />
      <HowToUse ielts={isIeltsBook(level)} exam={isExamBook(level)} />
      {units.map((u) => (
        <Fragment key={u.code}>
          <Unit u={u} vn={vn} />
          {checksAfter(level, u.no, checks).map((c) => (
            <Check key={c.code} c={c} vn={vn} />
          ))}
        </Fragment>
      ))}
      <Back units={units} checks={checks} />
    </div>
  );
}
