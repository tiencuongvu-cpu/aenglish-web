import Link from "next/link";
import { coreItemHref } from "@/lib/book/web";
import { notFound } from "next/navigation";
import LessonBody from "@/components/LessonBody";
import LevelChip from "@/components/LevelChip";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { LessonProgressProvider, LessonScoreCard } from "@/components/progress/LessonProgress";
import { parseLesson } from "@/lib/lesson";
import { enrichVocab } from "@/lib/dictionary/enrich";
import { exercisesOf } from "@/lib/progress/study";
import { UNIT_PARTS } from "@/lib/course/framework";
import { courseGate } from "@/components/MembersOnly";
import { band9Links } from "@/lib/course/band9";
import { courseNameOf, coursePath, isExamLevel, coursePost, findCheck, findUnit, isLevel, levelItems, levelLabel, sheetOf, unitSlug } from "@/lib/course/online";
import { SHEET_NAME } from "@/lib/course/practice";
import { isCambridge, unitLabel } from "@/lib/course/types";

// Course units are for students on a course (courseGate), so the page is rendered per request.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ level: string; code: string }> }) {
  const post = coursePost(unitSlug((await params).code));
  const name = post ? courseNameOf(post.level ?? "") : "Aenglish courses";
  return { title: post ? `${post.title} · ${name}` : name, description: post?.excerpt };
}

