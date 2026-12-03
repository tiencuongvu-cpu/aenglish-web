import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import ConfirmButton from "@/components/ConfirmButton";
import { requireRole } from "@/lib/auth";
import { fmtDate, SKILL_LABEL } from "@/lib/format";
import { deleteAssignment, gradeSubmission } from "../../actions";

export default async function AssignmentGrading({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireRole("teacher");

  const { data: a } = await supabase
    .from("assignments")
    .select("*, classes(id, name)")
    .eq("id", id)
    .single();
  if (!a) notFound();
  const cls = a.classes as unknown as { id: string; name: string };

  const [{ data: subs }, { data: members }] = await Promise.all([
    supabase
      .from("submissions")
      .select("*, profiles(full_name, username)")
      .eq("assignment_id", id)
      .order("submitted_at"),
    supabase.from("class_members").select("student_id, profiles(full_name)").eq("class_id", cls.id),
  ]);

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

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-10">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Link href={`/teacher/classes/${cls.id}`} className="text-sm text-brand-600 hover:text-brand-700">← {cls.name}</Link>
            <h1 className="h1">{a.title}</h1>
            <p className="text-sm text-mute">
              {SKILL_LABEL[a.skill]} · Hạn {fmtDate(a.due_at)} · Điểm tối đa {a.max_score}
            </p>
            {a.instructions && <p className="mt-2 whitespace-pre-wrap text-ink">{a.instructions}</p>}
          </div>
          <form action={deleteAssignment.bind(null, cls.id, id)}>
            <ConfirmButton message="Xóa bài tập này và mọi bài nộp?">Xóa bài tập</ConfirmButton>
          </form>
        </div>

        {missing.length > 0 && (
          <p className="card text-sm text-amber-800">
            Chưa nộp ({missing.length}): {missing.join(", ")}
          </p>
        )}

        {(subs ?? []).map((s) => {
          const who = s.profiles as unknown as { full_name: string; username: string } | null;
          const late = a.due_at && new Date(s.submitted_at) > new Date(a.due_at);
          return (
            <section key={s.id} className="card space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="h2">{who?.full_name || who?.username}</h2>
                <span className="text-sm text-mute">
                  Nộp {fmtDate(s.submitted_at)} {late && <span className="badge bg-amber-100 text-amber-800">Trễ hạn</span>}
                  {s.graded_at && <span className="badge ml-1 bg-green-100 text-green-800">Đã chấm</span>}
                </span>
              </div>
              {s.text_answer && (
                <div className="whitespace-pre-wrap rounded-lg bg-paper p-3 text-ink">{s.text_answer}</div>
              )}
              {s.file_path && signed.get(s.file_path) && (
                <a href={signed.get(s.file_path)} target="_blank" rel="noreferrer" className="text-brand-600 hover:text-brand-700">
                  Mở file đã nộp
                </a>
              )}
              {s.audio_path && signed.get(s.audio_path) && (
                <audio controls src={signed.get(s.audio_path)} className="w-full" />
              )}
              <form action={gradeSubmission.bind(null, id, s.id)} className="grid gap-3 sm:grid-cols-5">
                <div>
                  <label className="label">Điểm / {a.max_score}</label>
                  <input className="input" name="score" type="number" step="0.5" min={0} max={a.max_score} defaultValue={s.score ?? ""} />
                </div>
                <div className="sm:col-span-3">
                  <label className="label">Nhận xét</label>
                  <textarea className="input h-24" name="feedback" defaultValue={s.feedback ?? ""} />
                </div>
                <div className="flex items-end">
                  <button className="btn w-full">{s.graded_at ? "Cập nhật" : "Trả bài"}</button>
                </div>
              </form>
            </section>
          );
        })}
        {!subs?.length && <p className="text-mute">Chưa có bài nộp nào.</p>}
      </main>
    </>
  );
}
