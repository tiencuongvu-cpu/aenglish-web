import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import AdsatHeader from "@/components/andsat/AdsatHeader";
import LessonFiles, { type LessonFile } from "@/components/notes/LessonFiles";
import NotesEditor from "@/components/notes/NotesEditor";
import NoteText from "@/components/notes/NoteText";
import { ATT_VI, timeVi } from "@/lib/andsat/data";
import { LessonCard } from "@/components/andsat/CourseWeeks";
import { PLANNED } from "@/lib/andsat/lesson";
import { courseKit, lessonsByWeek } from "@/lib/andsat/weeks";
import { weekOfTask } from "@/lib/andsat/week-data";
import { A, adsatHome } from "@/lib/andsat/site";
import { getSessionProfile } from "@/lib/auth";
import { isDsat, type DsatCourse } from "@/lib/class-course";
import { joinLink, lessonFor } from "@/lib/class-lesson";
import { LATE_AFTER_MIN, lessonState, meetService, OPEN_BEFORE_MIN, vnClock } from "@/lib/online-class";
import { parentGate } from "@/lib/parent-details";

export const metadata = { title: "Buổi học" };
type Note = { author_id: string; body: string; shared: boolean; updated_at: string; profiles: { full_name: string } | null };

export default async function LessonPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ closed?: string; nolink?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile) redirect("/andsat/login");
  if (profile.status !== "active") redirect(adsatHome(profile));
  const access = await lessonFor(supabase, user.id, id);
  if (!access) notFound();
  const { lesson, className } = access, teacher = !!access.classRole;
  if (!teacher && (await parentGate(supabase, user.id, lesson.class_id))) redirect("/andsat/student#phu-huynh");
  const state = lessonState(lesson);
  const [link, { data: notes }, { data: files }, { data: all }, { data: marks }, { data: cls }] = await Promise.all([
    joinLink(lesson),
    supabase.from("lesson_notes").select("author_id, body, shared, updated_at, profiles(full_name)").eq("session_id", id),
    supabase.from("session_files").select("id, name, mime, size").eq("session_id", id).order("created_at"),
    supabase.from("class_sessions").select("id, starts_at, topic").eq("class_id", lesson.class_id).order("starts_at"),
    supabase.from("attendance").select("student_id, status, source, joined_at").eq("session_id", id),
    supabase.from("classes").select("course, course_request").eq("id", lesson.class_id).maybeSingle(),
  ]);
  const list = (all ?? []) as { id: string; starts_at: string; topic: string | null }[], at = list.findIndex((s) => s.id === id);
  const prev = list[at - 1], next = list[at + 1];
  const course = (cls?.course ?? cls?.course_request) as string | null;
  // The week of the course this lesson belongs to, and which of its two lessons (a third one in a week is for review).
  const by = isDsat(course) ? lessonsByWeek(course as DsatCourse, list) : [], wi = by.findIndex((l) => l.some((s) => s.id === id));
  const week = wi >= 0 ? courseKit(course as DsatCourse, teacher)[wi] : null, nth = Number(PLANNED.exec(lesson.topic ?? "")?.[2]) || (by[wi]?.findIndex((s) => s.id === id) ?? 0) + 1;
  const until = next?.starts_at ?? new Date(Date.parse(lesson.starts_at) + 8 * 86_400_000).toISOString();
  const { data: tasks } = await supabase.from("assignments").select("id, title, due_at").eq("class_id", lesson.class_id).eq("ielts_kind", "dsat").order("due_at").limit(300);
  const homework = (tasks ?? []).filter((t) => (wi >= 0 && weekOfTask(t.title) === wi) || (weekOfTask(t.title) < 0 && t.due_at && Date.parse(t.due_at) >= Date.parse(lesson.starts_at) && Date.parse(t.due_at) <= Date.parse(until)));
  const rows = (notes ?? []) as unknown as Note[], mine = rows.find((n) => n.author_id === user.id);
  const theirs = rows.filter((n) => n.author_id !== user.id && (teacher || n.shared) && n.body.trim());
  const my = teacher ? null : ((marks ?? []) as { student_id: string; status: string }[]).find((m) => m.student_id === user.id);
  const joined = ((marks ?? []) as { source: string }[]).filter((m) => m.source === "join").length;
  const back = teacher ? `/andsat/teacher/classes/${lesson.class_id}/lich` : `/andsat/lop/${lesson.class_id}`;
  const name = (s: { starts_at: string; topic: string | null }) => s.topic || timeVi(s.starts_at);
  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-8 py-8 sm:py-10">
        <div>
          <Link href={back} className="text-sm font-bold text-brand-700 hover:underline">{className}</Link>
          <h1 className="h1 mt-2">{lesson.topic || "Buổi học"}</h1>
          <p className="mt-2 text-mute first-letter:uppercase">{timeVi(lesson.starts_at)}, {lesson.minutes} phút{lesson.place && !link ? `, ${lesson.place}` : ""}</p>
        </div>
        {sp.closed && !teacher && <p className="rounded-2xl bg-butter-100 p-4 font-semibold">{sp.closed === "soon" ? `Lớp mở trước giờ học ${OPEN_BEFORE_MIN} phút. Đến giờ đó bạn quay lại bấm Vào lớp.` : "Buổi này đã kết thúc. Xem bài giảng và tài liệu ở dưới."}</p>}
        {sp.nolink && <p className="rounded-2xl bg-butter-100 p-4 font-semibold">Buổi này chưa có link phòng học.{teacher ? " Thêm link ở mục Lịch và điểm danh." : " Thầy cô sẽ thêm trước giờ học."}</p>}
        <section className="card-pop flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold">{state === "open" ? "Lớp đang mở" : state === "soon" ? "Sắp học" : "Đã học xong"}</h2>
            <p className="mt-1">{teacher ? `Học sinh vào được từ ${OPEN_BEFORE_MIN} phút trước giờ học. Em nào bấm Vào lớp thì tự có mặt, quá ${LATE_AFTER_MIN} phút tính là muộn.${state !== "soon" ? ` ${joined} em đã vào qua trang.` : ""}` : state === "over" ? "Đọc lại bài giảng, mở tài liệu và làm bài về nhà bên dưới." : link ? `Học trên ${meetService(link)}. Bấm Vào lớp để được điểm danh.` : lesson.place ? `Học tại ${lesson.place}.` : "Thầy cô sẽ thêm link phòng học trước giờ học."}</p>
            {my && <p className="mt-2 font-bold">Điểm danh của bạn: {(ATT_VI[my.status] ?? my.status).toLowerCase()}</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            {link && (state === "open" || teacher) ? <a href={`/lesson/${id}/join`} className="btn btn-accent btn-lg">{teacher ? "Mở phòng học" : "Vào lớp"}</a> : link && state === "soon" ? <span className="badge bg-paper-2 py-2">Mở lúc {vnClock(new Date(Date.parse(lesson.starts_at) - OPEN_BEFORE_MIN * 60_000).toISOString())}</span> : null}
            {teacher && <Link href={back} className="btn-soft self-center">Điểm danh</Link>}
          </div>
        </section>
        {week && (
          <section>
            <h2 className="h2 text-2xl">{week.title}</h2>
            <p className="mt-1 mb-4">{week.goal}</p>
            <div className="grid gap-4 md:grid-cols-2">{nth > 2 ? week.lessons.map((l, i) => <LessonCard key={i} l={l} n={i + 1} staff={teacher} />) : <LessonCard l={week.lessons[nth - 1]} n={nth} staff={teacher} />}</div>
          </section>
        )}
        <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-8">
            <section>
              <h2 className="h2 text-2xl">Bài giảng</h2>
              <div className="card mt-4 space-y-5">
                {teacher && <NotesEditor vi sessionId={id} teacher initial={mine?.body ?? ""} initialShared={mine?.shared ?? false} savedAt={mine?.updated_at ?? null} />}
                {theirs.map((n) => <div key={n.author_id}><p className="mb-2 text-sm font-bold text-mute">{n.profiles?.full_name ?? "Thầy cô"}{n.shared ? "" : " (chưa chia sẻ cho lớp)"}</p><NoteText text={n.body} /></div>)}
                {!teacher && !theirs.length && <p>Bài giảng hiện ở đây khi thầy cô chia sẻ.</p>}
              </div>
            </section>
            {!teacher && <section><h2 className="h2 text-2xl">Ghi chép của tôi</h2><div className="card mt-4"><p className="mb-3 text-sm text-mute">Chỉ bạn thấy phần này.</p><NotesEditor vi sessionId={id} teacher={false} initial={mine?.body ?? ""} savedAt={mine?.updated_at ?? null} /></div></section>}
          </div>
          <div className="space-y-8">
            <section><h2 className="h2 text-2xl">Tài liệu</h2><div className="card mt-4"><LessonFiles vi sessionId={id} classId={lesson.class_id} files={(files ?? []) as LessonFile[]} teacher={teacher} /></div></section>
            <section>
              <h2 className="h2 text-2xl">Bài về nhà</h2>
              {(homework ?? []).length ? <ul className="card mt-4 divide-y divide-line">{(homework ?? []).map((h) => <li key={h.id} className="py-2.5"><a href={teacher ? `/andsat/teacher/classes/${lesson.class_id}` : A(`giao-${h.id}`)} className="font-bold text-brand-700 underline">{h.title}</a><span className="block text-sm text-mute">{h.due_at ? `Hạn ${timeVi(h.due_at)}` : "Không có hạn"}</span></li>)}</ul> : <p className="mt-3">{teacher ? <>Chưa giao bài cho tuần này. <Link href={`/andsat/teacher/classes/${lesson.class_id}`} className="font-bold text-brand-700 underline">Giao ở mục Chương trình của lớp</Link></> : "Buổi này không có bài về nhà."}</p>}
            </section>
            {(prev || next) && <section className="space-y-2">{prev && <p>Buổi trước: <Link href={`/andsat/buoi-hoc/${prev.id}`} className="font-bold text-brand-700 underline">{name(prev)}</Link></p>}{next && <p>Buổi sau: <Link href={`/andsat/buoi-hoc/${next.id}`} className="font-bold text-brand-700 underline">{name(next)}</Link></p>}</section>}
          </div>
        </div>
      </main>
    </>
  );
}
