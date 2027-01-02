/**
 * Web readers for the Academic IELTS Writing and Speaking books and the Core English books A1–C2.
 * They reuse the printed book's own components, so the web page and the PDF read the same.
 * Every page has a "Practise" link back to the learning area, and the PDF download.
 */
import Link from "next/link";
import CourseTabs from "@/components/course/CourseTabs";
import BookToc from "./BookToc";
import { coreToc, refToc, type Toc, volToc } from "@/lib/book/toc";
import IeltsTabs from "@/components/ielts/IeltsTabs";
import type { ReactNode } from "react";
import { BookAppendices, BookChapter, BookIntro } from "@/components/book/Book";
import { Part1Unit, Part2Unit, WritingUnit } from "@/components/book/units";
import Check from "@/components/coursebook/Check";
import { Back, HowToUse } from "@/components/coursebook/CourseBook";
import Unit from "@/components/coursebook/Unit";
import { GrammarKey, GrammarLevel, VocabLevel, WordIndex } from "@/components/coursebook/RefBooks";
import { levelName, REF_INFO, REF_LEVELS, refHref, refPdf, unitsOf, type RefBook } from "@/lib/book/reference";
import { BOOK_FILES, BOOK_INFO } from "@/lib/book/files";
import { unitTitle, type Unit as BookUnit } from "@/lib/book/build";
import { planOf } from "@/lib/course/framework";
import { coursePath } from "@/lib/course/online";
import type { Level } from "@/lib/course/types";
import {
  bookName,
  bookShelf,
  coreBookHref,
  coreItemCode,
  coreItemHref,
  coreItems,
  coreItemTitle,
  volChapterHref,
  volChapters,
  volParts,
  volUnit,
  volUnitHref,
  type VolBook,
} from "@/lib/book/web";

/* ---------- shared bits ---------- */

/** The frame of every book page: tabs on top, the contents beside the page (a button on phones), then the sheet. */
export function BookFrame({ tabs, toc, children }: { tabs?: ReactNode; toc?: Toc; children: ReactNode }) {
  const page = <div className="bk px-3">{children}</div>;
  return (
    <main className="bkw py-8 sm:py-10">
      {tabs && <div className="container-x mb-6 max-w-4xl">{tabs}</div>}
      {toc ? (
        <div className="xl:mx-auto xl:grid xl:max-w-[1230px] xl:grid-cols-[272px_minmax(0,1fr)] xl:gap-5 xl:pl-3">
          <BookToc key={`${toc.href} ${hereOf(toc)}`} toc={toc} />
          <div className="min-w-0">{page}</div>
        </div>
      ) : (
        page
      )}
    </main>
  );
}

/** The open page's address, so the list starts afresh on each page. */
const hereOf = (t: Toc) => t.groups.flatMap((g) => g.items.flatMap((i) => [i, ...(i.subs ?? [])])).find((x) => x.here)?.href;

function Shell({ crumbs, children, nav, actions, tabs, toc }: { crumbs: ReactNode; children: ReactNode; nav?: ReactNode; actions?: ReactNode; tabs?: ReactNode; toc?: Toc }) {
  return (
    <BookFrame tabs={tabs} toc={toc}>
      <div className="lb-web-top">
        <p className="lb-web-crumbs">{crumbs}</p>
        {actions && <div className="lb-web-actions">{actions}</div>}
      </div>
      {children}
      {nav}
    </BookFrame>
  );
}

