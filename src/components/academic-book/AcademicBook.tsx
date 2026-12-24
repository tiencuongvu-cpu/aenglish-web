/**
 * The Vocabulary and Grammar books, in the same design as the Writing & Speaking book.
 * Rendered by /academic-book-print/[book] and printed to PDF by scripts/build-academic-books.mjs.
 */
import { Fragment } from "react";
import { SERIES, SERIES_LEAD } from "@/lib/academic-books/series";
import { LogoMark } from "@/components/Logo";
import { PageNo, pageName, Panel, SecTitle, TONE_ICON, type Pages, type Tone } from "@/components/book/parts";
import * as C from "@/lib/book/content";
import { sourceHref, titleOf } from "@/lib/academic-books/cite";
import type { BookOutline, LangUnit, OutlineChapter, OutlinePart } from "@/lib/academic-books/types";
import { Blocks, examScriptsIn, exercisesIn, rich } from "./blocks";

type Ctx = { o: BookOutline; pages: Pages; sample: boolean };

/** Running heads: chapter on the left, unit (or part) on the right. */
export function langRunningHeads(o: BookOutline) {
  const out = [{ name: pageName("intro"), left: "Introduction", right: o.title }];
  for (const p of o.parts)
    for (const c of p.chapters) {
      if (!c.body) continue;
      const left = `Chapter ${c.no} · ${c.title}`;
      out.push({ name: pageName(c.anchor), left, right: `Part ${p.letter} · ${p.title}` });
      for (const u of c.body.units) out.push({ name: pageName(u.code), left, right: `${u.code} · ${u.title}` });
      out.push({ name: pageName(`key-${c.no}`), left, right: "Answer key" });
    }
  return out;
}

export function langOutline(o: BookOutline) {
  return [
    { title: "Contents", anchor: "contents" },
    { title: "Introduction", anchor: "intro" },
    ...o.parts
      .filter((p) => p.chapters.some((c) => c.body))
      .map((p) => ({
        title: `Part ${p.letter} · ${p.title}`,
        anchor: p.anchor,
        children: p.chapters
          .filter((c) => c.body)
          .map((c) => ({
            title: `${c.no}. ${c.title}`,
            anchor: c.anchor,
            children: [...c.body!.units.map((u) => ({ title: `${u.code} ${u.title}`, anchor: u.code.toLowerCase() })), { title: "Answer key", anchor: `key-${c.no}` }],
          })),
      })),
  ];
}

