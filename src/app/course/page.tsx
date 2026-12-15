import Link from "next/link";
import CourseTabs from "@/components/course/CourseTabs";
import LevelChip from "@/components/LevelChip";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { COURSE_FRAMEWORK } from "@/lib/course/framework";
import { COURSE_NAME, levelItems } from "@/lib/course/online";

export const metadata = {
  title: `${COURSE_NAME}: A1 to C2`,
  description: "A complete English course from beginner to proficiency, written to the CEFR, with IELTS skills built in. Twelve units per level, reviews and an end-of-level test.",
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
              Six levels, A1 to C2. Every unit has the same nine parts: warm-up, reading, vocabulary, grammar, listening, pronunciation, speaking, writing and a review. IELTS skills start at A2 and grow with every level.
            </p>
          </div>
        </header>
        <section className="container-x grid gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
          {COURSE_FRAMEWORK.map((l) => {
            const items = levelItems(l.code);
            const ready = items.filter((i) => i.kind === "unit" && i.ready).length;
            return (
              <Link key={l.code} href={`/course/${l.code.toLowerCase()}`} className="card card-pop block" data-level={l.code}>
                <div className="flex items-center justify-between gap-3">
                  <LevelChip level={l.code} />
                  <span className="text-sm font-semibold text-mute">IELTS {l.ielts}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold">
                  {l.code} {l.name}
                </h2>
                <p className="mt-2 text-ink-2">{l.aim}</p>
                <p className="mt-4 text-sm font-semibold text-mute">
                  {ready} of 12 units online · {l.hours}
                </p>
              </Link>
            );
          })}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
