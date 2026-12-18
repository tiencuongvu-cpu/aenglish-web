import Link from "next/link";
import { notFound } from "next/navigation";
import LevelChip from "@/components/LevelChip";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TeacherGuide from "@/components/course/TeacherGuide";
import { requireRole } from "@/lib/auth";
import { teacherCourseBlock } from "@/components/MembersOnly";
import { canOpenCourse, courseAccess } from "@/lib/course-access";
import { coreItemHref } from "@/lib/book/web";
import { courseNameOf, coursePath, findUnit, isLevel, levelItems, levelLabel } from "@/lib/course/online";
import { SHEET_NAME } from "@/lib/course/practice";
import { unitGuide } from "@/lib/course/teacher";
import { courseSessions, stageForms } from "@/lib/course/assessment";
import { unitLabel } from "@/lib/course/types";

// Teachers and the admin only: the answer keys are on this page.
export const dynamic = "force-dynamic";
export const metadata = { title: "Teacher's guide", robots: { index: false } };

export default async function TeacherGuidePage({ params }: { params: Promise<{ level: string; code: string }> }) {
  const { level, code } = await params;
  const lv = level.toUpperCase();
  const unit = findUnit(code);
  if (!isLevel(lv) || !unit || unit.level !== lv) notFound();
  await requireRole("teacher");
  // Only the teachers of a class on this course, and the admin (Vu, 18 Dec 2026).
  if (!canOpenCourse(await courseAccess(), lv)) return teacherCourseBlock(lv);
  const g = unitGuide(unit);
  if (!g) notFound();
  const sessions = courseSessions(lv).filter((s) => s.code === unit.code);
  const unitForm = stageForms(lv).find((f) => f.id === `${unit.code}-unit`);
  const units = levelItems(lv).filter((i) => i.kind === "unit" && i.ready);
  const at = units.findIndex((i) => i.code === unit.code);
  const prev = units[at - 1];
  const next = units[at + 1];
  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-white">
          <div className="container-x py-10">
            <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-mute" aria-label="Breadcrumb">
              <Link href="/teacher" className="text-brand-600 hover:underline">Teacher</Link>
              <span aria-hidden="true">/</span>
              <Link href={`/course/${lv.toLowerCase()}`} className="text-brand-600 hover:underline">{courseNameOf(lv)} {levelLabel(lv)}</Link>
            </nav>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <LevelChip level={lv} />
              <span className="chip bg-ink text-paper">Teacher&apos;s guide</span>
              <span className="chip bg-paper-2">{unitLabel(unit.no)}</span>
            </div>
            <h1 className="h1 mt-4">{unit.title}</h1>
            <p className="mt-2 max-w-3xl text-lg text-ink-2">Everything to teach this unit: each class step by step with timing, the standard behind each aim, materials, answer keys, homework, and a ready-made form to assess each class and the unit.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={coursePath(unit.code)} className="btn">Student unit</Link>
              <Link href={coursePath(`${unit.code}-prep`)} className="btn btn-white">{SHEET_NAME.prep}</Link>
              <Link href={coursePath(`${unit.code}-extra`)} className="btn btn-white">{SHEET_NAME.extra}</Link>
              <Link href={coreItemHref(unit.code)} className="btn-ghost">Book page</Link>
              <a href={`/course/${lv.toLowerCase()}/book?part=teacher`} className="btn-ghost" download>Teacher&apos;s book (PDF)</a>
              <Link href={`/course/${lv.toLowerCase()}/assessment`} className="btn-ghost">Course plan and assessment</Link>
            </div>
          </div>
        </header>
        <div className="container-x py-10">
          <TeacherGuide g={g} sessions={sessions} unitForm={unitForm} />
          <div className="mt-10 flex flex-wrap justify-between gap-2">
            {prev ? <Link href={`${coursePath(prev.code)}/teacher`} className="btn-soft">← {unitLabel(prev.no)}</Link> : <span />}
            {next && <Link href={`${coursePath(next.code)}/teacher`} className="btn">{unitLabel(next.no)} →</Link>}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