export function CoverArt({ book }: { book: BookOutline["book"] }) {
  if (book === "listening")
    return (
      <svg viewBox="0 0 400 260" width="100%">
        {[30, 70, 110, 60, 140, 90, 170, 120, 80, 150, 100, 60, 130, 90, 50, 110, 70, 40].map((h, i) => (
          <rect key={i} x={22 + i * 20} y={130 - h / 2} width="11" height={h} rx="5.5" fill={i % 5 === 2 ? "#ffc629" : i % 7 === 4 ? "#22b573" : "#ffffff"} />
        ))}
        <rect x="120" y="214" width="160" height="34" rx="17" fill="#ffc629" />
        <text x="200" y="237" textAnchor="middle" fontSize="16" fontWeight="800" fill="#121117">Part 1 · 2 · 3 · 4</text>
      </svg>
    );
  if (book === "reading")
    return (
      <svg viewBox="0 0 400 260" width="100%">
        <rect x="40" y="16" width="200" height="228" rx="10" fill="#ffffff" />
        {[44, 66, 88, 110, 150, 172, 194, 216].map((y, i) => (
          <rect key={y} x="62" y={y} width={i % 4 === 3 ? 100 : 156} height="8" rx="4" fill={i === 1 || i === 5 ? "#ffc629" : "#d8d6e3"} />
        ))}
        <text x="52" y="52" fontSize="14" fontWeight="800" fill="#121117">A</text>
        <text x="52" y="158" fontSize="14" fontWeight="800" fill="#121117">B</text>
        {["TRUE", "FALSE", "NOT GIVEN"].map((w, i) => (
          <g key={w}>
            <rect x="260" y={40 + i * 64} width="120" height="40" rx="20" fill={i === 2 ? "#ffc629" : i === 0 ? "#22b573" : "#ffffff"} />
            <text x="320" y={66 + i * 64} textAnchor="middle" fontSize="15" fontWeight="800" fill="#121117">{w}</text>
          </g>
        ))}
      </svg>
    );
  if (book === "vocabulary")
    return (
      <svg viewBox="0 0 400 260" width="100%">
        {[
          ["mitigate", 10, 40, "#ffc629"],
          ["scarce", 150, 40, "#ffffff"],
          ["habitat loss", 230, 90, "#22b573"],
          ["tackle", 20, 110, "#ffffff"],
          ["sustainable", 110, 160, "#ffc629"],
          ["steep decline", 40, 215, "#ffffff"],
          ["incentive", 250, 200, "#ffc629"],
        ].map(([w, x, y, c]) => (
          <g key={w as string}>
            <rect x={x as number} y={(y as number) - 26} width={(w as string).length * 13 + 30} height="38" rx="19" fill={c as string} />
            <text x={(x as number) + 15} y={(y as number) - 1} fontSize="20" fontWeight="800" fill="#121117">
              {w}
            </text>
          </g>
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 400 260" width="100%">
      <rect x="10" y="20" width="170" height="44" rx="8" fill="#ffffff" />
      <rect x="190" y="20" width="60" height="44" rx="8" fill="#ffc629" />
      <rect x="260" y="20" width="130" height="44" rx="8" fill="#22b573" />
      <path d="M95 64 V110 M220 64 V110 M325 64 V110 M95 110 H325" stroke="#ffc629" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="210" cy="150" r="34" fill="#ffffff" />
      <text x="210" y="160" textAnchor="middle" fontSize="28" fontWeight="800" fill="#121117">S</text>
      <rect x="40" y="200" width="100" height="36" rx="8" fill="#ffffff" opacity="0.9" />
      <rect x="160" y="200" width="100" height="36" rx="8" fill="#ffc629" />
      <rect x="280" y="200" width="100" height="36" rx="8" fill="#ffffff" opacity="0.9" />
      <text x="90" y="224" textAnchor="middle" fontSize="15" fontWeight="800" fill="#121117">noun</text>
      <text x="210" y="224" textAnchor="middle" fontSize="15" fontWeight="800" fill="#121117">verb</text>
      <text x="330" y="224" textAnchor="middle" fontSize="15" fontWeight="800" fill="#121117">clause</text>
      <path d="M210 184 V200 M90 200 Q120 176 180 160 M330 200 Q300 176 240 160" stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.7" />
    </svg>
  );
}

function Cover({ o, sample }: { o: BookOutline; sample: boolean }) {
  const chapters = o.parts.reduce((a, p) => a + p.chapters.length, 0);
  const units = o.parts.reduce((a, p) => a + p.chapters.reduce((b, c) => b + c.units.length, 0), 0);
  return (
    <section className="bk-cover">
      <div className="bk-cover-top">
        <LogoMark size={46} light />
        <span>English</span>
      </div>
      <div className="bk-cover-main">
        <p className="bk-cover-kicker">{o.kicker}</p>
        <p className="bk-cover-title">
          Academic IELTS
          <br />
          <span>{o.short}</span>
        </p>
        <p className="bk-cover-sub">{o.subtitle}</p>
        <ul className="bk-cover-facts">
          <li>
            <strong>{chapters}</strong> chapters
            <br />
            in {o.parts.length} parts
          </li>
          <li>
            <strong>{units}</strong> units
            <br />
            each on its own pages
          </li>
          <li>
            <strong>{o.coverFact[0]}</strong> {o.coverFact[1]}
            <br />
            {o.coverFact[2]}
          </li>
        </ul>
        {sample && <p className="lb-sample-flag">Sample edition: contents and one complete chapter</p>}
      </div>
      <div className="bk-cover-art" aria-hidden="true">
        <CoverArt book={o.book} />
      </div>
      <div className="bk-cover-foot">
        <span>{C.BOOK.publisher}</span>
        <span>{C.BOOK.edition}</span>
      </div>
    </section>
  );
}

function TitlePage({ o }: { o: BookOutline }) {
  return (
    <section className="bk-front bk-titlepage">
      <div>
        <p className="bk-eyebrow">Aenglish</p>
        <p className="bk-tp-title">{o.title}</p>
        <p className="bk-tp-sub">{o.subtitle}</p>
        <p className="bk-tp-author">{C.BOOK.author}</p>
        <p className="bk-tp-link">
          <a href="#contents">Contents →</a>
        </p>
      </div>
      <div className="bk-imprint">
        <p className="bk-tp-ed">{C.BOOK.edition}</p>
        {C.IMPRINT.slice(0, 1).map((x, i) => (
          <p key={i}>{x}</p>
        ))}
        <p>Every explanation, exercise and example sentence in this book is original. Quotations marked with a code such as T2-70 or P1-46 come from the Band 9 models in Aenglish&apos;s Academic IELTS Writing &amp; Speaking, where the full answer can be read in context.</p>
        {C.IMPRINT.slice(2, 3).map((x, i) => (
          <p key={i}>{x}</p>
        ))}
      </div>
    </section>
  );
}

function Contents({ o, pages, sample }: Ctx) {
  return (
    <section className="bk-front bk-contents">
      <h2 className="bk-front-h" id="contents">
        Contents
      </h2>
      {sample && <p className="lb-toc-sample">This sample edition contains the full plan of the book and one complete chapter, marked ●. Page numbers are given for the pages it contains.</p>}
      <ol className="bk-toc lb-toc">
        <TocLine pages={pages} id="intro" label="Introduction and how to use this book" strong />
        {o.parts.map((p) => (
          <Fragment key={p.anchor}>
            <TocLine pages={pages} id={p.anchor} label={`Part ${p.letter} · ${p.title}`} part has={p.chapters.some((c) => c.body)} />
            {p.chapters.map((c) => (
              <Fragment key={c.anchor}>
                <TocLine pages={pages} id={c.anchor} label={`${c.no}  ${c.title}${c.body && sample ? "  ●" : ""}`} strong has={!!c.body} />
                {c.units.map((u) => (
                  <TocLine key={u.code} pages={pages} id={u.code.toLowerCase()} label={`${u.code}  ${u.title}`} indent has={!!c.body} />
                ))}
              </Fragment>
            ))}
          </Fragment>
        ))}
        <TocLine pages={pages} id="appx" label="Appendices" part has={false} />
        {o.appendices.map(([l, t]) => (
          <TocLine key={l} pages={pages} id={`appx-${l.toLowerCase()}`} label={`${l}  ${t}`} strong has={false} />
        ))}
      </ol>
    </section>
  );
}

function TocLine({ pages, id, label, strong, indent, part, has = true }: { pages: Pages; id: string; label: string; strong?: boolean; indent?: boolean; part?: boolean; has?: boolean }) {
  const inner = (
    <>
      <span className="bk-toc-label">{label}</span>
      <span className="bk-toc-dots" />
      {has ? <PageNo pages={pages} id={id} /> : <span className="bk-pageno lb-planned">–</span>}
    </>
  );
  return (
    <li className={`bk-toc-line ${strong ? "bk-toc-strong" : ""} ${indent ? "bk-toc-indent" : ""} ${part ? "bk-toc-part" : ""} ${has ? "" : "lb-toc-off"}`}>
      {has ? <a href={`#${id}`}>{inner}</a> : <a>{inner}</a>}
    </li>
  );
}

const COLOUR_KEY: Record<BookOutline["book"], [Tone, string, string][]> = {
  vocabulary: [
    ["try", "Try it first / Practice", "Your turn: test yourself before and after you study."],
    ["vocab", "Key words", "Each word with its class, a simple meaning and an example."],
    ["exam", "From the Band 9 models", "The words at work in real Band 9 answers, with the unit code."],
    ["colloc", "Collocations", "The words that naturally go before and after a key word."],
    ["grammar", "Word families", "The noun, verb, adjective and adverb forms of a word."],
    ["think", "Choosing the right word", "Near-synonyms compared, so you pick the precise one."],
    ["idiom", "Speaking: say it naturally", "The spoken version of written vocabulary."],
    ["trap", "Common mistakes", "Errors Vietnamese learners often make, and the fix."],
    ["learn", "Sentences to learn", "Whole sentences from the models worth memorising."],
    ["info", "Chapter guide", "What the chapter covers and where the language comes from."],
  ],
  grammar: [
    ["try", "Try it first / Practice", "Your turn: test yourself before and after you study."],
    ["info", "The rule", "What the structure is and how it is built."],
    ["grammar", "Form and patterns", "The pattern, an example and what it is used for."],
    ["exam", "From the Band 9 models", "The structure at work in real Band 9 answers, with the unit code."],
    ["think", "Using it in the test", "When the structure helps in Writing and in Speaking."],
    ["plan", "Punctuation", "The punctuation rule that goes with the structure."],
    ["trap", "Common mistakes", "Errors Vietnamese learners often make, and the fix."],
    ["learn", "Sentences to learn", "Whole sentences from the models worth memorising."],
  ],
  listening: [
    ["try", "Try it first / Practice", "Your turn: questions on a recording written for this book."],
    ["info", "The skill", "What the skill or question type tests, explained in plain English."],
    ["plan", "Step by step", "The method to use before, during and after the recording."],
    ["exam", "Worked example", "A script with the answers found and explained, line by line."],
    ["think", "Why this is Band 9", "What a Band 9 listener does that a Band 7 listener misses."],
    ["trap", "Traps", "Distractors and errors that cost Vietnamese learners marks, and the fix."],
    ["vocab", "Words to know", "Topic words and paraphrases that recordings use."],
  ],
  reading: [
    ["try", "Try it first / Practice", "Your turn: questions on a passage written for this book."],
    ["info", "The skill", "What the skill or question type tests, explained in plain English."],
    ["plan", "Step by step", "The method, with timing, for this question type."],
    ["exam", "Worked example", "A passage with each answer located and explained."],
    ["think", "Why this is Band 9", "What a Band 9 reader does that a Band 7 reader misses."],
    ["trap", "Traps", "Distractors and errors that cost Vietnamese learners marks, and the fix."],
    ["vocab", "Words to know", "Academic words and paraphrase chains from the passages."],
  ],
};

export function Intro({ o }: { o: BookOutline }) {
  return (
    <div style={{ page: pageName("intro") }}>
      <section className="bk-chapter">
        <h2 className="bk-ch-title bk-ch-title-plain" id="intro">
          Introduction
        </h2>
        <p className="bk-lead">{o.intro[0]}</p>
        {o.intro.slice(1).map((x, i) => (
          <p key={i}>{rich(x)}</p>
        ))}
        <SecTitle>How every unit is built</SecTitle>
        <table className="bk-key">
          <tbody>
            {o.howTo.map(([k, v]) => (
              <tr key={k}>
                <th>{k}</th>
                <td>{rich(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="bk-avoid">
          <SecTitle>The colour key</SecTitle>
          <p>Every kind of box has its own colour, the same as in Academic IELTS Writing &amp; Speaking, so you can find what you need at a glance.</p>
          <div className="bk-key-grid">
            {COLOUR_KEY[o.book].map(([tone, name, text]) => (
              <div key={tone + name} className={`bk-keychip bk-t-${tone}`}>
                <span className="bk-panel-icon" aria-hidden="true">{TONE_ICON[tone]}</span>
                <span>
                  <strong>{name}</strong>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
        {(o.book === "vocabulary" || o.book === "grammar") && (
          <p className="bk-note">
            A code such as <strong>T2-70 · Model A</strong> or <strong>P1-46 · Q3, Answer A</strong> tells you where a quotation comes from in Academic IELTS Writing &amp; Speaking. Read the whole answer there to see the language in context.
          </p>
        )}
        <div className="bk-avoid">
          <SecTitle>{SERIES[o.book].title}</SecTitle>
          <p>{SERIES_LEAD}</p>
          <table className="bk-key bk-key-tight">
            <tbody>
              {SERIES[o.book].rows.map(([b, x]) => (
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

function PartOpener({ p, pages }: { p: OutlinePart; pages: Pages }) {
  return (
    <section className={`bk-part ${p.tint ? "bk-part-speaking" : ""}`}>
      <h1 className="bk-part-title" id={p.anchor}>
        <span className="bk-part-letter">
          Part {p.letter}
          <span style={{ fontSize: 0 }}>: </span>
        </span>
        {p.title}
      </h1>
      <p className="bk-part-blurb">{p.blurb}</p>
      <ol className="bk-part-list">
        {p.chapters.map((c) => (
          <li key={c.anchor}>
            <span className="bk-part-no">{c.no}</span>
            <span className="bk-toc-label">{c.title}</span>
            {c.body ? <PageNo pages={pages} id={c.anchor} /> : <span className="bk-pageno lb-planned-light">–</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}

function UnitHead({ u }: { u: LangUnit }) {
  return (
    <header className="bk-unit-head" id={u.code.toLowerCase()}>
      <div className="bk-unit-kicker">
        <span className="bk-code">{u.code}</span>
        <span>{u.kicker}</span>
        <span className="bk-topic">{u.topic}</span>
      </div>
      <h4 className="bk-unit-title">{u.title}</h4>
    </header>
  );
}

export function Chapter({ c, p, pages }: { c: OutlineChapter; p: OutlinePart; pages: Pages }) {
  const body = c.body!;
  const keyId = `key-${c.no}`;
  const allEx = [...body.units.flatMap((u) => exercisesIn(u.blocks).map((e) => ({ e, u: u.code }))), ...exercisesIn(body.review ?? []).map((e) => ({ e, u: "Review" }))];
  const scripts = [...body.units.flatMap((u) => examScriptsIn(u.blocks)), ...examScriptsIn(body.review ?? [])];
  return (
    <div>
      <section className="bk-chapter" style={{ page: pageName(c.anchor) }}>
        <header className="bk-ch-head">
          <span className="bk-ch-no">{c.no}</span>
          <div>
            <p className="bk-ch-kicker">{body.kicker}</p>
            <h2 className="bk-ch-title" id={c.anchor}>
              {c.title}
            </h2>
          </div>
        </header>
        {body.intro.map((x, i) => (
          <p key={i} className={i === 0 ? "bk-lead" : ""}>
            {rich(x)}
          </p>
        ))}
        <Panel tone="info" title="What this chapter covers">
          <ul className="bk-think">
            {body.covers.map((x, i) => (
              <li key={i}>{rich(x)}</li>
            ))}
          </ul>
        </Panel>
        <div className="bk-finder">
          <SecTitle icon="⌕">Units in this chapter</SecTitle>
          <ul className="lb-unitlist">
            {body.units.map((u) => (
              <li key={u.code}>
                <a href={`#${u.code.toLowerCase()}`}>
                  <span className="bk-finder-code">{u.code}</span>
                  <span className="bk-toc-label">{u.title}</span>
                  <PageNo pages={pages} id={u.code.toLowerCase()} />
                </a>
              </li>
            ))}
            {body.review && (
              <li>
                <a href={`#review-${c.no}`}>
                  <span className="bk-finder-code">✓</span>
                  <span className="bk-toc-label">Chapter review</span>
                  <PageNo pages={pages} id={`review-${c.no}`} />
                </a>
              </li>
            )}
            <li>
              <a href={`#${keyId}`}>
                <span className="bk-finder-code">✓</span>
                <span className="bk-toc-label">Answer key</span>
                <PageNo pages={pages} id={keyId} />
              </a>
            </li>
          </ul>
        </div>
        {body.sources && (
          <div className="bk-finder bk-avoid">
            <SecTitle icon="★" sub="in Academic IELTS Writing & Speaking">
              Where the examples come from
            </SecTitle>
            <div className="bk-finder-cols">
              {body.sources.map((g) => (
                <div key={g.label} className="bk-avoid bk-finder-group">
                  <p className="bk-finder-topic">{g.label}</p>
                  <ul>
                    {g.codes.map((code) => (
                      <li key={code}>
                        <a href={sourceHref(code)}>
                          <span className="bk-finder-code">{code}</span>
                          <span className="bk-toc-label">{titleOf(code)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
      {body.units.map((u) => (
        <section key={u.code} className="bk-unit" style={{ page: pageName(u.code) }}>
          <UnitHead u={u} />
          <Blocks blocks={u.blocks} chapter={String(c.no)} />
        </section>
      ))}
      {body.review && (
        <section className="bk-unit" style={{ page: pageName(c.anchor) }}>
          <header className="bk-unit-head" id={`review-${c.no}`}>
            <div className="bk-unit-kicker">
              <span className="bk-code">Review</span>
              <span>Chapter {c.no} · {c.title}</span>
              <span className="bk-topic">Part {p.letter}</span>
            </div>
            <h4 className="bk-unit-title">Chapter review</h4>
          </header>
          <Blocks blocks={body.review} chapter={String(c.no)} />
        </section>
      )}
      <section className="bk-unit lb-key" style={{ page: pageName(keyId) }}>
        <header className="bk-unit-head" id={keyId}>
          <div className="bk-unit-kicker">
            <span className="bk-code">Key</span>
            <span>Chapter {c.no} · {c.title}</span>
          </div>
          <h4 className="bk-unit-title">Answer key</h4>
        </header>
        <div className="lb-key-cols">
          {allEx.map(({ e, u }) => (
            <div key={e.id} className="lb-key-ex">
              <p className="lb-key-h">
                <span className="lb-ex-id">{e.id}</span> {e.title} <span className="lb-key-u">{u}</span>
              </p>
              <ol>
                {e.answers.map((a, i) => (
                  <li key={i}>{rich(a)}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        {scripts.map((x) => (
          <Blocks
            key={x.id}
            chapter={String(c.no)}
            blocks={[{ k: "script", id: x.script!.id, title: x.title, sub: `Script for ${x.id} · ${x.script!.intro}`, lines: x.script!.lines }]}
          />
        ))}
      </section>
    </div>
  );
}

function BackCover({ o }: { o: BookOutline }) {
  return (
    <section className="bk-back">
      <div>
        <p className="bk-cover-kicker">Aenglish · Academic IELTS</p>
        <p className="bk-back-title">{o.back}</p>
        <ul className="bk-back-list">
          {o.parts.map((p) => (
            <li key={p.anchor}>
              <strong>{p.title}:</strong> {p.blurb}
            </li>
          ))}
        </ul>
        <p className="bk-back-note">The companion to Academic IELTS Writing &amp; Speaking. Practise with AI marking at aenglish.online.</p>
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

export default function AcademicBook({ o, pages, sample }: Ctx) {
  return (
    <div className="bk lb">
      <Cover o={o} sample={sample} />
      <TitlePage o={o} />
      <Contents o={o} pages={pages} sample={sample} />
      <Intro o={o} />
      {o.parts.map((p) =>
        p.chapters.some((c) => c.body) ? (
          <Fragment key={p.anchor}>
            <PartOpener p={p} pages={pages} />
            {p.chapters.map((c) => (c.body ? <Chapter key={c.anchor} c={c} p={p} pages={pages} /> : null))}
          </Fragment>
        ) : null,
      )}
      <BackCover o={o} />
    </div>
  );
}
