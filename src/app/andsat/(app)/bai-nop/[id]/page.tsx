import Link from "next/link";
import { notFound } from "next/navigation";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import Files from "@/components/andsat/Files";
import HandIn from "@/components/andsat/HandIn";
import { timeVi } from "@/lib/andsat/data";
import { fileLinks, filesOf, OWN } from "@/lib/andsat/hand-in";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Nộp bài" };

export default async function HandInPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user, profile } = await requireAdsat("student");
  const { data: t } = await supabase.from("assignments").select("id, title, instructions, due_at, max_score, class_id, classes(name)").eq("id", id).eq("ielts_kind", "dsat").eq("ielts_item", OWN).maybeSingle();
  if (!t) notFound();
  const { data: s } = await supabase.from("submissions").select("text_answer, file_path, score, feedback, graded_at, submitted_at").eq("assignment_id", id).eq("student_id", user.id).maybeSingle();
  const paths = filesOf(s?.file_path as string | null), links = [...(await fileLinks(supabase, paths)).values()];
  return (
    <>
      <AdsatHeader name={profile.full_name} role="student" />
      <main className="container-x max-w-3xl space-y-8 py-8 sm:py-10">
        <div><Link href={`/andsat/lop/${t.class_id}`} className="text-sm font-bold text-brand-700 underline">{(t.classes as unknown as { name: string } | null)?.name ?? "Lớp của tôi"}</Link><h1 className="h1 mt-2">{t.title}</h1><p className="mt-2 text-mute">{t.due_at ? `Hạn ${timeVi(t.due_at as string)}` : "Không có hạn"}</p></div>
        {t.instructions && <p className="leading-7 whitespace-pre-line">{t.instructions}</p>}
        {s?.graded_at && <section className="card-pop"><h2 className="font-display text-2xl font-bold">Thầy cô chấm: {s.score === null ? "đã xem" : `${s.score}/${t.max_score}`}</h2>{s.feedback && <p className="mt-3 leading-7 whitespace-pre-line">{s.feedback}</p>}</section>}
        {s?.graded_at
          ? <section className="space-y-4"><h2 className="h2 text-2xl">Bài đã nộp</h2>{s.text_answer && <p className="card leading-7 whitespace-pre-wrap">{s.text_answer}</p>}<Files list={links} /></section>
          : <section className="space-y-4">{s && <p className="rounded-2xl bg-lime-100 p-4">Đã nộp {timeVi(s.submitted_at as string)}, đang chờ thầy cô chấm. Trước khi được chấm, bạn vẫn sửa và nộp lại được.</p>}<Files list={links} /><HandIn taskId={id} userId={user.id} text={(s?.text_answer as string | null) ?? ""} files={paths.length} /></section>}
      </main>
    </>
  );
}
