import { membersGate } from "@/components/MembersOnly";
import Link from "next/link";
import { SCRIT_STYLE, SpeakingTabs } from "@/components/speaking/parts";
import { WritingShell } from "@/components/writing/parts";
import { getSessionProfile, isMember } from "@/lib/auth";
import { PART_RUBRIC } from "@/lib/speaking";
import { ANSWER_METHODS, BAND9_HABITS, HOW_COMBINED, MEASURE_NOTES, SPEAK_DESCRIPTORS, SPEAK_FOCUS, SPEAK_RULES, VN_TIPS } from "@/lib/speaking/rubric";
import { SPEAK_CRITERIA, SPEAK_LABEL, SPEAK_SHORT } from "@/lib/speaking/types";

export const metadata = {
  title: "How IELTS Speaking is marked",
  description: "The IELTS Speaking test format, the four marking criteria explained in plain English, how to build Band 9 answers in Parts 1, 2 and 3, and pronunciation tips for Vietnamese learners.",
};

export default async function SpeakingGuide() {
  const gate = await membersGate("Speaking");
  if (gate) return gate;
  const session = await getSessionProfile();
  const user = isMember(session.profile) ? session.user : null;
  return (
    <WritingShell>
      <main className="bg-paper-2/60">
        <div className="container-x space-y-8 py-8 sm:py-10">
          <SpeakingTabs active="guide" signedIn={!!user} />
          <header className="card-pop p-6 sm:p-8">
            <p className="eyebrow">Guide</p>
            <h1 className="h1 mt-2">How IELTS Speaking is marked, and how to reach Band 9</h1>
            <p className="mt-3 max-w-3xl text-ink-2">The Speaking test is a face-to-face conversation with an examiner, 11–14 minutes long, in three parts. You get a band from 0 to 9 for each of four criteria, and they all count equally. This page explains each criterion in plain English, the method behind a Band 9 answer, and what our practice marker can and cannot judge.</p>
          </header>

          <section>
            <h2 className="h2 text-2xl">The three parts</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              {([1, 2, 3] as const).map((p) => (
                <div key={p} className="card">
                  <p className="badge bg-ink text-white">Part {p} · {PART_RUBRIC[p].time}</p>
                  <p className="mt-3 leading-7">{PART_RUBRIC[p].what}</p>
                  <h3 className="mt-4 font-bold">{ANSWER_METHODS[p].name}</h3>
                  <ol className="mt-2 space-y-2 text-sm leading-6">
                    {ANSWER_METHODS[p].steps.map((s, i) => (
                      <li key={s.step} className="flex gap-2"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-paper-2 text-xs font-bold">{i + 1}</span><span><b>{s.step}.</b> {s.text}</span></li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="h2 text-2xl">The four criteria</h2>
            {SPEAK_CRITERIA.map((c) => (
              <details key={c} className="card" open={c === "fc"}>
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3">
                  <span className={`rounded-xl px-3 py-1 font-display text-lg font-extrabold ${SCRIT_STYLE[c].strong}`}>{SPEAK_SHORT[c]}</span>
                  <span className="font-display text-xl font-extrabold">{SPEAK_LABEL[c]}</span>
                  <span className="ml-auto text-sm font-bold text-brand-600">Show bands and habits</span>
                </summary>
                <p className="mt-3 leading-7">{SPEAK_FOCUS[c]}</p>
                <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                  <ul className="space-y-2">
                    {SPEAK_DESCRIPTORS[c].map((r) => (
                      <li key={r.band} className="flex gap-3 rounded-xl bg-paper p-3 text-sm leading-6">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white font-display font-extrabold">{r.band}</span>
                        <span>{r.text}</span>
                      </li>
                    ))}
                  </ul>
                  <div className={`rounded-2xl p-4 ${SCRIT_STYLE[c].soft}`}>
                    <p className="font-bold">Band 9 habits</p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6">{BAND9_HABITS[c].map((t) => <li key={t}>{t}</li>)}</ul>
                  </div>
                </div>
              </details>
            ))}
          </section>

          <section className="grid gap-4 lg:grid-cols-2">
            <div className="card">
              <h2 className="h2">How examiners decide</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">{SPEAK_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            <div className="card">
              <h2 className="h2">What our practice marker can judge</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">{[...MEASURE_NOTES, ...HOW_COMBINED].map((r) => <li key={r}>{r}</li>)}</ul>
              <p className="mt-3 rounded-xl bg-butter-100 p-3 text-sm leading-6">For the most honest picture, ask a teacher to listen to one of your recordings, too. Our bands are practice estimates, not official IELTS scores.</p>
            </div>
          </section>

          <section className="card">
            <h2 className="h2 text-2xl">Pronunciation tips for Vietnamese speakers</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {VN_TIPS.map((t) => (
                <div key={t.title} className="rounded-2xl bg-paper p-4">
                  <p className="font-bold">{t.title}</p>
                  <p className="mt-1 text-sm leading-6 text-ink-2">{t.text}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap gap-3">
            <Link href="/speaking/mock" className="btn btn-accent">Take a mock test</Link>
            <Link href="/speaking?part=1" className="btn-ghost">Part 1 topics</Link>
            <Link href="/speaking?part=2" className="btn-ghost">Part 2 cards</Link>
          </div>
        </div>
      </main>
    </WritingShell>
  );
}
