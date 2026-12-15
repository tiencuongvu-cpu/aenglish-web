import Link from "next/link";
import CourseTabs from "@/components/course/CourseTabs";
import { notFound } from "next/navigation";
import LevelChip from "@/components/LevelChip";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import DoneBadge from "@/components/progress/DoneBadge";
import { COURSE_FRAMEWORK } from "@/lib/course/framework";
import { COURSE_NAME, coursePath, isLevel, LEVELS, levelItems, unitSlug } from "@/lib/course/online";

export const dynamicParams = false;
export const generateStaticParams = () => LEVELS.map((l) => ({ level: l.toLowerCase() }));

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }) {
  const lv = (await params).level.toUpperCase();
  const plan = COURSE_FRAMEWORK.find((l) => l.code === lv);
  return { title: plan ? `${COURSE_NAME} ${plan.code} ${plan.name}` : COURSE_NAME, description: plan?.aim };
}

export default async function LevelPage({ params }: { params: Promise<{ level: string }> }) {
  const lv = (await params).level.toUpperCase();
  if (!isLevel(lv)) notFound();
  const plan = COURSE_FRAMEWORK.find((l) => l.code === lv)!;
  const items = levelItems(lv);
  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-white">
          <div className="container-x py-10 sm:py-14">
            <div className="mb-5">
              <CourseTabs active="learn" level={lv} />
            </div>
            <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-mute" aria-label="Breadcrumb">
              <Link href="/course" className="text-brand-600 hover:underline">{COURSE_NAME}</Link>
              <span aria-hidden="true">/</span>
              <span>{lv}</span>
            </nav>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <LevelChip level={lv} />
              <span className="chip bg-paper-2">IELTS {plan.ielts}</span>
              <span className="chip bg-paper-2">{plan.hours}</span>
            </div>
            <h1 className="h1 mt-4">
              {lv} {plan.name}
            </h1>
            <p className="mt-4 max-w-3xl text-xl leading-8 text-ink-2">{plan.aim}</p>
            <ul className="mt-5 grid max-w-3xl gap-1 text-[15px] text-ink-2 sm:grid-cols-2">
              <li><b>Vocabulary:</b> {plan.newWords}</li>
              <li><b>Reading texts:</b> {plan.readingWords}</li>
              <li><b>Writing:</b> {plan.writing}</li>
              <li><b>Speaking:</b> {plan.speaking}</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`/course/${lv.toLowerCase()}/book`} className="btn btn-white" download>Download the {lv} book (PDF, members)</a>
              <a href={`/books/core-${lv.toLowerCase()}`} className="btn-ghost">Read the book online</a>
              <div className="flex flex-wrap gap-2">
                {LEVELS.filter((l) => l !== lv).map((l) => (
                  <Link key={l} href={`/course/${l.toLowerCase()}`} className="chip bg-paper-2 hover:bg-line">{l}</Link>
                ))}
              </div>
            </div>
          </div>
        </header>
        <section className="container-x py-12">
          <ol className="grid gap-4">
            {items.map((i) => {
              const inner = (
                <>
                  <span className={`flex h-12 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-ink font-display text-sm font-bold ${i.kind === "unit" ? "bg-white" : "bg-butter-300"}`}>
                    {i.kind === "unit" ? String(i.no).padStart(2, "0") : i.kind === "test" ? "Test" : "Rev"}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-xl font-bold">{i.title}</span>
                      {i.ready ? <DoneBadge slug={unitSlug(i.code)} /> : <span className="badge bg-paper-2 text-mute">Coming soon</span>}
                    </span>
                    <span className="mt-1 block text-sm text-mute">
                      {i.theme}
                      {i.grammar ? ` · ${i.grammar}` : ""}
                      {i.ielts ? ` · IELTS: ${i.ielts}` : ""}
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
