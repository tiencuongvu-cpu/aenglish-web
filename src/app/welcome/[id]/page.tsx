/**
 * The start of a course, for the students of one class (Vu, 2 Jan 2027): the programme, how to study it, and how to use
 * the account well, with steps that tick themselves. Each course has its own words in `lib/course/welcome.ts`.
 * The class's teachers open the same page to see what their students read.
 */
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import Workspace, { type Section } from "@/components/dash/Workspace";
import { getSessionProfile } from "@/lib/auth";
import { classRole } from "@/lib/class-access";
import { isCourseCode, isDsat } from "@/lib/class-course";
import { contactEmailOf } from "@/lib/contact-email";
import { courseOfLevel } from "@/lib/course/catalogue";
import { PASS_PCT } from "@/lib/course/certificate";
import { coursePath } from "@/lib/course/online";
import { getPricing } from "@/lib/course/pricing-server";
import { numberWord } from "@/lib/course/series";
import { dayText, dayYear } from "@/lib/course/timetable";
import { matchLessons } from "@/lib/course/timetable-data";
import { COURSE_WELCOME, firstSlugs, startSteps, type Bi, type StartFacts } from "@/lib/course/welcome";
import { loadParentState } from "@/lib/parent-details";
import { POINTS_PER_PERCENT } from "@/lib/points";
import { vnParts } from "@/lib/schedule";

export const metadata = { title: "Start your course", robots: { index: false } };

function Vi({ children }: { children: React.ReactNode }) {
  return <p lang="vi" className="mt-1 text-sm leading-6 text-mute">{children}</p>;
}
function Point({ icon, title, text, links = [] }: { icon: string; title: Bi; text: Bi; links?: { label: string; href: string }[] }) {
  return (
    <li className="card flex gap-3">
      <span className="text-2xl" aria-hidden="true">{icon}</span>
      <div className="min-w-0 text-[15px] leading-6">
        <h3 className="font-bold">{title.en}<span lang="vi" className="block text-sm font-semibold text-mute">{title.vi}</span></h3>
        <p className="mt-1 text-ink-2">{text.en}</p>
        <Vi>{text.vi}</Vi>
        {links.map((l) => <Link key={l.href} href={l.href} className="mt-1 mr-4 inline-block font-semibold text-brand-600 hover:underline">{l.label} →</Link>)}
      </div>
    </li>
  );
}

