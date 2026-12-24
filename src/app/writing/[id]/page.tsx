import { membersGate } from "@/components/MembersOnly";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TaskVisual from "@/components/writing/TaskVisual";
import WritingDesk from "@/components/writing/WritingDesk";
import { getMock, isMockId } from "@/lib/ielts-tests/mock";
import { ClassTaskBanner, classTaskFor } from "@/components/ClassTask";
import { BandPill, PlanView, PromptTags, SampleView, WritingShell } from "@/components/writing/parts";
import { fmtDate } from "@/lib/format";
import { getSessionProfile, isMember } from "@/lib/auth";
import { getPrompt, isCustomItem, neighbours, TASK_RUBRIC } from "@/lib/writing";
import { draftItem } from "@/lib/ielts-custom";
import DraftBanner from "@/components/admin/DraftBanner";
import { TYPE_GUIDE } from "@/lib/writing/guide";
import { TYPE_LABEL, type Attempt, type WritingPrompt } from "@/lib/writing/types";
import { loadCustomIelts } from "@/lib/ielts-custom";

// Rendered per request: the page shows the signed-in member's own attempts.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  await loadCustomIelts();
  const p = getPrompt((await params).id);
  if (!p) return { title: "Question not found" };
  return {
    title: `IELTS Writing Task ${p.task}: ${p.title}`,
    description: `${p.prompt.slice(0, 150)} Plan, two Band 9 samples with examiner notes, and AI marking.`,
  };
}

function Step({ n, title, lead, children, open = false, cta }: { n: number; title: string; lead: string; children: React.ReactNode; open?: boolean; cta: string }) {
  return (
    <details className="group rounded-3xl border border-line bg-white" open={open}>
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ink font-display text-xl font-extrabold text-white">{n}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-xl font-extrabold">{title}</span>
          <span className="block text-sm text-mute">{lead}</span>
        </span>
        <span className="btn btn-white min-h-10 group-open:hidden">{cta}</span>
        <span className="btn-soft hidden group-open:inline-flex">Hide</span>
      </summary>
      <div className="border-t border-line p-5 sm:p-6">{children}</div>
    </details>
  );
}

