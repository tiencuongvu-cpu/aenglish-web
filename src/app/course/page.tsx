import Link from "next/link";
import CourseTabs from "@/components/course/CourseTabs";
import LevelChip from "@/components/LevelChip";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { COURSE_FRAMEWORK, EXAM10_FRAMEWORK, IELTS_FRAMEWORK, type LevelPlan, unitCountOf } from "@/lib/course/framework";
import { COURSE_NAME, EXAM10_COURSE_NAME, IELTS_COURSE_NAME, levelItems } from "@/lib/course/online";

export const metadata = {
  title: "Learn online: Core English A1–C2, Academic IELTS and Grade 10 Entrance English",
  description: "Aenglish courses online: Core English from beginner to proficiency, written to the CEFR and set in the UK, with Cambridge English exam formats at every level, three Academic IELTS courses (Band 5–7, 7–8, 8+) and Grade 10 Entrance English for the Hà Nội entrance exam. Twelve units per course, reviews and a final test.",
};

export default function CoursePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-white">
          <div className="container-x py-12 sm:py-16">
            <CourseTabs active="learn" />
            <p className="eyebrow mt-6">Learn online · A1 to C2</p>
            <h1 className="h1 mt-3">{COURSE_NAME}</h1>
            <p className="mt-5 max-w-3xl text-xl leading-8 text-ink-2">
              Six levels, A1 to C2. Every unit has the same nine parts: warm-up, reading, vocabulary, grammar, listening, pronunciation, speaking, writing and a review. Every unit is set in the UK, with English names, places and prices in pounds. At every level the Reading, Listening, Writing and Speaking tasks follow a Cambridge English exam: A1 practises the A2 Key formats at A1 level, then A2 Key, B1 Preliminary, B2 First, C1 Advanced and C2 Proficiency.
            </p>
          </div>
        </header>
        <section className="container-x grid gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
          {COURSE_FRAMEWORK.map((l) => <LevelCard key={l.code} l={l} />)}
        </section>
        <section className="border-t border-line bg-paper-2/40">
          <div className="container-x py-12">
            <p className="eyebrow">Learn online · Academic IELTS</p>
            <h2 className="h1 mt-3">{IELTS_COURSE_NAME}</h2>
            <p className="mt-3 max-w-3xl text-lg text-ink-2">Three courses for the Academic test, each with a Starter unit (the grammar map and the Grammar and Vocabulary books), 12 units covering all four skills, two reviews and a test with a full mock exam.</p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {IELTS_FRAMEWORK.map((l) => <LevelCard key={l.code} l={l} />)}
            </div>
          </div>
        </section>
        <section className="border-t border-line">
          <div className="container-x py-12">
            <p className="eyebrow">Learn online · Grade 10 entrance exam</p>
            <h2 className="h1 mt-3">{EXAM10_COURSE_NAME}</h2>
            <p className="mt-3 max-w-3xl text-lg text-ink-2">For Grade 9 students who sit the Hà Nội Grade 10 entrance exam: a Starter unit on how the paper works, 12 units on the Grade 6–9 topics that end with exam practice, two reviews, a final test and six full mock exams of 40 questions in 60 minutes.</p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {EXAM10_FRAMEWORK.map((l) => <LevelCard key={l.code} l={l} />)}
            </div>
          </div>
        </section>
        <p className="container-x pb-10 text-sm text-mute">Programmes, schedules and prices: <Link href="/courses" className="font-bold underline">Courses</Link>. The units open for students on a course.</p>
      </main>
      <SiteFooter />
    </>
  );
}

function LevelCard({ l }: { l: LevelPlan }) {
  const items = levelItems(l.code);
  const ready = items.filter((i) => i.kind === "unit" && i.no !== 0 && i.ready).length;
  const ielts = l.code.startsWith("I");
  const exam = l.code.startsWith("G");
  return (
    <Link href={`/course/${l.code.toLowerCase()}`} className="card card-pop block" data-level={l.code}>
      <div className="flex items-center justify-between gap-3">
        <LevelChip level={l.code} />
        <span className="text-sm font-semibold text-mute">{exam ? "40 questions · 60 minutes" : `IELTS ${l.ielts}`}</span>
      </div>
      <h2 className="mt-4 font-display text-2xl font-bold">{exam ? "Grade 10 Entrance English" : ielts ? `Academic IELTS ${l.name}` : `${l.code} ${l.name}`}</h2>
      <p className="mt-2 text-ink-2">{l.aim}</p>
      <p className="mt-4 text-sm font-semibold text-mute">
        {ready} of {unitCountOf(l.code)} units online · {l.hours}
      </p>
    </Link>
  );
}
