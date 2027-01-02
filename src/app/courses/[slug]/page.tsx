import Link from "next/link";
import { lastUnitOf, unitCountOf } from "@/lib/course/framework";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Price from "@/components/course/Price";
import { getSettings } from "@/lib/content/settings";
import CourseRoadmap from "@/components/course/CourseRoadmap";
import { PASS_PCT } from "@/lib/course/certificate";
import { courseRoadmap } from "@/lib/course/roadmap";
import { COURSES, courseBySlug, courseColor, homeworkPerWeek, included, introHref, learnHref, schedule, SERIES_NAME, type DayKind } from "@/lib/course/catalogue";
import { EXAM10, EXAM10_CAN, EXAM_PARTS } from "@/lib/course/framework-exam10";

// No dynamicParams = false: with it, saving site text (revalidatePath of the layout) made these pages 404 until the next deploy. Unknown slugs still get notFound() below.
// Re-render every 10 minutes so the offer price disappears on time when the offer ends.
export const revalidate = 600;
export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = courseBySlug((await params).slug);
  return c ? { title: `${c.name}: programme, schedule and price`, description: `${SERIES_NAME[c.series]} ${c.short}. ${c.plan.aim}` } : {};
}

const KIND: Record<DayKind, string> = { class: "bg-ink text-paper", homework: "bg-brand-50 text-brand-700", test: "bg-tang-500 text-ink", rest: "bg-paper-2 text-mute" };
const DAY = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];

