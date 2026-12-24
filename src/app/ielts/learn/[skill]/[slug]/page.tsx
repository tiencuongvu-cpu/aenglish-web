import Link from "next/link";
import IeltsTabs from "@/components/ielts/IeltsTabs";
import { skillBook } from "@/lib/ielts-learn/books";
import { notFound, redirect } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import QuickCheck from "@/components/ielts/QuickCheck";
import { Diagram } from "@/components/tests/PlanMap";
import { practiceAnchor } from "@/lib/ielts-tests/practice";
import { LEARN, LEARN_SKILLS, SKILL_NAME, getLesson, isSkill } from "@/lib/ielts-learn";

type P = { params: Promise<{ skill: string; slug: string }> };

export function generateStaticParams() {
  return LEARN_SKILLS.flatMap((skill) => LEARN[skill].map((l) => ({ skill, slug: l.slug })));
}

export async function generateMetadata({ params }: P) {
  const { skill, slug } = await params;
  const l = getLesson(skill, slug);
  return l ? { title: `IELTS ${SKILL_NAME[l.skill]}: ${l.title}`, description: l.blurb } : { title: "IELTS lesson" };
}

export default async function LessonPage({ params }: P) {
  const { skill, slug } = await params;
  const l = getLesson(skill, slug);
  if (!l || !isSkill(skill)) notFound();
  if (l.slug !== slug) redirect(`/ielts/learn/${skill}/${l.slug}`);
  const list = LEARN[l.skill];
  const i = list.findIndex((x) => x.slug === l.slug);
  const next = list[i + 1];
  // A practice link to one question type goes to the closest type the bank has questions of.
  const pt = l.practice.href.match(/^\/ielts\/practice#(reading|listening)-([a-z]+)$/);
  const practiceHref = pt && !/^part\d$/.test(pt[2]) ? practiceAnchor(pt[1] as "reading" | "listening", pt[2]) : l.practice.href;

  return (
    <>
      <SiteHeader />
      <main className="bg-paper-2/60">
        <div className="container-x max-w-3xl space-y-6 py-8 sm:py-10">
          <IeltsTabs active="learn" />
          <nav className="text-sm font-semibold text-mute">
            <Link href="/ielts" className="hover:text-ink">IELTS practice</Link> / <Link href={`/ielts/learn/${l.skill}`} className="hover:text-ink">Learn {SKILL_NAME[l.skill]}</Link>
          </nav>
          <header>
            <p className="eyebrow">Learn · {SKILL_NAME[l.skill]} · lesson {i + 1} of {list.length}</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{l.title}</h1>
            <p className="mt-2 text-lg text-ink-2">{l.what}</p>
          </header>

          <section className="card p-5">
            <h2 className="font-display text-xl font-extrabold">The method</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              {l.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-xl font-extrabold">Worked example</h2>
            {l.diagram && <div className="mt-3"><Diagram plan={l.diagram} id={`learn-${l.slug}`} /></div>}
            <p className="mt-3 rounded-xl bg-paper-2 p-3 text-sm whitespace-pre-line">{l.example.task}</p>
            <p className="mt-3 text-sm font-bold text-mute uppercase">How to think</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {l.example.think.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <p className="mt-3 rounded-xl border-2 border-lime-500 bg-lime-100 p-3"><b>Answer:</b> {l.example.answer}</p>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-xl font-extrabold">Common mistakes and the fix</h2>
            <ul className="mt-3 space-y-3">
              {l.mistakes.map((m) => (
                <li key={m.mistake} className="grid gap-1 sm:grid-cols-2 sm:gap-4">
                  <p><span className="font-bold text-rose-500">Mistake:</span> {m.mistake}</p>
                  <p><span className="font-bold text-lime-700">Fix:</span> {m.fix}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border-2 border-ink bg-butter-100 p-5">
            <h2 className="font-display text-xl font-extrabold">From Band 7 to Band 9</h2>
            <p className="mt-2">{l.band9}</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-extrabold">Quick check</h2>
            <div className="mt-3"><QuickCheck items={l.check} /></div>
          </section>

          <section className="card-pop flex flex-wrap items-center gap-3 p-5">
            <p className="flex-1 font-extrabold">Ready? Use the method on real questions.</p>
            <Link href={practiceHref} className="btn btn-accent">{l.practice.label}</Link>
          </section>

          {l.book && (
            <section className="rounded-2xl border-2 border-ink bg-white p-5">
              <p className="eyebrow">Read more in the book</p>
              <p className="mt-1 font-display text-lg font-extrabold">{l.book.label}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link href={l.book.href} className="btn">Read online</Link>
                {skillBook(l.skill).pdf && (
                  <a href={skillBook(l.skill).pdf!} className="btn-ghost" download>
                    Download the {skillBook(l.skill).title} PDF
                  </a>
                )}
              </div>
            </section>
          )}

          {next && (
            <Link href={`/ielts/learn/${l.skill}/${next.slug}`} className="block text-right font-bold text-brand-600">Next lesson: {next.title} →</Link>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
