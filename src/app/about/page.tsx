import AnAvatar from "@/components/AnAvatar";
import { HELLO_SLUG } from "@/lib/posts";
import { publishedPosts } from "@/lib/content/cache";
import AppPromo from "@/components/AppPromo";
import BookPromo from "@/components/BookPromo";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { COURSES, SERIES_NAME, introHref, vnd } from "@/lib/course/catalogue";
import { offerLabel, offerOpen, offerPrice } from "@/lib/course/pricing";
import { getPricing } from "@/lib/course/pricing-server";
import { CONTACT } from "@/lib/content/site";

/** Re-read every 10 minutes, so the early-registration offer disappears on time (same as /courses). */
export const revalidate = 600;

export const metadata = {
  title: "About us",
  description: "Aenglish is a small online English school from Vietnam: free weekly News Lessons on real stories, Core English courses from A1 to C2, Academic IELTS courses up to Band 8+ and a Grade 10 entrance exam course.",
};

const BELIEFS: [string, string, string][] = [
  ["Real English, from real life", "Every week starts with a true story from the news, rewritten for each level. You learn the words people actually use right now, not lists from an old textbook.", "bg-lime-100"],
  ["A little every week", "Short, regular practice beats long, rare cramming. At least one story, five steps, every week: that is how small wins turn into big results by the end of the year.", "bg-sky-100"],
  ["Feedback you can use", "A mark alone does not help you improve. Every piece of work gets a short, clear comment: one thing you did well and one thing to do next.", "bg-butter-100"],
  ["Everyone can see progress", "Your dashboard shows your streak, your scores and the lessons picked for you, each with the reason why, so you always know what to do next. Parents can follow along with a private link.", "bg-lilac-100"],
];

const PROMISES = [
  "Lessons are written by our own teachers and checked against the CEFR.",
  "Small online classes, so the teacher knows every student by name.",
  "Exam practice in the style of Cambridge English at every level (A2 Key, B1 Preliminary, B2 First, C1 Advanced, C2 Proficiency) and Academic IELTS, with full mock tests at real exam timing, never copied material.",
  "Our own books: the six-book Academic IELTS series and a Core English book for every level from A1 to C2. Read them online or download the PDF, free for every member and updated whenever we add new material.",
  "A free app for Android, iPhone, iPad, Mac and Windows, with the same account and the same progress as the website.",
  "Writing and Speaking marked at once by a panel of AI examiners against the IELTS band descriptors, with the reason for every mark. When they disagree, a third examiner marks it, and on our courses your teacher checks it too.",
  "We only celebrate students in the Hall of Fame when they (or their parents) agree.",
  "Honest advice: if a course is not right for you, we will tell you.",
];

