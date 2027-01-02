"use client";

import { useMemo, useState } from "react";
import type { VState } from "@/app/andsat/actions";
import { addDay, change, clash, DAYS, dm, dow, holidays, isDay, isTime, lessonList, offOn, type Break, type Have, type Slot } from "@/lib/andsat/timetable";
import { useFormAction } from "@/lib/use-action";

type Busy = { at: number; min: number; name: string };

/** First day + days of the week + time = every lesson of the course. The list on the right is exactly what Save writes. */
export default function TimetableForm({ action, titles, have, busy, now, first }: { action: (p: VState, f: FormData) => Promise<VState>; titles: string[][]; have: Have[]; busy: Busy[]; now: number; first: { start: string; slots: Slot[]; minutes: number; place: string } }) {
  const [state, submit, sending] = useFormAction<VState>(action, undefined, { reset: false });
  const [start, setStart] = useState(first.start), [slots, setSlots] = useState<Slot[]>(first.slots), [minutes, setMinutes] = useState(first.minutes), [off, setOff] = useState(true), [extra, setExtra] = useState(false), [from, setFrom] = useState(""), [to, setTo] = useState("");
  const time = slots[0]?.time ?? "19:00";
  const flip = (day: number) => setSlots(slots.some((s) => s.day === day) ? slots.filter((s) => s.day !== day) : [...slots, { day, time }].sort((a, b) => a.day - b.day));
  const at = (day: number, t: string) => setSlots(slots.map((s) => (s.day === day ? { ...s, time: t } : s)));
  const more = extra && slots.length > 2 ? slots.length : 2;
  const plan = useMemo(() => {
    if (!isDay(start) || !slots.length || slots.some((s) => !isTime(s.time))) return null;
    const breaks: Break[] = [...(off ? holidays(start, addDay(start, 800)) : []), ...(isDay(from) ? [{ from, to: isDay(to) ? to : from, name: "Lớp nghỉ" }] : [])];
    const c = change(have, lessonList(titles, more), start, slots, breaks, now), last = c.placed.at(-1)?.date ?? start;
    // Days on which the class would have met.
    const skipped = breaks.filter((b) => b.from <= last && b.to >= start && Array.from({ length: 200 }, (_, i) => addDay(b.from, i)).some((d) => d <= b.to && d >= start && slots.some((s) => s.day === dow(d)) && offOn(d, [b])));
    const both = c.placed.flatMap((p) => { const b = busy.find((x) => clash({ at: Date.parse(p.iso), min: minutes || 90 }, x)); return b ? [{ p, name: b.name }] : []; });
    return { ...c, last, skipped, both };
  }, [start, slots, off, from, to, more, minutes, titles, have, busy, now]);
  const weeks = plan ? [...new Set(plan.placed.map((p) => p.week))] : [];
  return (
    <form onSubmit={submit} className="grid items-start gap-5 lg:grid-cols-2">
      <div className="card space-y-5">
        <label className="block"><span className="label">Khóa bắt đầu từ ngày</span><input type="date" name="start" className="input max-w-56" value={start} onChange={(e) => setStart(e.target.value)} required /></label>
        <fieldset>
          <legend className="label">Học vào các ngày</legend>
          <div className="flex flex-wrap gap-1.5">{DAYS.map((d, i) => { const on = slots.some((s) => s.day === i); return <label key={d} className={`cursor-pointer rounded-full border-2 px-3.5 py-2 text-sm font-bold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-600 ${on ? "border-ink bg-ink text-white" : "border-line"}`}><input type="checkbox" name={`day${i}`} className="sr-only" checked={on} onChange={() => flip(i)} />{d}</label>; })}</div>
          {slots.length > 0 && <div className="mt-3 flex flex-wrap gap-3">{slots.map((s) => <label key={s.day}><span className="block text-sm font-semibold">{DAYS[s.day]}, từ</span><input type="time" name={`time${s.day}`} className="input w-36" value={s.time} onChange={(e) => at(s.day, e.target.value)} required /></label>)}</div>}
        </fieldset>
        <div className="grid grid-cols-2 gap-4">
          <label><span className="label">Mỗi buổi (phút)</span><input type="number" name="minutes" min={15} max={300} className="input" value={minutes || ""} onChange={(e) => setMinutes(+e.target.value)} required /></label>
          <label><span className="label">Phòng hoặc link riêng</span><input name="place" className="input" maxLength={300} defaultValue={first.place} placeholder="Để trống nếu dùng link lớp" /></label>
        </div>
        {slots.length > 2 && <label className="flex gap-2.5 text-sm"><input type="checkbox" name="extra" className="mt-1 size-4" checked={extra} onChange={(e) => setExtra(e.target.checked)} /><span><b>Từ buổi thứ ba trong tuần: chữa bài tập và luyện đề</b><br /><span className="text-mute">Không chọn thì học tiếp bài mới, khóa xong sớm hơn.</span></span></label>}
        <label className="flex gap-2.5 text-sm"><input type="checkbox" name="holidays" className="mt-1 size-4" checked={off} onChange={(e) => setOff(e.target.checked)} /><span><b>Nghỉ các ngày lễ và Tết</b><br /><span className="text-mute">Buổi trùng ngày lễ tự chuyển sang buổi kế tiếp.</span></span></label>
        <details><summary className="cursor-pointer text-sm font-bold">Lớp nghỉ thêm một đợt</summary><div className="mt-3 flex flex-wrap gap-3"><label><span className="label">Từ ngày</span><input type="date" name="off_from" className="input" value={from} onChange={(e) => setFrom(e.target.value)} /></label><label><span className="label">Đến hết ngày</span><input type="date" name="off_to" className="input" value={to} min={from} onChange={(e) => setTo(e.target.value)} /></label></div></details>
        <label className="flex gap-2.5 text-sm"><input type="checkbox" name="homework" className="mt-1 size-4" defaultChecked /><span><b>Giao luôn bài về nhà của cả khóa</b><br /><span className="text-mute">Mỗi bài có hạn nộp theo lịch. Dời lịch thì hạn nộp dời theo.</span></span></label>
        <div><button className="btn" disabled={sending || !plan?.placed.length}>{sending ? "Đang xếp lịch…" : "Lưu lịch cả khóa"}</button>
          <p role="status" className="text-sm font-semibold">{state?.ok && <span className="mt-2 block text-lime-700">{state.ok}</span>}{state?.error && <span className="mt-2 block text-rose-500">{state.error}</span>}</p></div>
      </div>
      <section className="card lg:max-h-[46rem] lg:overflow-y-auto" aria-label="Xem trước lịch">
        {!plan?.placed.length ? <p>{plan && plan.held ? "Các buổi của khóa đã dạy xong." : "Chọn ngày bắt đầu và ít nhất một ngày học trong tuần để xem trước lịch."}</p> : <>
          <p className="text-lg font-bold">{plan.placed.length} buổi, từ {dm(plan.placed[0].date)} đến {dm(plan.last)}/{plan.last.slice(0, 4)}</p>
          {plan.held > 0 && <p className="mt-1 text-sm text-mute">{plan.held} buổi đã dạy giữ nguyên.</p>}
          {plan.kept > 0 && <p className="mt-1 text-sm text-mute">{plan.kept} buổi thầy cô thêm riêng hoặc đã có tài liệu cũng giữ nguyên.</p>}
          {plan.skipped.length > 0 && <p className="mt-1 text-sm text-mute">Nghỉ: {plan.skipped.map((b) => `${b.name} (${dm(b.from)}${b.to > b.from ? ` đến ${dm(b.to)}` : ""})`).join(", ")}.</p>}
          {plan.both.length > 0 && <div className="mt-3 rounded-xl bg-butter-100 px-3.5 py-2.5 text-sm"><b>Trùng giờ với lớp khác:</b> {plan.both.slice(0, 4).map((x) => `${dm(x.p.date)} (${x.name})`).join(", ")}{plan.both.length > 4 ? ` và ${plan.both.length - 4} buổi nữa` : ""}. Vẫn lưu được.</div>}
          <ol className="mt-4 divide-y divide-line">{weeks.map((w) => <li key={w} className="grid grid-cols-[4.5rem_1fr] gap-3 py-2.5 text-sm"><b>Tuần {w}</b><ul className="space-y-1">{plan.placed.filter((p) => p.week === w).map((p) => <li key={p.n} className="flex flex-wrap gap-x-2"><span className="font-semibold whitespace-nowrap">{DAYS[dow(p.date)]} {dm(p.date)}, {p.time}</span><span className="text-mute">{p.title}</span></li>)}</ul></li>)}</ol>
        </>}
      </section>
    </form>
  );
}
