import Link from "next/link";
import { hourVi, timeVi, today, vnDate, type Lesson } from "@/lib/andsat/data";

/** Today's lessons first, then the rest of the week, and the registers still to take. */
export default function TodayLessons({ lessons, toMark, names }: { lessons: Lesson[]; toMark: Lesson[]; names: Map<string, string> }) {
  const now = lessons.filter((l) => vnDate(l.starts_at) === today()), later = lessons.filter((l) => vnDate(l.starts_at) !== today()).slice(0, 5);
  const row = (l: Lesson, t: string) => <li key={l.id}><span><b className="inline-block first-letter:uppercase">{t}</b> {names.get(l.class_id)}{l.topic ? <span className="text-mute">, {l.topic}</span> : null}</span><Link href={`/andsat/buoi-hoc/${l.id}`} className="btn-soft shrink-0">Mở buổi học</Link></li>;
  return (
    <>
      <section className="dcd"><h2>Hôm nay</h2>{now.length ? <ul className="dls">{now.map((l) => row(l, hourVi(l.starts_at)))}</ul> : <p>Không có buổi dạy.</p>}
        {toMark.length > 0 && <div className="mt-3 rounded-xl bg-butter-100 px-3.5 py-2.5 text-sm"><b>Chưa điểm danh</b><ul>{toMark.slice(0, 5).map((l) => <li key={l.id}><Link href={`/andsat/teacher/classes/${l.class_id}/lich`} className="underline">{names.get(l.class_id)}, {timeVi(l.starts_at)}</Link></li>)}</ul></div>}</section>
      <section className="dcd"><h2>6 ngày tới</h2>{later.length ? <ul className="dls">{later.map((l) => row(l, timeVi(l.starts_at)))}</ul> : <p>Chưa xếp buổi nào.</p>}</section>
    </>
  );
}
