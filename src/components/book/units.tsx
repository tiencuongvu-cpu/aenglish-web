/** One unit of the book: a Writing question, a Part 1 topic or a Part 2 card with its Part 3. */
import { SayButton } from "@/components/Speak";
import { TASK_RUBRIC } from "@/lib/writing";
import { CRITERION_LABEL, TYPE_LABEL, WTOPIC_LABEL } from "@/lib/writing/types";
import { SPEAK_LABEL, STOPIC_LABEL, type SpeakQuestion } from "@/lib/speaking/types";
import type { P1Unit, P2Unit, WUnit } from "@/lib/book/build";
import type { Study } from "@/lib/study";
import { Chips, Commentary, pageName, Panel, ModelText, SpokenText, StudyPanel, Visuals, words } from "./parts";

function UnitHead({ code, anchor, kicker, title, topic }: { code: string; anchor: string; kicker: string; title: string; topic: string }) {
  return (
    <header className="bk-unit-head" id={anchor}>
      <div className="bk-unit-kicker">
        <span className="bk-code">{code}</span>
        <span>{kicker}</span>
        <span className="bk-topic">{topic}</span>
      </div>
      <h4 className="bk-unit-title">{title}</h4>
    </header>
  );
}

const W_LABELS = (task: 1 | 2) => {
  const L = CRITERION_LABEL(task);
  return { ta: L.ta, cc: L.cc, lr: L.lr, gra: L.gra };
};