export default async function CourseIntroPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = courseBySlug((await params).slug);
  if (!c) notFound();
  const { levels, pricing } = await getSettings();
  const info = c.series === "core" ? levels.find((l) => l.code === c.level) : undefined;
  const col = courseColor(c);
  const weeks = schedule(c);
  const reviews = weeks.filter((w) => w.kind === "review").map((w) => w.no);
  const test = weeks.find((w) => w.kind === "test")?.no;
  const next = c.next ? courseBySlug(c.next) : undefined;
  const hours = (c.classes * c.classMinutes) / 60;
  const map = courseRoadmap(c.level);
  const exam10 = c.series === "exam10";
  const examWord = c.series === "ielts" ? "IELTS" : "Exam";
  const mocks = weeks.flatMap((w) => w.days.filter((d) => d.code).map(() => w.no));
  const targets: [string, string][] = [
    exam10 ? ["Level", c.plan.ielts] : ["IELTS", c.series === "ielts" ? c.plan.ielts : `${c.plan.ielts} by the end of the level`],
    ["Vocabulary", c.plan.newWords],
    ["Reading", c.plan.readingWords],
    ["Listening", c.plan.listening],
    ["Writing", c.plan.writing],
    ["Speaking", c.plan.speaking],
    ["Study time", c.plan.hours],
    ...(c.plan.exam ? ([[exam10 ? "The exam" : "Level", c.plan.exam]] as [string, string][]) : []),
  ];

  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-white">
          <div className="container-x py-10 sm:py-14">
            <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-mute" aria-label="Breadcrumb">
              <Link href="/courses" className="text-brand-600 hover:underline">Courses</Link>
              <span aria-hidden="true">/</span>
              <span>{SERIES_NAME[c.series]}</span>
            </nav>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`chip font-bold text-white ${col.solid}`}>{c.short}</span>
                  <span className="chip border border-ink bg-tang-400 text-[11px] font-extrabold tracking-wide uppercase">Enrol</span>
                  <span className="chip bg-paper-2">{c.weeks} weeks</span>
                  <span className="chip bg-paper-2">{c.classes} classes · {hours} hours</span>
                  <span className="chip bg-paper-2">{c.series !== "core" ? "Starter unit · " : ""}{unitCountOf(c.level)} units · 2 reviews · 1 test{exam10 ? " · 20 mock exams" : ""}</span>
                </div>
                <h1 className="section-title mt-4">{c.name}</h1>
                <p className="mt-4 max-w-2xl text-lg text-ink-2">{c.plan.aim}</p>
                {info?.tagline && <p className="mt-3 font-hand text-2xl">{info.tagline}</p>}
              </div>
              <div className="card-pop bg-white">
                <Price course={c} pricing={pricing} size="lg" />
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link href={`/courses/register?course=${c.slug}`} className="btn btn-accent btn-lg">Register</Link>
                  <Link href={c.series === "ielts" ? "/level-test/ielts" : "/level-test/english"} className="btn-ghost btn-lg">Check my level</Link>
                </div>
                <p className="mt-4 text-xs text-mute">No payment online. We email you within one working day to confirm your place, the class times and the fee.</p>
                <p className="mt-2 text-xs text-mute">Courses are paid programmes with a teacher. Want to practise first? <Link href="/ielts" className="font-bold text-ink underline">Free IELTS practice</Link> is open to everyone.</p>
              </div>
            </div>
          </div>
        </header>

        <div className="container-x space-y-14 py-14">
          <section className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="eyebrow">By the end of the course</p>
              {info || exam10 ? (
                <ul className="mt-4 space-y-2.5">
                  {(info?.can ?? EXAM10_CAN).map((x) => (
                    <li key={x} className="flex gap-2.5"><span className={`mt-0.5 font-bold ${col.text}`}>✓</span>{x}</li>
                  ))}
                </ul>
              ) : null}
              <dl className="mt-5 grid gap-3">
                {targets.map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-line bg-white px-4 py-3">
                    <dt className="text-xs font-extrabold tracking-[0.12em] text-mute uppercase">{k}</dt>
                    <dd className="mt-1">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="space-y-8">
              <div>
                <p className="eyebrow">Who it&apos;s for</p>
                <ul className="mt-4 space-y-2.5">
                  {c.entry.map((x) => (
                    <li key={x} className="flex gap-2.5"><span className={`mt-0.5 font-bold ${col.text}`}>→</span>{x}</li>
                  ))}
                </ul>
                <p className="mt-4 rounded-xl bg-lime-100 px-4 py-3 text-sm"><b>Check first:</b> {c.check} <Link href={c.series === "ielts" ? "/level-test/ielts" : "/level-test/english"} className="font-bold underline">{c.series === "ielts" ? "IELTS level check" : "English level check"}</Link>{c.series === "ielts" && <> · <Link href="/ielts/practice" className="font-bold underline">IELTS practice tests</Link></>}</p>
              </div>
              <div>
                <p className="eyebrow">What&apos;s included</p>
                <ul className="mt-4 space-y-2">
                  {included(c).map((x) => (
                    <li key={x} className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold ${col.soft}`}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section>
            <p className="eyebrow">The programme</p>
            <h2 className="h1 mt-2">{exam10 ? "A Starter unit, 12 units, two reviews, a final test and 20 mock exams" : c.series === "ielts" ? "A Starter unit, 12 units, two reviews and a final test" : `${unitCountOf(c.level)} units, two reviews and a final test`}</h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-paper-2 text-xs font-extrabold tracking-[0.08em] text-mute uppercase">
                  <tr><th className="px-4 py-3">Unit</th><th className="px-4 py-3">Topic</th><th className="px-4 py-3">Grammar</th><th className="px-4 py-3">Skills and {examWord === "Exam" ? "exam" : "IELTS"} tasks</th></tr>
                </thead>
                <tbody>
                  {[...(c.plan.starter ? [c.plan.starter] : []), ...c.plan.units].map((u) => (
                    <tr key={u.no} className="border-t border-line align-top">
                      <td className="px-4 py-3 font-display font-bold">{u.no === 0 ? "Starter" : u.no}</td>
                      <td className="px-4 py-3"><b>{u.title}</b><br /><span className="text-ink-2">{u.theme}</span></td>
                      <td className="px-4 py-3 text-ink-2">{u.grammar}</td>
                      <td className="px-4 py-3 text-ink-2">{c.series === "ielts" ? u.ielts : u.skills}{c.series !== "ielts" && u.ielts ? <><br /><span className="text-mute">{examWord}: {u.ielts}</span></> : null}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-ink-2">
              Review 1 comes after Unit 6 and Review 2 after Unit {lastUnitOf(c.level)}.{" "}
              {exam10
                ? `Mock exams 1 to 6 come in weeks ${mocks.join(", ")}, mocks 7 to 20 are for extra practice up to exam day, and the course ends with a test in the same 40-question format and a written report.`
                : `The course ends with a test${c.series === "ielts" ? " and a full mock exam in all four skills" : " of all four skills"} and a written report.`}{" "}
              <Link href={learnHref(c)} className="font-bold text-brand-600 underline">See the units</Link> (students on the course open them from there).
            </p>
          </section>

          {exam10 && (
            <section>
              <p className="eyebrow">The paper we train for</p>
              <h2 className="h1 mt-2">{EXAM10.questions} questions in {EXAM10.minutes} minutes</h2>
              <p className="mt-2 max-w-3xl text-ink-2">
                The English paper of the Hà Nội Grade 10 entrance exam is all multiple choice (A, B, C or D), {EXAM10.pointsEach} points a question, 10 points in all, with no listening, speaking or writing paper. The course follows the order and question types of the 2026 paper (test code 021, sat on 30 May 2026). Every unit practises some of them, and every mock exam has all of them in that order. The 12 units follow the 12 topics and grammar points of the Grade 9 programme in the order of Tiếng Anh 9 Global Success, the book most Hà Nội schools use, so class and exam preparation go together. The next exam is in {EXAM10.examDate}.
              </p>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
                <table className="w-full min-w-[620px] text-left text-sm">
                  <thead className="bg-paper-2 text-xs font-extrabold tracking-[0.08em] text-mute uppercase">
                    <tr><th className="px-4 py-3">Questions</th><th className="px-4 py-3">Part</th><th className="px-4 py-3">What you do</th></tr>
                  </thead>
                  <tbody>
                    {EXAM_PARTS.map((p) => (
                      <tr key={p.from} className="border-t border-line align-top">
                        <td className="px-4 py-3 font-display font-bold whitespace-nowrap">{p.from === p.to ? p.from : `${p.from}–${p.to}`}</td>
                        <td className="px-4 py-3 font-semibold">{p.name}</td>
                        <td className="px-4 py-3 text-ink-2">{p.what}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-mute">Ho Chi Minh City and some other provinces use a different paper (longer, with written answers). This course trains the Hà Nội format. All texts and questions are written by Aenglish; none are copied from past papers.</p>
            </section>
          )}

          {map && <CourseRoadmap map={map} accent={col.solid} pass={PASS_PCT} title={`${c.name}: the route, stop by stop`} />}

          <section>
            <p className="eyebrow">Schedule</p>
            <h2 className="h1 mt-2">Week by week, day by day</h2>
            <p className="mt-2 max-w-3xl text-ink-2">
              {c.weeks} weeks, two classes a week. Reviews in weeks {reviews.join(" and ")}, the final test in week {test}. Homework: about {homeworkPerWeek(c)} minutes a week, spread over the days between classes. Day 1 is the first class of the week; your teacher fits the class days to your group (for example Monday and Thursday).
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
              <span className={`chip ${KIND.class}`}>Class</span>
              <span className={`chip ${KIND.homework}`}>Homework</span>
              <span className={`chip ${KIND.test}`}>Test</span>
              <span className={`chip ${KIND.rest}`}>Rest</span>
            </div>
            <div className="mt-6 space-y-3">
              {weeks.map((w) => (
                <details key={w.no} className="group rounded-2xl border border-line bg-white open:shadow-[0_16px_40px_-24px_rgba(18,17,23,0.35)]">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3 px-5 py-4">
                    <span className={`flex h-10 w-14 shrink-0 items-center justify-center rounded-xl font-display font-bold ${w.kind === "unit" ? col.soft : w.kind === "test" ? KIND.test : "bg-lime-100"}`}>W{w.no}</span>
                    <span className="font-semibold">{w.title}</span>
                    {w.kind !== "unit" && <span className="chip bg-paper-2 text-xs">{w.kind === "test" ? "Test" : "Review"}</span>}
                    {w.days.some((d) => d.code) && <span className="chip bg-butter-100 text-xs">Mock exam</span>}
                    <span className="ml-auto text-sm text-mute group-open:hidden">Show days</span>
                  </summary>
                  <ol className="grid gap-2 border-t border-line p-4 sm:grid-cols-2 lg:grid-cols-4">
                    {w.days.map((d) => (
                      <li key={d.day} className="rounded-xl border border-line p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold tracking-[0.1em] text-mute uppercase">{DAY[d.day - 1]}</span>
                          <span className={`chip px-2 py-0.5 text-[11px] font-bold ${KIND[d.kind]}`}>{d.kind === "class" ? `Class · ${d.minutes} min` : d.kind === "homework" ? `${d.minutes} min` : d.kind === "test" ? `Test · ${d.minutes} min` : "Rest"}</span>
                        </div>
                        <p className="mt-2 text-sm font-bold">{d.title}</p>
                        <ul className="mt-1 space-y-1 text-sm text-ink-2">
                          {d.tasks.map((t) => <li key={t}>• {t}</li>)}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </details>
              ))}
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="font-display text-lg font-bold">For students</p>
              <p className="mt-2 text-sm text-ink-2">Your dashboard takes you to your course, with the units in this order, your scores and the writing your teacher has marked. Follow the days above and you always know what to do next.</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="font-display text-lg font-bold">For teachers</p>
              <p className="mt-2 text-sm text-ink-2">Each class follows this plan. Set each unit, review and test as class work; scores, hand-ins and attendance appear on your dashboard, so you see at once who is behind.</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="font-display text-lg font-bold">For parents</p>
              <p className="mt-2 text-sm text-ink-2">With a parent link you see what your child did this week, the scores and the teacher&apos;s comments, and the end-of-course report.</p>
            </div>
          </section>

          <section className="card-pop flex flex-col items-start gap-4 bg-paper-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-2xl font-bold">Ready to start {c.short}?</p>
              <p className="mt-1 text-ink-2">Register in one minute. We confirm your place, class times and fee by email within one working day.</p>
              {next && <p className="mt-2 text-sm text-mute">After this course: <Link href={introHref(next)} className="font-bold underline">{next.name}</Link></p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href={`/courses/register?course=${c.slug}`} className="btn btn-accent btn-lg">Register</Link>
              <Link href="/courses" className="btn-ghost btn-lg">All courses</Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
