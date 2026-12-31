import { membersGate } from "@/components/MembersOnly";
import { NextBandExample, WhyBand } from "@/components/feedback/CriterionDetail";
import Link from "next/link";
import PracticeTeacherFeedback from "@/components/PracticeTeacherFeedback";
import InlineMarks, { type InlineMark } from "@/components/InlineMarks";
import { notFound, redirect } from "next/navigation";
import RemarkButton from "@/components/writing/RemarkButton";
import { honourAttempt } from "@/app/teacher/ielts-actions";
import TaskVisual from "@/components/writing/TaskVisual";
import Band9Gap from "@/components/feedback/Band9Gap";
import MarkCheckNote from "@/components/feedback/MarkCheckNote";
import { BandPill, CRIT_STYLE, PromptTags, WritingShell } from "@/components/writing/parts";
import { getSessionProfile, isMember } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import { getPrompt } from "@/lib/writing";
import { writingAiEnabled } from "@/lib/writing/marker";
import { CRITERIA, CRITERION_LABEL, CRITERION_SHORT, type Attempt } from "@/lib/writing/types";
import { loadCustomIelts, storedItem } from "@/lib/ielts-custom";
import type { WritingPrompt } from "@/lib/writing/types";
import ActionForm from "@/components/ActionForm";

export const metadata = { title: "Your IELTS Writing feedback", robots: { index: false } };