/** The units of a chapter on a book's contents page, each one a link. */
export function TocSubs({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="lb-web-subs">
      {items.map((x) => (
        <li key={x.href}>
          <Link href={x.href} prefetch={false}>
            {x.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Actions({ pdf, practice, practiceLabel }: { pdf: string | null; practice: string; practiceLabel: string }) {
  return (
    <>
      <Link href={practice}>{practiceLabel} →</Link>
      {pdf && (
        <a href={pdf} download>
          Download PDF
        </a>
      )}
    </>
  );
}

const VOL_PRACTICE: Record<VolBook, { href: string; label: string }> = {
  writing: { href: "/ielts/learn/writing", label: "Learn and practise Writing" },
  speaking: { href: "/ielts/learn/speaking", label: "Learn and practise Speaking" },
};
const volPdf = (v: VolBook) => (BOOK_FILES[v] ? `/downloads/file/${v}` : null);

/* ---------- Writing and Speaking books ---------- */

export function VolContents({ v }: { v: VolBook }) {
  const info = BOOK_INFO[v];
  const parts = volParts(v);
  const first = volChapters(v)[0];
  return (
    <Shell
      tabs={<IeltsTabs active="books" />}
      crumbs={
        <>
          <Link href="/books">Books</Link> › {info.title}
        </>
      }
      actions={<Actions pdf={volPdf(v)} practice={VOL_PRACTICE[v].href} practiceLabel={VOL_PRACTICE[v].label} />}
      nav={
        <nav className="lb-web-nav">
          <Link href="/books">← All books</Link>
          <Link href={volChapterHref(v, first.c.no)}>Start: Chapter {first.c.no} →</Link>
        </nav>
      }
    >
      <section className="bk-sheet">
        <p className="bk-eyebrow">Academic IELTS · read online</p>
        <h1 className="bk-tp-title" style={{ marginTop: "3mm" }}>
          {info.title}
        </h1>
        <p className="bk-tp-sub">{info.blurb}</p>
        <h2 className="bk-h3" style={{ marginTop: "8mm" }}>
          Contents
        </h2>
        <p>
          <a className="lb-link" href="#intro">
            Introduction: how to use this book
          </a>
        </p>
        {parts.map((p) => (
          <div key={p.anchor} className="lb-web-toc">
            <p className="bk-toc-part" style={{ marginTop: "5mm" }}>
              <span style={{ display: "block", padding: "2mm 3mm" }}>
                Part {p.letter} · {p.title}
              </span>
            </p>
            <p className="bk-note" style={{ margin: "2mm 0" }}>
              {p.blurb}
            </p>
            {p.chapters.map((c) => (
              <div key={c.anchor}>
                <Link href={volChapterHref(v, c.no)}>
                  <span className="bk-finder-code">{c.no}</span>
                  <span className="bk-toc-label" style={{ fontWeight: 800 }}>
                    {c.title}
                  </span>
                </Link>
                {"groups" in c && (
                  <p className="bk-toc-sub" style={{ margin: "0 0 1mm 14mm" }}>
                    {c.groups.reduce((n, g) => n + g.units.length, 0)} questions with Band 9 models
                  </p>
                )}
              </div>
            ))}
          </div>
        ))}
        <div className="lb-web-toc">
          <Link href={`/books/${v}/appendices`}>
            <span className="bk-finder-code">★</span>
            <span className="bk-toc-label" style={{ fontWeight: 800 }}>
              Appendices: language banks, self-check lists and the index
            </span>
          </Link>
        </div>
      </section>
      <section className="bk-sheet" id="intro">
        <BookIntro vol={v} />
      </section>
    </Shell>
  );
}

export function VolChapter({ v, no }: { v: VolBook; no: number }) {
  const all = volChapters(v);
  const i = all.findIndex((x) => x.c.no === no);
  if (i < 0) return null;
  const { c, p } = all[i];
  const prev = all[i - 1];
  const next = all[i + 1];
  const info = BOOK_INFO[v];
  return (
    <Shell
      toc={volToc(v, String(no))}
      tabs={<IeltsTabs active="books" />}
      crumbs={
        <>
          <Link href="/books">Books</Link> › <Link href={`/books/${v}`}>{info.title}</Link> › Part {p.letter} · {p.title}
        </>
      }
      actions={<Actions pdf={volPdf(v)} practice={VOL_PRACTICE[v].href} practiceLabel={VOL_PRACTICE[v].label} />}
      nav={
        <nav className="lb-web-nav">
          {prev ? <Link href={volChapterHref(v, prev.c.no)}>← {prev.c.no}. {prev.c.title}</Link> : <Link href={`/books/${v}`}>← Contents</Link>}
          {next ? <Link href={volChapterHref(v, next.c.no)}>{next.c.no}. {next.c.title} →</Link> : <Link href={`/books/${v}/appendices`}>Appendices →</Link>}
        </nav>
      }
    >
      <section className="bk-sheet">
        <BookChapter c={c} unitHref={volUnitHref(v)} />
      </section>
    </Shell>
  );
}

function practiceHref(u: BookUnit) {
  if (u.kind === "w") return `/writing/${u.p.id}`;
  if (u.kind === "p1") return `/speaking/${u.t.id}`;
  return `/speaking/${u.c.id}`;
}

export function VolUnit({ v, no, code }: { v: VolBook; no: number; code: string }) {
  const r = volUnit(v, no, code);
  if (!r) return null;
  const { u, c, prev, next } = r;
  const info = BOOK_INFO[v];
  const href = volUnitHref(v);
  return (
    <Shell
      toc={volToc(v, String(c.no), u.code)}
      tabs={<IeltsTabs active="books" />}
      crumbs={
        <>
          <Link href="/books">Books</Link> › <Link href={`/books/${v}`}>{info.title}</Link> › <Link href={volChapterHref(v, c.no)}>{c.no}. {c.title}</Link> › {u.code}
        </>
      }
      actions={<Actions pdf={volPdf(v)} practice={practiceHref(u)} practiceLabel={v === "writing" ? "Write this one with AI marking" : "Answer this one with AI marking"} />}
      nav={
        <nav className="lb-web-nav">
          {prev ? <Link href={href(prev)}>← {prev.code} {unitTitle(prev)}</Link> : <Link href={volChapterHref(v, c.no)}>← Chapter {c.no}</Link>}
          {next ? <Link href={href(next)}>{next.code} {unitTitle(next)} →</Link> : <Link href={volChapterHref(v, c.no)}>Chapter {c.no} →</Link>}
        </nav>
      }
    >
      <section className="bk-sheet">{u.kind === "w" ? <WritingUnit u={u} /> : u.kind === "p1" ? <Part1Unit u={u} /> : <Part2Unit u={u} />}</section>
    </Shell>
  );
}

export function VolAppendices({ v }: { v: VolBook }) {
  const info = BOOK_INFO[v];
  return (
    <Shell
      toc={volToc(v, "appendices")}
      tabs={<IeltsTabs active="books" />}
      crumbs={
        <>
          <Link href="/books">Books</Link> › <Link href={`/books/${v}`}>{info.title}</Link> › Appendices
        </>
      }
      actions={<Actions pdf={volPdf(v)} practice={VOL_PRACTICE[v].href} practiceLabel={VOL_PRACTICE[v].label} />}
      nav={
        <nav className="lb-web-nav">
          <Link href={`/books/${v}`}>← Contents</Link>
        </nav>
      }
    >
      <section className="bk-sheet">
        <BookAppendices vol={v} parts={volParts(v)} unitHref={volUnitHref(v)} />
      </section>
    </Shell>
  );
}

/* ---------- Core English A1–C2 ---------- */

const corePdf = (level: Level) => `/course/${level.toLowerCase()}/book`;

export function CoreContents({ level }: { level: Level }) {
  const L = planOf(level)!;
  const ielts = level.startsWith("I");
  const items = coreItems(level);
  return (
    <Shell
      tabs={<CourseTabs active="books" level={level} />}
      crumbs={
        <>
          <Link href={bookShelf(level)}>Books</Link> › {bookName(level)}
        </>
      }
      actions={<Actions pdf={corePdf(level)} practice={`/course/${level.toLowerCase()}`} practiceLabel={level.startsWith("I") || level.startsWith("G") ? "Learn the course online" : `Learn ${level} online`} />}
      nav={
        <nav className="lb-web-nav">
          <Link href={bookShelf(level)}>← All books</Link>
          {items[0] && <Link href={coreItemHref(coreItemCode(items[0]))}>Start: Unit 1 →</Link>}
        </nav>
      }
    >
      <section className="bk-sheet">
        <p className="bk-eyebrow">{ielts ? "Aenglish Academic IELTS" : "Core English"} · read online</p>
        <h1 className="bk-tp-title" style={{ marginTop: "3mm" }}>
          {bookName(level)}
        </h1>
        <p className="bk-tp-sub">
          {ielts ? `IELTS ${L.ielts}` : `${L.name} · IELTS ${L.ielts}`}. {L.aim}
        </p>
        <h2 className="bk-h3" style={{ marginTop: "8mm" }}>
          Contents
        </h2>
        <div className="lb-web-toc">
          <p>
            <a className="lb-link" href="#intro">
              How to use this book
            </a>
          </p>
          {items.map((it) => {
            const code = coreItemCode(it);
            return (
              <div key={code}>
                <Link href={coreItemHref(code)}>
                  <span className="bk-finder-code">{code}</span>
                  <span className="bk-toc-label" style={{ fontWeight: 800 }}>
                    {coreItemTitle(it)}
                  </span>
                </Link>
                <p className="bk-toc-sub" style={{ margin: "0 0 1mm 14mm" }}>
                  {it.kind === "unit" ? `${it.u.theme} · ${it.u.ielts}` : it.c.covers}
                </p>
              </div>
            );
          })}
          <Link href={`${coreBookHref(level)}/answers`}>
            <span className="bk-finder-code">★</span>
            <span className="bk-toc-label" style={{ fontWeight: 800 }}>
              Audio scripts and answer key
            </span>
          </Link>
        </div>
      </section>
      <section className="bk-sheet" id="intro">
        <HowToUse ielts={ielts} />
      </section>
    </Shell>
  );
}

export function CoreItemPage({ level, code }: { level: Level; code: string }) {
  const items = coreItems(level);
  const i = items.findIndex((it) => coreItemCode(it).toLowerCase() === code.toLowerCase());
  if (i < 0) return null;
  const it = items[i];
  const prev = items[i - 1];
  const next = items[i + 1];
  const c = coreItemCode(it);
  return (
    <Shell
      toc={coreToc(level, c)}
      tabs={<CourseTabs active="books" level={level} />}
      crumbs={
        <>
          <Link href={bookShelf(level)}>Books</Link> › <Link href={coreBookHref(level)}>{bookName(level)}</Link> › {coreItemTitle(it)}
        </>
      }
      actions={<Actions pdf={corePdf(level)} practice={coursePath(c)} practiceLabel="Do this unit online" />}
      nav={
        <nav className="lb-web-nav">
          {prev ? <Link href={coreItemHref(coreItemCode(prev))}>← {coreItemTitle(prev)}</Link> : <Link href={coreBookHref(level)}>← Contents</Link>}
          {next ? <Link href={coreItemHref(coreItemCode(next))}>{coreItemTitle(next)} →</Link> : <Link href={`${coreBookHref(level)}/answers`}>Answer key →</Link>}
        </nav>
      }
    >
      <section className="bk-sheet">{it.kind === "unit" ? <Unit u={it.u} vn={false} /> : <Check c={it.c} vn={false} />}</section>
    </Shell>
  );
}

export function CoreAnswers({ level }: { level: Level }) {
  const items = coreItems(level);
  return (
    <Shell
      toc={coreToc(level, "answers")}
      tabs={<CourseTabs active="books" level={level} />}
      crumbs={
        <>
          <Link href={bookShelf(level)}>Books</Link> › <Link href={coreBookHref(level)}>{bookName(level)}</Link> › Audio scripts and answer key
        </>
      }
      actions={<Actions pdf={corePdf(level)} practice={`/course/${level.toLowerCase()}`} practiceLabel={level.startsWith("I") || level.startsWith("G") ? "Learn the course online" : `Learn ${level} online`} />}
      nav={
        <nav className="lb-web-nav">
          <Link href={coreBookHref(level)}>← Contents</Link>
        </nav>
      }
    >
      <section className="bk-sheet">
        <Back units={items.flatMap((x) => (x.kind === "unit" ? [x.u] : []))} checks={items.flatMap((x) => (x.kind === "check" ? [x.c] : []))} />
      </section>
    </Shell>
  );
}

/* ---------- Core English Grammar and Vocabulary A1–C2 ---------- */

const refBack = (b: RefBook) => (b === "grammar" ? { part: "answers", label: "Answers to Check yourself" } : { part: "index", label: "Index of words A–Z" });

export function RefContents({ b }: { b: RefBook }) {
  const info = REF_INFO[b];
  const back = refBack(b);
  return (
    <Shell
      tabs={<CourseTabs active="books" />}
      crumbs={
        <>
          <Link href="/books#core-reference">Books</Link> › {info.title}
        </>
      }
      actions={<Actions pdf={refPdf(b)} practice="/course" practiceLabel="Learn Core English online" />}
      nav={
        <nav className="lb-web-nav">
          <Link href="/books#core-reference">← All books</Link>
          <Link href={refHref(b, "a1")}>Start: A1 →</Link>
        </nav>
      }
    >
      <section className="bk-sheet">
        <p className="bk-eyebrow">Core English · read online</p>
        <h1 className="bk-tp-title" style={{ marginTop: "3mm" }}>
          {info.title}
        </h1>
        <p className="bk-tp-sub">{info.blurb}</p>
        <h2 className="bk-h3" style={{ marginTop: "8mm" }}>
          Contents
        </h2>
        <div className="lb-web-toc">
          {REF_LEVELS.map((lv) => (
            <div key={lv}>
              <Link href={refHref(b, lv)}>
                <span className="bk-finder-code">{lv}</span>
                <span className="bk-toc-label" style={{ fontWeight: 800 }}>
                  {levelName(lv)}
                </span>
              </Link>
              <TocSubs items={unitsOf(lv).map((u) => ({ href: `${refHref(b, lv)}#${b === "grammar" ? "g" : "v"}-${u.code.toLowerCase()}`, label: b === "grammar" ? u.grammar.title : u.theme }))} />
            </div>
          ))}
          <Link href={refHref(b, back.part)}>
            <span className="bk-finder-code">★</span>
            <span className="bk-toc-label" style={{ fontWeight: 800 }}>
              {back.label}
            </span>
          </Link>
        </div>
      </section>
    </Shell>
  );
}

export function RefPage({ b, part }: { b: RefBook; part: string }) {
  const info = REF_INFO[b];
  const back = refBack(b);
  const lv = REF_LEVELS.find((l) => l.toLowerCase() === part);
  const i = lv ? REF_LEVELS.indexOf(lv) : REF_LEVELS.length;
  const prev = REF_LEVELS[i - 1];
  const next = REF_LEVELS[i + 1];
  return (
    <Shell
      toc={refToc(b, part, back)}
      tabs={<CourseTabs active="books" level={lv} />}
      crumbs={
        <>
          <Link href="/books#core-reference">Books</Link> › <Link href={refHref(b)}>{info.title}</Link> › {lv ? `${lv} ${levelName(lv)}` : back.label}
        </>
      }
      actions={<Actions pdf={refPdf(b)} practice={lv ? `/course/${lv.toLowerCase()}` : "/course"} practiceLabel={lv ? `Learn ${lv} online` : "Learn Core English online"} />}
      nav={
        <nav className="lb-web-nav">
          {prev ? <Link href={refHref(b, prev)}>← {prev}</Link> : <Link href={refHref(b)}>← Contents</Link>}
          {lv ? next ? <Link href={refHref(b, next)}>{next} →</Link> : <Link href={refHref(b, back.part)}>{back.label} →</Link> : <Link href={refHref(b)}>Contents →</Link>}
        </nav>
      }
    >
      <section className="bk-sheet">
        {lv ? b === "grammar" ? <GrammarLevel level={lv} web /> : <VocabLevel level={lv} web /> : b === "grammar" ? <GrammarKey levels={REF_LEVELS} /> : <WordIndex web />}
      </section>
    </Shell>
  );
}
