import Form from "next/form";
import MoreLink, { FIRST_CARDS } from "@/components/MoreLink";
import { membersGate } from "@/components/MembersOnly";
import Link from "next/link";
import { BandPill, PromptTags, WritingShell, WritingTabs } from "@/components/writing/parts";
import { getSessionProfile, isMember } from "@/lib/auth";
import { ALL_PROMPTS, filterPrompts, TASK1, TASK2 } from "@/lib/writing";
import { TASK1_TYPES, TASK2_TYPES, TYPE_LABEL, WRITING_TOPICS, type QType, type WritingTopic } from "@/lib/writing/types";
import { loadCustomIelts } from "@/lib/ielts-custom";

export const metadata = {
  title: "Academic IELTS Writing practice",
  description: `${TASK1.length + TASK2.length} original Academic IELTS Writing Task 1 and Task 2 questions, sorted by question type and topic, each with a plan, two Band 9 samples with examiner notes, and AI marking for members.`,
};

type SP = { task?: string; type?: string; topic?: string; q?: string; all?: string };

function href(sp: SP, patch: Partial<SP>) {
  const next = { ...sp, ...patch };
  const qs = new URLSearchParams(Object.entries(next).filter(([, v]) => v) as [string, string][]).toString();
  return `/writing${qs ? `?${qs}` : ""}`;
}

