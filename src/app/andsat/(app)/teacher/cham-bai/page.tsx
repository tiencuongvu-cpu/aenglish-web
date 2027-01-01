import Link from "next/link";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import { dsatClasses, myClasses } from "@/lib/andsat/data";
import { toGrade } from "@/lib/andsat/hand-in";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Bài chờ chấm" };

export default async function Queue() {
  const { supabase, user, profile } = await requireAdsat("teacher");
  const list = profile.role === "admin" ? await dsatClasses(supabase) : (await myClasses(supabase, user.id)).list;
  const wait = await toGrade(supabase, list.map((c) => c.id));
  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main className="container-x max-w-3xl space-y-8 py-8 sm:py-10">
        <div><h1 className="h1">Bài chờ chấm</h1><p className="mt-2">Trắc nghiệm và đề thi thì máy đã chấm và chữa từng câu. Ở đây là bài tự luận thầy cô tự ra.</p></div>
        {wait.length ? <ul className="card divide-y divide-line">{wait.map((t) => <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><span><b>{t.title}</b><span className="block text-sm text-mute">{list.find((c) => c.id === t.class_id)?.name}</span></span><Link href={`/andsat/teacher/cham-bai/${t.id}`} className="btn-soft">Chấm {t.n} bài</Link></li>)}</ul> : <p className="card">Không còn bài nào chờ chấm.</p>}
      </main>
    </>
  );
}
