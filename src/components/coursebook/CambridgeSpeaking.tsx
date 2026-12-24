/**
 * Speaking for Core English A1 to C2, laid out as the Cambridge English Speaking test runs
 * (A2 Key, B1 Preliminary, B2 First, C1 Advanced, C2 Proficiency; A1 practises the A2 Key format). Same parts and colours as the IELTS speaking pages:
 * the question panel, the task card, the model long turn.
 */
import { Chips, Panel, SpokenText, words } from "@/components/book/parts";
import { CAMBRIDGE_TIMES, collabFoot } from "@/lib/course/cambridge";
import type { CambridgeSpeaking } from "@/lib/course/types";

const LETTERS = "ABCDEFG";


export function Pictures({ s, only }: { s: CambridgeSpeaking; only?: number[] }) {
  return (
    <div className="cb-pics">
      {s.pictures.map((p, i) =>
        only && !only.includes(i) ? null : (
          <div key={i} className="cb-pic">
            <span className="cb-pic-tag">{LETTERS[i]}</span>
            <p>{p}</p>
          </div>
        ),
      )}
    </div>
  );
}

/** The long turn task: B1 one photograph each, B2/C1 compare pictures (Part 2), C2 the card (Part 3). A2 Key has none. */
export function LongTurnCard({ s }: { s: CambridgeSpeaking }) {
  const t = CAMBRIDGE_TIMES[s.exam];
  const c2 = s.exam === "C2 Proficiency";
  const lt = s.longTurn;
  if (!lt) return null;
  return (
    <div className="bk-cue">
      <p className="bk-cue-head">{c2 ? "PART 3 · Long turn" : "PART 2 · Long turn"} · {s.exam}</p>
      {c2 ? (
        <>
          <p className="bk-cue-main">{lt.question}</p>
          <ul>
            {(lt.ideas ?? []).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="bk-cue-foot">
            {lt.task} Talk for {t.longTurn}. Then your partner answers: “{lt.partner}” ({t.partner}).
          </p>
        </>
      ) : s.exam === "B1 Preliminary" ? (
        <>
          <p className="bk-cue-say">{lt.task}</p>
          <p className="bk-cue-main">{lt.question}</p>
          <Pictures s={s} />
          <p className="bk-cue-foot">
            Candidate A talks about picture A for {t.longTurn}. Then candidate B talks about picture B. {lt.partner}
          </p>
        </>
      ) : (
        <>
          <p className="bk-cue-say">{lt.task}</p>
          <p className="bk-cue-main">{lt.question}</p>
          <Pictures s={s} />
          <p className="bk-cue-foot">
            {s.exam === "C1 Advanced" ? "Choose two of the pictures. " : ""}Talk for {t.longTurn}. Then your partner answers: “
            {lt.partner}” ({t.partner}).
          </p>
        </>
      )}
    </div>
  );
}

export function CollabTask({ s }: { s: CambridgeSpeaking }) {
  const t = CAMBRIDGE_TIMES[s.exam];
  const c2 = s.exam === "C2 Proficiency";
  return (
    <div className="bk-cue">
      <p className="bk-cue-head">{s.exam === "A2 Key" ? "PART 2 · Discussion" : c2 ? "PART 2 · Collaborative task" : "PART 3 · Collaborative task"} · with a partner</p>
      {c2 && s.collab.first && (
        <>
          <p className="bk-cue-say">First, look at pictures A and B and talk together for about a minute:</p>
          <p className="bk-cue-main">{s.collab.first}</p>
          <Pictures s={s} />
        </>
      )}
      <p className="bk-cue-say">{s.collab.task}</p>
      <p className="bk-cue-main">{s.collab.question}</p>
      {s.exam === "A2 Key" && <Pictures s={s} />}
      {s.collab.prompts && (
        <ul className="cb-mindmap">
          {s.collab.prompts.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      )}
      <p className="bk-cue-foot">
        {collabFoot(s)}
      </p>
    </div>
  );
}

export function CambridgeSpeakingSection({ s }: { s: CambridgeSpeaking }) {
  const t = CAMBRIDGE_TIMES[s.exam];
  const c2 = s.exam === "C2 Proficiency";
  const key = s.exam === "A2 Key";
  const discuss = (
    <Panel tone="try" title={key ? "Part 2 · The examiner's questions" : c2 ? "Part 3 · Discussion after the long turn" : "Part 4 · Discussion"} className="bk-avoid">
      <ol className="cb-qs">
        {s.part4.map((q, i) => (
          <li key={q}>
            <span className="bk-sq-n">{i + 1}</span> {q}
          </li>
        ))}
      </ol>
    </Panel>
  );
  const model = (
    <div className="bk-sample">
      <div className="bk-sample-head">
        <span className="bk-sample-tag">{key ? "Model discussion" : "Model long turn"}</span>
        <span className="bk-sample-approach">
          {key
            ? "Say what you like and why, then ask your partner"
            : s.exam === "B1 Preliminary"
              ? "Say where it is, who is there and what is happening"
              : c2
                ? "A clear answer, each idea weighed, a conclusion"
                : "Compare first, then answer the question"}
        </span>
        <span className="bk-sample-meta">
          {words(s.model.text)} words · {s.model.band}
        </span>
      </div>
      <SpokenText text={s.model.text} />
    </div>
  );
  return (
    <>
      <p className="cb-note">
        {s.practice ?? `The Speaking test of Cambridge ${s.exam}`}, with two candidates and an examiner. In
        the test you see photographs; here each picture is described in words, so picture it or find a similar photo.
      </p>
      <Panel tone="try" title={`Part 1 · Interview (${t.interview})`} className="bk-avoid">
        <ol className="cb-qs">
          {s.part1.map((q, i) => (
            <li key={q}>
              <span className="bk-sq-n">Q{i + 1}</span> {q}
            </li>
          ))}
        </ol>
      </Panel>
      {key ? (
        <>
          <CollabTask s={s} />
          {model}
          {discuss}
        </>
      ) : c2 ? (
        <>
          <CollabTask s={s} />
          <LongTurnCard s={s} />
          {model}
          {discuss}
        </>
      ) : (
        <>
          <LongTurnCard s={s} />
          {model}
          <CollabTask s={s} />
          {discuss}
        </>
      )}
      <Panel tone="colloc" title="Useful phrases for this topic">
        <Chips items={s.phrases} tone="colloc" />
      </Panel>
    </>
  );
}

/** What a Cambridge writing task prints under its question: B2 First notes, C1 Advanced notes and opinions, C2 Proficiency texts. */
export function WritingExtras({ t }: { t: { notes?: string[]; opinions?: string[]; texts?: { title: string; text: string }[]; instruction?: string } }) {
  return (
    <>
      {t.notes && (
        <ol className="cb-wnotes">
          {t.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ol>
      )}
      {t.opinions && (
        <>
          <p className="bk-exam-prompt">Some opinions expressed in the discussion:</p>
          {t.opinions.map((o) => (
            <p key={o} className="cb-wquote">“{o}”</p>
          ))}
        </>
      )}
      {t.texts?.map((x) => (
        <div key={x.title} className="cb-wtext">
          <p className="cb-wtext-title">{x.title}</p>
          <p>{x.text}</p>
        </div>
      ))}
      {t.instruction?.split(/\n\s*\n/).map((x, k) => (
        <p key={k} className="bk-exam-prompt">{x}</p>
      ))}
    </>
  );
}