export default async function CourseUnitPage({ params }: { params: Promise<{ level: string; code: string }> }) {
  const { level, code } = await params;
  const lv = level.toUpperCase();
  const slug = unitSlug(code);
  const post = coursePost(slug);
  if (!isLevel(lv) || !post || !code.toUpperCase().startsWith(lv)) notFound();
  const gate = await courseGate(lv);
  if (gate) return gate;
  const COURSE_NAME = courseNameOf(lv);
  const sheet = sheetOf(code);
  if (sheet) return <SheetPage lv={lv} code={sheet.code} sheet={sheet.sheet} slug={slug} body={post.body} />;
  const unit = findUnit(code);
  const check = unit ? null : findCheck(code);
  const blocks = parseLesson(post.body);
  const sections = blocks.flatMap((b) => (b.type === "h2" ? [b] : []));
  const exercises = exercisesOf(blocks).length;
  const items = levelItems(lv).filter((i) => i.ready);
  const at = items.findIndex((i) => i.code.toLowerCase() === code.toLowerCase());
  const prev = at > 0 ? items[at - 1] : null;
  const next = at >= 0 && at < items.length - 1 ? items[at + 1] : null;
  const readingTitle = unit?.reading.title ?? check?.reading?.title;
  const lead = unit?.reading.lead;
  const links = unit ? band9Links(unit.code) : [];
  const what = unit ? "unit" : check?.kind === "test" ? "test" : check?.kind === "mock" ? "mock exam" : "review";
  const stepLabel = (i: { kind: string; no?: number }) => (i.kind === "unit" ? unitLabel(i.no!) : i.kind === "test" ? "Test" : i.kind === "mock" ? "Mock exam" : "Review");

  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-white">
          <div className="container-x py-10 sm:py-14">
            <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-mute" aria-label="Breadcrumb">
              <Link href="/course" className="text-brand-600 hover:underline">{COURSE_NAME}</Link>
              <span aria-hidden="true">/</span>
              <Link href={`/course/${lv.toLowerCase()}`} className="text-brand-600 hover:underline">{levelLabel(lv)}</Link>
            </nav>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <LevelChip level={lv} />
              <span className="chip bg-ink font-mono text-paper">{(unit?.code ?? check?.code)!}</span>
              <span className="chip bg-paper-2">{unit ? `${unitLabel(unit.no)} · ${unit.theme}` : check!.covers}</span>
            </div>
            <h1 className="mt-5 font-display text-[38px] leading-[1.06] font-bold tracking-tight text-balance sm:text-[54px]">{unit?.title ?? check!.title}</h1>
            {unit && <p className="mt-3 text-lg font-semibold text-brand-700">{isCambridge(unit.speaking) || isExamLevel(lv) ? "Exam focus" : "IELTS focus"}: {unit.ielts}</p>}
            {check && <p className="mt-4 max-w-3xl text-xl leading-8 text-ink-2">{check.intro}</p>}
            {unit && (
              <div className="mt-6 grid max-w-4xl gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-line bg-lime-100/60 p-5">
                  <p className="font-display text-lg font-bold">In this unit you will</p>
                  <ul className="mt-2 space-y-1 text-[15px]">
                    {unit.goals.map((g) => (
                      <li key={g}>✓ {g}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-line bg-sky-100/60 p-5">
                  <p className="font-display text-lg font-bold">Warm-up</p>
                  <p className="mt-2 text-[15px]">{unit.warmup.intro}</p>
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-[15px]">
                    {unit.warmup.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </div>
        </header>

        <LessonProgressProvider slug={slug}>
          <div className="container-x grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_300px]">
            <article id="top" className="max-w-[46rem] scroll-mt-28">
              {readingTitle && (
                <div className="mb-6">
                  <p className="eyebrow">Reading</p>
                  <h2 className="mt-1 font-display text-3xl font-bold">{readingTitle}</h2>
                  {lead && <p className="mt-2 text-lg text-ink-2">{lead}</p>}
                </div>
              )}
              <LessonBody blocks={enrichVocab(blocks)} letters />
              {links.length > 0 && (
                <section className="mt-12 rounded-3xl border-2 border-ink bg-butter-100 p-6 sm:p-8" aria-labelledby="band9" data-band9>
                  <p className="eyebrow">Academic IELTS series</p>
                  <h2 id="band9" className="mt-1 font-display text-2xl font-bold">Go further toward Band 9</h2>
                  <p className="mt-2 text-ink-2">This unit leads straight into these chapters and practice sets. They use the same terms, so you can carry on where the unit stops.</p>
                  <ul className="mt-4 grid gap-2">
                    {links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="flex flex-wrap items-baseline justify-between gap-x-3 rounded-xl bg-white px-4 py-3 hover:bg-paper-2">
                          <span>
                            <span className="block text-xs font-extrabold tracking-[0.08em] text-mute uppercase">{l.book}</span>
                            <span className="font-semibold">{l.label}</span>
                          </span>
                          <span className="text-sm font-bold text-brand-600">{l.ready ? "Open →" : "Coming soon"}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-mute">The books and practice sets are for members.</p>
                </section>
              )}
            </article>
            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <LessonScoreCard exercises={exercises} />
              <nav className="rounded-3xl border border-line bg-white p-6" aria-label="In this unit">
                <p className="font-display text-lg font-bold">In this {what}</p>
                <ol className="mt-3 space-y-1">
                  {readingTitle && <li><a href="#top" className="block rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-paper-2">The text</a></li>}
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="block rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-paper-2">{s.text}</a>
                    </li>
                  ))}
                </ol>
                {unit && <p className="mt-4 text-xs text-mute">Every unit has the same {UNIT_PARTS.length} parts, so you always know where you are.</p>}
              </nav>
              {unit && (
                <div className="rounded-3xl border border-line bg-white p-5" data-unit-sheets>
                  <p className="eyebrow">With this unit</p>
                  <ul className="mt-2 grid gap-2 text-sm">
                    <li><Link href={coursePath(`${unit.code}-prep`)} className="font-bold text-brand-600 hover:underline">{SHEET_NAME.prep}</Link><span className="block text-mute">The words, grammar and text to look at before the first class.</span></li>
                    <li><Link href={coursePath(`${unit.code}-extra`)} className="font-bold text-brand-600 hover:underline">{SHEET_NAME.extra}</Link><span className="block text-mute">More self-marking practice on this unit.</span></li>
                  </ul>
                </div>
              )}
              <div className="rounded-3xl border-2 border-ink bg-white p-5">
                <p className="eyebrow">In the {code.slice(0, 2).toUpperCase()} book</p>
                <p className="mt-1 text-sm text-ink-2">The same {what} as a book page, with the answer key at the back.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link href={coreItemHref(code)} className="btn">Read in the book</Link>
                  <a href={`/course/${code.slice(0, 2).toLowerCase()}/book`} className="btn-ghost" download>PDF</a>
                </div>
              </div>
              <div className="flex gap-2">
                {prev && <Link href={coursePath(prev.code)} className="btn-soft flex-1 text-center">← {stepLabel(prev)}</Link>}
                {next && <Link href={coursePath(next.code)} className="btn flex-1 text-center">{stepLabel(next)} →</Link>}
              </div>
            </aside>
          </div>
        </LessonProgressProvider>
      </main>
      <SiteFooter />
    </>
  );
}

/** A unit's "Before class" or "Extra practice" sheet: the same lesson format, so it marks itself and can be set as class work. */
function SheetPage({ lv, code, sheet, slug, body }: { lv: string; code: string; sheet: "prep" | "extra"; slug: string; body: string }) {
  const unit = findUnit(code)!;
  const blocks = parseLesson(body);
  const exercises = exercisesOf(blocks).length;
  const sections = blocks.flatMap((b) => (b.type === "h2" ? [b] : []));
  const other = sheet === "prep" ? "extra" : "prep";
  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-white">
          <div className="container-x py-10 sm:py-12">
            <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-mute" aria-label="Breadcrumb">
              <Link href="/course" className="text-brand-600 hover:underline">{courseNameOf(lv)}</Link>
              <span aria-hidden="true">/</span>
              <Link href={`/course/${lv.toLowerCase()}`} className="text-brand-600 hover:underline">{levelLabel(lv)}</Link>
              <span aria-hidden="true">/</span>
              <Link href={coursePath(code)} className="text-brand-600 hover:underline">{unitLabel(unit.no)}</Link>
            </nav>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <LevelChip level={lv} />
              <span className={`chip ${sheet === "prep" ? "bg-sky-100" : "bg-lime-100"}`}>{SHEET_NAME[sheet]}</span>
            </div>
            <h1 className="mt-4 font-display text-[34px] leading-[1.08] font-bold tracking-tight text-balance sm:text-[46px]">
              {unitLabel(unit.no)}: {unit.title}
            </h1>
            <p className="mt-3 max-w-3xl text-lg text-ink-2">
              {sheet === "prep"
                ? "Read and learn this before your first class on the unit. It takes about 30 minutes."
                : `${exercises} exercises on the unit's words, grammar, text and recording. They mark themselves.`}
            </p>
          </div>
        </header>
        <LessonProgressProvider slug={slug}>
          <div className="container-x grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_300px]">
            <article className="max-w-[46rem]">
              <LessonBody blocks={enrichVocab(blocks)} />
            </article>
            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              {exercises > 0 && <LessonScoreCard exercises={exercises} />}
              <nav className="rounded-3xl border border-line bg-white p-6" aria-label="On this page">
                <p className="font-display text-lg font-bold">On this page</p>
                <ol className="mt-3 space-y-1">
                  {sections.map((x) => (
                    <li key={x.id}>
                      <a href={`#${x.id}`} className="block rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-paper-2">{x.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="grid gap-2">
                <Link href={coursePath(code)} className="btn text-center">Open {unitLabel(unit.no)}</Link>
                <Link href={coursePath(`${code}-${other}`)} className="btn-soft text-center">{SHEET_NAME[other]}</Link>
              </div>
            </aside>
          </div>
        </LessonProgressProvider>
      </main>
      <SiteFooter />
    </>
  );
}
