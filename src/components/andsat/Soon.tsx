import Link from "next/link";
import type { PlanDay } from "@/lib/andsat/day-plan";
import { lessonState, type LessonTime } from "@/lib/online-class";
import { addDay, partsOf } from "@/lib/andsat/timetable";

/** Above a student's desk: today's or tomorrow's lesson, and what today's study is. Nothing when neither is there. */
export default function Soon({ next, today, day, open }: { next?: LessonTime & { id: string; topic: string | null }; today: string; day?: PlanDay; open: number }) {
  const at = next ? partsOf(next.starts_at) : null, near = !!at && at.date <= addDay(today, 1), live = !!next && lessonState(next) === "open";
  const left = (day?.items ?? []).filter((x) => !x.done && !x.more), min = left.reduce((a, x) => a + x.min, 0);
  if (!near && !left.length) return null;
  return (
    <section aria-label="Nhắc lịch" className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-2xl border-2 border-ink px-4 py-3 ${live ? "bg-lime-100" : "bg-butter-100"}`}>
      <div className="min-w-0 flex-1 basis-72 text-[15px]">
        {near && <p><b>{live ? "Lớp đang mở" : `${at!.date === today ? "Hôm nay" : "Ngày mai"} có buổi học lúc ${at!.time}`}</b>{next!.topic ? `. ${next!.topic}` : ""}{open && !live ? <span className="text-mute">. Còn {open} bài phải nộp trước giờ học</span> : null}</p>}
        {left.length > 0 && <p className={near ? "mt-0.5 text-sm" : ""}><b>Tự học hôm nay, khoảng {min} phút:</b> {left.slice(0, 2).map((x, i) => <span key={x.t}>{i ? "; " : ""}<a href={x.href} className="underline">{x.t}</a></span>)}{left.length > 2 ? ` và ${left.length - 2} việc nữa` : ""}</p>}
      </div>
      <p className="flex gap-2">{left.length > 0 && <a href="#lich" className="btn-soft">Xem cả ngày</a>}{near && <Link href={`/andsat/buoi-hoc/${next!.id}`} className={live ? "btn btn-accent" : "btn-soft"}>{live ? "Vào buổi học" : "Trang buổi học"}</Link>}</p>
    </section>
  );
}
