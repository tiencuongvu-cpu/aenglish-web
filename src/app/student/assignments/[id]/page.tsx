import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PARENT_GATE_URL, parentGate } from "@/lib/parent-details";
import AppHeader from "@/components/AppHeader";
import SubmissionForm from "@/components/SubmissionForm";
import { requireRole } from "@/lib/auth";
import { fmtDate, relTime, SKILL_COLOR, SKILL_LABEL } from "@/lib/format";
import { ieltsHref } from "@/lib/ielts-links";
import { deadlineNote } from "@/lib/class-work";
import { lessonHref } from "@/lib/course/online";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("assignments").select("title").eq("id", id).maybeSingle();
  return { title: data?.title ?? "My task", robots: { index: false } };
}

export default async function StudentAssignment({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user, profile } = await requireRole("student");

  const { data: a } = await supabase.from("assignments").select("*").eq("id", id).single();
  if (!a) notFound();
  if (await parentGate(supabase, user.id, (a as { class_id: string }).class_id)) redirect(PARENT_GATE_URL);
  const { data: sub } = await supabase.from("submissions").select("*").eq("assignment_id", id).eq("student_id", user.id).maybeSingle();
  const isTest = a?.ielts_kind === "reading" || a?.ielts_kind === "listening";

  const steps = [
    ["Set", true],
    ["Handed in", !!sub],
    ["Marked", !!sub?.graded_at],
  ] as const;
  // Signed links to the student's own uploaded file and recording (private bucket).
  const ownPaths = [sub?.file_path, sub?.audio_path].filter((p): p is string => !!p);
  const signed = new Map<string, string>();
  if (ownPaths.length) {
    const { data } = await supabase.storage.from("submissions").createSignedUrls(ownPaths, 3600);
    data?.forEach((d) => d.path && d.signedUrl && signed.set(d.path, d.signedUrl));
  }
  const timing = sub ? deadlineNote(a.due_at, sub.submitted_at) : null;
  const pct = sub?.score != null ? Math.round((Number(sub.score) / Number(a.max_score)) * 100) : null;

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x max-w-3xl space-y-6 py-10">
        <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold text-brand-600">
          <Link href="/student" className="hover:underline">← My dashboard</Link>
          <Link href="/student/work?tab=tasks" className="hover:underline">All my work and feedback</Link>
        </nav>
        <header className="card-pop">
          <span className={`badge ${SKILL_COLOR[a.skill][1]} ${SKILL_COLOR[a.skill][2]}`}>{SKILL_LABEL[a.skill]}</span>
          <h1 className="h1 mt-3">{a.title}</h1>
          <p className="mt-2 text-sm font-semibold text-mute">
            {a.due_at ? <>Deadline {fmtDate(a.due_at)} ({relTime(a.due_at)})</> : "No deadline"} · Out of {a.max_score}
          </p>
          {sub && (
            <p className={`mt-1 text-sm font-semibold ${timing?.late ? "text-rose-500" : "text-lime-700"}`} data-timing>
              Handed in {fmtDate(sub.submitted_at)}{timing?.text ? ` · ${timing.late ? timing.text.replace("Handed in ", "").replace(" (late)", "") : "on time"}` : ""}
            </p>
          )}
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

        {sub && !a.ielts_kind && (sub.graded_at || sub.file_path || sub.audio_path) && (
          <section className="card space-y-3" data-own-answer>
            <h2 className="h2">What I handed in</h2>
            {sub.graded_at && sub.text_answer && <p className="rounded-2xl bg-paper p-4 leading-7 whitespace-pre-wrap break-words">{sub.text_answer}</p>}
            {sub.file_path && (
              signed.get(sub.file_path)
                ? <a href={signed.get(sub.file_path)} target="_blank" rel="noreferrer" className="btn-soft">📎 Open my file</a>
                : <p className="text-sm text-mute">📎 File handed in</p>
            )}
            {sub.audio_path && signed.get(sub.audio_path) && <audio controls src={signed.get(sub.audio_path)} className="w-full" />}
            {sub.graded_at && !sub.text_answer && !sub.file_path && !sub.audio_path && <p className="text-sm text-mute">No written answer was saved for this task.</p>}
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
            <div className="flex flex-wrap gap-2">
              {sub && <Link href={`/student/work?tab=lessons&open=${encodeURIComponent(a.ielts_item)}#open`} className="btn-ghost">See my answers</Link>}
              <Link href={lessonHref(a.ielts_item)} className="btn btn-accent">{sub ? "Open the lesson again" : "Start the lesson"}</Link>
            </div>
          </section>
        ) : a.ielts_kind && a.ielts_item ? (
          <section className="card-pop space-y-3">
            <h2 className="h2">{sub ? (isTest ? "Your test result has been handed in" : "Your answer has been handed in") : isTest ? `Do this IELTS ${a.ielts_kind === "reading" ? "Reading" : "Listening"} test` : "Do this IELTS task"}</h2>
            <p className="text-ink-2">
              {sub
                ? isTest
                  ? `You got Band ${sub.score ?? "–"}. ${sub.graded_at ? "Your teacher has marked it." : "Your teacher will check it and may add feedback. You can take the test again to improve it until your teacher marks it."}`
                  : `The AI examiners gave it Band ${sub.score ?? "–"}. ${sub.graded_at ? "Your teacher has marked it." : "Your teacher will check it and may add feedback. You can try again to improve it until your teacher marks it."}`
                : isTest
                  ? a.ielts_kind === "reading"
                    ? "Do the whole test in one go, like the real exam: 60 minutes, 40 questions. When you finish, the site marks it and your result is handed in automatically."
                    : "Use headphones and play the recording once, like the real exam: 4 parts, 40 questions. When you finish, the site marks it and your result is handed in automatically."
                  : "Open the question, study the Band 9 answers if you like, then answer. Your marked answer is handed in automatically."}
            </p>
            <div className="flex flex-wrap gap-2">
              {sub?.attempt_path && <Link href={sub.attempt_path} className="btn-ghost">{isTest ? "See my answers and explanations" : "See my answer and the examiner\u2019s marking"}</Link>}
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
