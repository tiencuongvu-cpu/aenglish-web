import Link from "next/link";
import { addLessons, removeLesson, saveRegister, saveRoom } from "@/app/andsat/ops";
import { clearTimetable, moveLesson, putOff, setTimetable } from "@/app/andsat/timetable-ops";
import Act from "@/components/andsat/Act";
import ClassFrame, { loadClass } from "@/components/andsat/ClassFrame";
import Register from "@/components/andsat/Register";
import TimetableForm from "@/components/andsat/TimetableForm";
import VForm from "@/components/andsat/VForm";
import { membersOf, myClasses, timeVi, today } from "@/lib/andsat/data";
import { addDay, dm, dow, keyIn, partsOf, slotsOf, slotsVi } from "@/lib/andsat/timetable";
import { courseKit } from "@/lib/andsat/weeks";

export const metadata = { title: "Lịch và điểm danh" };
type S = { id: string; starts_at: string; minutes: number; topic: string | null; place: string | null };
type M = { session_id: string; student_id: string; status: string; note: string | null; source: string | null };

export default async function Schedule({ params }: { params: Promise<{ id: string }> }) {
  const c = await loadClass((await params).id);
  const { supabase, cls, manage } = c;
  const [students, { data: rows }, { data: room }, mineToo, { data: wk }] = await Promise.all([
    membersOf(supabase, [cls.id]),
    supabase.from("class_sessions").select("id, starts_at, minutes, topic, place").eq("class_id", cls.id).order("starts_at"),
    supabase.from("class_rooms").select("meet_url").eq("class_id", cls.id).maybeSingle(),
    manage ? myClasses(supabase, cls.teacher_id ?? c.user.id) : null,
    supabase.from("assignments").select("title").eq("class_id", cls.id).eq("ielts_kind", "dsat").gte("due_at", new Date().toISOString()),
  ]);
  const list = (rows ?? []) as S[], works = (wk ?? []).filter((t) => /^Tuần \d+ ·/.test(t.title as string)).length;
  const sids = list.map((s) => s.id), none = Promise.resolve({ data: [] as never[] }), other = (mineToo?.list ?? []).filter((x) => x.id !== cls.id);
  const [{ data: att }, { data: nt }, { data: fl }, { data: far }] = await Promise.all([
    sids.length ? supabase.from("attendance").select("session_id, student_id, status, note, source").in("session_id", sids) : none,
    sids.length && manage ? supabase.from("lesson_notes").select("session_id").in("session_id", sids) : none,
    sids.length && manage ? supabase.from("session_files").select("session_id").in("session_id", sids) : none,
    other.length ? supabase.from("class_sessions").select("class_id, starts_at, minutes").in("class_id", other.map((x) => x.id)).gte("starts_at", new Date().toISOString()).limit(600) : none,
  ]);
  const marks = (att ?? []) as M[];
  const now = Date.now(), end = (s: S) => Date.parse(s.starts_at) + s.minutes * 60_000;
  const next = list.filter((s) => end(s) > now), past = list.filter((s) => end(s) <= now).reverse();
  const taken = (id: string) => marks.some((m) => m.session_id === id && m.source !== "join");
  const waiting = past.filter((s) => !taken(s.id));
  const url = (room?.meet_url as string | undefined) ?? "";
  const rate = students.map((s) => {
    const m = marks.filter((x) => x.student_id === s.id), n = (k: string) => m.filter((x) => x.status === k).length;
    return { s, n: m.length, came: n("present") + n("late"), late: n("late"), absent: n("absent"), excused: n("excused") };
  });
  // The whole course: what is planned, what is left, and the form filled in for the next change.
  const kit = courseKit(c.course, true), planned = list.filter((s) => keyIn(s.topic)), ahead = planned.filter((s) => end(s) > now), slots = slotsOf((ahead.length ? ahead : planned).map((s) => s.starts_at));
  const used = new Set([...marks, ...((nt ?? []) as { session_id: string }[]), ...((fl ?? []) as { session_id: string }[])].map((x) => x.session_id)), day = today();
  const form = manage && (
    <TimetableForm key={planned.length ? "again" : "new"} action={setTimetable.bind(null, cls.id)} titles={kit.map((w) => w.lessons.map((l) => l.title))} now={now}
      have={list.map((s) => ({ id: s.id, starts_at: s.starts_at, minutes: s.minutes, topic: s.topic, place: s.place, used: used.has(s.id) }))}
      busy={((far ?? []) as { class_id: string; starts_at: string; minutes: number }[]).map((x) => ({ at: Date.parse(x.starts_at), min: x.minutes, name: other.find((o) => o.id === x.class_id)?.name ?? "" }))}
      first={{ start: ahead.length ? partsOf(ahead[0].starts_at).date : addDay(day, 7 - dow(day)), slots, minutes: (ahead[0] ?? list[0])?.minutes ?? 90, place: "" }} />
  );
  const lessonOf = (s: S) => { const k = keyIn(s.topic)?.split("."); return k ? { w: kit[+k[0] - 1], l: kit[+k[0] - 1]?.lessons[+k[1] - 1], n: +k[1] } : null; };
  const teach = (s: S) => {
    const x = lessonOf(s);
    if (!x?.w) return null;
    return (
      <div className="mt-1 space-y-0.5 text-sm text-mute">
        {x.l && x.l.books.length > 0 && <p><b className="text-ink">Đọc sau buổi này:</b> {x.l.books.map((b, i) => <span key={b.name}>{i ? "; " : ""}{b.name} chương {b.chapters.map((ch, j) => <span key={ch.n}>{j ? ", " : ""}<a href={ch.href} title={ch.t} className="font-semibold text-brand-700 underline">{ch.n}</a></span>)}</span>)}</p>}
        {x.l && <p><b className="text-ink">Về nhà:</b> {x.w.work.filter((w) => (x.n === 1 ? w.step === "r" : w.step !== "r")).map((w) => w.label.replace(/^B/, "b").replace(/^K/, "k")).join(", ")}{x.w.voc.length ? `, từ vựng bài ${x.w.voc[0]} đến ${x.w.voc.at(-1)}` : ""}. <a href={x.w.open} className="font-semibold text-brand-700 underline">Xem cả tuần</a></p>}
      </div>
    );
  };
  const row = (s: S, open: boolean) => (
    <li key={s.id} className="py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><b className="first-letter:uppercase inline-block">{timeVi(s.starts_at)}</b><span className="text-mute">, {s.minutes} phút</span><p>{s.topic || "Chưa ghi nội dung"}{s.place ? <span className="text-mute"> · {s.place}</span> : null}</p>{end(s) > now && teach(s)}</div>
        <div className="flex flex-wrap gap-2"><Link href={`/andsat/buoi-hoc/${s.id}`} className="btn-soft">Bài giảng, tài liệu</Link>{taken(s.id) && <span className="badge self-center bg-lime-100">Đã điểm danh</span>}</div>
      </div>
      {students.length > 0 && Date.parse(s.starts_at) - 900_000 <= now && (
        <details className="mt-3 rounded-2xl bg-paper-2 px-4 py-3" open={open}>
          <summary className="cursor-pointer font-bold">{taken(s.id) ? "Sửa điểm danh" : "Điểm danh"}</summary>
          <Register students={students} marks={Object.fromEntries(marks.filter((m) => m.session_id === s.id).map((m) => [m.student_id, { status: m.status, note: m.note }]))} action={saveRegister.bind(null, cls.id, s.id)} />
        </details>
      )}
      {manage && (
        <details className="mt-2"><summary className="cursor-pointer text-sm font-semibold text-mute">{end(s) > now ? "Đổi ngày, sửa hoặc xóa buổi này" : "Sửa hoặc xóa buổi này"}</summary>
          <VForm action={moveLesson.bind(null, cls.id, s.id)} label="Lưu buổi này" className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3" reset={false}>
            <label><span className="label">Ngày</span><input type="date" name="date" className="input" defaultValue={partsOf(s.starts_at).date} key={partsOf(s.starts_at).date} required /></label>
            <label><span className="label">Giờ bắt đầu</span><input type="time" name="time" className="input" defaultValue={partsOf(s.starts_at).time} key={partsOf(s.starts_at).time} required /></label>
            <label><span className="label">Số phút</span><input type="number" name="minutes" min={15} max={300} className="input" defaultValue={s.minutes} required /></label>
            <label className="col-span-2"><span className="label">Nội dung</span><input name="topic" className="input" maxLength={200} defaultValue={s.topic ?? ""} /></label>
            <label className="max-sm:col-span-2"><span className="label">Phòng hoặc link riêng</span><input name="place" className="input" maxLength={300} defaultValue={s.place ?? ""} /></label>
          </VForm>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            {end(s) > now && <Act action={putOff.bind(null, cls.id, s.id)} label="Nghỉ buổi này, dời cả các buổi sau" ask="Nội dung buổi này chuyển sang buổi kế tiếp, các buổi sau lùi theo, không mất bài nào." yes="Dời lịch" tell />}
            <Act action={removeLesson.bind(null, cls.id, s.id)} label="Xóa hẳn buổi học" ask="Xóa cả điểm danh và tài liệu của buổi này?" yes="Xóa" className="text-sm font-semibold text-rose-500 underline" />
          </div>
        </details>
      )}
    </li>
  );
  return (
    <ClassFrame c={c} tab="lich">
      {waiting.length > 0 && students.length > 0 && <p className="rounded-2xl bg-butter-100 p-4"><b>{waiting.length} buổi chưa điểm danh.</b> Mọi em mặc định là có mặt, chỉ cần sửa em nào muộn hoặc vắng rồi lưu.</p>}
      {planned.length > 0 ? (
        <section className="card flex flex-wrap items-center justify-between gap-4">
          <div><h2 className="font-display text-2xl font-bold">{slotsVi(slots) || "Lịch của khóa"}</h2><p className="mt-1 text-mute">Đã dạy {planned.length - ahead.length}/{planned.length} buổi của khóa{ahead.length ? `, buổi cuối ngày ${dm(partsOf(ahead.at(-1)!.starts_at).date)}/${partsOf(ahead.at(-1)!.starts_at).date.slice(0, 4)}` : ""}.{works ? <> Còn <Link href={`/andsat/teacher/classes/${cls.id}#giao-bai`} className="font-semibold text-brand-700 underline">{works} bài về nhà</Link> đã giao, hạn nộp theo lịch.</> : null}</p></div>
          <p className="flex flex-wrap gap-2"><Link href="/andsat/teacher/calendar" className="btn-soft">Lịch cả tuần</Link><a href={`/andsat/lich.ics?lop=${cls.id}`} className="btn-soft">Thêm vào lịch điện thoại</a></p>
        </section>
      ) : manage && (
        <section>
          <h2 className="h2 text-2xl">Xếp lịch cả khóa một lần</h2>
          <p className="mt-2 mb-4 max-w-3xl text-mute">Chọn ngày bắt đầu và ngày học trong tuần. Cả {kit.length} tuần của khóa tự ra lịch, mỗi buổi có sẵn bài dạy, chương sách cần đọc và bài về nhà. Không muốn đặt lịch thì bỏ qua, lớp vẫn học được theo tuần.</p>
          {form}
        </section>
      )}
      {(next.length > 0 || planned.length > 0 || !manage) && <section>
        <h2 className="h2 text-2xl">Buổi sắp tới</h2>
        {next.length ? <ul className="card mt-4 divide-y divide-line py-1">{next.slice(0, 6).map((s) => row(s, Date.parse(s.starts_at) <= now))}</ul> : <p className="mt-3">Không còn buổi nào sắp tới.</p>}
        {next.length > 6 && <details className="mt-3"><summary className="cursor-pointer font-bold">Xem {next.length - 6} buổi sau đó</summary><ul className="card mt-3 divide-y divide-line py-1">{next.slice(6).map((s) => row(s, false))}</ul></details>}
      </section>}
      {manage && planned.length > 0 && (
        <details className="group">
          <summary className="cursor-pointer font-display text-2xl font-bold">Đổi lịch cả khóa</summary>
          <p className="mt-2 mb-4 max-w-3xl text-mute">Buổi đã dạy giữ nguyên. Các buổi còn lại chuyển sang ngày mới, kèm bài giảng và tài liệu đã chuẩn bị.</p>
          {form}
          {ahead.length > 0 && <p className="mt-4"><Act action={clearTimetable.bind(null, cls.id)} label="Bỏ lịch các buổi sắp tới" ask="Xóa các buổi chưa dạy khỏi lịch? Buổi đã có tài liệu và bài về nhà đã giao thì giữ lại." yes="Xóa lịch" tell className="text-sm font-semibold text-rose-500 underline" /></p>}
        </details>
      )}
      {manage && (
        <section className="grid items-start gap-5 lg:grid-cols-[3fr_2fr]">
          <details className="card">
            <summary className="cursor-pointer font-bold">Thêm một buổi riêng</summary>
            <p className="mt-2 text-sm text-mute">Buổi phụ đạo, học bù hay thi thử ngoài chương trình.</p>
            <VForm action={addLessons.bind(null, cls.id)} label="Thêm vào lịch" busyLabel="Đang thêm…" className="mt-4 grid grid-cols-2 gap-4" reset={false}>
              <label><span className="label">Ngày</span><input type="date" name="date" className="input" defaultValue={day} required /></label>
              <label><span className="label">Giờ bắt đầu</span><input type="time" name="time" className="input" defaultValue="19:00" required /></label>
              <label><span className="label">Số phút</span><input type="number" name="minutes" className="input" min={15} max={300} defaultValue={90} required /></label>
              <label><span className="label">Lặp lại</span><select name="weeks" className="input" defaultValue="1">{[1, 2, 4, 6, 8, 12, 16, 24].map((n) => <option key={n} value={n}>{n === 1 ? "Chỉ buổi này" : `${n} tuần`}</option>)}</select></label>
              <label className="col-span-2"><span className="label">Nội dung (không bắt buộc)</span><input name="topic" className="input" maxLength={200} placeholder="Ví dụ: Chữa mock test 5" /></label>
              <label className="col-span-2"><span className="label">Phòng học hoặc link riêng của buổi (không bắt buộc)</span><input name="place" className="input" maxLength={300} /></label>
            </VForm>
          </details>
          <div className="card">
            <h2 className="font-bold">Phòng học online</h2>
            <p className="my-3 text-sm">Dán một link dùng cho cả khóa. Nút vào lớp mở trước giờ học 15 phút, và em nào bấm vào thì tự được điểm danh.</p>
            <VForm action={saveRoom.bind(null, cls.id)} label="Lưu link" reset={false}><input name="url" type="url" className="input" aria-label="Link phòng học" placeholder="https://meet.google.com/…" defaultValue={url} key={url} /></VForm>
          </div>
        </section>
      )}
      {rate.some((r) => r.n) && (
        <section>
          <h2 className="h2 text-2xl">Chuyên cần</h2>
          <div className="card mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="text-mute">{["Học sinh", "Đi học", "Muộn", "Vắng", "Có phép"].map((x) => <th key={x} className="py-2 pr-4 font-semibold">{x}</th>)}</tr></thead>
            <tbody className="divide-y divide-line">{rate.map((r) => <tr key={r.s.id}><td className="py-2.5 pr-4 font-bold whitespace-nowrap">{r.s.full_name}</td><td className="py-2.5 pr-4 whitespace-nowrap">{r.came}/{r.n} buổi</td><td className="py-2.5 pr-4">{r.late}</td><td className={`py-2.5 pr-4 ${r.absent > 1 ? "font-bold text-rose-500" : ""}`}>{r.absent}</td><td className="py-2.5 pr-4">{r.excused}</td></tr>)}</tbody></table></div>
        </section>
      )}
      {past.length > 0 && <section><h2 className="h2 text-2xl">Buổi đã học</h2><ul className="card mt-4 divide-y divide-line py-1">{past.slice(0, 40).map((s) => row(s, false))}</ul></section>}
    </ClassFrame>
  );
}
