import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import SubmissionForm from "@/components/SubmissionForm";
import { requireRole } from "@/lib/auth";
import { fmtDate, relTime, SKILL_COLOR, SKILL_LABEL } from "@/lib/format";
import { ieltsHref } from "@/lib/ielts-links";

export default async function StudentAssignment({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user, profile } = await requireRole("student");

  const { data: a } = await supabase.from("assignments").select("*").eq("id", id).single();
  if (!a) notFound();
  const { data: sub } = await supabase.from("submissions").select("*").eq("assignment_id", id).eq("student_id", user.id).maybeSingle();

  const steps = [
    ["Set", true],
    ["Handed in", !!sub],
    ["Marked", !!sub?.graded_at],
  ] as const;
  const pct = sub?.score != null ? Math.round((Number(sub.score) / Number(a.max_score)) * 100) : null;

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x max-w-3xl space-y-6 py-10">
        <Link href="/student" className="text-sm font-bold text-brand-600 hover:underline">← My dashboard</Link>
        <header className="card-pop">
          <span className={`badge ${SKILL_COLOR[a.skill][1]} ${SKILL_COLOR[a.skill][2]}`}>{SKILL_LABEL[a.skill]}</span>
          <h1 className="h1 mt-3">{a.title}</h1>
          <p className="mt-2 text-sm font-semibold text-mute">
            Due {fmtDate(a.due_at)} ({relTime(a.due_at)}) · Out of {a.max_score}
          </p>
          <ol className="mt-6 grid grid-cols-3 gap-2" aria-label="Progress">
            {steps.map(([label, on], i) => (
              <li key={label} className={`rounded-xl border-2 px-3 py-2 text-center text-sm font-bold ${on ? "border-ink bg-lime-300" : "border-line text-mute"}`}>
                {i + 1}. {label}
              </li>
            ))}
          </ol>
          {a.instructions && <div className="mt-6 rounded-2xl bg-paper p-5 leading-7 whitespace-pre-wrap">{a.instructions}</div>}
        </header>

        {sub?.graded_at && (
          <section className="rounded-3xl border border-line bg-butter-100 p-6">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-3xl border border-line bg-white">
                <span className="font-display text-3xl font-bold">{sub.score ?? "–"}</span>
                <span className="text-xs font-bold text-mute">out of {a.max_score}</span>
              </div>
              <div>
                <p className="font-hand text-2xl text-tang-600">{pct == null ? "Marked!" : pct >= 80 ? "Excellent work!" : pct >= 65 ? "Good job!" : "Keep going!"}</p>
                <h2 className="font-display text-2xl font-bold">Your teacher&apos;s feedback</h2>
              </div>
            </div>
            {sub.feedback && <p className="mt-5 text-[17px] leading-8 whitespace-pre-wrap">{sub.feedback}</p>}
          </section>
        )}

        {a.ielts_kind === "lesson" && a.ielts_item ? (
          <section className="card-pop space-y-3">
            <h2 className="h2">{sub ? "Your lesson score has been handed in" : "Do this lesson"}</h2>
            <p className="text-ink-2">
              {sub
                ? `Your best score so far is ${sub.score ?? "–"} out of ${a.max_score}. ${sub.graded_at ? "Your teacher has marked it." : "You can redo any exercise to improve it until your teacher marks it."}`
                : "Open the lesson and do every exercise. Press “Check” after each one: your best score is sent to your teacher automatically."}
            </p>
            {sub?.text_answer && <p className="rounded-2xl bg-paper p-3 text-sm whitespace-pre-wrap">{sub.text_answer}</p>}
            <Link href={`/library/${a.ielts_item}`} className="btn btn-accent">{sub ? "Open the lesson again" : "Start the lesson"}</Link>
          </section>
        ) : a.ielts_kind && a.ielts_item ? (
          <section className="card-pop space-y-3">
            <h2 className="h2">{sub ? "Your answer has been handed in" : "Do this IELTS task"}</h2>
            <p className="text-ink-2">
              {sub
                ? `The AI examiner gave it Band ${sub.score ?? "–"}. ${sub.graded_at ? "Your teacher has marked it." : "Your teacher will check it and may add feedback. You can try again to improve it until your teacher marks it."}`
                : "Open the question, study the Band 9 answers if you like, then answer. Your marked answer is handed in automatically."}
            </p>
            <div className="flex flex-wrap gap-2">
              {sub?.attempt_path && <Link href={sub.attempt_path} className="btn-ghost">See my feedback</Link>}
              {!sub?.graded_at && <Link href={`${ieltsHref(a.ielts_kind, a.ielts_item)}${ieltsHref(a.ielts_kind, a.ielts_item).includes("?") ? "&" : "?"}task=${a.id}`} className="btn btn-accent">{sub ? "Try again" : "Start the task"}</Link>}
            </div>
          </section>
        ) : sub?.graded_at ? (
          <p className="text-sm text-mute">This task has been marked, so it can no longer be changed.</p>
        ) : (
          <SubmissionForm
            assignmentId={id}
            userId={user.id}
            skill={a.skill}
            existing={sub ? { text_answer: sub.text_answer, submitted_at: sub.submitted_at } : null}
          />
        )}
      </main>
    </>
  );
}
