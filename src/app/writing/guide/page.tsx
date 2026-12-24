import { membersGate } from "@/components/MembersOnly";
import Link from "next/link";
import { CRIT_STYLE, WritingShell, WritingTabs } from "@/components/writing/parts";
import { getSessionProfile, isMember } from "@/lib/auth";
import { TYPE_GUIDE } from "@/lib/writing/guide";
import { CRITERION_FOCUS, DESCRIPTORS, EXAMINER_RULES, PARAGRAPH_METHOD, THINKING_STEPS } from "@/lib/writing/rubric";
import { CRITERIA, CRITERION_LABEL, CRITERION_SHORT, TASK1_TYPES, TASK2_TYPES, TYPE_LABEL } from "@/lib/writing/types";

export const metadata = {
  title: "How IELTS Writing is marked",
  description: "The four IELTS Writing criteria explained in plain English, band by band, with the rules examiners apply and a method for clear, well-developed paragraphs.",
};

const WORKED = {
  question: "Some people believe that university education should be free for every student. To what extent do you agree or disagree?",
  parts: [
    { step: "Point", text: "The strongest argument for free university education is that it allows talent, rather than family income, to decide who becomes a doctor, engineer or teacher." },
    { step: "Explain", text: "When students must pay high fees, many capable young people from low-income families choose to start work at eighteen instead, not because they lack ability but because they cannot risk years of debt." },
    { step: "Example", text: "A gifted student from a rural province, for instance, may abandon her ambition to study medicine simply because her parents cannot afford the tuition, while a less able classmate from a wealthier family takes the place." },
    { step: "Result", text: "Over time, this wastes a great deal of human potential and leaves professions filled with people chosen partly for their background." },
    { step: "Link", text: "Removing fees would therefore benefit not only individual students but society as a whole, which needs its most talented citizens in the jobs that matter most." },
  ],
};