export default async function WritingHub({ searchParams }: { searchParams: Promise<SP> }) {
  const gate = await membersGate("Writing");
  if (gate) return gate;
  await loadCustomIelts();
  const sp = await searchParams;
  const task = sp.task === "1" ? 1 : sp.task === "2" ? 2 : null;
  const typeList: readonly QType[] = task === 1 ? TASK1_TYPES : task === 2 ? TASK2_TYPES : [...TASK1_TYPES, ...TASK2_TYPES];
  const type = typeList.includes(sp.type as QType) ? (sp.type as QType) : null;
  const topic = WRITING_TOPICS.some((t) => t.id === sp.topic) ? (sp.topic as WritingTopic) : null;
  const q = (sp.q ?? "").trim().slice(0, 60);
  const list = filterPrompts({ task, type, topic, q });
  const shown = sp.all ? list : list.slice(0, FIRST_CARDS);
  const clean: SP = { task: task ? String(task) : undefined, type: type ?? undefined, topic: topic ?? undefined, q: q || undefined };

  const session = await getSessionProfile();
  const supabase = session.supabase;
  // Students waiting for approval see the bank like visitors.
  const user = isMember(session.profile) ? session.user : null;
  const best = new Map<string, number>();
  let done = 0;
  if (user) {
    const { data } = await supabase.from("writing_attempts").select("prompt_id, overall").eq("user_id", user.id);
    for (const r of data ?? []) {
      const v = Number(r.overall ?? 0);
      if (!best.has(r.prompt_id) || v > best.get(r.prompt_id)!) best.set(r.prompt_id, v);
    }
    done = best.size;
  }
  const typeCount = (t: QType) => filterPrompts({ task, type: t, topic, q }).length;
  const topicCount = (t: WritingTopic) => filterPrompts({ task, type, topic: t, q }).length;

  return (
    <WritingShell>
      <main>
        <section className="border-b border-line bg-brand-600 text-white">
          <div className="container-x grid gap-8 py-10 sm:py-14 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] text-tang-400 uppercase">Academic IELTS · Writing</p>
              <h1 className="mt-3 font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">Write it. Get marked. Reach Band 9.</h1>
              <p className="mt-4 max-w-xl text-lg text-white/85">
                {TASK1.length} Task 1 reports and {TASK2.length} Task 2 essays, written in the style of the real test. Every question has a plan, two Band 9 answers explained criterion by criterion, and marking by a panel of AI examiners for members.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link prefetch={false} href="/writing?task=1" className="btn btn-accent btn-lg">Task 1 questions</Link>
                <Link prefetch={false} href="/writing?task=2" className="btn btn-white btn-lg">Task 2 questions</Link>
              </div>
              <p className="mt-4 text-sm font-semibold text-white/85">
                <Link href="/downloads" className="underline decoration-tang-400 decoration-2 underline-offset-4 hover:text-white">Download the whole bank as a book (PDF) →</Link>
              </p>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {[
                ["Plan", "See the structure and the one main idea for each paragraph."],
                ["Study", "Read two Band 9 answers and why they score 9 on every criterion."],
                ["Write", "Write under time, with a live word count, like the real test."],
                ["Improve", "Get a band for TA/TR, CC, LR and GRA, corrections and a Band 9 rewrite."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-3 rounded-2xl bg-white/10 p-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tang-500 text-sm font-extrabold text-ink">{i + 1}</span>
                  <span>
                    <b>{t}.</b> <span className="text-white/80">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="container-x space-y-6 py-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <WritingTabs active="bank" signedIn={!!user} />
            {user && <p className="text-sm font-bold text-mute">You have practised {done} of {ALL_PROMPTS.length} questions.</p>}
          </div>

          {/* Filters */}
          <section className="card space-y-4" aria-label="Filters">
            <Form action="/writing" className="flex flex-wrap gap-2">
              {clean.task && <input type="hidden" name="task" value={clean.task} />}
              {clean.type && <input type="hidden" name="type" value={clean.type} />}
              {clean.topic && <input type="hidden" name="topic" value={clean.topic} />}
              <label htmlFor="wq" className="sr-only">Search questions</label>
              <input id="wq" name="q" defaultValue={q} placeholder="Search, e.g. tourism, recycling, online learning" className="input max-w-md flex-1" />
              <button className="btn">Search</button>
              {(task || type || topic || q) && <Link prefetch={false} href="/writing" className="btn-ghost">Clear all</Link>}
            </Form>
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-16 text-xs font-extrabold text-mute uppercase">Task</span>
              {([null, 1, 2] as const).map((t) => (
                <Link prefetch={false} key={String(t)} href={href(clean, { task: t ? String(t) : undefined, type: undefined })} className={`chip text-sm ${task === t ? "border-ink bg-ink text-white" : ""}`}>
                  {t ? `Task ${t}` : "Both tasks"}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-16 text-xs font-extrabold text-mute uppercase">Type</span>
              <Link prefetch={false} href={href(clean, { type: undefined })} className={`chip text-sm ${!type ? "border-ink bg-ink text-white" : ""}`}>All types</Link>
              {typeList.map((t) => {
                const n = typeCount(t);
                return (
                  <Link prefetch={false} key={t} href={href(clean, { type: t })} className={`chip text-sm ${type === t ? "border-ink bg-ink text-white" : n ? "" : "opacity-40"}`}>
                    {TYPE_LABEL[t]} <span className="opacity-60">{n}</span>
                  </Link>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-16 text-xs font-extrabold text-mute uppercase">Topic</span>
              <Link prefetch={false} href={href(clean, { topic: undefined })} className={`chip text-sm ${!topic ? "border-ink bg-ink text-white" : ""}`}>All topics</Link>
              {WRITING_TOPICS.map((t) => {
                const n = topicCount(t.id);
                return (
                  <Link prefetch={false} key={t.id} href={href(clean, { topic: t.id })} className={`chip text-sm ${topic === t.id ? "border-ink bg-ink text-white" : n ? "" : "opacity-40"}`}>
                    {t.label} <span className="opacity-60">{n}</span>
                  </Link>
                );
              })}
            </div>
          </section>

          <p className="text-sm font-bold text-mute">{list.length} question{list.length === 1 ? "" : "s"}</p>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => {
              const b = best.get(p.id);
              return (
                <li key={p.id}>
                  <Link prefetch={false} href={`/writing/${p.id}`} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-ink">
                    <div className="flex items-start justify-between gap-2">
                      <PromptTags p={p} />
                      {b != null && <BandPill band={b} size="sm" />}
                    </div>
                    <p className="mt-3 font-display text-lg leading-snug font-extrabold">{p.title}</p>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-2">{p.prompt}</p>
                    <p className="mt-auto pt-3 text-sm font-bold text-brand-600">{b != null ? "Try again" : "Practise"} <span className="inline-block transition group-hover:translate-x-1">→</span></p>
                  </Link>
                </li>
              );
            })}
          </ul>
          <MoreLink href={href(clean, { all: "1" })} shown={shown.length} total={list.length} />
          {!list.length && <p className="card text-center">No questions match. <Link prefetch={false} href="/writing" className="font-bold underline">Show all questions</Link></p>}
        </div>
      </main>
    </WritingShell>
  );
}
