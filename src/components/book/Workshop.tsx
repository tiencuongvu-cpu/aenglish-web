/**
 * The chapter workshop and the "Developing and linking ideas" guide in "Academic IELTS Writing & Speaking".
 * Data: src/lib/book/workshop/*. Shown on the web reader and in the printed book.
 */
import { Fragment } from "react";
import { unitTitle, type Unit } from "@/lib/book/build";
import * as C from "@/lib/book/content";
import { DEVELOP } from "@/lib/book/workshop/develop";
import { SPEAKING_WORKSHOPS } from "@/lib/book/workshop/speaking";
import { TASK1_WORKSHOPS } from "@/lib/book/workshop/task1";
import { TASK2_WORKSHOPS } from "@/lib/book/workshop/task2";
import type { DevelopGuide, Workshop } from "@/lib/book/workshop/types";
import { SPEAK_LABEL } from "@/lib/speaking/types";
import { CRITERIA, CRITERION_LABEL } from "@/lib/writing/types";
import { SayButton } from "@/components/Speak";
import { PageNo, Panel, SecTitle, type Pages } from "./parts";

const SPEAK_KEYS = ["fc", "lr", "gra", "pr"] as const;

export function workshopFor(key: string): Workshop | undefined {
  return TASK1_WORKSHOPS[key] ?? TASK2_WORKSHOPS[key] ?? (key === "p1" || key === "p23" ? SPEAKING_WORKSHOPS[key] : undefined);
}

