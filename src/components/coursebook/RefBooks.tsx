/**
 * The Core English Grammar and Vocabulary books (A1–C2): one level per chapter, built from the units with
 * the same parts as the course books (GrammarRef, VocabList), so the reference books and the course always match.
 * Used by the web readers (/books/core-grammar, /books/core-vocabulary) and the print view (/course-print/grammar).
 */
import Link from "next/link";
import { Fragment } from "react";
import { pageName, Panel } from "@/components/book/parts";
import type { Level } from "@/lib/course/types";
import { checkItems, grammarNext, levelName, REF_INFO, REF_LEVELS, unitsOf, vocabNext, wordIndex, type RefBook } from "@/lib/book/reference";
import { COURSE_BOOK } from "./CourseBook";
import { GrammarRef, VocabList } from "./Unit";
import { unitLabel } from "@/lib/course/types";

/** "Go further" line: links on the web, plain chapter names in print. */
function Further({ links, web }: { links: { book: string; label: string; href: string }[]; web: boolean }) {
  if (!links.length) return null;
  return (
    <p className="cb-ref-further">
      <b>Go further toward Band 9:</b>{" "}
      {links.map((l, i) => (
        <Fragment key={l.href}>
          {i > 0 && "; "}
          {web ? <Link href={l.href}>{`${l.book}, ${l.label}`}</Link> : `${l.book}, ${l.label}`}
        </Fragment>
      ))}
    </p>
  );
}

function LevelHead({ book, level }: { book: RefBook; level: Level }) {
  const units = unitsOf(level);
  return (
    <>
      <p className="bk-eyebrow">{book === "grammar" ? "Core English Grammar" : "Core English Vocabulary"}</p>
      <h2 className="bk-ch-title bk-ch-title-plain" id={`${book}-${level.toLowerCase()}`}>
        {level} {levelName(level)}
      </h2>
      <p className="cb-ref-lead">
        {book === "grammar"
          ? `${units.length} grammar points from the ${level} course book, in unit order.`
          : `${units.reduce((n, u) => n + u.vocab.items.length, 0)} key words from the ${level} course book, unit by unit.`}
      </p>
    </>
  );
}

export function GrammarLevel({ level, web = false }: { level: Level; web?: boolean }) {
  const items = checkItems(level);
  return (
    <section className="bk-chapter bk-newpage" style={{ page: pageName(`g-${level.toLowerCase()}`) }}>
      <LevelHead book="grammar" level={level} />
      {unitsOf(level).map((u) => (
        <div key={u.code} className="cb-ref-unit" id={`g-${u.code.toLowerCase()}`}>
          <h3 className="bk-h3">
            <span className="bk-code">{u.code}</span> {u.grammar.title}
          </h3>
          <p className="cb-ref-from">
            From {unitLabel(u.no)} · {u.title}
            {web && (
              <>
                {" · "}
                <Link href={`/course/${level.toLowerCase()}/${u.code.toLowerCase()}`}>practise it in the unit</Link>
              </>
            )}
          </p>
          <GrammarRef u={u} vn={false} />
          <Further links={grammarNext(u.code)} web={web} />
        </div>
      ))}
      <Panel tone="try" title={`Check yourself: ${level}`} sub="Each sentence has one mistake. Correct it. The answers are at the back of the book.">
        <ol className="cb-ref-check">
          {items.map(([code, wrong], i) => (
            <li key={i}>
              {wrong} <span className="cb-ref-code">{code}</span>
            </li>
          ))}
        </ol>
      </Panel>
    </section>
  );
}

