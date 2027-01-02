/**
 * One unit of a course book, built from the same parts and colours as the Academic IELTS book
 * (Panel, SecTitle, Chips, StudyPanel, the task box, the cue card, the model answer with margin labels).
 */
import { PosTag, PronPair } from "@/components/dictionary/DictLine";
import { lookup } from "@/lib/dictionary";
import {
  Chips,
  ModelText,
  pageName,
  Panel,
  SecTitle,
  SpokenText,
  StudyPanel,
  words,
} from "@/components/book/parts";
import { band9Links } from "@/lib/course/band9";
import { languageOf, refList } from "@/lib/course/ielts-language";
import { isCambridge, type CourseUnit, type Exercise, type IeltsSpeaking as IeltsSpeakingT } from "@/lib/course/types";
import { CambridgeSpeakingSection } from "./CambridgeSpeaking";
import { highlight } from "@/lib/study-highlight";
import { TOPIC_LABEL } from "@/lib/topics";
import { ExerciseBlock, numberedThrough, startsOf } from "./Exercise";
import { isExamLevel } from "@/lib/course/numbering";
import TaskBody from "./TaskBody";
import { DevelopFocus } from "./DevelopFocus";
import { unitLabel } from "@/lib/course/types";

const unitNo = (code: string) => Number(code.split("-")[1]) || 0;

const PARA = "ABCDEFGHIJ";

/** A Vietnamese note for Vietnamese learners (only printed when the school keeps VN notes). */
export function VnNote({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <div className="cb-vn">
      <span className="cb-vn-tag">VN</span>
      <p lang="vi">{text}</p>
    </div>
  );
}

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

/** The unit's key words with dictionary pronunciation (also used by the Core English Vocabulary book). */
export function VocabList({ u, vn = true }: { u: CourseUnit; vn?: boolean }) {
  return (
    <Panel tone="vocab" title="Key words from the text">
      <dl className="cb-vocab">
        {u.vocab.items.map(([w, pos, m, ex]) => {
          const d = lookup(w, m);
          return (
            <div key={w}>
              <dt>
                {w}{" "}
                {d.pos ? (
                  <PosTag pos={d.pos} className="cb-pos" />
                ) : (
                  <span>{pos}</span>
                )}
              </dt>
              {(d.uk || d.us) && (
                <dd className="cb-ipa">
                  <PronPair word={w} uk={d.uk} us={d.us} />
                </dd>
              )}
              <dd>
                {m}
                {vn && d.vi && <span className="cb-vi"> · {d.vi}</span>}
                <em>{ex}</em>
              </dd>
            </div>
          );
        })}
      </dl>
    </Panel>
  );
}

