import { membersGate } from "@/components/MembersOnly";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClassTaskBanner, classTaskFor } from "@/components/ClassTask";
import ListenText, { SpeakingSpeedSwitch, SpeakingTextSwitch } from "@/components/speaking/ListenText";
import { StudyBox } from "@/components/StudyBox";
import { highlight } from "@/lib/study-highlight";
import type { Study } from "@/lib/study";
import { LongTurnView, SetTags, SpeakBand, SpeakProof } from "@/components/speaking/parts";
import SpeakingRoom, { type RoomStep } from "@/components/speaking/SpeakingRoom";
import { WritingShell } from "@/components/writing/parts";
import { getSessionProfile, isMember } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import { getSet, neighbours, PART_RUBRIC } from "@/lib/speaking";
import { isCustomItem } from "@/lib/writing";
import { draftItem } from "@/lib/ielts-custom";
import DraftBanner from "@/components/admin/DraftBanner";
import { ANSWER_METHODS } from "@/lib/speaking/rubric";
import type { SpeakQuestion, SpeakSet } from "@/lib/speaking/types";
import { loadCustomIelts } from "@/lib/ielts-custom";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  await loadCustomIelts();
  const s = getSet((await params).id);
  if (!s) return { title: "IELTS Speaking" };
  return {
    title: `IELTS Speaking ${s.part === 1 ? "Part 1" : "Part 2 & 3"}: ${s.title}`,
    description: s.part === 1 ? `IELTS Speaking Part 1 questions about ${s.title.toLowerCase()} with Band 9 answers and tips.` : `${s.cue} IELTS Speaking Part 2 cue card with two Band 9 answers, notes and Part 3 questions.`,
  };
}

function Step({ n, title, lead, cta, children, open = false }: { n: number; title: string; lead: string; cta: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="group rounded-3xl border border-line bg-white" open={open}>
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-4 p-5 sm:p-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ink font-display text-xl font-extrabold text-white">{n}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-xl font-extrabold">{title}</span>
          <span className="block text-sm text-mute">{lead}</span>
        </span>
        <span className="btn-soft group-open:hidden">{cta}</span>
        <span className="btn-soft hidden group-open:inline-flex">Hide</span>
      </summary>
      <div className="border-t border-line p-5 sm:p-6">{children}</div>
    </details>
  );
}

/** Both Band 9 answers of a question, for the "Language to remember" box. */
const answersOf = (qs: SpeakQuestion[]) => qs.map((x) => [x.sample, x.sample2 ?? ""].join(" ")).join(" ");

function QuestionBlock({ x, n, study, part, extra }: { x: SpeakQuestion; n: number; study?: Study; part: 1 | 3; extra?: string[] }) {
  const plan = [x.tip, x.ideas?.length ? `Main ideas: ${x.ideas.join(", ")}.` : ""].filter(Boolean).join(" ");
  const answers: [string, string][] = [["A", x.sample], ...(x.sample2 ? ([["B", x.sample2]] as [string, string][]) : [])];
  return (
    <li className="rounded-2xl border border-line bg-white p-5">
      <p className="text-xs font-extrabold text-mute uppercase">Question {n}</p>
      <ListenText text={x.q} label="Hear the question" className="mt-1">
        <p className="font-display text-lg font-bold">{x.q}</p>
      </ListenText>
      <div className="mt-3 rounded-xl bg-butter-100 p-3 text-sm leading-6">
        <p className="text-xs font-extrabold uppercase">Plan in 3 seconds</p>
        <ListenText text={plan} label="Listen to the plan" startShown className="mt-1">
          <p>{x.tip}</p>
          {x.ideas?.length ? (
            <p className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="font-bold">Main ideas:</span>
              {x.ideas.map((i) => <span key={i} className="chip bg-white text-sm">{i}</span>)}
            </p>
          ) : null}
        </ListenText>
      </div>
      <div className={`mt-3 grid gap-3 ${answers.length > 1 ? "lg:grid-cols-2" : ""}`}>
        {answers.map(([k, a]) => (
          <div key={k} className="rounded-xl border-2 border-ink bg-lime-100 p-4">
            <p className="text-xs font-extrabold uppercase">Band 9 answer {answers.length > 1 ? k : ""}</p>
            <ListenText text={a} label="Listen" className="mt-2">
              <p className="leading-8 whitespace-pre-line">{highlight(a, study)}</p>
            </ListenText>
          </div>
        ))}
      </div>
      {x.why && (
        <p className="mt-3 rounded-xl bg-sky-100 p-3 text-sm leading-6"><b>Why Band 9:</b> {x.why}</p>
      )}
      <div className="mt-3 space-y-2">
        {answers.map(([k, a]) => (
          <SpeakProof key={k} part={part} question={x.q} text={a} study={study} extra={extra} title={`Detailed marking${answers.length > 1 ? ` of answer ${k}` : ""}: why every criterion is Band 9`} />
        ))}
      </div>
    </li>
  );
}

