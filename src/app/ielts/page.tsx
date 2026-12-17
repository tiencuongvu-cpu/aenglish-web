import Link from "next/link";
import IeltsTabs from "@/components/ielts/IeltsTabs";
import { skillBook } from "@/lib/ielts-learn/books";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { LEARN, LEARN_SKILLS, SKILL_NAME } from "@/lib/ielts-learn";
import type { LearnSkill } from "@/lib/ielts-learn/types";
import { readyMocks, testCounts } from "@/lib/ielts-tests/ready";
import { TASK1, TASK2 } from "@/lib/writing";
import { vnd } from "@/lib/course/catalogue";
import { offerLabel, offerOpen, offerPrice } from "@/lib/course/pricing";
import { getPricing } from "@/lib/course/pricing-server";

// Re-render every 10 minutes so the offer price disappears on time when the offer ends.
export const revalidate = 600;

export const metadata = {
  title: "Free IELTS Academic practice: learn, practise and test all four skills",
  description: "Learn every IELTS Academic question type, practise one type at a time with instant marking, take full tests with AI marking for Writing and Speaking, and get an Aenglish Predicted Score Report.",
};

const ICON: Record<LearnSkill, string> = { listening: "🎧", reading: "📖", writing: "✍️", speaking: "🎤" };