export default async function WelcomePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile) redirect(`/login?next=${encodeURIComponent(`/welcome/${id}`)}`);
  if (profile.status !== "active") redirect("/pending");
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const student = profile.role === "student";
  const [{ data: cls }, { data: member }, role] = await Promise.all([
    supabase.from("classes").select("*").eq("id", id).maybeSingle(),
    supabase.from("class_members").select("class_id").eq("class_id", id).eq("student_id", user.id).maybeSingle(),
    student ? null : classRole(supabase, id),
  ]);
  if (!cls || !(member || role)) notFound();
  if (isDsat(cls.course)) redirect("/andsat");
  const course = isCourseCode(cls.course) ? courseOfLevel(cls.course) : undefined;
  if (!course) redirect(student ? "/student" : `/teacher/classes/${id}`);

  const none = Promise.resolve({ data: null });
  const [{ data: sess }, pricing, parent, { data: me }, { data: level }, { data: words }, { data: results }, { data: tasks }, { data: handed }] = await Promise.all([
    supabase.from("class_sessions").select("id, starts_at, topic").eq("class_id", id).order("starts_at"),
    getPricing(),
    student ? loadParentState(supabase, user.id) : null,
    student ? supabase.from("profiles").select("contact_email").eq("id", user.id).maybeSingle() : none,
    student ? supabase.from("level_checks").select("level").eq("student_id", user.id).limit(1) : none,
    student ? supabase.from("word_bank").select("word").eq("student_id", user.id).limit(5) : none,
    student ? supabase.from("lesson_results").select("slug").eq("student_id", user.id).in("slug", firstSlugs(course.level)) : none,
    student ? supabase.from("assignments").select("id").eq("class_id", id).limit(1000) : none,
    student ? supabase.from("submissions").select("assignment_id").eq("student_id", user.id).limit(2000) : none,
  ]);

  const units = [...(course.plan.starter ? [course.plan.starter] : []), ...course.plan.units];
  const codeOf = (no: number) => `${course.level}-${String(no).padStart(2, "0")}`;
  const sessions = (sess ?? []) as { id: string; starts_at: string; topic: string | null }[];
  const match = matchLessons(course.level, sessions);
  const dateOf = new Map<string, string>(); // the first class of each unit
  for (const s of sessions) {
    const k = match.get(s.id);
    if (k && !dateOf.has(k.code)) dateOf.set(k.code, vnParts(s.starts_at).date);
  }
  const last = sessions[sessions.length - 1];
  const facts: StartFacts = {
    email: !!contactEmailOf(me as { contact_email?: string | null } | null, user.email),
    details: !student || parent?.state.paid ? !!parent?.state.complete : null,
    levelCheck: !!(level as unknown[] | null)?.length,
    words: (words as unknown[] | null)?.length ?? 0,
    handedIn: ((handed ?? []) as { assignment_id: string }[]).filter((h) => ((tasks ?? []) as { id: string }[]).some((t) => t.id === h.assignment_id)).length,
    lessons: ((results ?? []) as { slug: string }[]).map((r) => r.slug),
  };
  const steps = startSteps(course.level, student ? facts : { ...facts, email: false });
  const done = student ? steps.filter((s) => s.done).length : 0;
  const words10 = COURSE_WELCOME[course.level];
  const hasDates = match.size > 0;
  const timetableHref = student ? "/student?tab=timetable" : `/teacher/classes/${id}/schedule`;
  const week = course.weeks;

  const sections: Section[] = [
    {
      id: "start", label: "Start here", vi: "Bắt đầu", icon: "👋", badge: student && done < steps.length ? steps.length - done : null, body: (
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <section className="card-pop space-y-3 bg-lime-100 lg:self-start">
            <p className="eyebrow">{cls.name}</p>
            <h2 className="font-display text-2xl leading-7 font-bold">{course.name}</h2>
            <p className="text-ink-2">{course.plan.aim}</p>
            <Vi>{words10.aim}</Vi>
            <dl className="grid grid-cols-3 gap-2 text-center">
              {[[week, "weeks", "tuần"], [course.classes, "classes", "buổi học"], [course.plan.units.length, "units", "bài lớn"]].map(([n, en, vi]) => (
                <div key={en} className="rounded-xl border border-ink bg-white p-2"><dd className="font-display text-2xl font-bold">{n}</dd><dt className="text-xs font-semibold">{en}<span lang="vi" className="block text-mute">{vi}</span></dt></div>
              ))}
            </dl>
            {hasDates && <p className="text-sm"><b>First lesson: {dayYear(vnParts(sessions[0].starts_at).date)}, {vnParts(sessions[0].starts_at).hh}.</b> Last lesson: {dayYear(vnParts(last.starts_at).date)}. <Link href={timetableHref} className="font-bold text-brand-700 underline">See the whole timetable</Link></p>}
          </section>
          <section className="card space-y-2">
            <div>
              <h2 className="h2">{student ? (done === steps.length ? "You are ready. Well done!" : `Get ready in ${numberWord(steps.length)} small steps`) : "The steps your students see"}</h2>
              <p className="text-sm text-mute">{student ? <>{done} of {steps.length} done. Each one ticks itself. <span lang="vi">Mỗi bước tự đánh dấu khi bạn làm xong.</span></> : "Each step ticks itself on the student's own page when it is done."}</p>
            </div>
            <ol className="divide-y divide-line">
              {steps.map((s, i) => {
                const ok = student && s.done;
                return (
                  <li key={s.id} className="flex gap-3 py-2" data-start-step={s.id} data-done={ok}>
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink text-sm font-extrabold ${ok ? "bg-lime-300" : "bg-white"}`}>{ok ? "✓" : i + 1}</span>
                    <div className="min-w-0 flex-1 items-start gap-3 text-sm leading-5 sm:flex">
                      <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-bold">{s.title.en} <span lang="vi" className="text-sm font-semibold text-mute">· {s.title.vi}</span></p>
                      {!ok && <><p className="text-ink-2">{s.why.en}</p><p lang="vi" className="text-mute">{s.why.vi}</p></>}
                      </div>
                      {!ok && <Link href={s.href} className="btn-soft mt-1.5 shrink-0 text-sm sm:mt-0">{s.id === "homework" ? "Open the unit" : s.link}</Link>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
      ),
    },
    {
      id: "programme", label: "The programme", vi: "Chương trình học", icon: "🗺️", body: (
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <section className="card space-y-2">
            <h2 className="h2">Unit by unit <span lang="vi" className="text-base font-semibold text-mute">· Từng bài lớn</span></h2>
            <ol className="dash-scroll divide-y divide-line" style={{ "--scroll": "calc(100dvh - 275px)" } as React.CSSProperties}>
              {units.map((u) => (
                <li key={u.no} className="flex flex-wrap gap-x-3 py-2 text-sm leading-5" data-welcome-unit={u.no}>
                  <span className="w-20 shrink-0 font-bold text-mute">{u.no ? `Unit ${u.no}` : "Starter"}{dateOf.has(codeOf(u.no)) && <span className="block text-xs font-semibold text-tang-600">{dayText(dateOf.get(codeOf(u.no))!)}</span>}</span>
                  <span className="min-w-0 flex-1 basis-52"><Link href={coursePath(codeOf(u.no))} prefetch={false} className="font-bold text-brand-700 hover:underline">{u.title}</Link><span className="block text-ink-2">Grammar: {u.grammar}</span><span className="block text-mute">Words: {u.vocab}</span></span>
                </li>
              ))}
            </ol>
          </section>
          <section className="card space-y-3 text-sm leading-6 lg:self-start">
            <h2 className="h2">What you will reach <span lang="vi" className="text-base font-semibold text-mute">· Mục tiêu</span></h2>
            <dl className="space-y-2">
              {[["Study time", "Thời lượng", course.plan.hours], ["New words", "Từ mới", course.plan.newWords], ["Writing", "Viết", course.plan.writing], ["Speaking", "Nói", course.plan.speaking], [course.series === "ielts" ? "IELTS band" : "About the same as", course.series === "ielts" ? "Band IELTS" : "Tương đương", course.series === "core" ? `IELTS ${course.plan.ielts}` : course.plan.ielts]].map(([en, vi, text]) => (
                <div key={en}><dt className="font-bold">{en} <span lang="vi" className="font-semibold text-mute">· {vi}</span></dt><dd className="text-ink-2">{text}</dd></div>
              ))}
            </dl>
            <p>After every six units there is a review, and the course ends with a test. Finish every unit online and score {PASS_PCT}% or more in the test, and your Aenglish certificate is issued at once.</p>
            <Vi>Cứ khoảng sáu bài lớn có một bài ôn tập, cuối khóa có bài kiểm tra. Hoàn thành mọi bài trực tuyến và đạt từ {PASS_PCT}% bài kiểm tra cuối khóa, bạn nhận chứng chỉ Aenglish ngay.</Vi>
          </section>
        </div>
      ),
    },
    {
      id: "how", label: "How to study", vi: "Cách học", icon: "🧠", body: (
        <ul className="grid gap-3 lg:grid-cols-3">
          <Point icon="🔎" title={{ en: "Before class: get ready", vi: "Trước buổi học: chuẩn bị" }} text={{ en: "The evening before a new unit, read its “Before class” page: words, grammar and the text. In class you can then speak more.", vi: "Tối trước khi vào bài mới, hãy đọc trang “Before class”: từ vựng, ngữ pháp và bài đọc. Đến lớp bạn sẽ nói được nhiều hơn." }} />
          <Point icon="🏫" title={{ en: "In class: speak and ask", vi: "Trong lớp: nói và hỏi" }} text={{ en: "Bring your questions from the homework. Your teacher's notes and files stay on the lesson page, so listen and speak first, write less.", vi: "Mang câu hỏi từ bài về nhà đến lớp. Ghi chú và tài liệu của thầy cô nằm ở trang buổi học, nên hãy nghe và nói trước, chép ít thôi." }} />
          <Point icon="🗒️" title={{ en: "Every day: one small plan", vi: "Mỗi ngày: một kế hoạch nhỏ" }} text={hasDates ? { en: "“Day by day” in your timetable says what to do each day: homework, pages to read, practice. A quiet day has 5 to 15 minutes, so the habit never breaks.", vi: "Mục “Day by day” trong thời khóa biểu ghi rõ việc của từng ngày: bài về nhà, trang cần đọc, bài luyện. Ngày nhẹ chỉ 5 đến 15 phút, để không đứt thói quen." } : { en: "Do a little each day after class: the unit online first, then its pages in the books, then extra practice.", vi: "Sau buổi học, mỗi ngày làm một ít: bài trực tuyến trước, rồi các trang trong sách, rồi bài luyện thêm." }} links={hasDates ? [{ label: "Day by day", href: `${timetableHref}#day-by-day` }] : [{ label: "My course online", href: `/course/${course.level.toLowerCase()}` }]} />
          {words10.tips.map((t, i) => <Point key={t.title.en} icon={["1️⃣", "2️⃣", "3️⃣"][i]} title={t.title} text={t.text} links={t.links} />)}
        </ul>
      ),
    },
    {
      id: "account", label: "Use your account well", vi: "Tận dụng tài khoản", icon: "🔑", body: (
        <ul className="grid gap-3 lg:grid-cols-3">
          <Point icon="🏠" title={{ en: "Open your dashboard first", vi: "Mở trang của bạn trước tiên" }} text={{ en: "Today's plan, the next lesson and your tasks are at the top. Homework is handed in by itself when you press Check.", vi: "Kế hoạch hôm nay, buổi học tới và bài cần làm nằm ở trên cùng. Bài về nhà tự nộp khi bạn bấm Check." }} links={[{ label: "My dashboard", href: student ? "/student" : "/teacher" }]} />
          <Point icon="⭐" title={{ en: "Save words as you read", vi: "Lưu từ khi đang đọc" }} text={{ en: "Save a new word from any lesson. My words asks you again on the right day; ten minutes is enough.", vi: "Lưu từ mới ngay trong bài. My words sẽ hỏi lại đúng ngày cần ôn; mỗi lần chỉ cần mười phút." }} links={[{ label: "My words", href: "/student/words" }]} />
          <Point icon="📈" title={{ en: "Look at your progress once a week", vi: "Xem tiến bộ mỗi tuần một lần" }} text={{ en: "Tap any number or chart to see the report behind it, then choose one weak point for the next week.", vi: "Chạm vào bất kỳ con số hay biểu đồ nào để xem báo cáo, rồi chọn một điểm yếu để luyện trong tuần sau." }} links={[{ label: "My progress", href: "/student?tab=progress" }]} />
          <Point icon="🎁" title={{ en: "Study earns points", vi: "Học là có điểm thưởng" }} text={pricing.pointsMax > 0 ? { en: `Study days, homework on time and tests give points. ${POINTS_PER_PERCENT} points take 1% off a course fee, up to ${pricing.pointsMax}%.`, vi: `Ngày học, bài nộp đúng hạn và bài thi đều có điểm. ${POINTS_PER_PERCENT} điểm giảm 1% học phí một khóa, tối đa ${pricing.pointsMax}%.` } : { en: "Study days, homework on time and tests give points for you and your class board.", vi: "Ngày học, bài nộp đúng hạn và bài thi đều có điểm, tính cho bạn và bảng xếp hạng." }} links={[{ label: "My points", href: "/points" }]} />
          <Point icon="📚" title={{ en: "All the books are open to you", vi: "Mọi cuốn sách đều mở cho bạn" }} text={{ en: "Read them online or download the PDF. Your plan tells you which chapter goes with each lesson.", vi: "Đọc trên web hoặc tải bản PDF. Kế hoạch học ghi rõ chương nào đi với buổi nào." }} links={[{ label: "Books", href: "/books" }, { label: "Course book", href: `/course/${course.level.toLowerCase()}/book` }]} />
          <Point icon="📱" title={{ en: "Put Aenglish on your phone", vi: "Cài Aenglish vào điện thoại" }} text={{ en: "The app opens straight on your dashboard, so five free minutes become study time.", vi: "Ứng dụng mở thẳng vào trang của bạn, năm phút rảnh cũng thành giờ học." }} links={[{ label: "Get the app", href: "/get-app" }]} />
        </ul>
      ),
    },
  ];

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} wide />
      <main className="container-wide py-4 sm:py-5">
        <Workspace
          label="Start your course"
          sections={sections}
          head={
            <header>
              <h1 className="h1"><Link href={student ? "/student" : `/teacher/classes/${id}`} className="mr-2 text-mute hover:text-ink" aria-label={student ? "Back to my dashboard" : "Back to the class"}>←</Link>{student ? "Welcome to your course" : "What your students see first"}</h1>
              <p className="text-sm text-mute">{student ? <>Ten minutes here make the whole course easier. <span lang="vi">Mười phút ở đây giúp cả khóa học dễ hơn.</span></> : "This page waits in the account of every student in the class. It follows the course and the timetable by itself."}</p>
            </header>
          }
        />
      </main>
    </>
  );
}
