import Form from "next/form";
import MoreLink, { FIRST_CARDS } from "@/components/MoreLink";
import { membersGate } from "@/components/MembersOnly";
import Link from "next/link";
import { SetTags, SpeakBand, SpeakingTabs } from "@/components/speaking/parts";
import { WritingShell } from "@/components/writing/parts";
import { getSessionProfile, isMember } from "@/lib/auth";
import { ALL_SETS, filterSets, mockSet, PART1, PART2 } from "@/lib/speaking";
import { SPEAK_TOPICS, STOPIC_LABEL, type SpeakTopic } from "@/lib/speaking/types";
import { loadCustomIelts } from "@/lib/ielts-custom";

export const metadata = {
  title: "IELTS Speaking practice",
  description: "Original IELTS Speaking Part 1, 2 and 3 questions with Band 9 answers you can listen to, examiner notes on all four criteria, full mock tests and AI marking for members.",
};

type SP = { part?: string; topic?: string; q?: string; all?: string };
function href(sp: SP, patch: Partial<SP>) {
  const next = { ...sp, ...patch };
  const qs = new URLSearchParams(Object.entries(next).filter(([, v]) => v) as [string, string][]).toString();
  return `/speaking${qs ? `?${qs}` : ""}`;
}

export default async function SpeakingHub({ searchParams }: { searchParams: Promise<SP> }) {
  const gate = await membersGate("Speaking");
  if (gate) return gate;
  await loadCustomIelts();
  const sp = await searchParams;
  const part = sp.part === "1" ? 1 : sp.part === "2" ? 2 : null;
  const topic = (SPEAK_TOPICS as readonly string[]).includes(sp.topic ?? "") ? (sp.topic as SpeakTopic) : null;
  const q = (sp.q ?? "").trim().slice(0, 60);
  const list = filterSets({ part, topic, q });
  const shown = sp.all ? list : list.slice(0, FIRST_CARDS);
  const clean: SP = { part: part ? String(part) : undefined, topic: topic ?? undefined, q: q || undefined };

  const session = await getSessionProfile();
  const supabase = session.supabase;
  // Students waiting for approval are treated like visitors.
  const user = isMember(session.profile) ? session.user : null;
  const best = new Map<string, number>();
  if (user) {
    const { data } = await supabase.from("speaking_attempts").select("set_id, overall").eq("user_id", user.id);
    for (const r of data ?? []) {
      const v = Number(r.overall ?? 0);
      const ids = String(r.set_id).startsWith("mock-") ? String(r.set_id).slice(5).split("--") : [String(r.set_id)];
      for (const id of ids) if (!best.has(id) || v > best.get(id)!) best.set(id, v);
    }
  }
  const today = mockSet();
  const topicCount = (t: SpeakTopic) => filterSets({ part, topic: t, q }).length;

  return (
    <WritingShell>
      <main>
        <section className="border-b border-line bg-ink text-white">
          <div className="container-x grid gap-8 py-10 sm:py-14 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] text-lime-300 uppercase">IELTS · Speaking</p>
              <h1 className="mt-3 font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">Listen. Speak. Get feedback on every answer.</h1>
              <p className="mt-4 max-w-xl text-lg text-white/85">
                {PART1.length} Part 1 topics and {PART2.length} Part 2 cards with Part 3 discussions, written in the style of the real test. Every question has a Band 9 answer you can listen to with the text hidden, and a panel of AI examiners marks you on all four criteria.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link prefetch={false} href="/speaking/mock" className="btn btn-accent btn-lg">Take a full mock test</Link>
                <Link prefetch={false} href="/speaking?part=1" className="btn btn-white btn-lg">Part 1 topics</Link>
                <Link prefetch={false} href="/speaking?part=2" className="btn btn-white btn-lg">Part 2 cards</Link>
              </div>
              <p className="mt-4 text-sm font-semibold text-white/85">
                <Link href="/downloads" className="underline decoration-tang-400 decoration-2 underline-offset-4 hover:text-white">Download the whole bank as a book (PDF) →</Link>
              </p>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {[
                ["Learn", "How to build each answer, and the language a Band 9 speaker uses."],
                ["Listen", "Band 9 answers read aloud. Text hidden until you tap Show text."],
                ["Speak", "The examiner asks, you answer into the mic. Part 2 has a real 1-minute preparation."],
                ["Improve", "Bands for FC, LR, GRA and Pronunciation, comments and a better version of every answer."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-3 rounded-2xl bg-white/10 p-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime-300 text-sm font-extrabold text-ink">{i + 1}</span>
                  <span><b>{t}.</b> <span className="text-white/80">{d}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="container-x space-y-6 py-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SpeakingTabs active="bank" signedIn={!!user} />
            {user && <p className="text-sm font-bold text-mute">You have practised {[...best.keys()].filter((k) => ALL_SETS.some((s) => s.id === k)).length} of {ALL_SETS.length} sets.</p>}
          </div>

          <Link prefetch={false} href={`/speaking/mock?set=${today.id}`} className="group flex flex-wrap items-center gap-4 rounded-3xl border-2 border-ink bg-lime-300 p-5 transition hover:-translate-y-0.5">
            <span className="text-4xl" aria-hidden="true">🎤</span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-extrabold tracking-wide uppercase">Mock test of the day · about 12 minutes</span>
              <span className="block font-display text-xl font-extrabold">Part 1: {today.p1.title} · Part 2: {today.p2.title} · Part 3 discussion</span>
            </span>
            <span className="font-bold">Start <span className="inline-block transition group-hover:translate-x-1">→</span></span>
          </Link>

          <section className="card space-y-4" aria-label="Filters">
            <Form action="/speaking" className="flex flex-wrap gap-2">
              {clean.part && <input type="hidden" name="part" value={clean.part} />}
              {clean.topic && <input type="hidden" name="topic" value={clean.topic} />}
              <label htmlFor="sq" className="sr-only">Search questions</label>
              <input id="sq" name="q" defaultValue={q} placeholder="Search, e.g. music, a gift, technology" className="input max-w-md flex-1" />
              <button className="btn">Search</button>
              {(part || topic || q) && <Link prefetch={false} href="/speaking" className="btn-ghost">Clear all</Link>}
            </Form>
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-16 text-xs font-extrabold text-mute uppercase">Part</span>
              {([null, 1, 2] as const).map((p) => (
                <Link prefetch={false} key={String(p)} href={href(clean, { part: p ? String(p) : undefined })} className={`chip text-sm ${part === p ? "border-ink bg-ink text-white" : ""}`}>
                  {p === 1 ? "Part 1" : p === 2 ? "Parts 2 & 3" : "All parts"}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-16 text-xs font-extrabold text-mute uppercase">Topic</span>
              <Link prefetch={false} href={href(clean, { topic: undefined })} className={`chip text-sm ${!topic ? "border-ink bg-ink text-white" : ""}`}>All topics</Link>
              {SPEAK_TOPICS.map((t) => {
                const n = topicCount(t);
                return (
                  <Link prefetch={false} key={t} href={href(clean, { topic: t })} className={`chip text-sm ${topic === t ? "border-ink bg-ink text-white" : n ? "" : "opacity-40"}`}>
                    {STOPIC_LABEL[t]} <span className="opacity-60">{n}</span>
                  </Link>
                );
              })}
            </div>
          </section>

          <p className="text-sm font-bold text-mute">{list.length} set{list.length === 1 ? "" : "s"}</p>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((s) => {
              const b = best.get(s.id);
              return (
                <li key={s.id}>
                  <Link prefetch={false} href={`/speaking/${s.id}`} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-ink">
                    <div className="flex items-start justify-between gap-2">
                      <SetTags s={s} />
                      {b != null && <SpeakBand band={b} size="sm" />}
                    </div>
                    <p className="mt-3 font-display text-lg leading-snug font-extrabold">{s.title}</p>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-2">{s.part === 1 ? s.questions.map((x) => x.q).join(" ") : `${s.cue} Then ${s.part3.length} Part 3 questions.`}</p>
                    <p className="mt-auto pt-3 text-sm font-bold text-brand-600">{b != null ? "Practise again" : "Practise"} <span className="inline-block transition group-hover:translate-x-1">→</span></p>
                  </Link>
                </li>
              );
            })}
          </ul>
          <MoreLink href={href(clean, { all: "1" })} shown={shown.length} total={list.length} />
          {!list.length && <p className="card text-center">No sets match. <Link prefetch={false} href="/speaking" className="font-bold underline">Show all</Link></p>}
        </div>
      </main>
    </WritingShell>
  );
}
