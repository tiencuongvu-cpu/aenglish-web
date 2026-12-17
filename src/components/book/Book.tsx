/** The whole printable book. Rendered by /book-print/[vol] and printed to PDF by scripts/build-ielts-book.mjs. */
import { Fragment } from "react";
import { LogoMark } from "@/components/Logo";
import { speakingProof, writingProof } from "@/lib/band-proof";
import { allUnits, bookCounts, unitTitle, VOLUME_TITLE, type BookVolume, type Chapter, type Part, type Unit, type WUnit } from "@/lib/book/build";
import * as C from "@/lib/book/content";
import { introText, volumeImprint, volumeSubtitle } from "@/lib/book/intro";
import { ANSWER_METHODS, BAND9_HABITS, SPEAK_DESCRIPTORS, SPEAK_FOCUS, SPEAK_RULES, VN_TIPS } from "@/lib/speaking/rubric";
import { SPEAK_CRITERIA, SPEAK_LABEL, STOPIC_LABEL, SPEAK_TOPICS } from "@/lib/speaking/types";
import { TYPE_GUIDE } from "@/lib/writing/guide";
import { CALIBRATION, CRITERION_FOCUS, DESCRIPTORS, EXAMINER_RULES, PARAGRAPH_METHOD, THINKING_STEPS } from "@/lib/writing/rubric";
import { CRITERIA, CRITERION_LABEL, TYPE_LABEL, WRITING_TOPICS } from "@/lib/writing/types";
import { Box, Chips, PageNo, pageName, Panel, ProofTable, SecTitle, TONE_ICON, type Pages } from "./parts";
import { Part1Unit, Part2Unit, WritingUnit } from "./units";
import { ChapterWorkshop, DevelopLink } from "./Workshop";

type Ctx = { pages: Pages; vol: BookVolume; parts: Part[] };
/** On the web, each unit has its own page: chapters then list their units as links instead of printing them. */
export type UnitHref = (u: Unit) => string;

/**
 * Running heads. Every chapter and every unit is a CSS named page, so each page shows where you are:
 * the chapter on the left, the unit (or the part) on the right.
 */
export function runningHeads(parts: Part[], vol: BookVolume): { name: string; left: string; right: string }[] {
  const book = `Academic IELTS ${VOLUME_TITLE[vol]}`;
  const out = [
    { name: pageName("intro"), left: "Introduction", right: book },
    { name: pageName("appx"), left: "Appendices", right: "Reference" },
  ];
  for (const p of parts)
    for (const c of p.chapters) {
      const left = `Chapter ${c.no} · ${c.title}`;
      out.push({ name: pageName(c.anchor), left, right: `Part ${p.letter} · ${p.title}` });
      if ("groups" in c) for (const g of c.groups) for (const u of g.units) out.push({ name: pageName(u.anchor), left, right: `${u.code} · ${unitTitle(u)}` });
    }
  return out;
}

function Cover({ vol }: { vol: BookVolume }) {
  const n = bookCounts();
  return (
    <section className="bk-cover">
      <div className="bk-cover-top">
        <LogoMark size={46} light />
        <span>English</span>
      </div>
      <div className="bk-cover-main">
        <p className="bk-cover-kicker">Academic IELTS · Bands 6 to 9</p>
        <p className="bk-cover-title">
          {C.BOOK.title}
          <br />
          <span>{VOLUME_TITLE[vol]}</span>
        </p>
        <p className="bk-cover-sub">{volumeSubtitle(vol)}</p>
        <ul className="bk-cover-facts">
          {vol !== "speaking" && <li><strong>{n.task1 + n.task2}</strong> Writing questions<br />{n.task1} Task 1 · {n.task2} Task 2</li>}
          {vol !== "writing" && <li><strong>{n.part1 + n.part2}</strong> Speaking sets<br />{n.part1} Part 1 · {n.part2} Part 2 + 3</li>}
          <li><strong>2</strong> Band 9 models<br />for every question</li>
        </ul>
      </div>
      <div className="bk-cover-art" aria-hidden="true">
        <svg viewBox="0 0 400 260" width="100%">
          <rect x="10" y="150" width="46" height="100" rx="6" fill="#ffc629" />
          <rect x="70" y="110" width="46" height="140" rx="6" fill="#ffffff" opacity="0.9" />
          <rect x="130" y="70" width="46" height="180" rx="6" fill="#22b573" />
          <rect x="190" y="30" width="46" height="220" rx="6" fill="#ffffff" />
          <path d="M260 210 C 300 140, 330 160, 390 40" stroke="#ffc629" strokeWidth="8" fill="none" strokeLinecap="round" />
          <circle cx="390" cy="40" r="10" fill="#ffc629" />
          <text x="213" y="20" textAnchor="middle" fontSize="22" fontWeight="800" fill="#ffc629">9</text>
        </svg>
      </div>
      <div className="bk-cover-foot">
        <span>{C.BOOK.publisher}</span>
        <span>{C.BOOK.edition}</span>
      </div>
    </section>
  );
}


