import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import SubmissionForm from "@/components/SubmissionForm";
import { requireRole } from "@/lib/auth";
import { fmtDate, relTime, SKILL_COLOR, SKILL_LABEL } from "@/lib/format";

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
          <section className="rounded-3xl border-2 border-ink bg-butter-100 p-6">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-3xl border-2 border-ink bg-white">
                <span className="font-display text-3xl font-semibold">{sub.score ?? "–"}</span>
                <span className="text-xs font-bold text-mute">out of {a.max_score}</span>
              </div>
              <div>
                <p className="font-hand text-2xl text-tang-600">{pct == null ? "Marked!" : pct >= 80 ? "Excellent work!" : pct >= 65 ? "Good job!" : "Keep going!"}</p>
                <h2 className="font-display text-2xl font-semibold">Your teacher&apos;s feedback</h2>
              </div>
            </div>
            {sub.feedback && <p className="mt-5 text-[17px] leading-8 whitespace-pre-wrap">{sub.feedback}</p>}
          </section>
        )}

        {sub?.graded_at ? (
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
