import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Price from "@/components/course/Price";
import { getSettings } from "@/lib/content/settings";
import { COURSES, courseColor, homeworkPerWeek, introHref, SERIES_NAME, vnd, type Course } from "@/lib/course/catalogue";
import { listPrice, offerLabel, offerOpen, offerPrice, type Pricing } from "@/lib/course/pricing";
import { getPricing } from "@/lib/course/pricing-server";

export const metadata = {
  title: "Courses: Core English A1–C2, Academic IELTS and Grade 10 Entrance English",
  description: "Aenglish courses: six Core English levels from A1 to C2, three Academic IELTS courses (Band 5–7, Band 7–8, Band 8+) and Grade 10 Entrance English for the Hà Nội entrance exam. Programme, schedule, homework, tests and prices.",
};
// The offer ends on the day set in Admin > Prices and offers: re-render every 10 minutes so it disappears on time.
export const revalidate = 600;

export default async function CoursesPage() {
  const { levels } = await getSettings();
  const pricing = await getPricing();
  const open = offerOpen(pricing);
  const core = COURSES.filter((c) => c.series === "core");
  const ielts = COURSES.filter((c) => c.series === "ielts");
  const exam10 = COURSES.filter((c) => c.series === "exam10");
  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-white">
          <div className="container-x grid gap-8 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow">Aenglish courses <span className="ml-1 inline-block rounded-full border border-ink bg-tang-400 px-1.5 py-px align-[2px] text-[10px] leading-tight font-extrabold tracking-wide text-ink uppercase">Enrol</span></p>
              <h1 className="section-title mt-3">A clear path from your first word to Band 9.</h1>
              <p className="mt-5 max-w-2xl text-lg text-ink-2">
                {COURSES.length} courses in three series. <b>Core English</b> takes you through the six CEFR levels, A1 to C2, with lessons set in the UK and practice in the Cambridge English exam formats at every level, from A2 Key to C2 Proficiency. <b>Academic IELTS</b> trains you for the exam in three steps: Band 5–7, Band 7–8 and Band 8+. <b>Grade 10 Entrance English</b> gets Grade 9 students ready for the Hà Nội Grade 10 entrance exam. Every course has small live classes, a unit online for every week, homework for every day, two reviews and a final test, so you always know where you are and what comes next.
              </p>
              <p className="mt-3 max-w-2xl text-ink-2">Courses are paid programmes with a teacher. Want to practise first? <Link href="/ielts" className="font-bold text-ink underline">Free IELTS practice</Link> is open to everyone.</p>
            </div>
            <div className="card-pop bg-lime-100">
              <p className="font-display text-xl font-bold">Not sure which course?</p>
              <p className="mt-1 text-sm text-ink-2">Take a free level check: English (A1 to C2) or IELTS. You get your level, a report on each skill and the course that fits you, straight away.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/level-test" className="btn">Check my level</Link>
                <Link href="/trial" className="btn-ghost">Free trial lesson</Link>
              </div>
            </div>
          </div>
        </header>

        {open && (
          <section className="border-b border-line bg-butter-100">
            <div className="container-x grid gap-6 py-10 md:grid-cols-[1.3fr_1fr] md:items-center">
              <div>
                <p className="eyebrow">{pricing.offer.name} · until {offerLabel(pricing)}</p>
                <h2 className="h1 mt-2">{pricing.offer.pct}% off every course when you register by {offerLabel(pricing)}</h2>
                <p className="mt-3 text-ink-2">
                  Core English: <b>{vnd(offerPrice(pricing.core, pricing))}</b> instead of {vnd(pricing.core)}. Academic IELTS: <b>{vnd(offerPrice(pricing.ielts, pricing))}</b> instead of {vnd(pricing.ielts)}. Grade 10 Entrance English: <b>{vnd(offerPrice(pricing.exam10, pricing))}</b> instead of {vnd(pricing.exam10)}. Active learners can take up to {pricing.pointsMax}% more off with Aenglish points, earned by finishing lessons and tests and by doing well in them.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Link href="/courses/register" className="btn btn-accent btn-lg">Register now</Link>
                <a href="#core" className="btn-ghost btn-lg">See the courses</a>
              </div>
            </div>
          </section>
        )}

        <section className="container-x py-14">
          <p className="eyebrow">How every course works</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Live classes", "Small groups with your teacher: two classes a week, on reading, vocabulary, grammar, listening, speaking and writing."],
              ["Every unit online too", "Each unit is also on the site: exercises mark themselves, recordings use natural voices, and your progress is saved."],
              ["Homework for every day", "A day-by-day plan tells you what to do between classes. Writing is marked by AI examiners to the band descriptors, then checked by your teacher."],
              ["Reviews, tests, reports", "Two reviews and a final test in every course, with a written report on what you can do and what to work on next."],
            ].map(([t, d], i) => (
              <div key={t} className="rounded-2xl border border-line bg-white p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-tang-500 font-display font-bold">{i + 1}</span>
                <p className="mt-3 font-display text-lg font-bold">{t}</p>
                <p className="mt-1 text-sm text-ink-2">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm text-ink-2">
            Anyone can read each course&apos;s programme, schedule and price. The course units, reviews and tests open once you have registered and your place is confirmed: your teacher gives you a class code and the course appears on your dashboard. Teachers follow the same schedule, set each unit as class work and see every student&apos;s scores and writing on their dashboard.
          </p>
        </section>

        <section id="core" className="scroll-mt-24 border-t border-line bg-paper-2/40">
          <div className="container-x py-14">
            <p className="eyebrow">{SERIES_NAME.core}</p>
            <h2 className="h1 mt-2">Six levels, A1 to C2</h2>
            <p className="mt-2 max-w-2xl text-ink-2">27 weeks a level (31 for C2): 12 units of two weeks each (14 in C2), two review weeks and a test week. 54 classes (62 in C2) of 90 to 110 minutes (longer at higher levels), and about {homeworkPerWeek(core[2])} minutes of homework a week.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {core.map((c) => {
                const info = levels.find((l) => l.code === c.level);
                return <CourseCard key={c.slug} pricing={pricing} c={c} tagline={info?.tagline} who={info?.who ?? c.entry[0]} />;
              })}
            </div>
          </div>
        </section>

        <section id="ielts" className="scroll-mt-24 border-t border-line">
          <div className="container-x py-14">
            <p className="eyebrow">{SERIES_NAME.ielts}</p>
            <h2 className="h1 mt-2">Three steps to Band 9</h2>
            <p className="mt-2 max-w-2xl text-ink-2">16 weeks a course: a Starter week that teaches the whole grammar map and how to use the Grammar and Vocabulary books, then one unit a week covering all four skills, two review weeks and a test week with a full mock exam. 32 classes of 2 hours, about {homeworkPerWeek(ielts[0])} minutes of homework a week, linked to the six Academic IELTS books and the practice tests.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {ielts.map((c) => (
                <CourseCard key={c.slug} pricing={pricing} c={c} tagline={c.plan.aim} who={c.entry[0]} />
              ))}
            </div>
          </div>
        </section>

        <section id="grade-10" className="scroll-mt-24 border-t border-line bg-paper-2/40">
          <div className="container-x py-14">
            <p className="eyebrow">{SERIES_NAME.exam10}</p>
            <h2 className="h1 mt-2">Grade 10 Entrance English</h2>
            <p className="mt-2 max-w-2xl text-ink-2">16 weeks for Grade 9 students: a Starter week on how the paper works, 12 units on the Grade 6–9 topics, each ending with exam practice in the exact question types of the Hà Nội paper, two review weeks and a test week. Six full mock exams of 40 questions in 60 minutes, with every answer explained. 32 classes of 90 minutes and about {homeworkPerWeek(exam10[0])} minutes of homework a week.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {exam10.map((c) => (
                <CourseCard key={c.slug} pricing={pricing} c={c} tagline={c.plan.aim} who={c.entry[0]} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-white">
          <div className="container-x grid gap-8 py-14 md:grid-cols-2">
            <div>
              <p className="eyebrow">How to join</p>
              <ol className="mt-4 space-y-3">
                {[
                  ["Check your level", "with the free level check or an IELTS practice test."],
                  ["Register for a course", "with the short form. It takes one minute."],
                  ["We confirm your place", "by email within one working day, with the class times and the fee."],
                  ["Your course opens", "once your place is confirmed: you get a class code and the units appear on your dashboard."],
                ].map(([a, b], i) => (
                  <li key={a} className="flex gap-4 rounded-2xl border border-line bg-paper p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-display font-bold text-paper">{i + 1}</span>
                    <p><b>{a}</b> <span className="text-ink-2">{b}</span></p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="card-pop bg-paper-2">
              <p className="font-display text-xl font-bold">Prices</p>
              <ul className="mt-3 space-y-2 text-ink-2">
                <li><b>Core English</b>, each level: {vnd(pricing.core)}{open && <> · <b>{vnd(offerPrice(pricing.core, pricing))}</b> with the {pricing.offer.name.toLowerCase()}</>}</li>
                <li><b>Grade 10 Entrance English</b>: {vnd(listPrice(exam10[0], pricing))}{open && <> · <b>{vnd(offerPrice(listPrice(exam10[0], pricing), pricing))}</b> with the {pricing.offer.name.toLowerCase()}</>}</li>
                <li><b>Academic IELTS</b>, each course: {vnd(pricing.ielts)}{open && <> · <b>{vnd(offerPrice(pricing.ielts, pricing))}</b> with the {pricing.offer.name.toLowerCase()}</>}</li>
                {open && <li>The {pricing.offer.name.toLowerCase()} is for registrations by {offerLabel(pricing)}.</li>}
                <li><Link href="/points" className="font-semibold text-brand-600 underline">Aenglish points</Link>: 100 points take 1% off, up to {pricing.pointsMax}% more off for active learners with good results.</li>
              </ul>
              <Link href="/courses/register" className="btn btn-accent mt-5">Register for a course</Link>
            </div>
          </div>
        </section>
        <p className="container-x pb-10 text-center text-xs text-mute">Courses are written by Aenglish to the CEFR, the IELTS band descriptors and the published format of the Hà Nội Grade 10 entrance exam. Aenglish is not an official Cambridge or IELTS exam centre.</p>
      </main>
      <SiteFooter />
    </>
  );
}

function CourseCard({ c, tagline, who, pricing }: { c: Course; tagline?: string; who: string; pricing: Pricing }) {
  const col = courseColor(c);
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)]">
      <div className={`p-6 text-white ${col.solid}`}>
        <p className="text-sm font-bold opacity-90">{c.series === "ielts" ? "Academic IELTS" : c.series === "exam10" ? "Exam English" : "Core English"} · {c.weeks} weeks</p>
        <p className="font-display text-4xl font-bold">{c.short}</p>
        <p className="font-display text-lg font-bold">{c.series === "ielts" ? `Aim: IELTS ${c.plan.ielts}` : c.series === "exam10" ? "Hà Nội entrance exam: aim 9+" : c.plan.name}</p>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        {tagline && <p className="font-semibold">{tagline}</p>}
        <p className="text-sm text-ink-2"><b>For:</b> {who}</p>
        <div className="mt-auto">
          <Price course={c} pricing={pricing} />
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={introHref(c)} className="btn">Programme & schedule</Link>
          <Link href={`/courses/register?course=${c.slug}`} className="btn-ghost">Register</Link>
        </div>
      </div>
    </article>
  );
}
