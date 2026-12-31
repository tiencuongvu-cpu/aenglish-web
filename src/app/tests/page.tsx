import Link from "next/link";
import IeltsTabs from "@/components/ielts/IeltsTabs";
import MoreLink from "@/components/MoreLink";
import { membersGate } from "@/components/MembersOnly";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { RecentTests } from "@/components/tests/History";
import { LISTENING_TESTS, READING_TESTS } from "@/lib/ielts-tests";
import { listeningMinutes } from "@/lib/ielts-tests/audio";
import { readyListening, readyMocks } from "@/lib/ielts-tests/ready";

export const metadata = {
  title: "Academic IELTS Reading and Listening practice tests",
  description: "Full-length Academic IELTS Reading and Listening practice tests, written for Aenglish, with natural UK and US voices, instant band scores and an explanation for every answer.",
};

/** Tests of each kind shown first; the rest open with "Show all". */
const FIRST = 12;

export default async function TestsHub({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  const gate = await membersGate("Tests");
  if (gate) return gate;
  const names = Object.fromEntries([...READING_TESTS, ...LISTENING_TESTS].map((t) => [t.id, t.title]));
  // The same Listening and Reading tests also make up the mock tests, so each card says which mock uses it.
  const mocks = readyMocks();
  const inMock = new Map<string, string>();
  for (const m of mocks) {
    inMock.set(m.listening, m.title);
    inMock.set(m.reading, m.title);
  }
  const all = (await searchParams).all;
  const listening = readyListening();
  const cut = <T,>(kind: string, xs: readonly T[]) => (all === kind ? xs : xs.slice(0, FIRST));
  const more = (kind: string, total: number) => <div className="mt-6"><MoreLink href={`/tests?all=${kind}`} shown={all === kind ? total : Math.min(FIRST, total)} total={total} /></div>;
  const shortName = (id: string) => (names[id] ?? id).replace("Academic ", "");
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-line bg-brand-600 text-white">
          <div className="container-x grid gap-8 py-10 sm:py-14 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <IeltsTabs active="tests" dark />
              <p className="mt-6 text-xs font-extrabold tracking-[0.14em] text-tang-400 uppercase">Academic IELTS · Mock, Listening and Reading tests</p>
              <h1 className="mt-3 font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">Full tests. Real timing. Every answer explained.</h1>
              <p className="mt-4 max-w-xl text-lg text-white/85">
                40 questions per test, the same question types as the real exam, and your band the moment you finish. After marking you see the exact words in the passage or recording that give each answer.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#mock" className="btn btn-accent btn-lg">Full mock tests</a>
                <a href="#listening" className="btn btn-white btn-lg">Listening tests</a>
                <a href="#reading" className="btn btn-white btn-lg">Reading tests</a>
              </div>
            </div>
            <div className="rounded-3xl bg-white p-5 text-ink">
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-xl font-extrabold">My recent tests</p>
                <Link href="/tests/progress" className="text-sm font-bold text-brand-600">Dashboard →</Link>
              </div>
              <div className="mt-3"><RecentTests names={names} /></div>
            </div>
          </div>
        </section>

        <section className="container-x pt-10">
          <h2 className="h2">Two ways to test yourself</h2>
          <p className="mt-1 max-w-2xl text-ink-2">Every test here is written to the same standard as the real Academic IELTS exam. The difference is how much of the exam you sit at once.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <a href="#mock" className="card-pop block p-5 transition hover:-translate-y-0.5">
              <p className="font-display text-xl font-extrabold">🏁 Full mock test: the whole exam</p>
              <p className="mt-2 text-ink-2">Listening, Reading, Writing and Speaking in the real order and with the real timing. You get each skill&apos;s band, an overall band and the Aenglish Predicted Score Report. Take one when you want to know your level.</p>
            </a>
            <a href="#listening" className="card-pop block p-5 transition hover:-translate-y-0.5">
              <p className="font-display text-xl font-extrabold">🎧📖 One skill at a time</p>
              <p className="mt-2 text-ink-2">One full Listening test (4 parts) or one full Reading test (3 passages), with your band and every answer explained the moment you finish. Take these to practise a skill. Each mock test uses one of these Listening tests and one of these Reading tests, so the card tells you which mock it belongs to.</p>
            </a>
          </div>
        </section>

        <section id="mock" className="container-x scroll-mt-24 py-10">
          <p className="eyebrow">Listening + Reading + Writing + Speaking</p>
          <h2 className="h2 mt-1">Full mock tests</h2>
          <p className="mt-1 max-w-2xl text-ink-2">The whole Academic IELTS test in the real order, with the real timing. Writing and Speaking are marked by a panel of AI examiners, and you get an overall band at the end.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {cut("mock", mocks).map((m) => (
              <Link prefetch={false} key={m.id} href={`/tests/mock/${m.id}`} className="card-pop block p-5 transition hover:-translate-y-0.5">
                <p className="text-sm font-bold text-mute">4 skills · about 2 hours 45 minutes</p>
                <p className="mt-1 font-display text-2xl font-extrabold">🏁 {m.title}</p>
                <p className="mt-2 text-sm text-ink-2">{shortName(m.listening)} · {shortName(m.reading)} · Writing Tasks 1 and 2 · Speaking</p>
                <span className="btn btn-accent mt-4">Open the mock test</span>
              </Link>
            ))}
          </div>
          {more("mock", mocks.length)}
        </section>

        <section id="listening" className="container-x scroll-mt-24 pb-12">
          <p className="eyebrow">Listening · 4 parts · 40 questions</p>
          <h2 className="h2 mt-1">Listening tests, one skill</h2>
          <p className="mt-1 max-w-2xl text-ink-2">Voices from the UK and the US, a phone call, a talk, a discussion and a lecture. You hear each part once, with time to read the questions first and half a minute to check after each part, as in the real test.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cut("listening", listening).map((t) => (
              <Link prefetch={false} key={t.id} href={`/tests/listening/${t.id}`} className="card-pop block p-5 transition hover:-translate-y-0.5">
                <p className="flex items-center justify-between text-sm font-bold text-mute"><span>about {listeningMinutes(t)} min</span>{inMock.has(t.id) && <span>In {inMock.get(t.id)}</span>}</p>
                <p className="mt-1 font-display text-2xl font-extrabold">🎧 {t.title}</p>
                <ol className="mt-2 list-decimal space-y-0.5 pl-5 text-sm text-ink-2">{t.topics.map((x) => <li key={x}>{x}</li>)}</ol>
                <span className="btn btn-accent mt-4">Start the test</span>
              </Link>
            ))}
          </div>
          {more("listening", listening.length)}
        </section>

        <section id="reading" className="container-x scroll-mt-24 pb-12">
          <p className="eyebrow">Academic Reading · 3 passages · 60 minutes</p>
          <h2 className="h2 mt-1">Reading tests, one skill</h2>
          <p className="mt-1 max-w-2xl text-ink-2">Three long passages (about 2,400 words in all) from science, society and ideas, with True/False/Not Given, matching headings, summaries, diagram labels, short answers and more. The clock stops at 60 minutes, with no extra time to copy answers.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cut("reading", READING_TESTS).map((t) => (
              <Link prefetch={false} key={t.id} href={`/tests/reading/${t.id}`} className="card-pop block p-5 transition hover:-translate-y-0.5">
                <p className="flex items-center justify-between text-sm font-bold text-mute"><span>60 min</span>{inMock.has(t.id) && <span>In {inMock.get(t.id)}</span>}</p>
                <p className="mt-1 font-display text-2xl font-extrabold">📖 {t.title}</p>
                <ol className="mt-2 list-decimal space-y-0.5 pl-5 text-sm text-ink-2">{t.topics.map((x) => <li key={x}>{x}</li>)}</ol>
                <span className="btn mt-4">Start the test</span>
              </Link>
            ))}
          </div>
          {more("reading", READING_TESTS.length)}
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