export default async function AboutPage() {
  // The hello letter is a normal blog post; show the button only while it is live, so it never leads to a missing page.
  const hasHello = (await publishedPosts()).some((p) => p.slug === HELLO_SLUG);
  const pricing = await getPricing();
  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-brand-600 text-white">
          <div className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <p className="font-hand text-2xl text-lime-300">About Aenglish</p>
              <h1 className="mt-2 font-display text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.04] font-bold tracking-tight">
                We teach English with at least one true story a week.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-white/85">
                Aenglish is a small online school from Vietnam for teenagers and adults, from A1 to C2 and on to Academic IELTS. We believe the best way to learn a language is to use it for things that matter.
              </p>
            </div>
            <figure className=" rounded-3xl border border-line bg-paper p-6 text-ink shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)]">
              <p className="text-xs font-extrabold tracking-[0.14em] text-mute uppercase">Our week, in one line</p>
              <ol className="mt-4 space-y-3">
                {["Read the story", "Learn the words", "Check with a quiz", "Speak and write", "Get feedback"].map((s, i) => (
                  <li key={s} className="flex items-center gap-3 font-display text-xl font-bold">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-lime-300 font-sans text-sm font-extrabold">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </figure>
          </div>
        </header>

        <section className="container-x py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">What we believe</p>
            <h2 className="section-title mt-3">Four ideas behind every lesson</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {BELIEFS.map(([t, d, bg]) => (
              <div key={t} className={`rounded-3xl border border-line p-7 ${bg}`}>
                <h3 className="font-display text-2xl font-bold">{t}</h3>
                <p className="mt-3 text-ink-2">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="border-t border-line bg-paper-2/40 py-16 sm:py-20">
          <div className="container-x">
            <div className="max-w-2xl">
              <p className="eyebrow">How Aenglish works</p>
              <h2 className="section-title mt-3">Start free, then learn with a teacher</h2>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              <div className="card bg-white" data-about-step="free">
                <p className="chip bg-lime-100">Free for everyone</p>
                <h3 className="mt-3 font-display text-2xl font-bold">Lessons and the level check</h3>
                <p className="mt-3 text-ink-2">Two new News Lessons every week on real stories and IELTS topics, the free IELTS lessons, the level check and the word game.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link href="/library" className="btn-soft">News Lessons</Link>
                  <Link href="/ielts" className="btn-soft">IELTS</Link>
                  <Link href="/level-test" className="btn-soft">Level check</Link>
                </div>
              </div>
              <div className="card bg-white" data-about-step="account">
                <p className="chip bg-sky-100">Free account</p>
                <h3 className="mt-3 font-display text-2xl font-bold">Your own dashboard</h3>
                <p className="mt-3 text-ink-2">Your progress is saved, you earn Aenglish points, and you get lessons picked for you. Once we approve your account you also get our books, the practice and mock tests, and AI marking for Writing and Speaking.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link href="/join" className="btn-soft">Create an account</Link>
                  <Link href="/points" className="btn-soft">Aenglish points</Link>
                </div>
              </div>
              <div className="card bg-white" data-about-step="courses">
                <p className="chip bg-butter-100">Courses</p>
                <h3 className="mt-3 font-display text-2xl font-bold">A full programme with a teacher</h3>
                <p className="mt-3 text-ink-2">
                  {SERIES_NAME.core}: {vnd(pricing.core)} a course. {SERIES_NAME.ielts}: {vnd(pricing.ielts)} a course. Grade 10 Entrance English: {vnd(pricing.exam10)} a course. Live classes, a day-by-day plan, homework on the site, tests and a certificate when you finish.
                </p>
                {offerOpen(pricing) && (
                  <p className="mt-3 rounded-2xl bg-tang-100 p-3 text-sm font-semibold" data-about-offer>
                    {pricing.offer.name}: register by {offerLabel(pricing)} for {pricing.offer.pct}% off ({vnd(offerPrice(pricing.core, pricing))}, {vnd(offerPrice(pricing.ielts, pricing))} and {vnd(offerPrice(pricing.exam10, pricing))}){pricing.pointsMax > 0 && <>, plus up to {pricing.pointsMax}% more with your Aenglish points</>}.
                  </p>
                )}
                <div className="mt-5 flex flex-wrap gap-2">
                  {COURSES.map((c) => (
                    <Link key={c.slug} href={introHref(c)} className="chip bg-paper hover:bg-lime-100">{c.short}</Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="founder" className="border-y border-line bg-white py-16 sm:py-20">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div className="card-pop bg-butter-100">
              <p className="font-hand text-2xl text-tang-600">A note from the founder</p>
              <blockquote className="mt-3 space-y-4 text-lg leading-8">
                <p>
                  &ldquo;I started Aenglish while training to be an English teacher at the University of Languages and International Studies (ULIS), Vietnam National University, Hanoi. I wanted lessons that feel alive: about the world my students read about every day, at a level they can really use.
                </p>
                <p>
                  Twice a week we take a real story or a big IELTS topic and turn it into a full lesson, from A1 to C2. For students aiming high, my team and I also wrote the <Link href="/books" className="font-bold text-brand-600 underline">Academic IELTS series</Link>: six books on Writing, Speaking, Reading, Listening, Vocabulary and Grammar, with Band 9 answers and a clear explanation of why each one works. I hope it helps you enjoy English as much as I do.&rdquo;
                </p>
              </blockquote>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <AnAvatar size={52} />
                <p className="font-bold">An Vũ <span className="font-normal text-mute">· Founder and head teacher</span></p>
              </div>
              {hasHello && <Link href={`/library/${HELLO_SLUG}`} className="btn btn-accent mt-5">Read An&apos;s hello letter →</Link>}
            </div>
            <div>
              <p className="eyebrow">Our promise</p>
              <h2 className="section-title mt-3">What you can count on</h2>
              <ul className="mt-8 space-y-4">
                {PROMISES.map((p) => (
                  <li key={p} className="flex gap-3 text-lg">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime-300 text-sm font-extrabold" aria-hidden="true">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-8 rounded-2xl bg-paper p-4 text-sm text-mute">
                Aenglish is an independent school. We are not an official Cambridge English or IELTS test centre. Cambridge English and IELTS are trademarks of their respective owners.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-paper-2 py-16 sm:py-20">
          <div className="container-x">
            <BookPromo from="about" />
          </div>
        </section>

        <section className="container-x pt-16 sm:pt-20 [@media(display-mode:standalone)]:hidden">
          <AppPromo />
        </section>

        <section className="container-x py-16 sm:py-20">
          <div className="grid gap-5 md:grid-cols-3">
            <Link href="/level-test" className="group rounded-3xl border border-line bg-tang-500 p-7 transition hover:-translate-y-1 ">
              <p className="font-display text-2xl font-bold">Find your level</p>
              <p className="mt-2 text-ink/80">Free, 20 to 45 minutes, with your result and a detailed report straight away.</p>
              <p className="mt-6 font-bold">Start the check →</p>
            </Link>
            <Link href="/courses" className="group rounded-3xl border border-line bg-sky-100 p-7 transition hover:-translate-y-1 ">
              <p className="font-display text-2xl font-bold">See the courses</p>
              <p className="mt-2 text-ink-2">Ten courses: Core English A1 to C2, Academic IELTS up to Band 8+ and Grade 10 Entrance English for the Hà Nội entrance exam.</p>
              <p className="mt-6 font-bold">Compare courses →</p>
            </Link>
            <Link href="/contact" className="group rounded-3xl border border-line bg-lilac-100 p-7 transition hover:-translate-y-1 ">
              <p className="font-display text-2xl font-bold">Ask us anything</p>
              <p className="mt-2 text-ink-2">{CONTACT.replyTime}</p>
              <p className="mt-6 font-bold">Send a message →</p>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
