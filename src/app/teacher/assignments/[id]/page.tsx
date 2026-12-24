import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import ConfirmButton from "@/components/ConfirmButton";
import FeedbackField from "@/components/FeedbackField";
import { requireRole } from "@/lib/auth";
import { canManage, classRole } from "@/lib/class-access";
import { fmtDate, initials, SKILL_COLOR, SKILL_LABEL } from "@/lib/format";
import { deleteAssignment, gradeSubmission } from "../../actions";
import { ieltsHref } from "@/lib/ielts-links";
import { ActionButton, TaskNoteEditor } from "@/components/ClassWork";
import { deadlineNote } from "@/lib/class-work";
import { aiFeedback, aiNoteForTask, emailFeedback, emailTask, saveTaskNote } from "../../class-work-actions";
import { lessonHref } from "@/lib/course/online";
import ActionForm from "@/components/ActionForm";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("assignments").select("title").eq("id", id).maybeSingle();
  return { title: data?.title ? `${data.title} · Marking` : "Marking", robots: { index: false } };
}

export default async function AssignmentMarking({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireRole("teacher");

  const { data: a } = await supabase.from("assignments").select("*, classes(id, name)").eq("id", id).single();
  if (!a) notFound();
  const cls = a.classes as unknown as { id: string; name: string };
  // A "marking only" teacher marks here but doesn't change or delete the task.
  const manage = canManage(await classRole(supabase, cls.id));

  const [{ data: subs }, { data: members }, { data: mails }] = await Promise.all([
    supabase.from("submissions").select("*, profiles(full_name, username)").eq("assignment_id", id).order("submitted_at"),
    supabase.from("class_members").select("student_id, profiles(full_name)").eq("class_id", cls.id),
    supabase.from("class_emails").select("kind, student_id, submission_id, created_at").eq("assignment_id", id).order("created_at", { ascending: false }),
  ]);
  const emails = (mails ?? []) as { kind: string; student_id: string; submission_id: string | null; created_at: string }[];
  const lastTaskMail = emails.find((e) => e.kind !== "feedback");
  const feedbackMailed = new Map(emails.filter((e) => e.kind === "feedback" && e.submission_id).map((e) => [e.submission_id!, e.created_at]));
  const openHref = a.ielts_kind === "lesson" && a.ielts_item ? lessonHref(a.ielts_item) : a.ielts_kind && a.ielts_item ? ieltsHref(a.ielts_kind, a.ielts_item) : null;

  // Short-lived links so the teacher can open uploaded files and recordings.
  const paths = (subs ?? []).flatMap((s) => [s.file_path, s.audio_path].filter(Boolean) as string[]);
  const signed = new Map<string, string>();
  if (paths.length) {
    const { data } = await supabase.storage.from("submissions").createSignedUrls(paths, 3600);
    data?.forEach((d) => d.path && d.signedUrl && signed.set(d.path, d.signedUrl));
  }

  const submittedIds = new Set((subs ?? []).map((s) => s.student_id));
  const missing = (members ?? [])
    .filter((m) => !submittedIds.has(m.student_id))
    .map((m) => (m.profiles as unknown as { full_name: string } | null)?.full_name ?? "?");
  const ordered = [...(subs ?? [])].sort((x, y) => Number(!!x.graded_at) - Number(!!y.graded_at));
  const marked = (subs ?? []).filter((s) => s.graded_at).length;

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-8 sm:py-10">
        <Link href={`/teacher/classes/${cls.id}`} className="text-sm font-bold text-brand-600 hover:underline">← {cls.name}</Link>
        <header className="card-pop">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className={`badge ${SKILL_COLOR[a.skill][1]} ${SKILL_COLOR[a.skill][2]}`}>{SKILL_LABEL[a.skill]}</span>
              <h1 className="h1 mt-2">{a.title}</h1>
              <p className="mt-1 text-sm font-semibold text-mute">Due {fmtDate(a.due_at)} · Marked out of {a.max_score}</p>
            </div>
            <div className="flex gap-3">
              {[
                ["Handed in", `${subs?.length ?? 0}/${members?.length ?? 0}`, "bg-sky-100"],
                ["Marked", `${marked}/${subs?.length ?? 0}`, "bg-lime-100"],
              ].map(([l, v, bg]) => (
                <div key={l} className={`rounded-2xl border border-line px-4 py-2 ${bg}`}>
                  <p className="text-xs font-bold text-mute">{l}</p>
                  <p className="font-display text-2xl font-bold">{v}</p>
                </div>
              ))}
            </div>
          </div>
          {manage && <div className="mt-5 rounded-2xl bg-paper p-4">
            <TaskNoteEditor action={saveTaskNote.bind(null, id)} draft={aiNoteForTask.bind(null, id)} initial={a.instructions ?? ""} />
          </div>}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <ActionButton run={emailTask.bind(null, id, "missing")} confirmText="Email a reminder to every student who has not handed in yet?">⏰ Email a reminder to who hasn&apos;t handed in</ActionButton>
            {lastTaskMail && <span className="text-xs text-mute">Last email: {fmtDate(lastTaskMail.created_at)}</span>}
          </div>
          {a.ielts_kind === "lesson" && openHref && (
            <p className="mt-4 text-sm">
              News Lesson: each time a student presses Check on an exercise, their best score is handed in here automatically (as a mark out of {a.max_score}).{" "}
              <Link className="font-bold underline" href={openHref}>Open the lesson</Link>
            </p>
          )}
          {a.ielts_kind && a.ielts_kind !== "lesson" && a.ielts_item && (
            <p className="mt-4 text-sm">
              {a.ielts_kind === "reading" || a.ielts_kind === "listening"
                ? `IELTS ${a.ielts_kind === "reading" ? "Reading" : "Listening"} test: the site marks each student's test and hands in the band with every answer.`
                : `IELTS ${a.ielts_kind} task: students' answers are marked by the AI examiners and handed in automatically.`}{" "}
              <Link className="font-bold underline" href={ieltsHref(a.ielts_kind, a.ielts_item)}>{a.ielts_kind === "reading" || a.ielts_kind === "listening" ? "Open the test" : "Open the question"}</Link>
            </p>
          )}
        </header>

        {missing.length > 0 && (
          <p className="rounded-2xl border border-line bg-butter-100 p-4 text-sm">
            <span className="font-bold">Not handed in yet ({missing.length}):</span> {missing.join(", ")}
          </p>
        )}

        {ordered.map((s) => {
          const who = s.profiles as unknown as { full_name: string; username: string } | null;
          const late = a.due_at && new Date(s.submitted_at) > new Date(a.due_at);
          return (
            <section key={s.id} className={`card space-y-4 ${s.graded_at ? "" : "border border-line"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-sky-100 text-sm font-extrabold">{initials(who?.full_name)}</span>
                  <h2 className="h2">{who?.full_name || who?.username}</h2>
                </div>
                <span className="flex flex-wrap items-center gap-1.5 text-sm text-mute">
                  Handed in {fmtDate(s.submitted_at)}
                  {late ? (
                    <span className="badge bg-rose-100 text-rose-500">{deadlineNote(a.due_at, s.submitted_at).text.replace("Handed in ", "").replace(" after the deadline (late).", " late")}</span>
                  ) : a.due_at ? (
                    <span className="badge bg-lime-100 text-ink">On time</span>
                  ) : null}
                  {s.graded_at ? <span className="badge bg-lime-300 text-ink">Marked · {s.score}/{a.max_score}</span> : <span className="badge bg-tang-500 text-ink">To mark</span>}
                </span>
              </div>
              {s.attempt_path && a.ielts_kind === "lesson" && (
                <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-lime-100 p-3 text-sm">
                  <span className="font-semibold">Lesson score: {s.score ?? "–"}/{a.max_score} (from the exercises, provisional).</span>
                  {who && <Link href={`/teacher/students/${s.student_id}`} className="btn-soft">Progress &amp; notes</Link>}
                </div>
              )}
              {s.attempt_path && a.ielts_kind !== "lesson" && (
                <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-lime-100 p-3 text-sm">
                  <span className="font-semibold">{a.ielts_kind === "reading" || a.ielts_kind === "listening" ? `Test band: ${s.score ?? "–"}/9 (marked by the site).` : `AI band: ${s.score ?? "–"}/9 (provisional).`}</span>
                  <Link href={s.attempt_path} className="btn-soft">Open the full feedback</Link>
                  {who && <Link href={`/teacher/students/${s.student_id}`} className="btn-soft">Progress &amp; notes</Link>}
                </div>
              )}
              {s.text_answer && (s.attempt_path && a.ielts_kind !== "lesson" ? (
                <details className="rounded-2xl bg-paper p-4"><summary className="cursor-pointer font-semibold">Show the answer</summary><div className="mt-3 leading-7 whitespace-pre-wrap">{s.text_answer}</div></details>
              ) : (
                <div className="rounded-2xl bg-paper p-4 leading-7 whitespace-pre-wrap">{s.text_answer}</div>
              ))}
              {s.file_path && signed.get(s.file_path) && (
                <a href={signed.get(s.file_path)} target="_blank" rel="noreferrer" className="btn-soft">📎 Open attached file</a>
              )}
              {s.audio_path && signed.get(s.audio_path) && <audio controls src={signed.get(s.audio_path)} className="w-full" />}
              <ActionForm action={gradeSubmission.bind(null, id, s.id)} className="grid gap-4 border-t border-line pt-4 sm:grid-cols-[8rem_1fr_auto] sm:items-start">
                <div>
                  <label className="label">Score / {a.max_score}</label>
                  <input className="input text-lg font-bold" name="score" type="number" step="0.5" min={0} max={a.max_score} defaultValue={s.score ?? ""} />
                </div>
                <FeedbackField defaultValue={s.feedback ?? ""} draft={aiFeedback.bind(null, s.id)} />
                <div className="space-y-2 sm:pt-7">
                  <button className="btn w-full">{s.graded_at ? "Update" : "Send marks"}</button>
                  <label className="flex items-center gap-2 text-xs font-semibold">
                    <input type="checkbox" name="email" className="h-4 w-4" /> Also email it
                  </label>
                </div>
              </ActionForm>
              {s.graded_at && (
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <ActionButton run={emailFeedback.bind(null, s.id)}>✉️ Email the feedback to the student</ActionButton>
                  {feedbackMailed.get(s.id) && <span className="text-xs text-mute">Emailed {fmtDate(feedbackMailed.get(s.id)!)}</span>}
                </div>
              )}
            </section>
          );
        })}
        {!subs?.length && <p className="card text-mute">Nothing has been handed in yet.</p>}

        {manage && <div className="flex justify-end">
          <ActionForm action={deleteAssignment.bind(null, cls.id, id)}>
            <ConfirmButton message="Delete this task and all handed-in work?">Delete task</ConfirmButton>
          </ActionForm>
        </div>}
      </main>
    </>
  );
}
