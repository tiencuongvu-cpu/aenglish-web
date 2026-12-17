import Link from "next/link";
import IeltsTabs from "@/components/ielts/IeltsTabs";
import { skillBook } from "@/lib/ielts-learn/books";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { LEARN, LEARN_SKILLS, SKILL_NAME, isSkill } from "@/lib/ielts-learn";

type P = { params: Promise<{ skill: string }> };

export function generateStaticParams() {
  return LEARN_SKILLS.map((skill) => ({ skill }));
}

export async function generateMetadata({ params }: P) {
  const { skill } = await params;
  return isSkill(skill) ? { title: `Learn IELTS ${SKILL_NAME[skill]}`, description: `Short lessons for every Academic IELTS ${SKILL_NAME[skill]} question type and task: the method, a worked example, common mistakes and a quick check.` } : { title: "Learn IELTS" };
}

export default async function LearnSkill({ params }: P) {
  const { skill } = await params;
  if (!isSkill(skill)) notFound();
  const list = LEARN[skill];
  return (
    <>
      <SiteHeader />
      <main className="bg-paper-2/60">
        <div className="container-x max-w-4xl py-8 sm:py-10">
          <IeltsTabs active="learn" />
          <Link href="/ielts" className="mt-4 inline-block text-sm font-semibold text-mute hover:text-ink">← IELTS practice</Link>
          <p className="eyebrow mt-3">Learn · {list.length} lessons</p>
          <h1 className="h1 mt-1">Learn IELTS {SKILL_NAME[skill]}</h1>
          <p className="mt-2 max-w-2xl text-ink-2">Each lesson takes about ten minutes: the method, a worked example, the mistakes learners often make, and a quick check. Then practise on real questions.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {LEARN_SKILLS.map((s) => (
              <Link key={s} href={`/ielts/learn/${s}`} className={`rounded-full border-2 px-3.5 py-1.5 text-sm font-bold ${s === skill ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>{SKILL_NAME[s]}</Link>
            ))}
          </div>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2">
            {list.map((l, i) => (
              <li key={l.slug}>
                <Link href={`/ielts/learn/${skill}/${l.slug}`} className="card block h-full p-4 transition hover:-translate-y-0.5 hover:border-ink">
                  <p className="text-sm font-bold text-mute">Lesson {i + 1}</p>
                  <p className="mt-0.5 font-display text-lg font-extrabold">{l.title}</p>
                  <p className="mt-1 text-sm text-ink-2">{l.blurb}</p>
                </Link>
              </li>
            ))}
          </ol>
          <section className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-ink bg-white p-5">
            <div className="min-w-0 flex-1">
              <p className="eyebrow">The book for this skill</p>
              <p className="font-display text-lg font-extrabold">{skillBook(skill).title}</p>
              <p className="text-sm text-ink-2">Every lesson above links to the matching chapter.</p>
            </div>
            <Link href={skillBook(skill).read} className="btn">Read online</Link>
            {skillBook(skill).pdf && (
              <a href={skillBook(skill).pdf!} className="btn-ghost" download>Download PDF</a>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
