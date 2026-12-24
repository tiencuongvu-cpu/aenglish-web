import Link from "next/link";
import IeltsTabs from "@/components/ielts/IeltsTabs";
import { membersGate } from "@/components/MembersOnly";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { TYPE_LABEL } from "@/lib/ielts-tests/marking";
import { lessonSlugFor } from "@/lib/ielts-learn";
import { listeningSets, practiceHref, readingSets, setsWithType, type PracticeSet } from "@/lib/ielts-tests/practice";
import { TASK1_TYPES, TASK2_TYPES, TYPE_LABEL as W_TYPE } from "@/lib/writing/types";

export const metadata = {
  title: "IELTS practice by question type",
  description: "Practise Academic IELTS Reading and Listening one question type or one part at a time, with instant marking and an explanation for every answer, plus Writing and Speaking practice by task.",
};

// Completion is split into its real IELTS names; a type shows only when the bank has questions of it.
const R_TYPES = ["tfng", "ynng", "headings", "match", "mcq", "multi", "gap", "table", "flow", "diagram", "short"];
const L_TYPES = ["gap", "table", "flow", "short", "mcq", "multi", "match", "map", "diagram"];
const L_PARTS = ["Part 1: a conversation about everyday needs", "Part 2: one speaker on a local or social topic", "Part 3: a discussion about study", "Part 4: an academic lecture"];

function SetList({ sets, type }: { sets: PracticeSet[]; type?: string }) {
  return (
    <ul className="mt-3 space-y-1.5">
      {sets.map((s) => (
        <li key={`${s.testId}-${s.part}`}>
          <Link href={`${practiceHref(s)}${type ? `?type=${type}` : ""}`} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-3 py-2 text-sm hover:border-ink">
            <span className="min-w-0 truncate">
              <b>{s.title}</b> <span className="text-mute">· {s.testTitle}, {s.skill === "reading" ? "Passage" : "Part"} {s.part}</span>
            </span>
            <span className="shrink-0 font-semibold text-ink-2">{s.questions} Qs</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function PracticeHub() {
  const gate = await membersGate("Tests");
  if (gate) return gate;
  const reading = readingSets();
  const listening = listeningSets();
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-line bg-paper-2/60">
          <div className="container-x py-10">
            <IeltsTabs active="practice" />
            <p className="eyebrow mt-5">Practise · one type at a time</p>
            <h1 className="h1 mt-1">Practice by question type</h1>
            <p className="mt-2 max-w-2xl text-ink-2">
              Pick the question type you find hardest. Each set is one passage or one recording, marked the moment you finish, with the exact words that give every answer. Practice sets do not count as full tests.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href="#reading" className="btn">Reading</a>
              <a href="#listening" className="btn">Listening</a>
              <a href="#writing" className="btn">Writing</a>
              <a href="#speaking" className="btn">Speaking</a>
            </div>
          </div>
        </section>

        <section id="reading" className="container-x scroll-mt-24 py-10">
          <p className="eyebrow">Reading</p>
          <h2 className="h2 mt-1">Reading by question type</h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {R_TYPES.map((t) => {
              const sets = setsWithType(reading, t);
              if (!sets.length) return null;
              return (
                <div key={t} id={`reading-${t}`} className="card scroll-mt-24 p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-display text-xl font-extrabold">{TYPE_LABEL[t]}</p>
                    <Link href={`/ielts/learn/reading/${lessonSlugFor("reading", t)}`} className="text-sm font-bold text-brand-600">Learn the method →</Link>
                  </div>
                  <SetList sets={sets} type={t} />
                </div>
              );
            })}
          </div>
        </section>

        <section id="listening" className="scroll-mt-24 border-y border-line bg-paper-2/60">
          <div className="container-x py-10">
            <p className="eyebrow">Listening</p>
            <h2 className="h2 mt-1">Listening by part</h2>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              {L_PARTS.map((label, i) => (
                <div key={label} id={`listening-part${i + 1}`} className="card scroll-mt-24 p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-display text-xl font-extrabold">{label}</p>
                    <Link href={`/ielts/learn/listening/part${i + 1}`} className="shrink-0 text-sm font-bold text-brand-600">Learn →</Link>
                  </div>
                  <SetList sets={listening.filter((s) => s.part === i + 1)} />
                </div>
              ))}
            </div>
            <h2 className="h2 mt-10">Listening by question type</h2>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              {L_TYPES.map((t) => {
                const sets = setsWithType(listening, t);
                if (!sets.length) return null;
                return (
                  <div key={t} id={`listening-${t}`} className="card scroll-mt-24 p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-display text-xl font-extrabold">{TYPE_LABEL[t]}</p>
                      <Link href={`/ielts/learn/listening/${lessonSlugFor("listening", t)}`} className="text-sm font-bold text-brand-600">Learn the method →</Link>
                    </div>
                    <SetList sets={sets} type={t} />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="writing" className="container-x scroll-mt-24 py-10">
          <p className="eyebrow">Writing</p>
          <h2 className="h2 mt-1">Writing by task type</h2>
          <p className="mt-1 max-w-2xl text-ink-2">Every question has a plan, two Band 9 samples and AI marking with the steps to Band 9.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {[{ task: 1, types: TASK1_TYPES }, { task: 2, types: TASK2_TYPES }].map(({ task, types }) => (
              <div key={task} className="card p-5">
                <p className="font-display text-xl font-extrabold">Task {task}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {types.map((t) => (
                    <Link key={t} href={`/writing?task=${task}&type=${t}`} className="chip hover:border-ink">{W_TYPE[t]}</Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="speaking" className="scroll-mt-24 border-t border-line bg-paper-2/60">
          <div className="container-x py-10">
            <p className="eyebrow">Speaking</p>
            <h2 className="h2 mt-1">Speaking by part</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/speaking?part=1" className="btn">Part 1 topics</Link>
              <Link href="/speaking?part=2" className="btn">Part 2 cards with Part 3</Link>
              <Link href="/speaking/mock" className="btn btn-accent">Full Speaking mock</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
