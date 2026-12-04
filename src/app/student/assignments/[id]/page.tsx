import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import SubmissionForm from "@/components/SubmissionForm";
import { requireRole } from "@/lib/auth";
import { fmtDate, SKILL_LABEL } from "@/lib/format";

export default async function StudentAssignment({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user, profile } = await requireRole("student");

  const { data: a } = await supabase.from("assignments").select("*").eq("id", id).single();
  if (!a) notFound();
  const { data: sub } = await supabase
    .from("submissions")
    .select("*")
    .eq("assignment_id", id)
    .eq("student_id", user.id)
    .maybeSingle();

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x max-w-3xl space-y-6 py-10">
        <div>
          <Link href="/student" className="text-sm text-brand-600 hover:text-brand-700">← Trang của tôi</Link>
          <h1 className="h1">{a.title}</h1>
          <p className="text-sm text-mute">
            {SKILL_LABEL[a.skill]} · Hạn {fmtDate(a.due_at)} · Điểm tối đa {a.max_score}
          </p>
        </div>
        {a.instructions && <div className="card whitespace-pre-wrap">{a.instructions}</div>}

        {sub?.graded_at && (
          <section className="card space-y-2 border-mint-500/40 bg-mint-100/50">
            <h2 className="h2">Kết quả</h2>
            {sub.score != null && (
              <p className="font-display text-3xl font-semibold text-[#0c8a63]">
                {sub.score}/{a.max_score}
              </p>
            )}
            {sub.feedback && <p className="whitespace-pre-wrap text-ink">{sub.feedback}</p>}
          </section>
        )}

        {sub?.graded_at ? (
          <p className="text-sm text-mute">Bài đã được chấm nên không sửa được nữa.</p>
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