export function WritingUnit({ u }: { u: WUnit }) {
  const p = u.p;
  const r = TASK_RUBRIC[p.task];
  return (
    <section className="bk-unit" style={{ page: pageName(u.anchor) }}>
      <UnitHead code={u.code} anchor={u.anchor} kicker={`Writing Task ${p.task} · ${TYPE_LABEL[p.type]}`} title={p.title} topic={WTOPIC_LABEL[p.topic]} />

      <div className="bk-exam">
        <p className="bk-exam-head">
          <span>WRITING TASK {p.task}</span>
          <span>{r.time}</span>
        </p>
        {r.before && <p className="bk-exam-line">{r.before}</p>}
        <p className="bk-exam-prompt">{p.prompt}</p>
        {r.after.map((x) => (
          <p key={x} className="bk-exam-line">{x}</p>
        ))}
        {p.task === 1 && <Visuals visuals={p.visuals} />}
      </div>
      <Panel tone="try" className="bk-yourturn" title="Try it first">
        <p>
          {p.task === 1
            ? "Before you read on, spend 2 minutes finding the main features and write your overview in one sentence. Then write the whole report in 20 minutes and compare it with the plan and the models."
            : "Before you read on, spend 5 minutes deciding your position and planning two body paragraphs. Then write the essay in 35 minutes and compare it with the plan and the models."}
        </p>
      </Panel>

      <Panel tone="think" title="Before you write" sub="How a strong candidate reads this question" className="bk-avoid">
        <ul className="bk-think">
          {p.plan.thinking.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </Panel>

      <Panel tone="plan" title="The plan" className="bk-avoid">
        <div className="bk-thesis-box">
          <p className="bk-thesis-label">{p.task === 1 ? "Overview in one sentence" : "Position in one sentence"}</p>
          <p className="bk-thesis">{p.plan.thesis}</p>
        </div>
        <table className="bk-plan">
          <tbody>
            {p.plan.paragraphs.map((x, i) => (
              <tr key={i}>
                <th>{x.role}</th>
                <td>
                  <p className="bk-plan-idea">{x.idea}</p>
                  <ul>
                    {x.develop.map((d, j) => (
                      <li key={j}>{d}</li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="bk-mini-h">Useful language for this question</p>
        <Chips items={p.plan.language} tone="brand" />
      </Panel>

      {p.samples.map((s, i) => (
        <div key={i} className="bk-sample">
          <div className="bk-sample-head">
            <span className="bk-sample-tag">Model answer {i ? "B" : "A"}</span>
            <span className="bk-sample-approach">{s.approach}</span>
            <span className="bk-sample-meta">{words(s.text)} words · Band 9</span>
          </div>
          <ModelText text={s.text} study={s.study} task={p.task} />
          <Commentary notes={s.notes} labels={W_LABELS(p.task)} />
          <StudyPanel study={s.study} />
        </div>
      ))}

    </section>
  );
}

const S_LABELS = { fc: SPEAK_LABEL.fc, lr: SPEAK_LABEL.lr, gra: SPEAK_LABEL.gra, pr: SPEAK_LABEL.pr };

function SpeakQ({ n, q, part }: { n: number; q: SpeakQuestion; part: 1 | 3 }) {
  return (
    <div className="bk-sq">
      <div className="bk-avoid">
        <p className="bk-sq-q">
          <span className="bk-sq-n">{part === 1 ? `Q${n}` : `${n}`}</span>
          {q.q}
        </p>
        <div className="bk-sq-think">
          <p className="bk-sq-tip">
            <span className="bk-inline-icon" aria-hidden="true">?</span>
            <strong>How to answer: </strong>
            {q.tip}
          </p>
          {q.ideas && q.ideas.length > 0 && (
            <div className="bk-sq-ideas">
              <span className="bk-mini-h">Ideas</span>
              <Chips items={q.ideas} />
            </div>
          )}
        </div>
      </div>
      <div className="bk-sq-answers">
        <div className="bk-answer">
          <p className="bk-answer-tag">
            Answer A <SayButton text={q.sample} small label="Listen to Answer A" />
          </p>
          <SpokenText text={q.sample} />
        </div>
        {q.sample2 && (
          <div className="bk-answer">
            <p className="bk-answer-tag">
              Answer B <SayButton text={q.sample2} small label="Listen to Answer B" />
            </p>
            <SpokenText text={q.sample2} />
          </div>
        )}
      </div>
      {q.why && (
        <p className="bk-sq-why">
          <span className="bk-inline-icon" aria-hidden="true">✓</span>
          <strong>Why both are Band 9: </strong>
          {q.why}
        </p>
      )}
    </div>
  );
}

export function Part1Unit({ u }: { u: P1Unit }) {
  const t = u.t;
  return (
    <section className="bk-unit" style={{ page: pageName(u.anchor) }}>
      <UnitHead code={u.code} anchor={u.anchor} kicker="Speaking Part 1 · Interview" title={t.title} topic={STOPIC_LABEL[t.topic]} />
      <Panel tone="colloc" title="Topic language to use">
        <Chips items={t.language} tone="colloc" />
      </Panel>
      <Panel tone="try" className="bk-yourturn" title="Try it first">
        <p>Cover the answers. Record yourself answering each question in 2–4 sentences (15–30 seconds), then compare: did you answer in the first few words and add a reason and a detail?</p>
      </Panel>
      {t.questions.map((q, i) => (
        <SpeakQ key={i} n={i + 1} q={q} part={1} />
      ))}
      <StudyPanel study={t.study} title="Language to remember from these answers" />
    </section>
  );
}

export function Part2Unit({ u }: { u: P2Unit }) {
  const c = u.c;
  return (
    <section className="bk-unit" style={{ page: pageName(u.anchor) }}>
      <UnitHead code={u.code} anchor={u.anchor} kicker="Speaking Parts 2 and 3" title={c.title} topic={STOPIC_LABEL[c.topic]} />
      <div className="bk-cue">
        <p className="bk-cue-head">PART 2 · Candidate task card</p>
        <p className="bk-cue-main">{c.cue}</p>
        <p className="bk-cue-say">You should say:</p>
        <ul>
          {c.points.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="bk-cue-main bk-cue-explain">{c.explain}</p>
        <p className="bk-cue-foot">You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.</p>
      </div>
      <Panel tone="try" className="bk-yourturn" title="Try it first">
        <p>Set a timer for one minute and write your own notes. Speak for two minutes and record yourself before you read the models. Answer the Part 3 questions the same way, using position, explanation, example and nuance.</p>
      </Panel>

      <Panel tone="think" title="Choosing your story and using the minute" className="bk-avoid">
        <ul className="bk-think">
          {c.thinking.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
        <p className="bk-mini-h">Topic language</p>
        <Chips items={c.language} tone="brand" />
      </Panel>

      {c.samples.map((s, i) => (
        <div key={i} className="bk-sample">
          <div className="bk-sample-head">
            <span className="bk-sample-tag">Long turn {i ? "B" : "A"}</span>
            <SayButton text={s.text} small label={`Listen to long turn ${i ? "B" : "A"}`} />
            <span className="bk-sample-approach">{s.approach}</span>
            <span className="bk-sample-meta">{words(s.text)} words · about {Math.round((words(s.text) / 150) * 60 / 10) * 10} seconds</span>
          </div>
          <div className="bk-longturn">
            <div className="bk-notes">
              <p className="bk-notes-h">1-minute notes</p>
              <ul>
                {s.notes.map((n, j) => (
                  <li key={j}>{n}</li>
                ))}
              </ul>
            </div>
            <SpokenText text={s.text} study={s.study} />
          </div>
          <Commentary notes={s.why} labels={S_LABELS} />
          <StudyPanel study={s.study} />
        </div>
      ))}

      <div className="bk-p3">
        <p className="bk-p3-head">
          <span className="bk-sample-tag">Part 3</span> Discussion questions
        </p>
        {c.part3.map((q, i) => (
          <SpeakQ key={i} n={i + 1} q={q} part={3} />
        ))}
        <StudyPanel study={c.part3Study as Study | undefined} title="Language to remember from Part 3" />
      </div>

    </section>
  );
}
