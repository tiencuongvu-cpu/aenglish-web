import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import AppHeader from "@/components/AppHeader";
import { confirmAiMark } from "@/app/teacher/practice-actions";
import { requireRole } from "@/lib/auth";
import { relTime } from "@/lib/format";
import { loadCustomIelts } from "@/lib/ielts-custom";
import { setTitle } from "@/lib/speaking";
import { getPrompt } from "@/lib/writing";
import { loadReviewQueue } from "@/lib/review-queue";

export const metadata = { title: "AI marks to check" };

export default async function ReviewQueue() {
  const { supabase, profile, user } = await requireRole("teacher");
  const [items] = await Promise.all([loadReviewQueue(supabase, user.id), loadCustomIelts()]);
  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-8 sm:py-10">
        <div>
          <Link href={profile.role === "admin" ? "/admin" : "/teacher"} className="text-sm font-bold text-brand-600 hover:underline">← {profile.role === "admin" ? "Admin" : "My classes"}</Link>
          <p className="eyebrow mt-3">Marking</p>
          <h1 className="h1 mt-2">AI marks to check</h1>
          <p className="mt-2 max-w-2xl text-mute">Two AI examiners mark every Writing and Speaking answer, and a third when the first two disagree by a band or more. When they still disagree a lot, the answer comes here. Open it and write your own feedback, or keep the mark if it looks right. Either way it leaves this list, and the student sees your note.</p>
        </div>
        <ul className="space-y-3">
          {items.map((x) => (
            <li key={`${x.kind}-${x.id}`} className="card flex flex-wrap items-center justify-between gap-3" data-review-item={x.kind}>
              <div className="min-w-0">
                <p className="font-bold">{x.student} <span className="font-normal text-mute">· {relTime(x.created_at)}</span></p>
                <p className="text-sm">{x.kind === "writing" ? `Writing Task ${getPrompt(x.item)?.task ?? ""}: ${getPrompt(x.item)?.title ?? x.item}` : `Speaking: ${setTitle(x.item)}`}</p>
                <p className="mt-1 text-sm text-mute">
                  Shown to the student: <b className="text-ink">Band {x.overall ?? "–"}</b>
                  {x.marks.length > 1 && <> · examiner 1 gave {x.marks[0]}, examiner 2 gave {x.marks[1]}</>}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/${x.kind}/attempts/${x.id}#teacher-feedback`} className="btn btn-accent">Open and give feedback</Link>
                <ActionForm action={confirmAiMark.bind(null, x.kind, x.id)}><button className="btn-soft">Keep the mark</button></ActionForm>
              </div>
            </li>
          ))}
          {!items.length && <li className="card text-center text-mute">Nothing to check. Every AI mark of your students has the AI examiners in agreement, or you have already looked at it.</li>}
        </ul>
      </main>
    </>
  );
}
