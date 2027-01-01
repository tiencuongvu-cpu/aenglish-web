import Link from "next/link";
import { notFound } from "next/navigation";
import { gradeDsat } from "@/app/andsat/actions";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import Files from "@/components/andsat/Files";
import VForm from "@/components/andsat/VForm";
import { membersOf, timeVi } from "@/lib/andsat/data";
import { fileLinks, filesOf, OWN } from "@/lib/andsat/hand-in";
import { requireAdsat } from "@/lib/andsat/site";
import { classRole } from "@/lib/class-access";

export const metadata = { title: "Chấm bài" };
type Sub = { id: string; student_id: string; text_answer: string | null; file_path: string | null; score: number | null; feedback: string | null; graded_at: string | null; submitted_at: string };

export default async function Grade({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireAdsat("teacher");
  const { data: t } = await supabase.from("assignments").select("id, title, instructions, max_score, class_id, classes(name)").eq("id", id).eq("ielts_kind", "dsat").eq("ielts_item", OWN).maybeSingle();
  if (!t || !(await classRole(supabase, t.class_id as string))) notFound();
  const [{ data }, students] = await Promise.all([supabase.from("submissions").select("id, student_id, text_answer, file_path, score, feedback, graded_at, submitted_at").eq("assignment_id", id).order("submitted_at"), membersOf(supabase, [t.class_id as string])]);
  const subs = ((data ?? []) as Sub[]).sort((a, b) => Number(!!a.graded_at) - Number(!!b.graded_at)), names = new Map(students.map((s) => [s.id, s.full_name]));
  const links = await fileLinks(supabase, subs.flatMap((s) => filesOf(s.file_path)));
  const none = students.filter((s) => !subs.some((x) => x.student_id === s.id));
  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main className="container-x max-w-4xl space-y-8 py-8 sm:py-10">
        <div><Link href={`/andsat/teacher/classes/${t.class_id}`} className="text-sm font-bold text-brand-700 underline">{(t.classes as unknown as { name: string } | null)?.name ?? "Lớp"}</Link><h1 className="h1 mt-2">{t.title}</h1>{t.instructions && <p className="mt-3 leading-7 whitespace-pre-line">{t.instructions}</p>}</div>
        {subs.length ? <ul className="space-y-5">{subs.map((s) => (
          <li key={s.id} data-bai-nop className={`card space-y-4 ${s.graded_at ? "" : "border-ink"}`}>
            <p className="flex flex-wrap items-center gap-2"><Link href={`/andsat/teacher/students/${s.student_id}`} className="font-display text-xl font-bold underline">{names.get(s.student_id) ?? "Học sinh"}</Link><span className={`chip ${s.graded_at ? "bg-lime-100" : "bg-butter-100"}`}>{s.graded_at ? "Đã chấm" : "Chờ chấm"}</span><span className="text-sm text-mute">nộp {timeVi(s.submitted_at)}</span></p>
            {s.text_answer && <p className="rounded-2xl bg-paper p-4 leading-7 whitespace-pre-wrap">{s.text_answer}</p>}
            <Files list={filesOf(s.file_path).flatMap((p) => links.get(p) ?? [])} />
            <VForm action={gradeDsat.bind(null, s.id)} label={s.graded_at ? "Lưu lại" : "Chấm xong"} reset={false} className="grid gap-4 border-t border-line pt-4 sm:grid-cols-[120px_1fr]">
              <label><span className="label">Điểm trên {t.max_score}</span><input name="score" inputMode="decimal" className="input" defaultValue={s.score ?? ""} /></label>
              <label><span className="label">Nhận xét, chữa bài</span><textarea name="feedback" className="input min-h-28" maxLength={5000} defaultValue={s.feedback ?? ""} /></label>
            </VForm>
          </li>))}</ul> : <p className="card">Chưa em nào nộp bài này.</p>}
        {none.length > 0 && subs.length > 0 && <p><b>Chưa nộp:</b> {none.map((s) => s.full_name).join(", ")}</p>}
      </main>
    </>
  );
}