export default async function WritingGuide({ searchParams }: { searchParams: Promise<{ task?: string }> }) {
  const gate = await membersGate("Writing");
  if (gate) return gate;
  const task = (await searchParams).task === "1" ? 1 : 2;
  const session = await getSessionProfile();
  const user = isMember(session.profile) ? session.user : null;
  const L = CRITERION_LABEL(task);
  const S = CRITERION_SHORT(task);

  return (
    <WritingShell>
      <main>
        <div className="container-x space-y-10 py-8 sm:py-10">
          <WritingTabs active="guide" signedIn={!!user} />

          <header className="max-w-3xl">
            <p className="eyebrow">Academic IELTS Writing</p>
            <h1 className="section-title mt-2">How your writing is marked</h1>
            <p className="mt-3 text-lg text-ink-2">
              Examiners give a band from 0 to 9 for four criteria. Each criterion is worth a quarter of the task score, and Task 2 counts twice as much as Task 1. Here is what each band means, in plain English, and how to aim for 9.
            </p>
          </header>

          <section className="grid gap-4 md:grid-cols-3">
            {[
              ["Task 1", "20 minutes · 150+ words", "Describe a chart, table, process or map: select the key features, give an overview, compare. No opinions."],
              ["Task 2", "40 minutes · 250+ words", "An essay that answers the question with a clear position and well-developed, supported ideas."],
              ["Your Writing band", "(Task 1 + 2 × Task 2) ÷ 3", "Each task band is the average of its four criteria. Task 2 counts double, so plan your time for it."],
            ].map(([t, s, d]) => (
              <div key={t} className="card">
                <p className="font-display text-xl font-extrabold">{t}</p>
                <p className="text-sm font-bold text-brand-600">{s}</p>
                <p className="mt-2 text-sm leading-6 text-ink-2">{d}</p>
              </div>
            ))}
          </section>

          {/* Criteria + descriptors */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-display text-3xl font-extrabold">The four criteria, band by band</h2>
              <div className="flex gap-2">
                <Link href="/writing/guide?task=1" className={`chip text-sm ${task === 1 ? "border-ink bg-ink text-white" : ""}`}>Task 1</Link>
                <Link href="/writing/guide?task=2" className={`chip text-sm ${task === 2 ? "border-ink bg-ink text-white" : ""}`}>Task 2</Link>
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {CRITERIA.map((c) => (
                <article key={c} className="card">
                  <p className={`inline-flex rounded-lg px-2 py-0.5 text-xs font-extrabold ${CRIT_STYLE[c].soft} ${CRIT_STYLE[c].text}`}>{S[c]}</p>
                  <h3 className="mt-2 font-display text-xl font-extrabold">{L[c]}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink-2">{CRITERION_FOCUS[task][c]}</p>
                  <dl className="mt-4 space-y-2">
                    {DESCRIPTORS[task][c].map((r) => (
                      <div key={r.band} className={`grid grid-cols-[2.5rem_1fr] gap-3 rounded-xl p-2.5 ${r.band >= 8 ? CRIT_STYLE[c].soft : "bg-paper-2"}`}>
                        <dt className="font-display text-xl font-extrabold">{r.band}</dt>
                        <dd className="text-sm leading-6">{r.text}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
            <p className="text-xs text-mute">
              Written in our own words from the public IELTS Writing band descriptors (revised May 2023). The official wording is published by the IELTS partners at{" "}
              <a href="https://ielts.org/news-and-insights/ielts-writing-band-descriptors-and-key-assessment-criteria" className="underline" target="_blank" rel="noreferrer">ielts.org</a>.
            </p>
          </section>

          <section className="rounded-3xl border border-line bg-rose-100 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold">Rules examiners apply in Task {task}</h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {EXAMINER_RULES[task].map((r, i) => (
                <li key={i} className="rounded-2xl bg-white p-4 text-sm leading-6">{r}</li>
              ))}
            </ul>
          </section>

          {/* Thinking */}
          <section className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
            <div className="card-pop">
              <p className="eyebrow">Think clearly</p>
              <h2 className="mt-2 font-display text-2xl font-extrabold">Five minutes of planning before you write</h2>
              <ol className="mt-4 space-y-3">
                {THINKING_STEPS.map((t, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-7">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </div>
            <div className="card">
              <p className="eyebrow">One idea, developed deeply</p>
              <h2 className="mt-2 font-display text-2xl font-extrabold">How a Band 9 body paragraph is built</h2>
              <p className="mt-2 text-sm text-mute">Question: {WORKED.question}</p>
              <ol className="mt-4 space-y-2">
                {WORKED.parts.map((x, i) => {
                  const m = PARAGRAPH_METHOD[i];
                  return (
                    <li key={x.step} className="grid gap-2 rounded-2xl bg-paper-2 p-3 sm:grid-cols-[7rem_1fr]">
                      <span>
                        <span className="block font-extrabold">{m.step}</span>
                        <span className="block text-xs leading-5 text-mute">{m.text}</span>
                      </span>
                      <span className="font-serif text-[16px] leading-7">{x.text}</span>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-4 rounded-xl bg-lime-100 p-3 text-sm leading-6">
                <b>Why this is cohesive without a list of linkers:</b> each sentence picks up something from the one before. &quot;Talent rather than income&quot; becomes &quot;capable young people from low-income families&quot;, then one gifted student, then &quot;human potential&quot;. Words like <i>this</i>, <i>therefore</i> and <i>for instance</i> appear only where the logic needs them.
              </p>
            </div>
          </section>

          {/* Question types */}
          <section className="space-y-4">
            <h2 className="font-display text-3xl font-extrabold">The best structure for each question type</h2>
            {[TASK1_TYPES, TASK2_TYPES].map((types, ti) => (
              <div key={ti}>
                <p className="mb-2 text-sm font-extrabold text-mute uppercase">Task {ti + 1}</p>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {types.map((t) => (
                    <Link key={t} href={`/writing?task=${ti + 1}&type=${t}`} className="group rounded-2xl border border-line bg-white p-4 transition hover:border-ink">
                      <p className="font-display text-lg font-extrabold">{TYPE_LABEL[t]}</p>
                      <p className="text-sm text-mute">{TYPE_GUIDE[t].what}</p>
                      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-6">
                        {TYPE_GUIDE[t].structure.map((s) => <li key={s}>{s}</li>)}
                      </ol>
                      <p className="mt-2 text-sm font-bold text-brand-600">Practise this type →</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section className="card">
            <h2 className="h2 text-2xl">How our AI examiner marks your answer</h2>
            <ul className="mt-3 space-y-2 text-[15px] leading-7">
              <li>It receives the question, the chart data (for Task 1), a Band 9 plan for reference, and the full descriptors on this page.</li>
              <li>It marks each criterion separately and follows one written marking standard: it finds the band that fits best, then tests it against the band above and the band below, as examiners are trained to do.</li>
              <li>It quotes your own words as evidence, corrects your most important errors, and rewrites your weakest paragraph at Band 9 so you can see the difference.</li>
              <li>Two AI examiners mark your answer separately. If they disagree by a band or more, a third one marks it too and the middle mark is used. If they still disagree a lot, your teacher is asked to check.</li>
              <li>We test the examiners on answers written at every band. Some AI models usually mark a little high, so their usual lean is taken off before the marks are combined, the way human examiners are standardised.</li>
              <li>The website counts the language errors the examiners list. Many errors per 100 words can keep Lexical Resource or Grammar down, even if an examiner was generous.</li>
              <li>The overall band is calculated by the website, not by the AI: the average of the four criteria, rounded down to the nearest half band.</li>
              <li>It is a learning tool, not an official score. Use it to see patterns, then check the Band 9 samples and ask your teacher.</li>
            </ul>
          </section>
        </div>
      </main>
    </WritingShell>
  );
}