export default async function AttemptPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ same?: string }> }) {
  const gate = await membersGate("Writing");
  if (gate) return gate;
  await loadCustomIelts();
  const { id } = await params;
  const session = await getSessionProfile();
  const supabase = session.supabase;
  // Students waiting for approval see the bank like visitors.
  const user = isMember(session.profile) ? session.user : null;
  const profile = user ? session.profile : null;
  if (!user) redirect("/login");
  const { data } = await supabase.from("writing_attempts").select("*").eq("id", id).maybeSingle();
  const a = data as Attempt | null;
  if (!a) notFound();
  const p = getPrompt(a.prompt_id) ?? ((await storedItem(a.prompt_id)) as WritingPrompt | null);
  if (!p) notFound();
  const mine = a.user_id === user.id;
  let owner = "";
  if (!mine) {
    const { data: prof } = await supabase.from("profiles").select("full_name").eq("id", a.user_id).maybeSingle();
    owner = (prof?.full_name as string) ?? "Student";
  }
  const f = a.feedback;
  const L = CRITERION_LABEL(p.task);
  const S = CRITERION_SHORT(p.task);
  const paras = a.essay.split(/\n\s*\n/);
  const min = p.task === 1 ? 150 : 250;

  return (
    <WritingShell>
      <main className="bg-paper-2/60">
        <div className="container-x space-y-6 py-8 sm:py-10">
          <nav className="text-sm font-semibold text-mute" aria-label="Breadcrumb">
            <Link href="/writing" className="hover:text-ink">IELTS Writing</Link> › <Link href={`/writing/${p.id}`} className="hover:text-ink">{p.title}</Link> › Feedback
          </nav>

          {(await searchParams).same === "1" && mine && (
            <p className="rounded-2xl bg-butter-100 p-4 text-sm font-semibold" role="status">You have already sent exactly this answer, so here is its marking. Change your answer to get a new one.</p>
          )}

          {/* Score */}
          <section className="card-pop grid gap-6 p-6 sm:p-8 lg:grid-cols-[auto_1fr] lg:items-center">
            <div className="flex items-center gap-5">
              <BandPill band={a.overall == null ? null : Number(a.overall)} size="lg" />
              <div>
                <p className="text-xs font-extrabold tracking-wide text-mute uppercase">{a.engine === "ai" ? "Estimated band" : "Quick estimate"} · Task {p.task}</p>
                <h1 className="font-display text-2xl font-extrabold sm:text-3xl">{mine ? "Your result" : `${owner}'s result`}</h1>
                <p className="text-sm text-mute">
                  {fmtDate(a.created_at)} · {a.word_count} words{a.word_count < min ? ` (below ${min})` : ""}
                  {a.minutes ? ` · ${a.minutes} min` : ""}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CRITERIA.map((c) => (
                <a key={c} href={`#c-${c}`} className={`rounded-2xl p-3 transition hover:-translate-y-0.5 ${CRIT_STYLE[c].soft}`}>
                  <p className={`text-xs font-extrabold ${CRIT_STYLE[c].text}`}>{S[c]}</p>
                  <p className="font-display text-3xl font-extrabold">{a[c] ?? "–"}</p>
                  <p className="text-xs leading-4 font-semibold text-ink-2">{L[c]}</p>
                </a>
              ))}
            </div>
            {f?.summary && <p className="text-[16px] leading-7 lg:col-span-2">{f.summary}</p>}
            {a.engine === "estimate" && mine && (
              <div className="rounded-2xl bg-butter-100 p-4 lg:col-span-2">
                {writingAiEnabled() ? (
                  <>
                    <p className="mb-2 text-sm font-semibold">This is a quick automatic estimate. The AI examiners were busy, so your essay is in the queue: it will be marked in full by itself within the next hour (every error corrected, what is right and wrong, and how to reach Band 9). Reload this page later, or try now:</p>
                    <RemarkButton attemptId={a.id} />
                  </>
                ) : (
                  <p className="text-sm font-semibold">This is a quick automatic estimate (capped at Band 7). Full AI feedback will appear here when AI marking is switched on. Compare your answer with the two Band 9 samples to see what to improve.</p>
                )}
              </div>
            )}
            {a.engine === "ai" && <MarkCheckNote check={f?.check} teacher={!mine && (profile?.role === "teacher" || profile?.role === "admin")} className="lg:col-span-2" />}
            <p className="text-xs text-mute lg:col-span-2">
              The band is the average of the four criteria, rounded down to the nearest half band. It is an estimate by an AI trained on the public IELTS band descriptors, not an official IELTS score.
            </p>
            {!mine && (profile?.role === "teacher" || profile?.role === "admin") && (
              <div className="flex flex-wrap gap-2 rounded-2xl border-2 border-ink bg-lime-100 p-4 lg:col-span-2">
                <p className="w-full text-sm font-bold">Teacher tools</p>
                <ActionForm action={honourAttempt.bind(null, "writing", a.id)}>
                  <button className="btn btn-accent">🏆 Honour in the Hall of Fame</button>
                </ActionForm>
                <Link href={`/teacher/students/${a.user_id}`} className="btn-ghost">Write a note to {owner.split(" ").pop()}</Link>
              </div>
            )}
          </section>

          {/* Teacher feedback on this practice (Vu, 14 Dec 2026) */}
          <PracticeTeacherFeedback
            kind="writing"
            id={a.id}
            text={(a as { teacher_feedback?: string | null }).teacher_feedback}
            at={(a as { teacher_feedback_at?: string | null }).teacher_feedback_at}
            mine={mine}
            teacher={!mine && (profile?.role === "teacher" || profile?.role === "admin")}
            owner={owner}
            scores={{
              enabled: "teacher_scores" in a,
              criteria: CRITERIA.map((c) => ({ key: c, label: S[c] })),
              value: ((a as { teacher_scores?: Record<string, number> | null }).teacher_scores ?? null),
              at: (a as { teacher_scores_at?: string | null }).teacher_scores_at,
              ai: Object.fromEntries(CRITERIA.map((c) => [c, a[c] ?? null])),
              aiOverall: a.overall ?? null,
            }}
          />

          {/* Teacher's highlights and notes on the essay (Vu, 14 Dec 2026) */}
          <InlineMarks
            id={a.id}
            essay={a.essay}
            initial={((a as { teacher_marks?: InlineMark[] | null }).teacher_marks ?? []) as InlineMark[]}
            at={(a as { teacher_marks_at?: string | null }).teacher_marks_at}
            canEdit={!mine && (profile?.role === "teacher" || profile?.role === "admin")}
          />

          {/* Criteria */}
          {f && (
            <section className="grid gap-4 md:grid-cols-2">
              {CRITERIA.map((c) => {
                const x = f.criteria[c];
                return (
                  <div key={c} id={`c-${c}`} className="card scroll-mt-24">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="h2">{L[c]}</h2>
                      <span className={`rounded-xl px-3 py-1 font-display text-xl font-extrabold ${CRIT_STYLE[c].strong}`}>{a[c]}</span>
                    </div>
                    {x.band === a[c] && <WhyBand x={x} />}
                    {x.strengths.length > 0 && <p className="mt-3 text-xs font-extrabold tracking-wide text-lime-700 uppercase">What is right</p>}
                    {x.strengths.length > 0 && (
                      <ul className="mt-1 space-y-1.5 text-sm leading-6">
                        {x.strengths.map((s, i) => (
                          <li key={i} className="flex gap-2"><span className="text-lime-700" aria-hidden="true">✓</span><span>{s}</span></li>
                        ))}
                      </ul>
                    )}
                    {x.weaknesses.length > 0 && <p className="mt-3 text-xs font-extrabold tracking-wide text-rose-500 uppercase">What to fix</p>}
                    {x.weaknesses.length > 0 && (
                      <ul className="mt-1 space-y-1.5 text-sm leading-6">
                        {x.weaknesses.map((s, i) => (
                          <li key={i} className="flex gap-2"><span className="text-rose-500" aria-hidden="true">✗</span><span>{s}</span></li>
                        ))}
                      </ul>
                    )}
                    {x.next_step && (
                      <p className={`mt-3 rounded-xl p-3 text-sm leading-6 ${CRIT_STYLE[c].soft}`}>
                        <b>Next step to Band {Math.min(9, (a[c] ?? 0) + 1)}:</b> {x.next_step}
                      </p>
                    )}
                    {x.band === a[c] && <NextBandExample x={x} soft={CRIT_STYLE[c].soft} />}
                    {x.band === a[c] && (x.to_band9?.length ?? 0) > 0 && (
                      <div className="mt-3 rounded-xl border-2 border-ink bg-lime-100 p-3 text-sm leading-6">
                        <p className="font-bold">How to reach Band 9 in {S[c]}</p>
                        <ol className="mt-1 list-decimal space-y-1 pl-5">
                          {x.to_band9!.map((t, i) => (
                            <li key={i}>{t}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          )}

          {/* Paragraph by paragraph */}
          <section className="card">
            <h2 className="h2 text-2xl">Your answer, paragraph by paragraph</h2>
            <p className="text-sm text-mute">{p.task === 2 ? "A Band 9 body paragraph has one central idea, developed with explanation, an example and a result." : "A Band 9 report: introduction, overview, then two body paragraphs that group the data."}</p>
            <ol className="mt-4 space-y-4">
              {paras.map((t, i) => {
                const fb = f?.paragraphs.find((x) => Number(x.paragraph) === i + 1);
                return (
                  <li key={i} className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
                    <p className="rounded-2xl border border-line bg-white p-4 font-serif text-[16px] leading-8">{t}</p>
                    <div className="rounded-2xl bg-paper-2 p-4 text-sm leading-6">
                      <p className="text-xs font-extrabold text-mute uppercase">Paragraph {i + 1}</p>
                      {fb ? (
                        <>
                          <p className="mt-1 font-bold">{fb.main_idea}</p>
                          {fb.comment && <p className="mt-1">{fb.comment}</p>}
                        </>
                      ) : (
                        <p className="mt-1 text-mute">No comment.</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Corrections */}
          {f && f.corrections.length > 0 && (
            <section className="card">
              <h2 className="h2 text-2xl">Corrections</h2>
              <p className="text-sm text-mute">Every error the examiners found ({f.corrections.length}), most serious first: what you wrote, the correct version, and the rule to remember.</p>
              <ul className="mt-4 space-y-3">
                {f.corrections.map((c, i) => (
                  <li key={i} className="rounded-2xl border border-line p-4">
                    <p className="text-sm leading-6"><span className="mr-2 badge bg-rose-100 text-rose-500">You wrote</span><span className="line-through decoration-rose-500/60">{c.original}</span></p>
                    {c.better && <p className="mt-1.5 text-sm leading-6 font-semibold"><span className="mr-2 badge bg-lime-300 text-ink">Better</span>{c.better}</p>}
                    <p className="mt-1.5 text-sm text-ink-2"><span className={`mr-2 badge ${CRIT_STYLE[c.criterion].soft} ${CRIT_STYLE[c.criterion].text}`}>{S[c.criterion]}</span>{c.why}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Band 9 rewrite */}
          {f?.band9_rewrite?.rewrite && (
            <section className="card-pop">
              <h2 className="h2 text-2xl">Your paragraph at Band 9</h2>
              <p className="text-sm text-mute">Your own idea, rewritten by the examiner so you can see the difference.</p>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl bg-paper-2 p-4">
                  <p className="text-xs font-extrabold text-mute uppercase">Before</p>
                  <p className="mt-1 font-serif leading-8">{f.band9_rewrite.original}</p>
                </div>
                <div className="rounded-2xl border-2 border-ink bg-lime-100 p-4">
                  <p className="text-xs font-extrabold uppercase">After (Band 9)</p>
                  <p className="mt-1 font-serif leading-8">{f.band9_rewrite.rewrite}</p>
                </div>
              </div>
              {f.band9_rewrite.what_changed && <p className="mt-4 text-[15px] leading-7"><b>What changed:</b> {f.band9_rewrite.what_changed}</p>}
            </section>
          )}

          {/* Compare with Band 9: what, why, how (Vu, 15 Dec 2026) */}
          {f?.band9_gap && f.band9_gap.length > 0 && <Band9Gap steps={f.band9_gap} labels={L} styles={CRIT_STYLE} bands={{ ta: a.ta, cc: a.cc, lr: a.lr, gra: a.gra }} />}

          {/* Action plan */}
          {f && f.action_plan.length > 0 && (
            <section className="rounded-3xl border border-line bg-brand-600 p-6 text-white sm:p-8">
              <h2 className="font-display text-2xl font-extrabold">Your plan for next time</h2>
              <ol className="mt-4 space-y-3">
                {f.action_plan.map((t, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tang-500 text-sm font-extrabold text-ink">{i + 1}</span>
                    <span className="leading-7">{t}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <details className="card">
            <summary className="cursor-pointer font-bold">Show the question{p.task === 1 ? " and the chart" : ""}</summary>
            <div className="mt-4 space-y-4">
              <PromptTags p={p} />
              <p className="text-lg font-semibold whitespace-pre-line">{p.prompt}</p>
              {p.task === 1 && p.visuals.map((v, i) => <TaskVisual key={i} visual={v} />)}
            </div>
          </details>

          <div className="flex flex-wrap gap-3">
            <Link href={`/writing/${p.id}#write`} className="btn btn-accent">Try this question again</Link>
            <Link href={`/writing/${p.id}`} className="btn-ghost">Compare with the Band 9 samples</Link>
            <Link href="/writing/progress" className="btn-ghost">My writing progress</Link>
          </div>
        </div>
      </main>
    </WritingShell>
  );
}