export function GrammarKey({ levels }: { levels: Level[] }) {
  return (
    <section className="bk-chapter bk-newpage" style={{ page: pageName("appx") }}>
      <h2 className="bk-ch-title bk-ch-title-plain" id="grammar-key">
        Answers to Check yourself
      </h2>
      {levels.map((level) => (
        <div key={level} className="cb-key bk-avoid">
          <p className="cb-script-head">
            <span className="bk-code">{level}</span> {levelName(level)}
          </p>
          <ol className="cb-ref-answers">
            {checkItems(level).map(([, , right, why], i) => (
              <li key={i}>
                {right} <span className="cb-ref-why">{why}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}

export function VocabLevel({ level, web = false }: { level: Level; web?: boolean }) {
  return (
    <section className="bk-chapter bk-newpage" style={{ page: pageName(`v-${level.toLowerCase()}`) }}>
      <LevelHead book="vocabulary" level={level} />
      {unitsOf(level).map((u) => (
        <div key={u.code} className="cb-ref-unit" id={`v-${u.code.toLowerCase()}`}>
          <h3 className="bk-h3">
            <span className="bk-code">{u.code}</span> {u.theme}
          </h3>
          <p className="cb-ref-from">
            {unitLabel(u.no)} · {u.title}
            {web && (
              <>
                {" · "}
                <Link href={`/course/${level.toLowerCase()}/${u.code.toLowerCase()}`}>see the words in the unit</Link>
              </>
            )}
          </p>
          <VocabList u={u} vn />
          <Further links={vocabNext(u.code)} web={web} />
        </div>
      ))}
    </section>
  );
}

export function WordIndex({ web = false }: { web?: boolean }) {
  const words = wordIndex();
  const groups = new Map<string, typeof words>();
  for (const w of words) {
    const k = /^[a-z]/i.test(w.word) ? w.word[0].toUpperCase() : "#";
    groups.set(k, [...(groups.get(k) ?? []), w]);
  }
  return (
    <section className="bk-chapter bk-newpage" style={{ page: pageName("appx") }}>
      <h2 className="bk-ch-title bk-ch-title-plain" id="word-index">
        Index of words A–Z
      </h2>
      <p className="cb-ref-lead">{words.length} words and phrases. The code shows the unit that teaches each one: B1-03 is Unit 3 of the B1 book.</p>
      <div className="cb-ref-index">
        {[...groups.entries()].map(([k, list]) => (
          <div key={k} className="cb-ref-index-group">
            <p className="cb-ref-index-letter">{k}</p>
            {list.map((w) => (
              <p key={w.word} className="cb-ref-index-row">
                {w.word}{" "}
                {w.codes.map((c, i) => (
                  <Fragment key={c}>
                    {i > 0 && ", "}
                    {web ? (
                      <Link className="cb-ref-code" href={`/books/core-vocabulary/${c.slice(0, 2).toLowerCase()}#v-${c.toLowerCase()}`}>
                        {c}
                      </Link>
                    ) : (
                      <span className="cb-ref-code">{c}</span>
                    )}
                  </Fragment>
                ))}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/** The whole printed book: title page, contents, the six levels, then the answers or the A–Z index. */
export function RefBookPrint({ book }: { book: RefBook }) {
  const info = REF_INFO[book];
  const levels = REF_LEVELS;
  return (
    <div className="bk">
      <section className="bk-front bk-titlepage">
        <div>
          <p className="bk-eyebrow">Aenglish Core English</p>
          <p className="bk-tp-title">{info.title}</p>
          <p className="bk-tp-sub">{info.sub}</p>
          <p className="bk-tp-author">{COURSE_BOOK.author}</p>
        </div>
        <div className="bk-imprint">
          <p className="bk-tp-ed">{COURSE_BOOK.edition}</p>
          <p>{info.blurb}</p>
          <p>
            © 2026 Aenglish (aenglish.online). For Aenglish students and teachers. All examples are original and were written for Aenglish to the
            CEFR. IELTS is a registered trademark of the University of Cambridge, the British Council and IDP Education Australia. This book is
            independent and not endorsed by them.
          </p>
        </div>
      </section>
      <section className="bk-front">
        <h2 className="bk-front-h" id="contents">
          Contents
        </h2>
        <table className="cb-maptable">
          <thead>
            <tr>
              <th>Level</th>
              <th>{book === "grammar" ? "Grammar points" : "Topics"}</th>
            </tr>
          </thead>
          <tbody>
            {levels.map((lv) => (
              <tr key={lv}>
                <th>
                  <span className="cb-map-no">{lv}</span>
                  {levelName(lv)}
                </th>
                <td>
                  {unitsOf(lv)
                    .map((u) => (book === "grammar" ? u.grammar.title : u.theme))
                    .join(" · ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {levels.map((lv) => (book === "grammar" ? <GrammarLevel key={lv} level={lv} /> : <VocabLevel key={lv} level={lv} />))}
      {book === "grammar" ? <GrammarKey levels={levels} /> : <WordIndex />}
    </div>
  );
}
