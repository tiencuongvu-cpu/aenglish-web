import Link from "next/link";
import { hourVi, timeVi, today, vnDate, type Lesson } from "@/lib/andsat/data";

/** Today's lessons first, then the rest of the week, and the registers still to take. */
export default function TodayLessons({ lessons, toMark, names }: { lessons: Lesson[]; toMark: Lesson[]; names: Map<string, string> }) {
  const now = lessons.filter((l) => vnDate(l.starts_at) === today()), later = lessons.filter((l) => vnDate(l.starts_at) !== today()).slice(0, 5);
  const row = (l: Lesson, t: string) => <li key={l.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5"><span><b className="inline-block first-letter:uppercase">{t}</b> {names.get(l.class_id)}{l.topic ? <span className="text-mute">, {l.topic}</span> : null}</span><Link href={`/andsat/buoi-hoc/${l.id}`} className="btn-soft">Mở buổi học</Link></li>;
  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <div className="card"><h2 className="font-display text-xl font-bold">Hôm nay</h2>{now.length ? <ul className="mt-2 divide-y divide-line">{now.map((l) => row(l, hourVi(l.starts_at)))}</ul> : <p className="mt-2">Không có buổi dạy.</p>}
        {toMark.length > 0 && <div className="mt-4 rounded-2xl bg-butter-100 p-4 text-sm"><b>Chưa điểm danh</b><ul>{toMark.slice(0, 5).map((l) => <li key={l.id}><Link href={`/andsat/teacher/classes/${l.class_id}/lich`} className="underline">{names.get(l.class_id)}, {timeVi(l.starts_at)}</Link></li>)}</ul></div>}</div>
      <div className="card"><h2 className="font-display text-xl font-bold">6 ngày tới</h2>{later.length ? <ul className="mt-2 divide-y divide-line">{later.map((l) => row(l, timeVi(l.starts_at)))}</ul> : <p className="mt-2">Chưa xếp buổi nào.</p>}</div>
    </section>
  );
}
