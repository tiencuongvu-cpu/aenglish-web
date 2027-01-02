import Link from "next/link";
import CourseTabs from "@/components/course/CourseTabs";
import { notFound } from "next/navigation";
import LevelChip from "@/components/LevelChip";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import DoneBadge from "@/components/progress/DoneBadge";
import { planOf } from "@/lib/course/framework";
import { courseColor, courseOfLevel, introHref } from "@/lib/course/catalogue";
import { ALL_LEVELS, courseNameOf, coursePath, IELTS_LEVELS, isExamLevel, isIeltsLevel, isLevel, LEVELS, levelItems, levelLabel, unitSlug } from "@/lib/course/online";
import { coreBookHref } from "@/lib/book/web";
import { PASS_PCT } from "@/lib/course/certificate";
import CourseRoadmap from "@/components/course/CourseRoadmap";
import { courseRoadmap } from "@/lib/course/roadmap";
import WhatsNewCard from "@/components/WhatsNewCard";

// No dynamicParams = false: with it, saving site text (revalidatePath of the layout) made these pages 404 until the next deploy. Unknown slugs still get notFound() below.
export const generateStaticParams = () => ALL_LEVELS.map((l) => ({ level: l.toLowerCase() }));

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }) {
  const lv = (await params).level.toUpperCase();
  const plan = planOf(lv);
  return { title: plan ? `${courseNameOf(lv)} ${levelLabel(lv)}` : courseNameOf(lv), description: plan?.aim };
}

export default async function LevelPage({ params }: { params: Promise<{ level: string }> }) {
  const lv = (await params).level.toUpperCase();
  if (!isLevel(lv)) notFound();
  const plan = planOf(lv)!;
  const items = levelItems(lv);
  const ielts = isIeltsLevel(lv);
  const exam = isExamLevel(lv);
  const COURSE_NAME = courseNameOf(lv);
  const course = courseOfLevel(lv)!;
  // A level's book (web reader + PDF) is listed once all its units are written.
  const hasBook = (!ielts && !exam) || items.every((i) => i.ready);
  const map = courseRoadmap(lv);
  const examWord = ielts ? "IELTS" : "Exam";
  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-white">
          <div className="container-x py-10 sm:py-14">
            {hasBook && (
              <div className="mb-5">
                <CourseTabs active="learn" level={lv} />
              </div>
            )}
            <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-mute" aria-label="Breadcrumb">
              <Link href="/course" className="text-brand-600 hover:underline">{COURSE_NAME}</Link>
              <span aria-hidden="true">/</span>
              <span>{ielts || exam ? plan.name : lv}</span>
            </nav>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <LevelChip level={lv} />
              <span className="chip bg-paper-2">{exam ? plan.ielts : `IELTS ${plan.ielts}`}</span>
              <span className="chip bg-paper-2 whitespace-normal">{plan.hours}</span>
            </div>
            <h1 className="h1 mt-4">{exam ? course.name : ielts ? `Academic IELTS ${plan.name}` : `${lv} ${plan.name}`}</h1>
            <p className="mt-4 max-w-3xl text-xl leading-8 text-ink-2">{plan.aim}</p>
            <ul className="mt-5 grid max-w-3xl gap-1 text-[15px] text-ink-2 sm:grid-cols-2">
              <li><b>Vocabulary:</b> {plan.newWords}</li>
              <li><b>Reading texts:</b> {plan.readingWords}</li>
              <li><b>Listening:</b> {plan.listening}</li>
              <li><b>Writing:</b> {plan.writing}</li>
              <li><b>Speaking:</b> {plan.speaking}</li>
              {plan.exam && <li><b>{exam ? "The exam" : "Level"}:</b> {plan.exam}</li>}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={introHref(course)} className="btn">Programme, schedule and price</Link>
              {hasBook && (
                <>
                  <a href={`/course/${lv.toLowerCase()}/book`} className="btn btn-white">Download the {ielts || exam ? "course" : lv} book (PDF, for the class)</a>
                  <a href={coreBookHref(lv)} className="btn-ghost">Read the book online</a>
                </>
              )}
              <div className="flex flex-wrap gap-2">
                {(exam ? [] : ielts ? IELTS_LEVELS : LEVELS).filter((l) => l !== lv).map((l) => (
                  <Link key={l} href={`/course/${l.toLowerCase()}`} className="chip bg-paper-2 hover:bg-line">{ielts ? planOf(l)?.name : l}</Link>
                ))}
              </div>
            </div>
          </div>
        </header>
        <div className="container-x pt-12">
          <WhatsNewCard level={lv} />
        </div>
        {map && (
          <div className="container-x pt-12">
            <CourseRoadmap map={map} accent={courseColor(course).solid} pass={PASS_PCT} />
          </div>
        )}
        <section className="container-x py-12">
          <h2 className="section-title mb-4">All units</h2>
          <ol className="grid gap-4">
            {items.map((i) => {
              const inner = (
                <>
                  <span className={`flex h-12 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-ink font-display text-sm font-bold ${i.kind === "unit" ? "bg-white" : "bg-butter-300"}`}>
                    {i.kind === "unit" ? String(i.no).padStart(2, "0") : i.kind === "test" ? "Test" : i.kind === "mock" ? i.code.split("-")[1] : "Rev"}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-xl font-bold">{i.title}</span>
                      {i.ready ? <DoneBadge slug={unitSlug(i.code)} /> : <span className="badge bg-paper-2 text-mute">Coming soon</span>}
                    </span>
                    <span className="mt-1 block text-sm text-mute">
                      {i.theme}
                      {i.grammar ? ` · ${i.grammar}` : ""}
                      {i.ielts ? ` · ${examWord}: ${i.ielts}` : ""}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={i.code} data-unit={i.code}>
                  {i.ready ? (
                    <Link href={coursePath(i.code)} className="card flex items-center gap-4 hover:bg-paper-2">{inner}</Link>
                  ) : (
                    <div className="card flex items-center gap-4 opacity-70">{inner}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