export default async function IeltsCentre() {
  const pricing = await getPricing();
  const c = testCounts();
  const mocks = readyMocks().length;
  const TEST: Record<LearnSkill, { href: string; label: string; note: string }> = {
    listening: { href: "/tests#listening", label: "Full Listening tests", note: `${c.listening} full tests, 40 questions each` },
    reading: { href: "/tests#reading", label: "Full Reading tests", note: `${c.reading} full tests, 60 minutes each` },
    writing: { href: "/writing", label: "Writing questions with AI marking", note: `${TASK1.length + TASK2.length} questions, a band for each criterion and the steps to Band 9` },
    speaking: { href: "/speaking/mock", label: "Speaking mock", note: "Parts 1, 2 and 3 with an examiner voice and AI marking" },
  };
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-line bg-brand-600 text-white">
          <div className="container-x py-10 sm:py-14">
            <IeltsTabs active="learn" dark />
            <p className="mt-6 text-xs font-extrabold tracking-[0.14em] text-tang-400 uppercase">Free IELTS Academic practice</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">Learn it. Practise it. Test it.</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/85">
              Free for every learner. Every skill in three steps: a short lesson for each question type, practice sets marked the moment you finish, and full tests. Then take a full mock test and get your Aenglish Predicted Score Report.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#skills" className="btn btn-accent btn-lg">Choose a skill</a>
              <Link href="/tests#mock" className="btn btn-white btn-lg">Full mock test</Link>
              <Link href="/tests/progress" className="btn btn-white btn-lg">My progress</Link>
            </div>
          </div>
        </section>

        <section className="container-x pt-8" aria-label="What is free and what is a course">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="card p-4">
              <Tag kind="open" />
              <p className="mt-2 font-extrabold">Open to everyone</p>
              <p className="mt-1 text-sm text-ink-2">Every IELTS lesson, the level check, the dictionary and the weekly English lessons. No account needed.</p>
            </div>
            <div className="card p-4">
              <Tag kind="free" />
              <p className="mt-2 font-extrabold">Free with an account</p>
              <p className="mt-1 text-sm text-ink-2">
                Practice sets, full Reading and Listening tests, {mocks} mock tests, Writing and Speaking with AI marking, and all the books.{" "}
                <Link href="/join" className="font-bold text-brand-600 underline">Create a free account</Link>
              </p>
            </div>
            <div className="card border-tang-500 p-4">
              <Tag kind="enrol" />
              <p className="mt-2 font-extrabold">Academic IELTS courses</p>
              <p className="mt-1 text-sm text-ink-2">
                A teacher, a class, a timetable, homework, progress reports and a certificate. {vnd(pricing.ielts)} a course
                {offerOpen(pricing) ? ` (${vnd(offerPrice(pricing.ielts, pricing))} if you register by ${offerLabel(pricing)})` : ""}.{" "}
                <Link href="/courses#ielts" className="font-bold text-brand-600 underline">See the IELTS courses</Link>
              </p>
            </div>
          </div>
        </section>

        <section id="skills" className="container-x scroll-mt-24 py-10">
          <div className="grid gap-5 md:grid-cols-2">
            {LEARN_SKILLS.map((s) => (
              <article key={s} className="card-pop flex flex-col p-5">
                <p className="font-display text-2xl font-extrabold">{ICON[s]} {SKILL_NAME[s]}</p>
                <ol className="mt-4 flex-1 space-y-3">
                  <li className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime-300 text-sm font-extrabold">1</span>
                    <div>
                      <Link href={`/ielts/learn/${s}`} className="font-extrabold hover:underline">Learn</Link> <Tag kind="open" small />
                      <p className="text-sm text-ink-2">{LEARN[s].length} short lessons: the method, a worked example, common mistakes, a quick check.</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-300 text-sm font-extrabold">2</span>
                    <div>
                      <Link href={`/ielts/practice#${s}`} className="font-extrabold hover:underline">Practise</Link> <Tag kind="free" small />
                      <p className="text-sm text-ink-2">{s === "reading" || s === "listening" ? "One question type or one part at a time, marked at once." : "By task type, with AI marking and a Band 9 sample for every question."}</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tang-400 text-sm font-extrabold">3</span>
                    <div>
                      <Link href={TEST[s].href} className="font-extrabold hover:underline">Test: {TEST[s].label}</Link> <Tag kind="free" small />
                      <p className="text-sm text-ink-2">{TEST[s].note}.</p>
                    </div>
                  </li>
                </ol>
                <p className="mt-4 rounded-xl bg-paper-2 px-3 py-2 text-sm">
                  📘 Book:{" "}
                  <Link href={skillBook(s).read} className="font-bold text-brand-600 underline">
                    read {skillBook(s).title} online
                  </Link>
                  {skillBook(s).pdf && (
                    <>
                      {" "}or{" "}
                      <a href={skillBook(s).pdf!} className="font-bold text-brand-600 underline" download>
                        download the PDF
                      </a>
                    </>
                  )}
                </p>
                <Link href={`/ielts/learn/${s}`} className="btn mt-4 self-start">Start with lesson 1</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-paper-2/60">
          <div className="container-x grid gap-6 py-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">All four skills · about 2 hours 45 minutes</p>
              <h2 className="h2 mt-1">Full mock test and Predicted Score Report</h2>
              <p className="mt-2 text-ink-2">
                Listening, Reading, Writing and Speaking in the real order, in one sitting or over several days. When all four are done you get an Aenglish Predicted Score Report: each skill&apos;s band, your overall band, an approximate CEFR level and the next steps for each skill. It is a prediction from our mock test, not an official IELTS result.
              </p>
              <Link href="/tests#mock" className="btn btn-accent mt-4">{mocks} full mock tests</Link>
            </div>
            <div className="card p-5">
              <p className="font-display text-lg font-extrabold">Study with the books</p>
              <p className="mt-1 text-sm text-ink-2">Six Academic IELTS books (Writing, Speaking, Reading, Listening, Vocabulary, Grammar). Every lesson here links to the matching chapter.</p>
              <Link href="/books#ielts" className="btn-ghost mt-3">Open the books</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

/** Who a part is for: open to everyone, free with an account, or a course you enrol in. */
function Tag({ kind, small = false }: { kind: "open" | "free" | "enrol"; small?: boolean }) {
  const text = kind === "open" ? "Open to all" : kind === "free" ? "Free account" : "Enrol";
  const colour = kind === "open" ? "bg-sky-300" : kind === "free" ? "bg-lime-300" : "bg-tang-400";
  return (
    <span className={`inline-block rounded-full border border-ink font-extrabold tracking-wide uppercase ${colour} ${small ? "ml-1 px-1.5 py-px align-[2px] text-[9px]" : "px-2 py-0.5 text-[10px]"}`}>
      {text}
    </span>
  );
}
