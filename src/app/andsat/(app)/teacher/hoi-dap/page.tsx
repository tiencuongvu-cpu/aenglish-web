import Link from "next/link";
import { commentMistake } from "@/app/andsat/actions";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import { questionLine } from "@/components/andsat/bits";
import VForm from "@/components/andsat/VForm";
import { askThreads, type Thread } from "@/lib/andsat/asks";
import { dayVi } from "@/lib/andsat/data";
import { Eng, skillName } from "@/lib/andsat/engine";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Học sinh hỏi" };

function Card({ t }: { t: Thread }) {
  const q = Eng.get(t.qid);
  return (
    <li className="card space-y-3">
      <p className="text-sm"><Link href={`/andsat/teacher/students/${t.student}`} className="font-bold hover:underline">{t.name}</Link> <span className="text-mute">{q ? skillName(q.skill) : ""}, {dayVi(t.last)}</span></p>
      <p lang="en" className="text-sm leading-6">{questionLine(t.qid)} <a href={`/andsat/index.html#cau-${t.qid}`} target="_blank" rel="noopener" className="font-bold text-brand-700 underline" lang="vi">Mở câu và lời chữa</a></p>
      {t.says.map((c) => <div key={c.id} className={`rounded-xl px-3 py-2 text-sm ${c.author_id === t.student ? "bg-paper-2" : "ml-6 bg-sky-100"}`}><b>{c.author_name}</b><p className="whitespace-pre-line">{c.body}</p></div>)}
      <VForm action={commentMistake.bind(null, t.student, t.qid)} label={t.open ? "Trả lời" : "Viết thêm"} busyLabel="Đang gửi…" className="space-y-3" button={t.open ? "btn" : "btn-soft"}><textarea name="body" required maxLength={2000} className="input min-h-20" aria-label={`Trả lời ${t.name}`} /></VForm>
    </li>
  );
}

export default async function Asks() {
  const { supabase, profile } = await requireAdsat("teacher");
  const all = await askThreads(supabase), open = all.filter((t) => t.open).reverse(), done = all.filter((t) => !t.open).slice(0, 20);
  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main className="container-x max-w-3xl space-y-8 py-8 sm:py-10">
        <div><h1 className="h1">Học sinh hỏi</h1><p className="mt-2">Câu trả lời hiện ngay dưới lời chữa của câu đó trên máy học sinh. Ai hỏi trước đứng trước.</p></div>
        {open.length ? <ul className="space-y-4">{open.map((t) => <Card key={t.student + t.qid} t={t} />)}</ul> : <p className="card">Không có câu hỏi nào đang chờ.</p>}
        {done.length > 0 && <section><h2 className="h2">Đã trả lời</h2><ul className="mt-4 space-y-4">{done.map((t) => <Card key={t.student + t.qid} t={t} />)}</ul></section>}
      </main>
    </>
  );
}
