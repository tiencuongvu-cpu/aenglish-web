import Link from "next/link";
import { dayStart, hourVi, lessonsOf, plusDays, today, vnDate, type DsatClass } from "@/lib/andsat/data";
import type { createClient } from "@/lib/supabase/server";

const DAYS = ["Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy", "Chủ nhật"];
const dm = (d: string) => `${Number(d.slice(8))}/${Number(d.slice(5, 7))}`;

/** One week of lessons, a column for each day (a list on a phone). */
export default async function WeekCalendar({ supabase, classes, week, teachers }: { supabase: Awaited<ReturnType<typeof createClient>>; classes: DsatClass[]; week?: string; teachers?: Map<string, string> }) {
  const base = /^\d{4}-\d{2}-\d{2}$/.test(week ?? "") && !Number.isNaN(Date.parse(week!)) ? week! : today();
  const mon = plusDays(base, -((new Date(`${base}T00:00:00Z`).getUTCDay() + 6) % 7));
  const list = await lessonsOf(supabase, classes.map((c) => c.id), dayStart(mon), dayStart(plusDays(mon, 7)));
  const by = new Map(classes.map((c) => [c.id, c]));
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-bold">Tuần {dm(mon)} đến {dm(plusDays(mon, 6))}, {list.length} buổi</p>
        <nav className="flex gap-2" aria-label="Chọn tuần"><Link href={`?tuan=${plusDays(mon, -7)}`} className="btn-soft">Tuần trước</Link><Link href="?" className="btn-soft">Tuần này</Link><Link href={`?tuan=${plusDays(mon, 7)}`} className="btn-soft">Tuần sau</Link></nav>
      </div>
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line 2xl:grid-cols-7">
        {DAYS.map((d, i) => {
          const day = plusDays(mon, i), mine = list.filter((l) => vnDate(l.starts_at) === day), now = day === today();
          return (
            <li key={d} className={`p-3 2xl:min-h-56 ${now ? "bg-butter-100" : "bg-white"} ${mine.length ? "" : "max-2xl:py-2"}`}>
              <h2 className="text-sm font-bold">{d} <span className="font-semibold text-mute">{dm(day)}</span>{now && " (hôm nay)"}</h2>
              {mine.length > 0 && <ul className="mt-2 space-y-2">{mine.map((l) => { const c = by.get(l.class_id)!; return <li key={l.id}><Link href={`/andsat/buoi-hoc/${l.id}`} className={`block rounded-xl border-l-4 bg-white px-3 py-2 text-sm shadow-sm hover:underline ${c.course === "S16" ? "border-ink" : "border-butter-300"}`}><b>{hourVi(l.starts_at)}</b> {c.name}<span className="block text-mute">{l.topic || `${l.minutes} phút`}{teachers ? `. ${teachers.get(c.teacher_id ?? "") ?? ""}` : ""}</span></Link></li>; })}</ul>}
            </li>
          );
        })}
      </ol>
      {!list.length && <p>Tuần này chưa có buổi nào. Xếp lịch ở mục Lịch và điểm danh của từng lớp.</p>}
    </>
  );
}
