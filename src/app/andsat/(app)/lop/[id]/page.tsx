import Link from "next/link";
import ClassBoard from "@/components/andsat/ClassBoard";
import Docs from "@/components/andsat/Docs";
import { classDocs } from "@/lib/andsat/hand-in";
import { notFound, redirect } from "next/navigation";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import { ATT_VI, timeVi } from "@/lib/andsat/data";
import { A, classDsat, requireAdsat } from "@/lib/andsat/site";
import { DSAT_COURSES } from "@/lib/class-course";
import CourseWeeks from "@/components/andsat/CourseWeeks";
import { courseKey, progOf } from "@/lib/andsat/course";
import type { Progress, Stats } from "@/lib/andsat/engine";
import { courseKit, weekNow } from "@/lib/andsat/weeks";
import { isNear, studentView, weekData } from "@/lib/andsat/week-data";

export const metadata = { title: "Lớp học" };

/** A student's own view of one class: every task with its mark, every lesson with its notes and files. */
export default async function MyClass({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user, profile } = await requireAdsat("student");
  if (profile.status !== "active") redirect("/andsat/student");
  const { data: cls } = await supabase.from("classes").select("*").eq("id", id).maybeSingle();
  const course = cls ? classDsat(cls) : null;
  if (!cls || !course) notFound();
  const [{ data: tasks }, { data: sessions }, { data: notes }, { data: files }] = await Promise.all([
    supabase.from("assignments").select("id, title, max_score, due_at, ielts_item").eq("class_id", id).eq("ielts_kind", "dsat").order("due_at", { nullsFirst: true }),
    supabase.from("class_sessions").select("id, starts_at, minutes, topic").eq("class_id", id).order("starts_at", { ascending: false }).limit(200),
    supabase.from("lesson_notes").select("session_id, author_id, shared").eq("class_id", id),
    supabase.from("session_files").select("session_id").eq("class_id", id),
  ]);
  const [{ data: subs }, { data: att }, { data: prog }] = await Promise.all([
    supabase.from("submissions").select("assignment_id, score, attempt_path, graded_at").eq("student_id", user.id),
    supabase.from("attendance").select("session_id, status").eq("student_id", user.id),
    supabase.from("andsat_progress").select("data, stats").eq("user_id", user.id).maybeSingle(),
  ]);
  const docs = await classDocs(supabase, id);
  const done = new Map((subs ?? []).map((s) => [s.assignment_id as string, s])), came = new Map((att ?? []).map((a) => [a.session_id as string, a.status as string]));
  const T = tasks ?? [], se = sessions ?? [], w = progOf((prog?.stats ?? {}) as Partial<Stats>, (prog?.data ?? null) as Progress | null)?.[courseKey(course)]?.w, own = Math.max(0, (w ?? []).findLastIndex((x) => x.length > 0));
  const item = (t: (typeof T)[number]) => { const d = done.get(t.id); return <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><b>{t.title}</b><p className="text-sm text-mute">{t.due_at ? `Hạn ${timeVi(t.due_at)}` : "Không có hạn"}</p></div>{t.ielts_item === "own" ? <Link href={`/andsat/bai-nop/${t.id}`} className={d ? "btn-soft" : "btn"}>{!d ? "Làm bài" : !d.graded_at ? "Đã nộp, chờ chấm" : d.score === null ? "Xem nhận xét" : `${d.score}/${t.max_score}, xem nhận xét`}</Link> : d ? <a href={(d.attempt_path as string | null) ?? A(`giao-${t.id}`)} className="btn-soft">{t.max_score === 10 ? `${d.score ?? 0}/10` : `${d.score ?? 0} điểm`}, xem chữa bài</a> : <a href={A(`giao-${t.id}`)} className="btn">Làm bài</a>}</li>; };
  return (
    <>
      <AdsatHeader name={profile.full_name} role="student" />
      <main className="container-x space-y-10 py-8 sm:py-10">
        <div><Link href="/andsat/student" className="text-sm font-bold text-brand-700 hover:underline">Trang của tôi</Link><h1 className="h1 mt-2">{cls.name}</h1><p className="mt-2 text-mute">{DSAT_COURSES[course]}{cls.description ? `. ${cls.description}` : ""}</p><p className="mt-3"><Link href={`/andsat/bat-dau/${id}`} className="font-bold text-brand-700 underline">Giới thiệu chương trình và cách học</Link></p></div>
        <section>
          <h2 className="h2 mb-4 text-2xl">Chương trình từng tuần</h2>
          <CourseWeeks course={DSAT_COURSES[course]} kit={courseKit(course, false)} now={weekNow(course, se, T, own)} data={weekData(course, T, se, studentView(done), w)} />
        </section>
        <section>
          <h2 className="h2 mb-4 text-2xl">Chương trình từng tuần</h2>
          <CourseWeeks course={DSAT_COURSES[course]} kit={courseKit(course, false)} now={weekNow(course, se, T, own)} data={weekData(course, T, se, studentView(done), w)} />
        </section>
        <section>
          <h2 className="h2 text-2xl">Các buổi học</h2>
          {(sessions ?? []).length ? <ul className="card mt-4 divide-y divide-line">{(sessions ?? []).map((s) => {
            const has = [(notes ?? []).some((n) => n.session_id === s.id && n.shared && n.author_id !== user.id) && "có bài giảng", (files ?? []).filter((f) => f.session_id === s.id).length && `${(files ?? []).filter((f) => f.session_id === s.id).length} tài liệu`, came.get(s.id) && (ATT_VI[came.get(s.id)!] ?? "").toLowerCase()].filter(Boolean).join(", ");
            return <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><Link href={`/andsat/buoi-hoc/${s.id}`} className="font-bold text-brand-700 underline">{s.topic || "Buổi học"}</Link><p className="text-sm text-mute first-letter:uppercase">{timeVi(s.starts_at)}</p></div><span className="text-sm">{Date.parse(s.starts_at) > Date.now() ? "Sắp học" : has}</span></li>;
          })}</ul> : <p className="mt-3">Thầy cô chưa xếp lịch.</p>}
        </section>
        <section>
          <h2 className="h2 text-2xl">Bài thầy cô giao</h2>
          {T.length ? <><ul className="card mt-4 divide-y divide-line">{T.filter((t) => done.has(t.id) || isNear(t.due_at)).map(item)}</ul>{T.some((t) => !done.has(t.id) && !isNear(t.due_at)) && <details className="mt-4"><summary className="cursor-pointer font-bold">Bài của các tuần sau</summary><ul className="card mt-3 divide-y divide-line">{T.filter((t) => !done.has(t.id) && !isNear(t.due_at)).map(item)}</ul></details>}</> : <p className="mt-3">Chưa có bài nào.</p>}
        </section>
        <ClassBoard classId={id} me={user.id} />
        {docs.length > 0 && <section><h2 className="h2 text-2xl">Tài liệu của lớp</h2><div className="card mt-4"><Docs list={docs} /></div></section>}
        <p><Link href={`/andsat/chung-nhan/${id}`} className="font-bold text-brand-700 underline">Chứng nhận hoàn thành khóa học</Link></p>
      </main>
    </>
  );
}
