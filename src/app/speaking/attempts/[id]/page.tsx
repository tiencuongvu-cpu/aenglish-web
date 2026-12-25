import { membersGate } from "@/components/MembersOnly";
import { NextBandExample, WhyBand } from "@/components/feedback/CriterionDetail";
import Link from "next/link";
import PracticeTeacherFeedback from "@/components/PracticeTeacherFeedback";
import { notFound, redirect } from "next/navigation";
import ListenText from "@/components/speaking/ListenText";
import Band9Gap from "@/components/feedback/Band9Gap";
import MarkCheckNote from "@/components/feedback/MarkCheckNote";
import { SCRIT_STYLE, SpeakBand } from "@/components/speaking/parts";
import RemarkButton from "@/components/writing/RemarkButton";
import { WritingShell } from "@/components/writing/parts";
import { honourAttempt } from "@/app/teacher/ielts-actions";
import { getSessionProfile, isMember } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import { getSet, setTitle } from "@/lib/speaking";
import { measure, measureAll, speakingAiEnabled } from "@/lib/speaking/marker";
import { MODE_LABEL, SPEAK_CRITERIA, SPEAK_LABEL, SPEAK_SHORT, type SpeakAttempt } from "@/lib/speaking/types";
import { loadCustomIelts, storedItem } from "@/lib/ielts-custom";
import type { SpeakSet } from "@/lib/speaking/types";
import ActionForm from "@/components/ActionForm";
import { recordingLinks } from "@/lib/speaking/recordings-server";