export default async function WritingPromptPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ task?: string; mock?: string }> }) {
  const gate = await membersGate("Writing");
  if (gate) return gate;
  await loadCustomIelts();
  const id = (await params).id;
  const session = await getSessionProfile();
  // The admin can open a draft question (not yet published) to check it.
  const draft = !getPrompt(id) && isCustomItem(id) && session.profile?.role === "admin" ? await draftItem(session.supabase, id) : null;
  const p = getPrompt(id) ?? ((draft?.data as WritingPrompt | undefined) ?? null);
  if (!p) notFound();
  const supabase = session.supabase;
  // Students waiting for approval see the bank like visitors.
  const user = isMember(session.profile) ? session.user : null;
  const sp = await searchParams;
  const classTask = user ? await classTaskFor(supabase, sp.task, "writing", p.id) : null;
  // In a full mock test the student sees the task only: no plan, no Band 9 answers, no past attempts.
  const mock = isMockId(sp.mock) ? getMock(sp.mock) : undefined;
  const { data } = user
    ? await supabase.from("writing_attempts").select("id, overall, ta, cc, lr, gra, word_count, engine, created_at").eq("user_id", user.id).eq("prompt_id", p.id).order("created_at", { ascending: false })
    : { data: null };
  const attempts = (data ?? []) as Pick<Attempt, "id" | "overall" | "ta" | "cc" | "lr" | "gra" | "word_count" | "engine" | "created_at">[];
  const { prev, next } = draft ? { prev: null, next: null } : neighbours(p);
  const guide = TYPE_GUIDE[p.type];

  return (
    <WritingShell>
      <main className="bg-paper-2/60">
        <div className="container-x py-8 sm:py-10">
          {mock ? (
            <nav className="mb-4 text-sm font-semibold text-mute" aria-label="Breadcrumb">
              <Link href={`/tests/mock/${mock.id}`} className="hover:text-ink">← {mock.title}</Link> · Writing Task {p.task}
            </nav>
          ) : (
          <nav className="mb-4 text-sm font-semibold text-mute" aria-label="Breadcrumb">
            <Link href="/writing" className="hover:text-ink">IELTS Writing</Link> ›{" "}
            <Link href={`/writing?task=${p.task}`} className="hover:text-ink">Task {p.task}</Link> ›{" "}
            <Link href={`/writing?task=${p.task}&type=${p.type}`} className="hover:text-ink">{TYPE_LABEL[p.type]}</Link>
          </nav>
          )}

          {draft && <DraftBanner id={p.id} published={draft.published} />}
          {/* The task, as in the exam */}
          <section className="card-pop space-y-5 p-5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <PromptTags p={p} />
                <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{p.title}</h1>
              </div>
              {!mock && <Link href="/writing/guide" className="btn-soft">How it&apos;s marked</Link>}
            </div>
            <div className="rounded-2xl border border-line bg-paper p-5">
              <p className="text-xs font-extrabold tracking-wide text-mute uppercase">Writing Task {p.task}</p>
              <p className="mt-1 text-sm text-ink-2">{TASK_RUBRIC[p.task].time}</p>
              {TASK_RUBRIC[p.task].before && <p className="mt-3 text-[15px] text-ink-2">{TASK_RUBRIC[p.task].before}</p>}
              <p className={`mt-3 text-lg leading-8 font-semibold whitespace-pre-line ${p.task === 2 ? "border-l-4 border-ink pl-4" : ""}`}>{p.prompt}</p>
              {TASK_RUBRIC[p.task].after.map((t) => (
                <p key={t} className="mt-2 text-[15px] text-ink-2">{t}</p>
              ))}
            </div>
            {p.task === 1 && (
              <div className="space-y-4">
                {p.visuals.map((v, i) => (
                  <TaskVisual key={i} visual={v} />
                ))}
              </div>
            )}
          </section>

          {!mock && (<>
          {/* Type strategy */}
          <section className="mt-6 grid gap-4 rounded-3xl border border-line bg-white p-5 sm:p-6 md:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="eyebrow">{TYPE_LABEL[p.type]}</p>
              <p className="mt-2 font-bold">{guide.what}</p>
              <p className="mt-3 rounded-xl bg-rose-100 p-3 text-sm leading-6"><b>Common trap:</b> {guide.trap}</p>
            </div>
            <ol className="space-y-2 text-sm leading-6">
              {guide.structure.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper-2 text-xs font-extrabold">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-6 space-y-4">
            <Step n={1} title="Plan: structure and main ideas" lead={p.task === 2 ? "One idea per body paragraph, developed in depth." : "Find the overview and group the data."} cta="Show the plan">
              <PlanView plan={p.plan} task={p.task} />
            </Step>
            <Step n={2} title="Study two Band 9 answers" lead="Two different approaches, with an examiner's notes on all four criteria." cta="Show Band 9 samples">
              <p className="mb-4 rounded-xl bg-butter-100 p-3 text-sm leading-6">
                <b>Tip:</b> try writing your own answer first, then compare it with these samples paragraph by paragraph. Notice how each paragraph does one job, and how sentences link through meaning, not through a long list of linking words.
              </p>
              <div className="space-y-6">
                {p.samples.map((s, i) => (
                  <SampleView key={i} s={s} n={i + 1} p={p} />
                ))}
              </div>
            </Step>
          </div>
          </>)}

          {/* Write */}
          <section className="mt-8" id="write">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="eyebrow">{mock ? `${mock.title} · ${p.task === 1 ? "20" : "40"} minutes` : "Step 3"}</p>
                <h2 className="font-display text-3xl font-extrabold">Write your answer</h2>
              </div>
              <p className="text-sm text-mute">A panel of AI examiners gives a band for each criterion, corrections and a Band 9 rewrite.</p>
            </div>
            {classTask && <ClassTaskBanner task={classTask} />}
            <WritingDesk promptId={p.id} task={p.task} signedIn={!!user} assignmentId={mock ? null : (classTask?.id ?? null)} mock={mock?.id} />
          </section>

          {!mock && attempts.length > 0 && (
            <section className="card mt-8">
              <h2 className="h2">Your attempts at this question</h2>
              <ul className="mt-3 divide-y divide-line">
                {attempts.map((a) => (
                  <li key={a.id}>
                    <Link href={`/writing/attempts/${a.id}`} className="flex flex-wrap items-center gap-3 py-3 hover:text-brand-600">
                      <BandPill band={a.overall == null ? null : Number(a.overall)} size="sm" />
                      <span className="font-semibold">{fmtDate(a.created_at)}</span>
                      <span className="text-sm text-mute">
                        {a.word_count} words · {p.task === 1 ? "TA" : "TR"} {a.ta} · CC {a.cc} · LR {a.lr} · GRA {a.gra}
                        {a.engine === "estimate" && " · quick estimate"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {!mock && <nav className="mt-8 flex flex-wrap justify-between gap-3">
            {prev ? <Link href={`/writing/${prev.id}`} className="btn-ghost">← {prev.title}</Link> : <span />}
            {next && <Link href={`/writing/${next.id}`} className="btn-ghost">{next.title} →</Link>}
          </nav>}
        </div>
      </main>
    </WritingShell>
  );
}
