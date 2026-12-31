import Link from "next/link";
import { addLessons, editLesson, removeLesson, saveRegister, saveRoom } from "@/app/andsat/ops";
import Act from "@/components/andsat/Act";
import ClassFrame, { loadClass } from "@/components/andsat/ClassFrame";
import Register from "@/components/andsat/Register";
import VForm from "@/components/andsat/VForm";
import { membersOf, timeVi, today } from "@/lib/andsat/data";

export const metadata = { title: "Lịch và điểm danh" };
type S = { id: string; starts_at: string; minutes: number; topic: string | null; place: string | null };
type M = { session_id: string; student_id: string; status: string; note: string | null; source: string | null };

export default async function Schedule({ params }: { params: Promise<{ id: string }> }) {
  const c = await loadClass((await params).id);
  const { supabase, cls, manage } = c;
  const [students, { data: rows }, { data: room }] = await Promise.all([
    membersOf(supabase, [cls.id]),
    supabase.from("class_sessions").select("id, starts_at, minutes, topic, place").eq("class_id", cls.id).order("starts_at"),
    supabase.from("class_rooms").select("meet_url").eq("class_id", cls.id).maybeSingle(),
  ]);
  const list = (rows ?? []) as S[];
  const { data: att } = list.length ? await supabase.from("attendance").select("session_id, student_id, status, note, source").in("session_id", list.map((s) => s.id)) : { data: [] };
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
  const row = (s: S, open: boolean) => (
    <li key={s.id} className="py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><b className="first-letter:uppercase inline-block">{timeVi(s.starts_at)}</b><span className="text-mute">, {s.minutes} phút</span><p>{s.topic || "Chưa ghi nội dung"}{s.place ? <span className="text-mute"> · {s.place}</span> : null}</p></div>
        <div className="flex flex-wrap gap-2"><Link href={`/andsat/buoi-hoc/${s.id}`} className="btn-soft">Bài giảng, tài liệu</Link>{taken(s.id) && <span className="badge self-center bg-lime-100">Đã điểm danh</span>}</div>
      </div>
      {students.length > 0 && Date.parse(s.starts_at) - 900_000 <= now && (
        <details className="mt-3 rounded-2xl bg-paper-2 px-4 py-3" open={open}>
          <summary className="cursor-pointer font-bold">{taken(s.id) ? "Sửa điểm danh" : "Điểm danh"}</summary>
          <Register students={students} marks={Object.fromEntries(marks.filter((m) => m.session_id === s.id).map((m) => [m.student_id, { status: m.status, note: m.note }]))} action={saveRegister.bind(null, cls.id, s.id)} />
        </details>
      )}
      {manage && (
        <details className="mt-2"><summary className="cursor-pointer text-sm font-semibold text-mute">Sửa hoặc xóa buổi này</summary>
          <VForm action={editLesson.bind(null, cls.id, s.id)} label="Lưu" className="mt-3 grid gap-3 sm:grid-cols-2" reset={false}>
            <label><span className="label">Nội dung</span><input name="topic" className="input" maxLength={200} defaultValue={s.topic ?? ""} /></label>
            <label><span className="label">Phòng hoặc link riêng</span><input name="place" className="input" maxLength={300} defaultValue={s.place ?? ""} /></label>
          </VForm>
          <p className="mt-2"><Act action={removeLesson.bind(null, cls.id, s.id)} label="Xóa buổi học" ask="Xóa cả điểm danh và tài liệu của buổi này?" yes="Xóa" className="text-sm font-semibold text-rose-500 underline" /></p>
        </details>
      )}
    </li>
  );
  return (
    <ClassFrame c={c} tab="lich">
      {waiting.length > 0 && students.length > 0 && <p className="rounded-2xl bg-butter-100 p-4"><b>{waiting.length} buổi chưa điểm danh.</b> Mọi em mặc định là có mặt, chỉ cần sửa em nào muộn hoặc vắng rồi lưu.</p>}
      <section>
        <h2 className="h2 text-2xl">Buổi sắp tới</h2>
        {next.length ? <ul className="card mt-4 divide-y divide-line py-1">{next.slice(0, 12).map((s) => row(s, Date.parse(s.starts_at) <= now))}</ul> : <p className="mt-3">Chưa có buổi nào.{manage ? " Thêm lịch ở ngay bên dưới, có thể lặp lại mỗi tuần." : ""}</p>}
        {next.length > 12 && <p className="mt-3 text-sm text-mute">Còn {next.length - 12} buổi nữa sau các buổi này.</p>}
      </section>
      {manage && (
        <section className="grid gap-8 lg:grid-cols-[3fr_2fr]">
          <div>
            <h2 className="h2 text-2xl">Thêm buổi học</h2>
            <VForm action={addLessons.bind(null, cls.id)} label="Thêm vào lịch" busyLabel="Đang thêm…" className="card mt-4 grid grid-cols-2 gap-4" reset={false}>
              <label><span className="label">Ngày</span><input type="date" name="date" className="input" defaultValue={today()} required /></label>
              <label><span className="label">Giờ bắt đầu</span><input type="time" name="time" className="input" defaultValue="19:00" required /></label>
              <label><span className="label">Số phút</span><input type="number" name="minutes" className="input" min={15} max={300} defaultValue={90} required /></label>
              <label><span className="label">Lặp lại</span><select name="weeks" className="input" defaultValue="1">{[1, 2, 4, 6, 8, 12, 16, 24].map((n) => <option key={n} value={n}>{n === 1 ? "Chỉ buổi này" : `${n} tuần`}</option>)}</select></label>
              <label className="col-span-2"><span className="label">Nội dung (không bắt buộc)</span><input name="topic" className="input" maxLength={200} placeholder="Ví dụ: Boundaries và Linear equations" /></label>
              <label className="col-span-2"><span className="label">Phòng học hoặc link riêng của buổi (không bắt buộc)</span><input name="place" className="input" maxLength={300} /></label>
            </VForm>
          </div>
          <div>
            <h2 className="h2 text-2xl">Phòng học online</h2>
            <div className="card mt-4">
              <p className="mb-4 text-sm">Dán một link dùng cho cả khóa. Nút vào lớp mở trước giờ học 15 phút, và em nào bấm vào thì tự được điểm danh.</p>
              <VForm action={saveRoom.bind(null, cls.id)} label="Lưu link" reset={false}><input name="url" type="url" className="input" aria-label="Link phòng học" placeholder="https://meet.google.com/…" defaultValue={url} key={url} /></VForm>
            </div>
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