export const metadata = { title: "Your IELTS Speaking feedback", robots: { index: false } };
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default async function SpeakingAttemptPage({ params }: { params: Promise<{ id: string }> }) {
  const gate = await membersGate("Speaking");
  if (gate) return gate;
  await loadCustomIelts();
  const { id } = await params;
  const session = await getSessionProfile();
  const supabase = session.supabase;
  // Students waiting for approval are treated like visitors.
  const user = isMember(session.profile) ? session.user : null;
  const profile = user ? session.profile : null;
  if (!user) redirect("/login");
  const { data } = await supabase.from("speaking_attempts").select("*").eq("id", id).maybeSingle();
  const a = data as SpeakAttempt | null;
  if (!a) notFound();
  const mine = a.user_id === user.id;
  const teacher = !mine && (profile?.role === "teacher" || profile?.role === "admin");
  let owner = "";
  if (!mine) {
    const { data: prof } = await supabase.from("profiles").select("full_name").eq("id", a.user_id).maybeSingle();
    owner = (prof?.full_name as string) ?? "Student";
  }
  const f = a.feedback;
  const all = measureAll(a.answers);
  const back = a.set_id.startsWith("mock-") ? `/speaking/mock?set=${a.set_id}` : `/speaking/${a.set_id}`;
  const set = getSet(a.set_id) ?? ((await storedItem(a.set_id)) as SpeakSet | null);
  const audio = await recordingLinks(supabase, a.user_id, a.id);

  return (
    <WritingShell>
      <main className="bg-paper-2/60">
        <div className="container-x space-y-6 py-8 sm:py-10">
          <nav className="text-sm font-semibold text-mute" aria-label="Breadcrumb">
            <Link href="/speaking" className="hover:text-ink">IELTS Speaking</Link> › <Link href={back} className="hover:text-ink">{setTitle(a.set_id)}</Link> › Feedback
          </nav>

          <section className="card-pop grid gap-6 p-6 sm:p-8 lg:grid-cols-[auto_1fr] lg:items-center">
            <div className="flex items-center gap-5">
              <SpeakBand band={a.overall == null ? null : Number(a.overall)} size="lg" />
              <div>
                <p className="text-xs font-extrabold tracking-wide text-mute uppercase">{a.engine === "ai" ? "Estimated band" : "Quick estimate"} · {MODE_LABEL[a.mode]}</p>
                <h1 className="font-display text-2xl font-extrabold sm:text-3xl">{mine ? "Your result" : `${owner}'s result`}</h1>
                <p className="text-sm text-mute">{fmtDate(a.created_at)} · {a.answers.length} answers · {fmt(all.seconds)} of speaking · {all.words} words</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SPEAK_CRITERIA.map((c) => (
                <a key={c} href={`#c-${c}`} className={`rounded-2xl p-3 transition hover:-translate-y-0.5 ${SCRIT_STYLE[c].soft}`}>
                  <p className={`text-xs font-extrabold ${SCRIT_STYLE[c].text}`}>{SPEAK_SHORT[c]}</p>
                  <p className="font-display text-3xl font-extrabold">{a[c] ?? "–"}</p>
                  <p className="text-xs leading-4 font-semibold text-ink-2">{SPEAK_LABEL[c]}</p>
                </a>
              ))}
            </div>
            {f?.summary && <p className="text-[16px] leading-7 lg:col-span-2">{f.summary}</p>}
            <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4 lg:col-span-2">
              {[
                ["Speed", all.wpm ? `${all.wpm} words/min` : "–", "Natural speech: about 110–170"],
                ["Long pauses", String(all.pauses), "Silences of 3 seconds or more"],
                ["Clarity", all.conf != null ? `${Math.round(all.conf * 100)}%` : "–", "How sure the browser was of your words"],
                ["Typed answers", String(all.typed), "Typing limits FC and Pronunciation"],
              ].map(([k, v, h]) => (
                <div key={k} className="rounded-xl bg-paper p-3">
                  <dt className="text-xs font-extrabold text-mute uppercase">{k}</dt>
                  <dd className="font-display text-xl font-bold">{v}</dd>
                  <dd className="text-xs text-mute">{h}</dd>
                </div>
              ))}
            </dl>
            {a.engine === "estimate" && mine && (
              <div className="rounded-2xl bg-butter-100 p-4 lg:col-span-2">
                {speakingAiEnabled() ? (
                  <>
                    <p className="mb-2 text-sm font-semibold">This is a quick automatic estimate. The AI examiners were busy, so you have not yet had feedback on each answer.</p>
                    <RemarkButton attemptId={a.id} api="/api/speaking" />
                  </>
                ) : (
                  <p className="text-sm font-semibold">This is a quick automatic estimate (capped at Band 7). Full AI feedback will appear here when AI marking is switched on. Listen to the Band 9 answers and compare them with yours.</p>
                )}
              </div>
            )}
            {a.engine === "ai" && <MarkCheckNote check={f?.check} teacher={!mine && (profile?.role === "teacher" || profile?.role === "admin")} className="lg:col-span-2" />}
            <p className="text-xs text-mute lg:col-span-2">
              The band is the average of the four criteria, rounded down to the nearest half band. It is an estimate by an AI that reads what your browser heard and is guided by the public IELTS Speaking band descriptors. Pronunciation is estimated from indirect signs, so treat it as a rough guide. This is not an official IELTS score.
            </p>
            {teacher && (
              <div className="flex flex-wrap gap-2 rounded-2xl border-2 border-ink bg-lime-100 p-4 lg:col-span-2">
                <p className="w-full text-sm font-bold">Teacher tools</p>
                <ActionForm action={honourAttempt.bind(null, "speaking", a.id)}>
                  <button className="btn btn-accent">🏆 Honour in the Hall of Fame</button>
                </ActionForm>
                <Link href={`/teacher/students/${a.user_id}`} className="btn-ghost">Write a note to {owner.split(" ").pop()}</Link>
              </div>
            )}
          </section>

          {/* Teacher feedback on this practice (Vu, 14 Dec 2026) */}
          <PracticeTeacherFeedback
            kind="speaking"
            id={a.id}
            text={(a as { teacher_feedback?: string | null }).teacher_feedback}
            at={(a as { teacher_feedback_at?: string | null }).teacher_feedback_at}
            mine={mine}
            teacher={teacher}
            owner={owner}
            scores={{
              enabled: "teacher_scores" in a,
              criteria: SPEAK_CRITERIA.map((c) => ({ key: c, label: SPEAK_SHORT[c] })),
              value: ((a as { teacher_scores?: Record<string, number> | null }).teacher_scores ?? null),
              at: (a as { teacher_scores_at?: string | null }).teacher_scores_at,
              ai: Object.fromEntries(SPEAK_CRITERIA.map((c) => [c, a[c] ?? null])),
              aiOverall: a.overall ?? null,
            }}
          />

          {f && (
            <section className="grid gap-4 md:grid-cols-2">
              {SPEAK_CRITERIA.map((c) => {
                const x = f.criteria[c];
                return (
                  <div key={c} id={`c-${c}`} className="card scroll-mt-24">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="h2">{SPEAK_LABEL[c]}</h2>
                      <span className={`rounded-xl px-3 py-1 font-display text-xl font-extrabold ${SCRIT_STYLE[c].strong}`}>{a[c]}</span>
                    </div>
                    {x.band === a[c] && <WhyBand x={x} />}
                    {x.strengths.length > 0 && <p className="mt-3 text-xs font-extrabold tracking-wide text-lime-700 uppercase">What is right</p>}
                    {x.strengths.length > 0 && (
                      <ul className="mt-1 space-y-1.5 text-sm leading-6">
                        {x.strengths.map((s, i) => <li key={i} className="flex gap-2"><span className="text-lime-700" aria-hidden="true">✓</span><span>{s}</span></li>)}
                      </ul>
                    )}
                    {x.weaknesses.length > 0 && <p className="mt-3 text-xs font-extrabold tracking-wide text-rose-500 uppercase">What to fix</p>}
                    {x.weaknesses.length > 0 && (
                      <ul className="mt-1 space-y-1.5 text-sm leading-6">
                        {x.weaknesses.map((s, i) => <li key={i} className="flex gap-2"><span className="text-rose-500" aria-hidden="true">✗</span><span>{s}</span></li>)}
                      </ul>
                    )}
                    {x.next_step && <p className={`mt-3 rounded-xl p-3 text-sm leading-6 ${SCRIT_STYLE[c].soft}`}><b>Next step to Band {Math.min(9, (a[c] ?? 0) + 1)}:</b> {x.next_step}</p>}
                    {x.band === a[c] && <NextBandExample x={x} soft={SCRIT_STYLE[c].soft} />}
                    {x.band === a[c] && (x.to_band9?.length ?? 0) > 0 && (
                      <div className="mt-3 rounded-xl border-2 border-ink bg-lime-100 p-3 text-sm leading-6">
                        <p className="font-bold">How to reach Band 9 in {SPEAK_SHORT[c]}</p>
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

          <section className="card">
            <h2 className="h2 text-2xl">Answer by answer</h2>
            <p className="text-sm text-mute">What the browser heard, the examiner&apos;s comment and a better version you can listen to.</p>
            <ol className="mt-4 space-y-5">
              {a.answers.map((x, i) => {
                const fb = f?.answers.find((y) => Number(y.index) === i + 1);
                const m = measure(x);
                const sample = set?.part === 1 ? set.questions.find((q) => q.q === x.q)?.sample : set?.part === 2 ? set.part3.find((q) => q.q === x.q)?.sample : undefined;
                return (
                  <li key={i} className="rounded-2xl border border-line p-4">
                    <p className="text-xs font-extrabold text-mute uppercase">Part {x.part} · Question {i + 1}</p>
                    <p className="font-display text-lg font-bold">{x.part === 2 ? x.q.split(" You should say:")[0] : x.q}</p>
                    <div className="mt-3 grid gap-3 lg:grid-cols-2">
                      <div className="rounded-xl bg-paper p-3">
                        <p className="text-xs font-bold text-mute">
                          {x.typed ? "Typed" : "You said"} · {m.words} words{x.typed ? "" : ` · ${fmt(x.seconds)}`}{m.wpm ? ` · ${m.wpm} wpm` : ""}{x.long_pauses ? ` · ${x.long_pauses} long pause${x.long_pauses > 1 ? "s" : ""}` : ""}
                        </p>
                        <p className="mt-1 leading-7">{x.transcript || <span className="text-mute">No answer.</span>}</p>
                        {audio.get(i + 1) && <audio className="mt-2 w-full" controls preload="none" src={audio.get(i + 1)} data-recording />}
                        {fb?.comment && <p className="mt-2 rounded-lg bg-butter-100 p-2 text-sm leading-6"><b>Examiner:</b> {fb.comment}</p>}
                      </div>
                      {fb?.better ? (
                        <div className="rounded-xl border-2 border-ink bg-lime-100 p-3">
                          <p className="text-xs font-extrabold uppercase">A better version of your answer</p>
                          <ListenText text={fb.better} label="Listen" className="mt-2" />
                        </div>
                      ) : sample ? (
                        <div className="rounded-xl border-2 border-ink bg-lime-100 p-3">
                          <p className="text-xs font-extrabold uppercase">Band 9 answer to compare</p>
                          <ListenText text={sample} label="Listen" className="mt-2" />
                        </div>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          {f && f.corrections.length > 0 && (
            <section className="card">
              <h2 className="h2 text-2xl">Language corrections</h2>
              <ul className="mt-4 space-y-3">
                {f.corrections.map((c, i) => (
                  <li key={i} className="rounded-2xl border border-line p-4">
                    <p className="text-sm leading-6"><span className="mr-2 badge bg-rose-100 text-rose-500">You said</span><span className="line-through decoration-rose-500/60">{c.original}</span></p>
                    <p className="mt-1.5 text-sm leading-6 font-semibold"><span className="mr-2 badge bg-lime-300 text-ink">Better</span>{c.better}</p>
                    {c.why && <p className="mt-1.5 text-sm text-ink-2"><span className={`mr-2 badge ${SCRIT_STYLE[c.criterion].soft} ${SCRIT_STYLE[c.criterion].text}`}>{SPEAK_SHORT[c.criterion]}</span>{c.why}</p>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {f && f.pronunciation_tips.length > 0 && (
            <section className="card">
              <h2 className="h2 text-2xl">Pronunciation tips</h2>
              <ul className="mt-3 space-y-2 text-[15px] leading-7">
                {f.pronunciation_tips.map((t, i) => <li key={i} className="flex gap-2"><span aria-hidden="true">🗣️</span><span>{t}</span></li>)}
              </ul>
            </section>
          )}

          {/* Compare with Band 9: what, why, how (Vu, 15 Dec 2026) */}
          {f?.band9_gap && f.band9_gap.length > 0 && <Band9Gap steps={f.band9_gap} labels={SPEAK_LABEL} styles={SCRIT_STYLE} bands={{ fc: a.fc, lr: a.lr, gra: a.gra, pr: a.pr }} />}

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

          <div className="flex flex-wrap gap-3">
            <Link href={`${back}${back.includes("?") ? "" : "#speak"}`} className="btn btn-accent">Practise again</Link>
            {(a.set_id.startsWith("mock-") ? a.set_id.slice(5).split("--") : [a.set_id]).map((sid, i, arr) => (
              <Link key={sid} href={`/speaking/${sid}`} className="btn-ghost">
                {arr.length > 1 ? `Band 9 answers: ${i === 0 ? "Part 1" : "Parts 2 & 3"}` : "Compare with the Band 9 answers"}
              </Link>
            ))}
            <Link href="/speaking/progress" className="btn-ghost">My speaking progress</Link>
            <Link href="/speaking" className="btn-ghost">All questions</Link>
          </div>
        </div>
      </main>
    </WritingShell>
  );
}