function Paras({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`ws-text ${className}`}>
      {text.split("\n\n").map((para, i) => (
        <p key={i}>
          {para.split("\n").map((line, j) => (
            <Fragment key={j}>
              {j > 0 && <br />}
              {line.startsWith("Q: ") ? <strong>{line}</strong> : line}
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}

/** Part 1 answers with a Listen button after each answer. */
function QA({ text }: { text: string }) {
  return (
    <div className="ws-text">
      {text.split("\n\n").map((pair, i) => {
        const [q, a] = pair.split("\n");
        const ans = (a ?? "").replace(/^A: /, "");
        return (
          <p key={i}>
            <strong>{q}</strong>
            <br />
            A: {ans} <SayButton text={ans} small label="Listen to this answer" />
          </p>
        );
      })}
    </div>
  );
}

function CheckList({ groups }: { groups: { crit: string; items: string[] }[] }) {
  return (
    <div className="bk-check">
      {groups.map((g) => (
        <div key={g.crit} className="bk-avoid">
          <p className="bk-mini-h">{g.crit}</p>
          <ul>
            {g.items.map((x) => (
              <li key={x}>
                <span className="bk-box-tick" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

type Props = {
  /** TYPE key (line, opinion, …) or "p1" / "p23". */
  kind: string;
  task?: 1 | 2;
  /** The worked unit (the Band 9 model the ladder is measured against) and the unit for "Your turn". */
  worked: Unit;
  next?: Unit;
  pages: Pages;
  unitHref?: (u: Unit) => string;
};

export function ChapterWorkshop({ kind, task, worked, next, pages, unitHref }: Props) {
  const w = workshopFor(kind);
  if (!w) return null;
  const speaking = kind === "p1" || kind === "p23";
  const labels = speaking ? SPEAK_KEYS.map((k) => SPEAK_LABEL[k]) : CRITERIA.map((k) => CRITERION_LABEL(task ?? 2)[k]);
  const at = (u: Unit) =>
    unitHref ? (
      <a className="lb-link" href={unitHref(u)}>
        {u.code}
      </a>
    ) : (
      <>
        {u.code} (page <PageNo pages={pages} id={u.anchor} />)
      </>
    );
  const minutes = speaking ? (kind === "p1" ? "4–5 minutes" : "1 minute to prepare, 2 minutes to speak, then 4–5 minutes of discussion") : task === 1 ? "20 minutes" : "40 minutes";
  return (
    <section className="bk-chapter bk-newpage ws">
      <SecTitle icon="★" sub="Ladder · mistakes · plan · sentence bank · your turn">
        Chapter workshop
      </SecTitle>
      <p>
        The same question as {at(worked)}, answered at Band 6, 7 and 8. Read them in order, then compare each with the Band 9 model in {at(worked)}: the examiner&apos;s notes show what changes at each step.
      </p>

      <h3 className="bk-h3">1. From Band 6 to Band 9</h3>
      {w.ladder.map((s) => (
        <div key={s.band} className={`ws-step ws-b${s.band}`}>
          <p className="ws-band">
            <span>Band {s.band}</span>
            {speaking && kind === "p23" && <SayButton text={s.text} small label={`Listen to the Band ${s.band} talk`} />}
          </p>
          {speaking && kind === "p1" ? <QA text={s.text} /> : <Paras text={s.text} />}
          <table className="bk-key bk-key-tight ws-notes">
            <tbody>
              {s.notes.map((n, i) => (
                <tr key={i}>
                  <th>{labels[i]}</th>
                  <td>{n}</td>
                </tr>
              ))}
              <tr className="ws-lift">
                <th>To reach Band {s.band + 1}</th>
                <td>{s.lift}</td>
              </tr>
            </tbody>
          </table>
        </div>
      ))}

      <div className="bk-avoid">
        <h3 className="bk-h3">2. Mistakes Vietnamese learners often make</h3>
        <p>Cover the middle column and correct each sentence, then check.</p>
        <table className="bk-key bk-key-tight ws-err">
          <thead>
            <tr>
              <th>Not this</th>
              <th>But this</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            {w.errors.map((e, i) => (
              <tr key={i}>
                <td className="ws-wrong">{e.wrong}</td>
                <td className="ws-right">{e.right}</td>
                <td>{e.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bk-avoid">
        <h3 className="bk-h3">3. Planning frame</h3>
        <p>Copy the frame and fill it in before you {speaking ? "speak" : "write"}. {speaking ? "In Part 2 you have one minute: key words only." : task === 1 ? "Spend about 3 minutes on it." : "Spend about 5–7 minutes on it."}</p>
        <table className="bk-key ws-frame">
          <tbody>
            {w.frame.map((f) => (
              <tr key={f.step}>
                <th>{f.step}</th>
                <td>
                  <span className="ws-prompt">{f.prompt}</span>
                  <span className="ws-line" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bk-avoid">
        <h3 className="bk-h3">4. Sentence bank</h3>
        <div className="bk-lang-grid">
          {w.bank.map((b) => (
            <div key={b.job}>
              <p className="bk-mini-h">{b.job}</p>
              <ul className="bk-list-tight">
                {b.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {w.followUps && (
        <div className="bk-avoid">
          <h3 className="bk-h3">5. Follow-up questions the examiner may ask</h3>
          <table className="bk-key bk-key-tight">
            <tbody>
              {w.followUps.map((f) => (
                <tr key={f.q}>
                  <th>{f.q}</th>
                  <td>{f.hint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="bk-avoid">
        <h3 className="bk-h3">{w.followUps ? 6 : 5}. Your turn</h3>
        <Panel tone="try" title={next ? `${next.code} · ${unitTitle(next)}` : "Your turn"} sub={`Time: ${minutes}`}>
          <p>
            {next ? <>Do {at(next)} under exam conditions{speaking ? ", recording yourself" : ""}. </> : null}
            Use the planning frame, then check your {speaking ? "recording" : "answer"} against the list below before you read the models. Choose one item you did not tick and do it again.
          </p>
          <CheckList groups={speaking ? C.SPEAKING_CHECKLIST : C.WRITING_CHECKLIST[task ?? 2]} />
        </Panel>
      </div>

    </section>
  );
}

export function DevelopLink({ which, page }: { which: "task1" | "task2" | "speaking"; page?: string }) {
  const g: DevelopGuide = DEVELOP[which];
  return (
    <section className="bk-chapter bk-newpage ws" style={page ? { page } : undefined}>
      <SecTitle icon="⇄" sub={which === "speaking" ? "Fluency and Coherence" : "Task Response · Coherence and Cohesion"}>
        Developing and linking ideas
      </SecTitle>
      <p className="bk-lead">{g.intro}</p>

      <div className="bk-avoid">
        <h3 className="bk-h3">Build {which === "speaking" ? "an answer" : "a paragraph"} move by move</h3>
        <table className="bk-key ws-method">
          <tbody>
            {g.method.map((m, i) => (
              <tr key={m.move}>
                <th>
                  {i + 1}. {m.move}
                </th>
                <td>
                  {m.what}
                  <span className="ws-eg">{m.example}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bk-avoid">
        <h3 className="bk-h3">Ways to go one level deeper</h3>
        <table className="bk-key bk-key-tight">
          <thead>
            <tr>
              <th>Move</th>
              <th>Useful phrases</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            {g.extend.map((e) => (
              <tr key={e.how}>
                <th>{e.how}</th>
                <td>{e.phrases.join(" · ")}</td>
                <td className="ws-eg-cell">{e.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bk-avoid">
        <h3 className="bk-h3">Weak and strong: the same idea</h3>
        <div className="ws-pair">
          <Panel tone="trap" title="Weak">
            <Paras text={g.weak} />
          </Panel>
          <Panel tone="exam" title="Strong">
            <Paras text={g.strong} />
          </Panel>
        </div>
        <p className="bk-mini-h">What changed</p>
        <ul className="bk-bullets">
          {g.changes.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>

      <div className="bk-avoid">
        <h3 className="bk-h3">Linking that reads naturally</h3>
        <table className="bk-key bk-key-tight">
          <tbody>
            {g.linking.map((l) => (
              <tr key={l.tool}>
                <th>{l.tool}</th>
                <td>
                  {l.what}
                  <span className="ws-eg">{l.example}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bk-avoid">
        <h3 className="bk-h3">Linking mistakes that cost marks</h3>
        <table className="bk-key bk-key-tight ws-err">
          <thead>
            <tr>
              <th>Not this</th>
              <th>But this</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            {g.overuse.map((e, i) => (
              <tr key={i}>
                <td className="ws-wrong">{e.wrong}</td>
                <td className="ws-right">{e.right}</td>
                <td>{e.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="bk-h3">Practice</h3>
      {g.exercises.map((x) => (
        <div key={x.title} className="bk-avoid ws-ex">
          <p className="bk-mini-h bk-mini-h-lg">{x.title}</p>
          <p>{x.task}</p>
          <ol>
            {x.items.map((it) => (
              <li key={it.q}>
                {it.q}
                <span className="ws-line" />
              </li>
            ))}
          </ol>
        </div>
      ))}
      <div className="bk-avoid ws-key">
        <p className="bk-mini-h">Key and model answers</p>
        {g.exercises.map((x) => (
          <Fragment key={x.title}>
            <p className="ws-key-h">{x.title}</p>
            <ol>
              {x.items.map((it) => (
                <li key={it.q}>{it.a}</li>
              ))}
            </ol>
          </Fragment>
        ))}
      </div>
    </section>
  );
}

/** The 90-minute lesson plan for one chapter: only in the teachers' notes (teachers and the admin), not in the student book. */
export function LessonPlan({ kind }: { kind: string }) {
  const w = workshopFor(kind);
  if (!w) return null;
  return (
    <table className="bk-key bk-key-tight ws-plan">
      <thead>
        <tr>
          <th>Minutes</th>
          <th>Stage</th>
          <th>What happens</th>
        </tr>
      </thead>
      <tbody>
        {w.teacher.map((t) => (
          <tr key={t.time}>
            <th>{t.time}</th>
            <td>
              <strong>{t.stage}</strong>
            </td>
            <td>{t.what}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