function TitlePage({ vol }: { vol: BookVolume }) {
  return (
    <section className="bk-front bk-titlepage">
      <div>
        <p className="bk-eyebrow">Aenglish</p>
        <p className="bk-tp-title">
          {C.BOOK.title} {VOLUME_TITLE[vol]}
        </p>
        <p className="bk-tp-sub">{volumeSubtitle(vol)}</p>
        <p className="bk-tp-author">{C.BOOK.author}</p>
        <p className="bk-tp-link">
          <a href="#contents">Contents →</a>
        </p>
      </div>
      <div className="bk-imprint">
        <p className="bk-tp-ed">{C.BOOK.edition}</p>
        {volumeImprint(vol).map((x, i) => (
          <p key={i}>{x}</p>
        ))}
      </div>
    </section>
  );
}

function Contents({ pages, parts, vol }: Ctx) {
  return (
    <section className="bk-front bk-contents">
      <h2 className="bk-front-h" id="contents">
        Contents
      </h2>
      <ol className="bk-toc">
        <TocLine pages={pages} id="intro" label="Introduction" strong />
        <TocLine pages={pages} id="intro-use" label="How to use this book" indent />
        <TocLine pages={pages} id="intro-test" label="The test at a glance and how it is scored" indent />
        {parts.map((p) => (
          <Fragment key={p.key}>
            <TocLine pages={pages} id={p.anchor} label={`Part ${p.letter} · ${p.title}`} part />
            {p.chapters.map((c) => (
              <TocLine key={c.anchor} pages={pages} id={c.anchor} label={`${c.no}  ${c.title}`} strong sub={"groups" in c ? `${c.groups.reduce((a, g) => a + g.units.length, 0)} units` : undefined} />
            ))}
          </Fragment>
        ))}
        <TocLine pages={pages} id="appx" label="Appendices" part />
        <TocLine pages={pages} id="appx-a" label="A  Language bank" strong />
        <TocLine pages={pages} id="appx-b" label="B  Topic vocabulary" strong />
        <TocLine pages={pages} id="appx-c" label={vol === "speaking" ? "C  Self-check list and progress tracker" : "C  Self-check lists and progress tracker"} strong />
        <TocLine pages={pages} id="appx-d" label="D  Question index by topic" strong />
      </ol>
      {vol === "complete" && <p className="bk-toc-note">Each chapter opens with a guide to the task type and a question finder listing every unit with its page.</p>}
    </section>
  );
}

function TocLine({ pages, id, label, strong, indent, part, sub }: { pages: Pages; id: string; label: string; strong?: boolean; indent?: boolean; part?: boolean; sub?: string }) {
  return (
    <li className={`bk-toc-line ${strong ? "bk-toc-strong" : ""} ${indent ? "bk-toc-indent" : ""} ${part ? "bk-toc-part" : ""}`}>
      <a href={`#${id}`}>
        <span className="bk-toc-label">
          {label}
          {sub && <span className="bk-toc-sub"> · {sub}</span>}
        </span>
        <span className="bk-toc-dots" />
        <PageNo pages={pages} id={id} />
      </a>
    </li>
  );
}