/** The unit's grammar rules, signal words and traps (also used by the Core English Grammar book). */
export function GrammarRef({ u, vn = true }: { u: CourseUnit; vn?: boolean }) {
  return (
    <>
      <Panel tone="grammar" title={u.grammar.title} className="bk-avoid">
        <table className="bk-gtable">
          <tbody>
            {u.grammar.rules.map(([form, ex, use]) => (
              <tr key={form}>
                <th>{form}</th>
                <td>
                  <em>“{ex}”</em>
                  <span className="bk-gtable-use">→ {use}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {u.grammar.signals && (
          <>
            <p className="bk-mini-h">At a glance</p>
            <table className="bk-key bk-key-tight cb-signals">
              <thead>
                <tr>
                  {u.grammar.signals.head.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {u.grammar.signals.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </Panel>
      {vn && <VnNote text={u.grammar.vn} />}
      <Panel
        tone="trap"
        title="The trap"
        sub="Mistakes Vietnamese learners often make"
        className="bk-avoid"
      >
        <table className="cb-trap">
          <tbody>
            {u.grammar.trap.map((t) => (
              <tr key={t.wrong}>
                <td className="cb-wrong">✗ {t.wrong}</td>
                <td className="cb-right">✓ {t.right}</td>
                <td className="cb-why">{t.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  );
}

export default function Unit({
  u,
  vn = true,
}: {
  u: CourseUnit;
  vn?: boolean;
}) {
  const band9 = band9Links(u.code);
  const lang = languageOf(u.level, u.no);
  const anchor = u.code.toLowerCase();
  const vocabStudy = {
    grammar: [],
    vocab: u.vocab.items.map(([w, , m]) => [w, m] as [string, string]),
    phrases: [],
  };
  const readingWords = u.reading.paras.reduce((n, p) => n + words(p), 0);
  return (
    <section className="bk-unit" style={{ page: pageName(anchor) }}>
      <header className="bk-unit-head" id={anchor}>
        <div className="bk-unit-kicker">
          <span className="bk-code">{u.code}</span>
          <span>
            {unitLabel(u.no)} · {u.theme}
          </span>
          <span className="bk-topic">{TOPIC_LABEL[u.topic]}</span>
        </div>
        <h4 className="bk-unit-title" data-toc={`${unitLabel(u.no)}: ${u.title}`}>{u.title}</h4>
      </header>

      <div className="cb-goals">
        <div className="bk-box bk-box-brand">
          <p className="bk-box-title">In this unit you will</p>
          <ul className="cb-goallist">
            {u.goals.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
        <div className="bk-box bk-box-star">
          <p className="bk-box-title">{isCambridge(u.speaking) || isExamLevel(u.level) ? "Exam focus" : "IELTS focus"}</p>
          <p>{u.ielts}</p>
        </div>
      </div>

      <Panel tone="try" title="Warm-up" className="bk-yourturn">
        <p>{u.warmup.intro}</p>
        <ul className="bk-think">
          {u.warmup.questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </Panel>

      {/* 1 Reading */}
      <SecTitle icon="1" sub={`${readingWords} words`}>
        Reading
      </SecTitle>
      <article className="cb-article">
        <p className="cb-article-title">{u.reading.title}</p>
        <p className="cb-article-lead">{u.reading.lead}</p>
        <div className="bk-model">
          {u.reading.paras.map((p, i) => (
            <div key={i} className="bk-model-row">
              <span className="bk-model-role cb-para">{PARA[i]}</span>
              <p>{highlight(p, vocabStudy)}</p>
            </div>
          ))}
        </div>
        <p className="cb-article-note">
          The highlighted words are in the Vocabulary section.
        </p>
      </article>
      <Exercises list={u.reading.tasks} prefix={`${anchor}-r`} through={numberedThrough(u.level)} />

      {/* 2 Vocabulary */}
      <SecTitle icon="2">Vocabulary</SecTitle>
      <VocabList u={u} vn={vn} />
      {vn && <VnNote text={u.vocab.vn} />}
      <Exercises list={u.vocab.practice} prefix={`${anchor}-v`} />

      {/* 3 Grammar */}
      <SecTitle icon="3" sub={u.grammar.title}>
        Grammar
      </SecTitle>
      <Panel tone="think" title="Notice" sub="Find it in the text first">
        <p>{u.grammar.notice}</p>
      </Panel>
      <GrammarRef u={u} vn={vn} />
      <Exercises list={u.grammar.practice} prefix={`${anchor}-g`} />

      {/* 4 Listening */}
      <SecTitle icon="4" sub={u.listening.title}>
        Listening
      </SecTitle>
      <Panel tone="info" title="Before you listen">
        <p>{u.listening.context}</p>
        <p>
          {u.level.startsWith("I")
            ? "Play the recording once only, as in the real test. Like the test, it opens with time to read the first questions, stops halfway in Parts 1 to 3 so that you can read the rest, is read at the test's natural pace and ends with 30 seconds to check your answers. The questions follow the order of the recording."
            : "Play the recording twice, as in Cambridge English exams: once for the main idea, then again for the details."}
        </p>
        <p className="cb-audio">
          <span className="cb-audio-icon" aria-hidden="true">
            ♪
          </span>
          Audio {u.code} on aenglish.online · The audio script is at the back of
          the book.
        </p>
      </Panel>
      <Exercises list={u.listening.tasks} prefix={`${anchor}-l`} through={numberedThrough(u.level)} />

      {/* 5 Pronunciation */}
      <SecTitle icon="5" sub={u.pron.title}>
        Pronunciation
      </SecTitle>
      <Panel tone="info" title={u.pron.title} className="bk-avoid">
        {u.pron.explain.map((x, i) => (
          <p key={i}>{x}</p>
        ))}
        <p className="bk-mini-h">Listen and repeat</p>
        <ul className="bk-learn">
          {u.pron.drill.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </Panel>
      {vn && <VnNote text={u.pron.vn} />}
      <Exercises list={u.pron.practice} prefix={`${anchor}-p`} />

      {/* 6 Speaking */}
      {isCambridge(u.speaking) ? (
        <>
          <SecTitle icon="6" sub={`Cambridge ${u.speaking.exam} style`}>
            Speaking
          </SecTitle>
          <CambridgeSpeakingSection s={u.speaking} />
        </>
      ) : (
        <IeltsSpeaking s={u.speaking} n={u.level.startsWith("I") ? unitNo(u.code) : undefined} exam={isExamLevel(u.level)} />
      )}

      {/* 7 Writing */}
      <SecTitle icon="7">Writing</SecTitle>
      {u.writing.tasks.map((t, ti) => {
        const essay = t.task === 2 && /task 2|essay/i.test(t.label);
        return (
          <div key={t.label} className="cb-writing">
            <div className="bk-exam">
              <p className="bk-exam-head">
                <span>{t.label.toUpperCase()}</span>
                <span>{t.target}</span>
              </p>
              <TaskBody code={u.code} index={ti} t={t} />
            </div>
            <Panel tone="plan" title="The plan" className="bk-avoid">
              <table className="bk-plan">
                <tbody>
                  {t.plan.map((x) => (
                    <tr key={x.role}>
                      <th>{x.role}</th>
                      <td>
                        <p className="bk-plan-idea">{x.idea}</p>
                        <ul>
                          {x.develop.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Panel>
            {lang && ti === 0 && (
              <Panel tone="try" title="Language target this week" className="bk-avoid">
                <p>{lang.writing}. Your teacher and the AI check it when they mark your writing.</p>
              </Panel>
            )}
            {u.level.startsWith("I") && /^Writing Task [12]/.test(t.label) && <DevelopFocus which={t.task === 1 ? "task1" : "task2"} n={unitNo(u.code) + ti} />}
            <Panel tone="try" title="Try it first">
              <p>
                Write your own answer before you read the model. Then compare:
                did you follow the plan and use this unit&apos;s grammar?
              </p>
            </Panel>
            <div className="bk-sample">
              <div className="bk-sample-head">
                <span className="bk-sample-tag">Model answer</span>
                <span className="bk-sample-approach">
                  {t.task === 1
                    ? "Overview first, then the key details"
                    : essay
                      ? "A clear position from the first paragraph to the last"
                      : "Clear and friendly, one idea in each paragraph"}
                </span>
                <span className="bk-sample-meta">{words(t.model)} words</span>
              </div>
              {t.task === 1 || essay ? (
                <ModelText text={t.model} task={essay ? 2 : 1} />
              ) : (
                <div className="cb-letter">
                  {t.model.split(/\n\s*\n/).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              )}
            </div>
            {t.trap && (
              <Panel tone="trap" title="The trap">
                <p>{t.trap}</p>
              </Panel>
            )}
          </div>
        );
      })}

      {/* 8 Language to remember + review */}
      <StudyPanel study={u.study} title="Language to remember from this unit" />
      <SecTitle icon="8">{isExamLevel(u.level) ? "Exam practice and self-check" : "Review and self-check"}</SecTitle>
      <Exercises list={u.review} prefix={`${anchor}-x`} through={isExamLevel(u.level)} />
      <div className="bk-box bk-box-mint bk-avoid">
        <p className="bk-box-title">Can you do it? Tick what you can do now.</p>
        <ul className="cb-ticks">
          {u.goals.map((g) => (
            <li key={g}>I can {g}.</li>
          ))}
        </ul>
      </div>
      {lang && (
        <div className="bk-box bk-box-mint bk-avoid">
          <p className="bk-box-title">Grammar and Vocabulary books this week: read these units and do their practice</p>
          <ul className="cb-ticks">
            {refList(lang.grammar, "grammar").map((x) => (
              <li key={x}><b>Grammar</b> {x}</li>
            ))}
            {refList(lang.vocab, "vocab").map((x) => (
              <li key={x}><b>Vocabulary</b> {x}</li>
            ))}
          </ul>
          <p>Speaking target: {lang.speaking}.</p>
        </div>
      )}
      {band9.length > 0 && (
        <div className="bk-box bk-box-brand bk-avoid">
          <p className="bk-box-title">
            Go further toward Band 9 in the Academic IELTS series
          </p>
          <ul className="cb-ticks">
            {band9.map((l) => (
              <li key={l.href}>
                <b>{l.book}</b>: {l.label}
              </li>
            ))}
          </ul>
        </div>
      )}
      {vn && <VnNote text={u.vnTip} />}
    </section>
  );
}

/** Speaking for A1–B1 and the Academic IELTS courses: IELTS Parts 1, 2 and 3. */
function IeltsSpeaking({ s, n, exam = false }: { s: IeltsSpeakingT; n?: number; exam?: boolean }) {
  return (
    <>

      <SecTitle icon="6" sub={exam ? "Short answers and a one-minute talk" : "IELTS Speaking style"}>
        Speaking
      </SecTitle>
      <Panel
        tone="try"
        title={exam ? "Questions · Answer with a reason and an example" : "Part 1 · Answer with a reason and an example"}
        className="bk-avoid"
      >
        <ol className="cb-qs">
          {s.part1.map((q, i) => (
            <li key={q}>
              <span className="bk-sq-n">Q{i + 1}</span> {q}
            </li>
          ))}
        </ol>
      </Panel>
      <div className="bk-cue">
        <p className="bk-cue-head">{exam ? "One-minute talk" : "PART 2 · Candidate task card"}</p>
        <p className="bk-cue-main">{s.card.cue}</p>
        <p className="bk-cue-say">You should say:</p>
        <ul>
          {s.card.points.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="bk-cue-main bk-cue-explain">{s.card.explain}</p>
        <p className="bk-cue-foot">
          {exam ? "Talk for about one minute. You have one minute to think and make notes." : "Talk for one to two minutes. You have one minute to think and make notes."}
        </p>
      </div>
      <div className="bk-sample">
        <div className="bk-sample-head">
          <span className="bk-sample-tag">{exam ? "Model talk" : "Model long turn"}</span>
          <span className="bk-sample-approach">One story, in time order</span>
          <span className="bk-sample-meta">
            {words(s.model.text)} words · {s.model.band}
          </span>
        </div>
        <div className="bk-longturn">
          <div className="bk-notes">
            <p className="bk-notes-h">1-minute notes</p>
            <ul>
              {s.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <SpokenText text={s.model.text} />
        </div>
      </div>
      <Panel tone="colloc" title="Useful phrases for this topic">
        <Chips items={s.phrases} tone="colloc" />
      </Panel>
      <Panel tone="try" title={exam ? "Discussion" : "Part 3 · Discussion"} className="bk-avoid">
        <ol className="cb-qs">
          {s.part3.map((q, i) => (
            <li key={q}>
              <span className="bk-sq-n">{i + 1}</span> {q}
            </li>
          ))}
        </ol>
      </Panel>
      {n !== undefined && <DevelopFocus which="speaking" n={n} />}
    </>
  );
}
