import Link from "next/link";
import { notFound } from "next/navigation";
import LevelChip from "@/components/LevelChip";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { ScaleKey, StageFormView } from "@/components/course/AssessmentForm";
import { requireRole } from "@/lib/auth";
import { teacherCourseBlock } from "@/components/MembersOnly";
import { canOpenCourse, courseAccess } from "@/lib/course-access";
import { assessmentPlan } from "@/lib/course/assessment";
import { courseNameOf, coursePath, isLevel, levelLabel } from "@/lib/course/online";
import { unitLabel } from "@/lib/course/types";

// Teachers and the admin only: the whole course session by session, with the standards and every form.
export const dynamic = "force-dynamic";
export const metadata = { title: "Course plan and assessment", robots: { index: false } };

export default async function AssessmentPage({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  const lv = level.toUpperCase();
  if (!isLevel(lv)) notFound();
  await requireRole("teacher");
  // Only the teachers of a class on this course, and the admin (Vu, 18 Dec 2026).
  if (!canOpenCourse(await courseAccess(), lv)) return teacherCourseBlock(lv);
  const p = assessmentPlan(lv);
  const ielts = lv.startsWith("I");
  const big = p.stages.filter((f) => f.stage !== "unit");
  const weeks = [...new Set(p.sessions.map((s) => s.week))];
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
              <span className="chip bg-ink text-paper">Teacher</span>
            </div>
            <h1 className="h1 mt-4">Course plan and assessment</h1>
            <p className="mt-2 max-w-3xl text-lg text-ink-2">
              Every class of the course in order, with its timing, what it is measured against and its form, then the unit, mid-course, review and final forms.
            </p>
            <dl className="mt-5 grid max-w-3xl gap-2 text-[15px] sm:grid-cols-[9rem_1fr]">
              <dt className="font-bold">Entry</dt><dd>{p.target.entry}</dd>
              <dt className="font-bold">Exit</dt><dd>{p.target.exit}</dd>
              <dt className="font-bold">Standard</dt>
              <dd>{lv === "G9" ? "CEFR B1 can-do statements and the Hà Nội Grade 10 entrance exam in English (40 questions, 10 points); 8 points or more counts as met, and the course aims at 9 or more." : ielts ? "Academic IELTS band descriptors (Writing, Speaking) and band scores (Reading, Listening); the band counted as met rises through the course." : p.target.exam ? `CEFR ${p.target.cefr} can-do statements and the Cambridge ${p.target.exam} assessment scales.` : `CEFR ${p.target.cefr} can-do statements.`}</dd>
              <dt className="font-bold">Scale</dt><dd><ScaleKey /></dd>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={`/course/${lv.toLowerCase()}/book?part=teacher`} className="btn" download>Teacher&apos;s book with all forms (PDF)</a>
              <Link href={`/course/${lv.toLowerCase()}`} className="btn-white btn">Student course</Link>
            </div>
          </div>
        </header>
        <div className="container-x grid gap-10 py-10">
          <section>
            <h2 className="h2">Session by session</h2>
            <div className="mt-4 grid gap-4">
              {weeks.map((w) => {
                const list = p.sessions.filter((s) => s.week === w);
                return (
                  <div key={w} className="rounded-2xl border border-line bg-white p-4">
                    <p className="font-bold">Week {w} <span className="font-medium text-mute">· {list[0]?.unit ? `${unitLabel(list[0].unit.no)}: ${list[0].unit.title}` : list[0]?.code}</span></p>
                    <ul className="mt-2 grid gap-2">
                      {list.map((s) => {
                        const guide = s.unit ? `${coursePath(s.code)}/teacher#${s.id.toLowerCase()}` : `#${s.stageForm?.toLowerCase()}`;
                        return (
                          <li key={s.id} className="grid gap-1 rounded-xl bg-paper-2 p-3 sm:grid-cols-[7rem_1fr_auto] sm:items-center">
                            <span className="text-sm font-bold">{s.dayName} · {s.minutes} min</span>
                            <span>
                              <b>{s.title}</b>
                              <span className="mt-1 flex flex-wrap gap-1">
                                {[...new Set(s.aims.map((a) => a.ref))].map((r) => <span key={r} className="chip bg-white text-xs">{r}</span>)}
                              </span>
                            </span>
                            <Link href={guide} className="btn-soft text-sm">{s.unit ? "Plan and form" : "Form"}</Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
          <section>
            <h2 className="h2">End-of-unit forms</h2>
            <p className="mt-2 text-ink-2">Each one is at the end of the unit&apos;s teacher&apos;s guide.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.stages.filter((f) => f.stage === "unit").map((f) => (
                <Link key={f.id} href={`${coursePath(f.code)}/teacher#unit-form`} className="btn-soft text-sm">{f.title}</Link>
              ))}
            </div>
          </section>
          {big.map((f) => (
            <section key={f.id} id={f.id.toLowerCase()} className="scroll-mt-24 rounded-2xl border-2 border-ink bg-white p-5">
              <h2 className="h2">{f.stage === "mid" ? "Mid-course assessment" : f.stage === "review" ? "Second review" : "Final assessment"}: {f.title}</h2>
              <p className="mt-1 text-sm text-mute">Week {f.week.join(", ")}</p>
              <div className="mt-4"><StageFormView f={f} /></div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