function Intro({ vol }: { vol: BookVolume }) {
  const n = bookCounts();
  const t = introText(vol, n);
  return (
    <div style={{ page: pageName("intro") }}>
      <section className="bk-chapter">
        <h2 className="bk-ch-title bk-ch-title-plain" id="intro">
          Introduction
        </h2>
        <p className="bk-lead">{t.welcome[0]}</p>
        {t.welcome.slice(1).map((x, i) => (
          <p key={i}>{x}</p>
        ))}
        <div className="bk-stats">
          {vol !== "speaking" && (
            <>
              <div><strong>{n.task1}</strong><span>Task 1 reports with original charts, tables, processes and maps</span></div>
              <div><strong>{n.task2}</strong><span>Task 2 essays across five question types and twelve topics</span></div>
            </>
          )}
          {vol !== "writing" && (
            <>
              <div><strong>{n.part1}</strong><span>Part 1 topics with four questions each</span></div>
              <div><strong>{n.part2}</strong><span>Part 2 cue cards, each with four Part 3 questions</span></div>
            </>
          )}
        </div>
        <SecTitle>Who this book is for</SecTitle>
        <div className="bk-three">
          {t.audience.map(([h, x]) => (
            <Box key={h} tone="grey" title={h}>
              <p>{x}</p>
            </Box>
          ))}
        </div>
      </section>

      <section className="bk-chapter bk-newpage">
        <h3 className="bk-h3" id="intro-use">
          How to use this book
        </h3>
        <p>{t.featureIntro}</p>
        <table className="bk-key">
          <tbody>
            {t.featureKey.map(([k, v]) => (
              <tr key={k}>
                <th>{k}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="bk-note">
          In every model, the <mark className="study-mark">highlighted words</mark> are explained in the &lsquo;Language to remember&rsquo; panel that follows it.
        </p>
        <SecTitle>The colour key</SecTitle>
        <p>Every kind of box has its own colour, everywhere in the book, so you can find what you need at a glance.</p>
        <div className="bk-key-grid">
          {t.colourKey.map(([tone, name, text]) => (
            <div key={tone} className={`bk-keychip bk-t-${tone}`}>
              <span className="bk-panel-icon" aria-hidden="true">{TONE_ICON[tone]}</span>
              <span>
                <strong>{name}</strong>
                {text}
              </span>
            </div>
          ))}
        </div>
        <SecTitle>{t.habitsTitle}</SecTitle>
        <ol className="bk-steps">
          {t.activeStudy.map(([h, x]) => (
            <li key={h}>
              <strong>{h}.</strong> {x}
            </li>
          ))}
        </ol>
      </section>

      <section className="bk-chapter bk-newpage">
        <SecTitle>Study routes</SecTitle>
        {t.studyPlans.map((pl) => (
          <div key={pl.name} className="bk-avoid bk-plan-route">
            <p className="bk-route-name">
              {pl.name} <span>{pl.who}</span>
            </p>
            <table className="bk-key bk-key-tight">
              <tbody>
                {pl.weeks.map(([w, t]) => (
                  <tr key={w}>
                    <th>{w}</th>
                    <td>{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </section>

      <section className="bk-chapter bk-newpage">
        <h3 className="bk-h3" id="intro-test">
          The Academic IELTS test at a glance
        </h3>
        <table className="bk-key">
          <thead>
            <tr>
              <th>Paper</th>
              <th>Time</th>
              <th>What you do</th>
            </tr>
          </thead>
          <tbody>
            {C.TEST_AT_A_GLANCE.map(([a, b, c]) => (
              <tr key={a} className={(a === "Writing" && vol !== "speaking") || (a === "Speaking" && vol !== "writing") ? "bk-row-hi" : ""}>
                <th>{a}</th>
                <td>{b}</td>
                <td>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <SecTitle>How the scores work</SecTitle>
        <ul className="bk-bullets">
          {t.scoreNotes.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
        <SecTitle>What each band looks like</SecTitle>
        <table className="bk-key bk-ladder">
          <thead>
            <tr>
              {t.ladderHead.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.ladder.map(([b, ...cells]) => (
              <tr key={b}>
                <th className="bk-band-cell">{b}</th>
                {cells.map((x, i) => (
                  <td key={i}>{x}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {t.band8vs9 && (
          <div className="bk-avoid">
            <SecTitle>{t.band8vs9.title}</SecTitle>
            <p>{t.band8vs9.lead}</p>
            <table className="bk-key bk-key-tight">
              <thead>
                <tr>
                  <th>Criterion</th>
                  <th>Band 8</th>
                  <th>Band 9</th>
                </tr>
              </thead>
              <tbody>
                {t.band8vs9.rows.map(([c, b8, b9]) => (
                  <tr key={c}>
                    <th>{c}</th>
                    <td>{b8}</td>
                    <td>{b9}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="bk-avoid">
          <SecTitle>{t.series.title}</SecTitle>
          <p>{t.series.lead}</p>
          <table className="bk-key bk-key-tight">
            <tbody>
              {t.series.rows.map(([b, x]) => (
                <tr key={b}>
                  <th>{b}</th>
                  <td>{x}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function PartOpener({ p, pages }: { p: Part; pages: Pages }) {
  return (
    <section className={`bk-part bk-part-${p.key}`}>
      <h1 className="bk-part-title" id={p.anchor}>
        <span className="bk-part-letter">Part {p.letter}<span style={{ fontSize: 0 }}>: </span></span>
        {p.title}
      </h1>
      <p className="bk-part-blurb">{p.blurb}</p>
      <ol className="bk-part-list">
        {p.chapters.map((c) => (
          <li key={c.anchor}>
            <span className="bk-part-no">{c.no}</span>
            <span className="bk-toc-label">{c.title}</span>
            <PageNo pages={pages} id={c.anchor} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function ChapterHead({ c, kicker }: { c: Chapter; kicker: string }) {
  return (
    <header className="bk-ch-head">
      <span className="bk-ch-no">{c.no}</span>
      <div>
        <p className="bk-ch-kicker">{kicker}</p>
        <h2 className="bk-ch-title" id={c.anchor}>
          {c.title}
        </h2>
      </div>
    </header>
  );
}

function Descriptors({ rows }: { rows: { band: number; text: string }[] }) {
  return (
    <table className="bk-desc">
      <tbody>
        {rows.map((r) => (
          <tr key={r.band}>
            <th className="bk-band-cell">{r.band}</th>
            <td>{r.text}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function WritingMarked({ c }: { c: Chapter }) {
  return (
    <section className="bk-chapter" style={{ page: pageName(c.anchor) }}>
      <ChapterHead c={c} kicker="Writing · The criteria" />
      <p className="bk-lead">Examiners give every Writing task a band from 0 to 9 on four criteria, each worth a quarter of the task score. Task 2 counts twice as much as Task 1. This chapter explains, in plain English, what each criterion measures, what each band looks like and the rules examiners apply.</p>
      {([1, 2] as const).map((task) => (
        <div key={task} className={task === 2 ? "bk-newpage" : ""}>
          <h3 className="bk-h3">Task {task}: what the four criteria measure</h3>
          <div className="bk-crit-grid">
            {CRITERIA.map((k) => (
              <div key={k} className={`bk-crit bk-crit-${({ ta: "brand", cc: "mint", lr: "star", gra: "rose" } as const)[k]}`}>
                <p className="bk-crit-head">
                  <span>{CRITERION_LABEL(task)[k]}</span>
                </p>
                <p>{CRITERION_FOCUS[task][k]}</p>
              </div>
            ))}
          </div>
          <SecTitle>Task {task} band descriptors, in our own words</SecTitle>
          {CRITERIA.map((k) => (
            <div key={k} className="bk-avoid">
              <p className="bk-mini-h bk-mini-h-lg">{CRITERION_LABEL(task)[k]}</p>
              <Descriptors rows={DESCRIPTORS[task][k]} />
            </div>
          ))}
          <div className="bk-avoid">
            <SecTitle>Rules examiners apply in Task {task}</SecTitle>
            <ul className="bk-bullets">
              {EXAMINER_RULES[task].map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
      <div className="bk-avoid">
        <SecTitle>How examiners decide between bands</SecTitle>
        <ul className="bk-bullets">
          {CALIBRATION.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function T1Guide({ c }: { c: Chapter }) {
  return (
    <>
    <section className="bk-chapter" style={{ page: pageName(c.anchor) }}>
      <ChapterHead c={c} kicker="Writing Task 1 · General guide" />
      <p className="bk-lead">In Task 1 you have about 20 minutes to write a report of at least 150 words on a visual: a line graph, bar chart, pie chart, table, a combination of these, a process diagram or maps. You report what the visual shows, select the most important features and compare them. You never give opinions or reasons.</p>
      <SecTitle>The 20-minute routine</SecTitle>
      <Routine rows={C.T1_ROUTINE} />
      <SecTitle>The four-paragraph report</SecTitle>
      <table className="bk-key">
        <tbody>
          {C.T1_PARAGRAPHS.map(([r, t]) => (
            <tr key={r}>
              <th>{r}</th>
              <td>{t}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="bk-newpage">
        <SecTitle>Language toolkit for Task 1</SecTitle>
        <div className="bk-lang-grid">
          {C.T1_LANGUAGE.map((g) => (
            <div key={g.group} className="bk-avoid">
              <p className="bk-mini-h">{g.group}</p>
              <ul className="bk-list-tight">
                {g.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="bk-avoid">
        <SecTitle icon="!">Common mistakes and how to fix them</SecTitle>
        <Mistakes rows={C.T1_MISTAKES} />
      </div>
      <TypeSummary task={1} />
    </section>
    <DevelopLink which="task1" page={pageName(c.anchor)} />
    </>
  );
}

function T2Guide({ c }: { c: Chapter }) {
  return (
    <>
    <section className="bk-chapter" style={{ page: pageName(c.anchor) }}>
      <ChapterHead c={c} kicker="Writing Task 2 · General guide" />
      <p className="bk-lead">In Task 2 you have about 40 minutes to write an essay of at least 250 words in response to a point of view, argument or problem. It is worth twice as much as Task 1. The essay must answer the exact question, take a clear position and develop a small number of ideas in depth.</p>
      <SecTitle>The 40-minute routine</SecTitle>
      <Routine rows={C.T2_ROUTINE} />
      <SecTitle>How to think before you write</SecTitle>
      <ol className="bk-steps">
        {THINKING_STEPS.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ol>
      <div className="bk-avoid">
        <SecTitle>Building a Band 9 body paragraph</SecTitle>
        <table className="bk-key">
          <tbody>
            {PARAGRAPH_METHOD.map((x) => (
              <tr key={x.step}>
                <th>{x.step}</th>
                <td>{x.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bk-avoid">
        <SecTitle>Introductions and conclusions</SecTitle>
        <table className="bk-key">
          <thead>
            <tr>
              <th>Sentence</th>
              <th>What it does</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            {C.T2_INTRO_CONCLUSION.map(([a, b, e]) => (
              <tr key={a}>
                <th>{a}</th>
                <td>{b}</td>
                <td>
                  <em>{e}</em>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bk-avoid">
        <SecTitle>Language for arguing</SecTitle>
        <div className="bk-lang-grid">
          {C.T2_POSITION_LANGUAGE.map((g) => (
            <div key={g.group}>
              <p className="bk-mini-h">{g.group}</p>
              <ul className="bk-list-tight">
                {g.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="bk-avoid">
        <SecTitle icon="!">Common mistakes and how to fix them</SecTitle>
        <Mistakes rows={C.T2_MISTAKES} />
      </div>
      <TypeSummary task={2} />
    </section>
    <DevelopLink which="task2" page={pageName(c.anchor)} />
    </>
  );
}

function TypeSummary({ task }: { task: 1 | 2 }) {
  const types = task === 1 ? (["line", "bar", "pie", "table", "mixed", "process", "map"] as const) : (["opinion", "discussion", "advantages", "problem", "two-part"] as const);
  return (
    <div className="bk-avoid">
      <SecTitle>The question types at a glance</SecTitle>
      <table className="bk-key bk-key-tight">
        <thead>
          <tr>
            <th>Type</th>
            <th>What it asks</th>
            <th>The trap</th>
          </tr>
        </thead>
        <tbody>
          {types.map((t) => (
            <tr key={t}>
              <th>{TYPE_LABEL[t]}</th>
              <td>{TYPE_GUIDE[t].what}</td>
              <td>{TYPE_GUIDE[t].trap}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Routine({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className="bk-routine">
      {rows.map(([m, s, t]) => (
        <div key={m}>
          <p className="bk-routine-min">{m} min</p>
          <p className="bk-routine-step">{s}</p>
          <p>{t}</p>
        </div>
      ))}
    </div>
  );
}

function Mistakes({ rows }: { rows: [string, string][] }) {
  return (
    <table className="bk-mistakes">
      <tbody>
        {rows.map(([m, f]) => (
          <tr key={m}>
            <td className="bk-x">✗ {m}</td>
            <td className="bk-tick">✓ {f}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Finder({ c, pages, unitHref }: { c: Extract<Chapter, { groups: unknown }>; pages: Pages; unitHref?: UnitHref }) {
  return (
    <div className="bk-finder">
      <SecTitle icon="⌕">Question finder</SecTitle>
      <div className="bk-finder-cols">
        {c.groups.map((g) => (
          <div key={g.anchor} className="bk-avoid bk-finder-group">
            <p className="bk-finder-topic">{g.label}</p>
            <ul>
              {g.units.map((u) => (
                <li key={u.anchor}>
                  <a href={unitHref ? unitHref(u) : `#${u.anchor}`}>
                    <span className="bk-finder-code">{u.code}</span>
                    <span className="bk-toc-label">{unitTitle(u)}</span>
                    <PageNo pages={pages} id={u.anchor} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

const W_LABELS = (task: 1 | 2) => Object.fromEntries(CRITERIA.map((k) => [k, CRITERION_LABEL(task)[k]]));

function WritingTypeChapter({ c, pages, unitHref }: { c: Extract<Chapter, { kind: "w-type" }>; pages: Pages; unitHref?: UnitHref }) {
  const g = TYPE_GUIDE[c.type];
  const first = c.groups[0].units[0] as WUnit;
  const p = first.p;
  const s = p.samples[0];
  const proof = writingProof({ task: c.task, text: s.text, study: s.study, prompt: p.prompt, visuals: p.task === 1 ? p.visuals : undefined, kind: p.type, extra: p.plan.language });
  return (
    <div style={{ page: pageName(c.anchor) }}>
      <section className="bk-chapter">
        <ChapterHead c={c} kicker={`Writing Task ${c.task} · ${TYPE_LABEL[c.type]}`} />
        <div className="bk-opener">
          <Panel tone="info" title="What this question asks">
            <p className="bk-what">{g.what}</p>
          </Panel>
          <div className="bk-avoid">
            <SecTitle>The best structure</SecTitle>
            <ol className="bk-structure">
              {g.structure.map((x, i) => {
                const [h, ...rest] = x.split(":");
                return (
                  <li key={i}>
                    <strong>{h}</strong>
                    {rest.length ? `:${rest.join(":")}` : ""}
                  </li>
                );
              })}
            </ol>
          </div>
          <Panel tone="trap" title="The trap">
            <p>{g.trap}</p>
          </Panel>
          <div className="bk-avoid">
            <SecTitle>Key language for this type</SecTitle>
            <Chips items={C.TYPE_LANGUAGE[c.type]} tone="brand" />
          </div>
        </div>
        <Finder c={c} pages={pages} unitHref={unitHref} />
      </section>
      <section className="bk-chapter bk-newpage">
        <SecTitle icon="⌕" sub={`${first.code} · ${p.title} · Model answer A`}>
          Detailed marking: a worked example
        </SecTitle>
        <p>
          Here is how an examiner would check one Band 9 model in this chapter feature by feature. {unitHref ? (
            <>
              Read <a className="lb-link" href={unitHref(first)}>the model in {first.code}</a> first,
            </>
          ) : (
            <>
              Read the model on page <PageNo pages={pages} id={first.anchor} /> first,
            </>
          )} then use this table to see what each criterion needs at Band 9, the evidence in the answer and what a Band 7 answer usually does instead. Use the same questions on your own writing.
        </p>
        <ProofTable proof={proof} labels={W_LABELS(c.task)} />
      </section>
      <ChapterWorkshop kind={c.type} task={c.task} worked={first} next={c.groups.flatMap((g) => g.units)[1]} pages={pages} unitHref={unitHref} />
      {!unitHref && c.groups.map((gr) => (
        <Fragment key={gr.anchor}>
          {gr.units.map((u) => (
            <Fragment key={u.anchor}>
              <WritingUnit u={u as WUnit} />
            </Fragment>
          ))}
        </Fragment>
      ))}
    </div>
  );
}

function SpeakingMarked({ c }: { c: Chapter }) {
  return (
    <>
    <section className="bk-chapter" style={{ page: pageName(c.anchor) }}>
      <ChapterHead c={c} kicker="Speaking · The test and the criteria" />
      <p className="bk-lead">The Speaking test is a recorded, face-to-face conversation with an examiner that lasts 11 to 14 minutes. It has three parts, and the whole interview is marked on four equally weighted criteria.</p>
      <table className="bk-key">
        <thead>
          <tr>
            <th>Part</th>
            <th>Time</th>
            <th>What happens</th>
            <th>How to succeed</th>
          </tr>
        </thead>
        <tbody>
          {C.SPEAKING_FORMAT.map(([a, b, d, t]) => (
            <tr key={a}>
              <th>{a}</th>
              <td>{b}</td>
              <td>{d}</td>
              <td>{t}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <SecTitle>What the four criteria measure</SecTitle>
      <div className="bk-crit-grid">
        {SPEAK_CRITERIA.map((k) => (
          <div key={k} className={`bk-crit bk-crit-${({ fc: "brand", lr: "star", gra: "rose", pr: "lilac" } as const)[k]}`}>
            <p className="bk-crit-head">
              <span>{SPEAK_LABEL[k]}</span>
            </p>
            <p>{SPEAK_FOCUS[k]}</p>
          </div>
        ))}
      </div>
      <div className="bk-newpage">
        <SecTitle>Speaking band descriptors, in our own words</SecTitle>
        {SPEAK_CRITERIA.map((k) => (
          <div key={k} className="bk-avoid">
            <p className="bk-mini-h bk-mini-h-lg">{SPEAK_LABEL[k]}</p>
            <Descriptors rows={SPEAK_DESCRIPTORS[k]} />
          </div>
        ))}
      </div>
      <div className="bk-avoid">
        <SecTitle>What examiners listen for</SecTitle>
        <ul className="bk-bullets">
          {SPEAK_RULES.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </div>
      <div className="bk-avoid">
        <SecTitle>Band 9 habits for each criterion</SecTitle>
        <div className="bk-crit-grid">
          {SPEAK_CRITERIA.map((k) => (
            <div key={k} className={`bk-crit bk-crit-${({ fc: "brand", lr: "star", gra: "rose", pr: "lilac" } as const)[k]}`}>
              <p className="bk-crit-head">
                <span>{SPEAK_LABEL[k]}</span>
              </p>
              <ul className="bk-list-tight">
                {BAND9_HABITS[k].map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="bk-avoid">
        <SecTitle>Pronunciation: six points for Vietnamese speakers</SecTitle>
        <div className="bk-three bk-three-2">
          {VN_TIPS.map((t) => (
            <Box key={t.title} tone="grey" title={t.title}>
              <p>{t.text}</p>
            </Box>
          ))}
        </div>
      </div>
      <div className="bk-avoid">
        <SecTitle>Speaking self-check</SecTitle>
        <Checklist groups={C.SPEAKING_CHECKLIST} />
      </div>
    </section>
    <DevelopLink which="speaking" page={pageName(c.anchor)} />
    </>
  );
}

function Method({ part }: { part: 1 | 2 | 3 }) {
  const m = ANSWER_METHODS[part];
  return (
    <div className="bk-avoid">
      <p className="bk-mini-h bk-mini-h-lg">Part {part} method: {m.name}</p>
      <div className="bk-method">
        {m.steps.map((s, i) => (
          <div key={i}>
            <span className="bk-method-n">{i + 1}</span>
            <p className="bk-routine-step">{s.step}</p>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SpeakingChapter({ c, pages, unitHref }: { c: Extract<Chapter, { kind: "p1" | "p23" }>; pages: Pages; unitHref?: UnitHref }) {
  const first = c.groups[0].units[0];
  const proof =
    first.kind === "p1"
      ? speakingProof({ part: 1, question: first.t.questions[0].q, text: first.t.questions[0].sample, study: first.t.study, extra: first.t.language })
      : first.kind === "p2"
        ? speakingProof({ part: 2, question: first.c.cue, text: first.c.samples[0].text, study: first.c.samples[0].study, extra: first.c.language })
        : [];
  return (
    <div style={{ page: pageName(c.anchor) }}>
      <section className="bk-chapter">
        <ChapterHead c={c} kicker={c.kind === "p1" ? "Speaking · Part 1" : "Speaking · Parts 2 and 3"} />
        {(c.kind === "p1" ? C.P1_GUIDE : C.P2_GUIDE).map((x, i) => (
          <p key={i} className={i === 0 ? "bk-lead" : ""}>
            {x}
          </p>
        ))}
        {c.kind === "p1" ? (
          <Method part={1} />
        ) : (
          <>
            <Method part={2} />
            <h3 className="bk-h3">Part 3: the discussion</h3>
            {C.P3_GUIDE.map((x, i) => (
              <p key={i}>{x}</p>
            ))}
            <Method part={3} />
          </>
        )}
        <div className="bk-avoid">
          <SecTitle>Spoken toolkit</SecTitle>
          <div className="bk-lang-grid">
            {C.SPOKEN_TOOLKIT.map((g) => (
              <div key={g.group}>
                <p className="bk-mini-h">{g.group}</p>
                <ul className="bk-list-tight">
                  {g.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <Finder c={c} pages={pages} unitHref={unitHref} />
      </section>
      <section className="bk-chapter bk-newpage">
        <SecTitle icon="⌕" sub={`${first.code} · ${unitTitle(first)} · ${first.kind === "p1" ? "Question 1, Answer A" : "Long turn A"}`}>
          Detailed marking: a worked example
        </SecTitle>
        <p>
          How an examiner would check one Band 9 answer from this chapter ({unitHref ? <a className="lb-link" href={unitHref(first)}>{first.code}</a> : <>page <PageNo pages={pages} id={first.anchor} /></>}), feature by feature. Pronunciation can only be judged when you speak, so for that criterion the table shows how to deliver the answer: where to pause, what to stress and how to link words.
        </p>
        <ProofTable proof={proof} labels={SPEAK_LABEL} />
      </section>
      <ChapterWorkshop kind={c.kind} worked={first} next={c.groups.flatMap((g) => g.units)[1]} pages={pages} unitHref={unitHref} />
      {!unitHref && c.groups.map((gr) => (
        <Fragment key={gr.anchor}>
          {gr.units.map((u) => (
            <Fragment key={u.anchor}>
              {u.kind === "p1" ? <Part1Unit u={u} /> : u.kind === "p2" ? <Part2Unit u={u} /> : null}
            </Fragment>
          ))}
        </Fragment>
      ))}
    </div>
  );
}

function Checklist({ groups }: { groups: { crit: string; items: string[] }[] }) {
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

function Appendices({ pages, parts, vol, unitHref }: Ctx & { unitHref?: UnitHref }) {
  const t = introText(vol, bookCounts());
  const units = allUnits(parts);
  const writing = units.filter((u): u is WUnit => u.kind === "w");
  const speaking = units.filter((u) => u.kind !== "w");
  const dedupe = (xs: string[]) => [...new Map(xs.map((x) => [x.toLowerCase(), x])).values()];
  return (
    <div style={{ page: pageName("appx") }}>
      <section className="bk-part bk-part-appx">
        <h1 className="bk-part-title" id="appx">
          <span className="bk-part-letter">Reference<span style={{ fontSize: 0 }}>: </span></span>
          Appendices
        </h1>
        <p className="bk-part-blurb">Language banks, topic vocabulary, self-check lists, a progress tracker and an index of every question by topic.</p>
      </section>

      <section className="bk-chapter">
        <h2 className="bk-ch-title bk-ch-title-plain" id="appx-a">
          A · Language bank
        </h2>
        <SecTitle>{vol === "complete" ? "Linking ideas: written and spoken" : vol === "writing" ? "Linking ideas in writing" : "Linking ideas in speech"}</SecTitle>
        <table className="bk-key bk-key-tight">
          <thead>
            <tr>
              <th>Job</th>
              {vol !== "speaking" && <th>{vol === "complete" ? "In writing" : "Useful linkers"}</th>}
              {vol !== "writing" && <th>{vol === "complete" ? "In speaking" : "Useful markers"}</th>}
            </tr>
          </thead>
          <tbody>
            {C.LINKING_BANK.map(([j, w, s]) => (
              <tr key={j}>
                <th>{j}</th>
                {vol !== "speaking" && <td>{w}</td>}
                {vol !== "writing" && <td>{s}</td>}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="bk-note">{t.linkingNote}</p>
        {vol === "speaking" && (
          <div className="bk-avoid">
            <SecTitle>Spoken toolkit</SecTitle>
            <div className="bk-lang-grid">
              {C.SPOKEN_TOOLKIT.map((g) => (
                <div key={g.group}>
                  <p className="bk-mini-h">{g.group}</p>
                  <ul className="bk-list-tight">
                    {g.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
        {vol !== "speaking" && (
          <div className="bk-avoid">
            <SecTitle>Task 1 data language</SecTitle>
            <div className="bk-lang-grid">
              {C.T1_LANGUAGE.slice(0, 5).map((g) => (
                <div key={g.group}>
                  <p className="bk-mini-h">{g.group}</p>
                  <ul className="bk-list-tight">
                    {g.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="bk-chapter bk-newpage">
        <h2 className="bk-ch-title bk-ch-title-plain" id="appx-b">
          B · Topic vocabulary
        </h2>
        <p>The useful language from every plan and topic in the book, collected by topic. Learn it in chunks, and test yourself by covering the list and making a sentence with each item.</p>
        {vol !== "speaking" &&
          WRITING_TOPICS.map((t) => {
            const items = dedupe(writing.filter((u) => u.p.task === 2 && u.p.topic === t.id).flatMap((u) => u.p.plan.language));
            if (!items.length) return null;
            return (
              <div key={t.id} className="bk-avoid bk-vocab-topic">
                <p className="bk-mini-h bk-mini-h-lg">Writing · {t.label}</p>
                <Chips items={items} />
              </div>
            );
          })}
        {vol !== "writing" &&
          SPEAK_TOPICS.map((t) => {
            const items = dedupe(speaking.filter((u) => (u.kind === "p1" ? u.t.topic : u.kind === "p2" ? u.c.topic : null) === t).flatMap((u) => (u.kind === "p1" ? u.t.language : u.kind === "p2" ? u.c.language : [])));
            if (!items.length) return null;
            return (
              <div key={t} className="bk-avoid bk-vocab-topic">
                <p className="bk-mini-h bk-mini-h-lg">Speaking · {STOPIC_LABEL[t]}</p>
                <Chips items={items} />
              </div>
            );
          })}
      </section>

      <section className="bk-chapter bk-newpage">
        <h2 className="bk-ch-title bk-ch-title-plain" id="appx-c">
          C · {vol === "speaking" ? "Self-check list" : "Self-check lists"} and progress tracker
        </h2>
        <p>{vol === "writing" ? "Use these after every answer you write. Tick only what you can prove with a sentence from your answer." : vol === "speaking" ? "Use this after every answer you record. Listen back and tick only what you can prove with a sentence from your recording." : "Use these after every answer you write or record. Tick only what you can prove with a sentence from your answer."}</p>
        {vol !== "speaking" && (
          <>
            <h3 className="bk-h3">Writing Task 1</h3>
            <Checklist groups={C.WRITING_CHECKLIST[1]} />
            <h3 className="bk-h3">Writing Task 2</h3>
            <Checklist groups={C.WRITING_CHECKLIST[2]} />
          </>
        )}
        {vol !== "writing" && (
          <div className="bk-avoid">
            <h3 className="bk-h3">Speaking</h3>
            <Checklist groups={C.SPEAKING_CHECKLIST} />
          </div>
        )}
        <div className="bk-newpage">
          <h3 className="bk-h3">My progress tracker</h3>
          <table className="bk-tracker">
            <thead>
              <tr>
                <th style={{ width: "12%" }}>Date</th>
                <th style={{ width: "11%" }}>Unit</th>
                <th style={{ width: "10%" }}>Time</th>
                <th style={{ width: "12%" }}>My band</th>
                <th>What went well</th>
                <th>Focus for next time</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 22 }, (_, i) => (
                <tr key={i}>
                  <td />
                  <td />
                  <td />
                  <td />
                  <td />
                  <td />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bk-chapter bk-newpage">
        <h2 className="bk-ch-title bk-ch-title-plain" id="appx-d">
          D · Question index by topic
        </h2>
        <p>Every question in the book, by topic, so you can practise one theme across all task types.</p>
        <div className="bk-index">
          {vol !== "speaking" &&
            WRITING_TOPICS.map((t) => {
              const us = writing.filter((u) => u.p.topic === t.id);
              return us.length ? <IndexGroup key={t.id} label={`Writing · ${t.label}`} units={us} pages={pages} unitHref={unitHref} sub={(u) => (u.kind === "w" ? TYPE_LABEL[u.p.type] : "")} /> : null;
            })}
          {vol !== "writing" &&
            SPEAK_TOPICS.map((t) => {
              const us = speaking.filter((u) => (u.kind === "p1" ? u.t.topic : u.kind === "p2" ? u.c.topic : null) === t);
              return us.length ? <IndexGroup key={t} label={`Speaking · ${STOPIC_LABEL[t]}`} units={us} pages={pages} unitHref={unitHref} sub={(u) => (u.kind === "p1" ? "Part 1" : "Parts 2–3")} /> : null;
            })}
        </div>
      </section>
    </div>
  );
}

function IndexGroup({ label, units, pages, sub, unitHref }: { label: string; units: Unit[]; pages: Pages; sub: (u: Unit) => string; unitHref?: UnitHref }) {
  return (
    <div className="bk-index-group">
      <p className="bk-finder-topic">{label}</p>
      <ul>
        {units.map((u) => (
          <li key={u.anchor}>
            <a href={unitHref ? unitHref(u) : `#${u.anchor}`}>
              <span className="bk-finder-code">{u.code}</span>
              <span className="bk-toc-label">
                {unitTitle(u)} <span className="bk-index-sub">{sub(u)}</span>
              </span>
              <PageNo pages={pages} id={u.anchor} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BackCover({ vol }: { vol: BookVolume }) {
  const t = introText(vol, bookCounts());
  return (
    <section className="bk-back">
      <div>
        <p className="bk-cover-kicker">Aenglish · Academic IELTS</p>
        <p className="bk-back-title">{t.backTitle}</p>
        <ul className="bk-back-list">
          {t.backList.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="bk-back-note">{t.backNote}</p>
      </div>
      <div className="bk-back-foot">
        <span className="bk-back-brand">
          <LogoMark size={30} light />
          <span>English</span>
        </span>
        <span>{C.BOOK.publisher} · Free for Aenglish members · Not for sale</span>
      </div>
    </section>
  );
}

export default function Book({ vol, parts, pages }: Ctx) {
  return (
    <div className="bk">
      <Cover vol={vol} />
      <TitlePage vol={vol} />
      <Contents pages={pages} parts={parts} vol={vol} />
      <Intro vol={vol} />
      {parts.map((p) => (
        <Fragment key={p.key}>
          <PartOpener p={p} pages={pages} />
          {p.chapters.map((c) => {
            switch (c.kind) {
              case "w-marked":
                return <WritingMarked key={c.anchor} c={c} />;
              case "t1-guide":
                return <T1Guide key={c.anchor} c={c} />;
              case "t2-guide":
                return <T2Guide key={c.anchor} c={c} />;
              case "w-type":
                return <WritingTypeChapter key={c.anchor} c={c} pages={pages} />;
              case "s-marked":
                return <SpeakingMarked key={c.anchor} c={c} />;
              case "p1":
              case "p23":
                return <SpeakingChapter key={c.anchor} c={c} pages={pages} />;
            }
          })}
        </Fragment>
      ))}
      <Appendices pages={pages} parts={parts} vol={vol} />
      <BackCover vol={vol} />
    </div>
  );
}


/** One chapter on its own, for the web reader (/books/writing, /books/speaking). */
export function BookChapter({ c, unitHref }: { c: Chapter; unitHref: UnitHref }) {
  switch (c.kind) {
    case "w-marked":
      return <WritingMarked c={c} />;
    case "t1-guide":
      return <T1Guide c={c} />;
    case "t2-guide":
      return <T2Guide c={c} />;
    case "w-type":
      return <WritingTypeChapter c={c} pages={{}} unitHref={unitHref} />;
    case "s-marked":
      return <SpeakingMarked c={c} />;
    case "p1":
    case "p23":
      return <SpeakingChapter c={c} pages={{}} unitHref={unitHref} />;
  }
}

/** The introduction and the appendices on their own, for the web reader. */
export const BookIntro = Intro;
export function BookAppendices({ vol, parts, unitHref }: { vol: BookVolume; parts: Part[]; unitHref: UnitHref }) {
  return <Appendices pages={{}} parts={parts} vol={vol} unitHref={unitHref} />;
}