export default async function SpeakingSetPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ task?: string }> }) {
  const gate = await membersGate("Speaking");
  if (gate) return gate;
  await loadCustomIelts();
  const id = (await params).id;
  const session = await getSessionProfile();
  // The admin can open a draft set (not yet published) to check it.
  const draft = !getSet(id) && isCustomItem(id) && session.profile?.role === "admin" ? await draftItem(session.supabase, id) : null;
  const s = getSet(id) ?? ((draft?.data as SpeakSet | undefined) ?? null);
  if (!s) notFound();
  const supabase = session.supabase;
  // Students waiting for approval are treated like visitors.
  const user = isMember(session.profile) ? session.user : null;
  const classTask = user ? await classTaskFor(supabase, (await searchParams).task, "speaking", s.id) : null;
  const { data } = user
    ? await supabase.from("speaking_attempts").select("id, overall, fc, lr, gra, pr, engine, created_at").eq("user_id", user.id).eq("set_id", s.id).order("created_at", { ascending: false })
    : { data: null };
  const attempts = (data ?? []) as { id: string; overall: number; fc: number; lr: number; gra: number; pr: number; engine: string; created_at: string }[];
  const { prev, next } = draft ? { prev: null, next: null } : neighbours(s);

  const steps: RoomStep[] =
    s.part === 1
      ? s.questions.map((x) => ({ part: 1, q: x.q }))
      : [{ part: 2, q: s.cue, card: { title: s.title, cue: s.cue, points: s.points, explain: s.explain } }, ...s.part3.map((x) => ({ part: 3 as const, q: x.q }))];
  const method = ANSWER_METHODS[s.part === 1 ? 1 : 2];

  return (
    <WritingShell>
      <main className="bg-paper-2/60">
        <div className="container-x py-8 sm:py-10">
          <nav className="mb-4 text-sm font-semibold text-mute" aria-label="Breadcrumb">
            <Link href="/speaking" className="hover:text-ink">IELTS Speaking</Link> › <Link href={`/speaking?part=${s.part}`} className="hover:text-ink">{s.part === 1 ? "Part 1" : "Parts 2 & 3"}</Link> › {s.title}
          </nav>

          {draft && <DraftBanner id={s.id} published={draft.published} />}
          <section className="card-pop space-y-5 p-5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <SetTags s={s} />
                <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{s.title}</h1>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <SpeakingSpeedSwitch />
                <SpeakingTextSwitch />
                <Link href="/speaking/guide" className="btn-soft">How it&apos;s marked</Link>
              </div>
            </div>
            {s.part === 1 ? (
              <div className="rounded-2xl border border-line bg-paper p-5">
                <p className="text-xs font-extrabold tracking-wide text-mute uppercase">Part 1 · {PART_RUBRIC[1].time}</p>
                <p className="mt-1 text-sm text-ink-2">{PART_RUBRIC[1].what}</p>
                <p className="mt-3 font-semibold">Let&apos;s talk about {s.title.toLowerCase()}. ({s.questions.length} questions)</p>
              </div>
            ) : (
              <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
                <div className="rounded-2xl border-2 border-ink bg-white p-5">
                  <p className="text-xs font-extrabold tracking-wide text-mute uppercase">Part 2 task card</p>
                  <p className="mt-1 font-display text-2xl font-bold">{s.cue}</p>
                  <p className="mt-3 text-sm font-semibold">You should say:</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-6">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <p className="mt-1">{s.explain}</p>
                  <p className="mt-3 text-xs text-mute">You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.</p>
                </div>
                <div className="rounded-2xl bg-paper p-5 text-sm leading-6">
                  <p className="font-bold">Part 2 · {PART_RUBRIC[2].time}</p>
                  <p className="text-ink-2">{PART_RUBRIC[2].what}</p>
                  <p className="mt-3 font-bold">Part 3 · {PART_RUBRIC[3].time}</p>
                  <p className="text-ink-2">{PART_RUBRIC[3].what}</p>
                </div>
              </div>
            )}
          </section>

          <div className="mt-6 space-y-4">
            <Step n={1} title="Learn: how to build your answer" lead={method.name} cta="Show the method">
              <ol className="grid gap-3 md:grid-cols-3">
                {method.steps.map((x, k) => (
                  <li key={x.step} className="rounded-2xl bg-paper p-4 text-sm leading-6">
                    <p className="font-bold"><span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs text-white">{k + 1}</span>{x.step}</p>
                    <p className="mt-1 text-ink-2">{x.text}</p>
                  </li>
                ))}
              </ol>
              {s.part === 2 && (
                <div className="mt-5">
                  <h3 className="text-sm font-extrabold tracking-wide text-mute uppercase">Plan: think before you speak</h3>
                  <ListenText text={s.thinking.join(" ")} label="Listen to the plan" startShown className="mt-2">
                  <ul className="space-y-2">
                    {s.thinking.map((t, k) => <li key={k} className="flex gap-3 text-[15px] leading-7"><span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{k + 1}</span><span>{t}</span></li>)}
                  </ul>
                  </ListenText>
                </div>
              )}
              <div className="mt-5">
                <h3 className="text-sm font-extrabold tracking-wide text-mute uppercase">Useful language</h3>
                <p className="mt-2 flex flex-wrap gap-2">{s.language.map((w) => <span key={w} className="chip text-sm">{w}</span>)}</p>
              </div>
            </Step>

            <Step n={2} title={s.part === 1 ? "Listen to Band 9 answers" : "Listen to two Band 9 talks and the Part 3 answers"} lead="Listen first with the text hidden, then tap Show text to check what you heard." cta="Show Band 9 answers">
              <p className="mb-4 rounded-xl bg-butter-100 p-3 text-sm leading-6"><b>Tip:</b> answer each question yourself first. Then listen to the Band 9 answer, notice how it develops the idea (reason, example, contrast), and shadow it sentence by sentence: pause after each sentence and repeat it with the same stress and rhythm.</p>
              {s.part === 1 ? (
                <div className="space-y-4">
                  <ol className="space-y-4">{s.questions.map((x, k) => <QuestionBlock key={k} x={x} n={k + 1} study={s.study} part={1} extra={s.language} />)}</ol>
                  <StudyBox study={s.study} text={answersOf(s.questions)} title="Language to remember from these answers" />
                </div>
              ) : (
                <div className="space-y-6">
                  {s.samples.map((t, k) => <LongTurnView key={k} t={t} n={k + 1} cue={s.cue} extra={s.language} />)}
                  <div>
                    <h3 className="font-display text-2xl font-extrabold">Part 3 discussion</h3>
                    <p className="text-sm text-mute">{ANSWER_METHODS[3].name}: {ANSWER_METHODS[3].steps.map((x) => x.step).join(" → ")}.</p>
                    <ol className="mt-3 space-y-4">{s.part3.map((x, k) => <QuestionBlock key={k} x={x} n={k + 1} study={s.part3Study} part={3} extra={s.language} />)}</ol>
                    <div className="mt-4"><StudyBox study={s.part3Study} text={answersOf(s.part3)} title="Language to remember from Part 3" /></div>
                  </div>
                </div>
              )}
            </Step>
          </div>

          <section className="mt-8" id="speak">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="eyebrow">Step 3</p>
                <h2 className="font-display text-3xl font-extrabold">Speak: answer the examiner</h2>
              </div>
              <p className="text-sm text-mute">Works best in Chrome or Edge on a computer, or Chrome/Safari on a phone.</p>
            </div>
            {classTask && <ClassTaskBanner task={classTask} />}
            <SpeakingRoom mode={s.part === 1 ? "part1" : "part23"} setId={s.id} steps={steps} signedIn={!!user} assignmentId={classTask?.id ?? null} loginHref="/login" />
          </section>

          {attempts.length > 0 && (
            <section className="card mt-8">
              <h2 className="h2">Your attempts at this set</h2>
              <ul className="mt-3 divide-y divide-line">
                {attempts.map((a) => (
                  <li key={a.id}>
                    <Link href={`/speaking/attempts/${a.id}`} className="flex flex-wrap items-center gap-3 py-3 hover:text-brand-600">
                      <SpeakBand band={Number(a.overall)} size="sm" />
                      <span className="font-semibold">{fmtDate(a.created_at)}</span>
                      <span className="text-sm text-mute">FC {a.fc} · LR {a.lr} · GRA {a.gra} · P {a.pr}{a.engine === "estimate" ? " · quick estimate" : ""}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav className="mt-8 flex flex-wrap justify-between gap-3">
            {prev ? <Link href={`/speaking/${prev.id}`} className="btn-ghost">← {prev.title}</Link> : <span />}
            {next && <Link href={`/speaking/${next.id}`} className="btn-ghost">{next.title} →</Link>}
          </nav>
        </div>
      </main>
    </WritingShell>
  );
}
